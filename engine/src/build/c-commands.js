import { mkdir } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { sanitizeSubprocessEnvironment } from "../platform.js";
import { runBuildCommand } from "./build-command.js";
import { readCommandFailure } from "./build-diagnostics.js";
import { compileArguments, preprocessArguments } from "./c-game-settings.js";
import { readOutsideGame } from "./c-dependencies.js";
import { measurePlaced } from "./c-placed.js";

/** What every command of one C build may print in all, both streams together: one command's limit for one stream. */
export const C_OUTPUT_BUDGET_BYTES = 8 * 1024 * 1024;
const MAX_COMPILE_CONCURRENCY = 4;

export function compilerEnvironment(temporary) {
  const environment = sanitizeSubprocessEnvironment(process.env, temporary, {
    preserveCertificateAuthority: true,
  });
  for (const key of Object.keys(environment)) if (key.toUpperCase() === "GBDKDIR") delete environment[key];
  return environment;
}

const unstarted = (reason) => ({ ok: false, exitCode: null, stdout: "", stderr: "", ...reason });

/** Runs lcc in the staged copy within one deadline and one output budget for every command; the outcome of each,
 * never a throw. */
function commandRunner(lcc, staging, deadline, externalSignal, defaultBudget, environment) {
  return async (args, workerSignal = externalSignal, outputBudget = defaultBudget) => {
    const timeoutMs = Math.ceil(deadline - performance.now());
    if (timeoutMs <= 0) return unstarted({ timedOut: true });
    try {
      const output = await runBuildCommand(lcc, args, {
        cwd: staging,
        timeoutMs,
        signal: workerSignal,
        environment,
        outputBudget,
      });
      return { ok: true, exitCode: 0, ...output };
    } catch (error) {
      const externalCancelled = externalSignal?.aborted === true;
      const internalAbort = !externalCancelled && workerSignal?.aborted === true;
      return {
        ok: false,
        ...readCommandFailure(error),
        cancelled: externalCancelled || (error.buildCancelled === true && !internalAbort),
        timedOut: error.buildTimedOut === true,
        outputLimit: error.buildOutputLimit === true,
        internalAbort,
        cleanupWarning: error.buildCleanupWarning,
      };
    }
  };
}

const stopped = (outcome) => outcome.cancelled || outcome.timedOut || outcome.outputLimit;
const stopOf = ({ cancelled, timedOut, outputLimit, cleanupWarning }) => ({
  cancelled,
  timedOut,
  outputLimit,
  cleanupWarning,
});
const outputBytesOf = (outcome) =>
  Buffer.byteLength(outcome.stdout || "", "utf8") + Buffer.byteLength(outcome.stderr || "", "utf8");

function why({ cancelled, timedOut }) {
  if (cancelled) return "the build was cancelled";
  return timedOut ? "the build's time limit passed" : "the build's output limit was reached";
}

/** `outcome` with what the compile printed, which may quote a file it read, replaced by `line`. */
const withheld = (outcome, line) => ({ ...outcome, stdout: "", stderr: line });
const unchecked = (source, stop) =>
  `${source}: what its compile printed is left out: ${why(stop)} before the files it read were checked.`;

/** Each source compiled with bounded concurrency, even after one fails, and what its compile read checked; then an optional
 * link in deterministic object order when all compiled, and what the linked game places by address (`placed`). A
 * compile whose reads could not be checked keeps nothing it printed, only a line saying why. Stops at a cancel, the
 * time limit, the output budget, or a file read from outside the game (`outside`), keeping nothing that compile
 * printed, which may quote that file. */
export async function compileAndLink({
  lcc,
  roots,
  deadline,
  signal,
  sources,
  objects,
  linkArgs,
  standalone,
  cache,
  targetArgs = [],
}) {
  const environment = compilerEnvironment(path.join(roots.staging, "tmp"));
  const outputBudget = { bytes: C_OUTPUT_BUDGET_BYTES };
  const stopController = new AbortController();
  // Target-specific headers must agree in dependency, compilation, link and debug passes.
  const execute = commandRunner(lcc, roots.staging, deadline, signal, outputBudget, environment);
  const run = (args, ...limits) => execute([...targetArgs, ...args], ...limits);
  const halted = () =>
    signal?.aborted ? { cancelled: true } : performance.now() >= deadline ? { timedOut: true } : undefined;
  await mkdir(path.join(roots.staging, "tmp"));
  const objectDirs = [...new Set(objects.map((object) => path.dirname(path.join(roots.staging, object))))];
  await Promise.all(objectDirs.map((directory) => mkdir(directory, { recursive: true })));
  const entries = new Array(sources.length);
  const activeControllers = new Map();
  let next = 0;
  let frontier = 0;
  let committedBytes = 0;
  let stopLaunching = false;
  const abortAll = () => {
    stopLaunching = true;
    stopController.abort();
  };
  const abortAfter = (index) => {
    stopLaunching = true;
    for (const [other, controller] of activeControllers) {
      if (other > index) controller.abort();
    }
  };
  const advanceFrontier = () => {
    while (frontier < entries.length && entries[frontier]) {
      const entry = entries[frontier];
      if (entry.kind !== "outcome") {
        abortAfter(frontier);
        return;
      }
      committedBytes += outputBytesOf(entry.outcome);
      if (committedBytes > C_OUTPUT_BUDGET_BYTES) {
        const stop = { outputLimit: true };
        entries[frontier] = {
          kind: "stopped",
          outcomes: [
            {
              ...withheld(entry.outcome, unchecked(sources[frontier], stop)),
              ok: false,
              exitCode: null,
              outputLimit: true,
            },
          ],
        };
        abortAfter(frontier);
        return;
      }
      frontier += 1;
    }
  };
  async function compileOne(index) {
    const source = sources[index];
    const object = objects[index];
    const ownController = new AbortController();
    activeControllers.set(index, ownController);
    const workerSignal = signal
      ? AbortSignal.any([signal, stopController.signal, ownController.signal])
      : AbortSignal.any([stopController.signal, ownController.signal]);
    // Per-compile budget prevents a later verbose compile from starving an earlier one; the ordered frontier
    // enforces the shared C_OUTPUT_BUDGET_BYTES across all commands deterministically.
    const cmdBudget = { bytes: Math.max(1, C_OUTPUT_BUDGET_BYTES - committedBytes) };
    try {
      const reused = cache && !workerSignal.aborted && !halted() && (await cache.restore(source, object));
      const outcome =
        reused || (await run(compileArguments(source, object, standalone, Boolean(cache)), workerSignal, cmdBudget));
      if (outcome.internalAbort && !stopped(outcome)) return;
      if (stopped(outcome)) {
        if (outcome.cancelled || outcome.timedOut) abortAll();
        else abortAfter(index);
        entries[index] = { kind: "stopped", outcomes: [withheld(outcome, unchecked(source, outcome))] };
        advanceFrontier();
        return;
      }
      const preprocess = async (dependencies) => {
        if (workerSignal.aborted) return undefined;
        const pass = await run(
          preprocessArguments(roots.staging, source, object, dependencies, standalone),
          workerSignal,
          cmdBudget,
        );
        if (pass.internalAbort && !stopped(pass)) return undefined;
        return stopped(pass) ? stopOf(pass) : undefined;
      };
      const checked = await readOutsideGame(roots, source, object, {
        preprocess,
        halted,
        preprocessed: path.join("build", `preprocessed-${index}.d`),
      });
      if (ownController.signal.aborted) return;
      if (checked?.halted) {
        if (checked.halted.cancelled || checked.halted.timedOut) abortAll();
        else abortAfter(index);
        entries[index] = {
          kind: "stopped",
          outcomes: [withheld(outcome, unchecked(source, checked.halted)), unstarted(checked.halted)],
        };
        advanceFrontier();
        return;
      }
      if (checked?.unlisted) {
        const line = `${source}: error: its compile failed and the files it read could not be listed, so what it printed is left out.`;
        entries[index] = { kind: "outcome", outcome: { ...withheld(outcome, line), ok: false } };
      } else if (checked) {
        abortAfter(index);
        entries[index] = { kind: "outside", outcome: withheld(outcome, ""), outside: checked };
      } else {
        entries[index] = { kind: "outcome", outcome };
      }
      advanceFrontier();
    } finally {
      activeControllers.delete(index);
    }
  }
  const concurrency = Math.max(
    1,
    Math.min(os.availableParallelism?.() ?? MAX_COMPILE_CONCURRENCY, MAX_COMPILE_CONCURRENCY, sources.length),
  );
  async function worker() {
    while (!stopLaunching && next < sources.length) {
      const index = next++;
      await compileOne(index);
    }
  }
  await Promise.all(Array.from({ length: concurrency }, worker));
  advanceFrontier();
  outputBudget.bytes = Math.max(0, C_OUTPUT_BUDGET_BYTES - committedBytes);
  const outcomes = [];
  for (const entry of entries) {
    if (!entry) continue;
    if (entry.kind === "outside") {
      outcomes.push(entry.outcome);
      return { outcomes, outside: entry.outside };
    }
    if (entry.kind === "stopped") {
      outcomes.push(...entry.outcomes);
      return { outcomes };
    }
    outcomes.push(entry.outcome);
  }
  if (!linkArgs || outcomes.length !== sources.length || !outcomes.every((outcome) => outcome.ok)) return { outcomes };
  // A retained single-file game still gets the staged dependency checks above. Its real build compiles the
  // same staged source directly, without linking the preflight object or repeating its warnings.
  if (standalone) return { outcomes: [await run(linkArgs)] };
  outcomes.push(await run(linkArgs));
  if (!outcomes.at(-1).ok) return { outcomes };
  const { placed, failed, analysis } = await measurePlaced(roots.staging, sources, objects, run, cache);
  return { outcomes: failed ? [...outcomes, failed] : outcomes, placed, analysis };
}

/** The first compiler error and the stop that ended the build, kept apart, and the output of every command. */
export function combined(outcomes) {
  const stop = outcomes.find(stopped);
  const error = outcomes.find((outcome) => !outcome.ok && !stopped(outcome));
  const failed = error ?? stop;
  return {
    error,
    stop,
    exitCode: failed ? failed.exitCode : 0,
    stdout: outcomes
      .map((outcome) => outcome.stdout)
      .filter(Boolean)
      .join("\n"),
    stderr: [...outcomes.map((outcome) => outcome.stderr), ...outcomes.map((outcome) => outcome.cleanupWarning)]
      .filter(Boolean)
      .join("\n"),
  };
}
