#!/usr/bin/env node

import { createHash, randomUUID } from "node:crypto";
import { createReadStream } from "node:fs";
import { lstat, mkdir, readFile, readdir, realpath, rename, rmdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import {
  DEPENDENCY_CATALOG,
  GBDK_RELEASES,
  bundledCompiler,
  SOURCE_RELEASES,
  SUPPORTED_SETUP_PLATFORMS,
  UV_RELEASES,
} from "./dependency-catalog.mjs";
import { ensurePlayerRuntime } from "./setup-package.mjs";
import { prefetchWheels } from "./setup-wheels.mjs";
import { pythonAccessError } from "./setup-python.mjs";
import { defaultDataRoot, isPathWithin, lstatIfPresent } from "./setup-common.mjs";
import { checkSetupAbort } from "./setup-io.mjs";
import { cleanupSetup, failedPartial } from "./setup-cleanup.mjs";

const PACKAGE_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
// Keep the existing ownership schema so explicitly selected legacy roots remain reusable.
const OWNER = "codex-gb-studio-setup";
const MARKER = ".gb-studio-setup.json";
const GROUPS = ["runtime", "build", "emulator"];
const DOCTOR_GROUPS = [...GROUPS, "desktop"];
const PROBES = ["cli-version", "gbdk-version", "emulator-import"];
const DEFAULT_COMPONENTS = ["runtime", "build", "emulator"];
const MAX_JSON_BYTES = 1024 * 1024;

function usageError(message) {
  return Object.assign(new Error(message), { code: "SETUP_USAGE", exitCode: 2 });
}

function csv(value, allowed, flag) {
  const values = value.split(",");
  if (!values.length || values.some((entry) => !allowed.includes(entry)) || new Set(values).size !== values.length) {
    throw usageError(`${flag} must contain distinct values from ${allowed.join(", ")}.`);
  }
  return values;
}

export function parseSetupArguments(argv) {
  const result = {
    command: "doctor",
    components: [...DEFAULT_COMPONENTS],
    probes: [],
    json: false,
    yes: false,
    dryRun: false,
    help: false,
  };
  const seen = new Set();
  let index = 0;
  if (argv[0] && !argv[0].startsWith("-")) {
    if (!["doctor", "plan", "apply"].includes(argv[0])) throw usageError(`Unknown setup command: ${argv[0]}`);
    result.command = argv[index++];
  }
  const originalCommand = result.command;
  for (; index < argv.length; index++) {
    const flag = argv[index] === "-h" ? "--help" : argv[index];
    if (seen.has(flag)) throw usageError(`Duplicate setup option: ${flag}`);
    seen.add(flag);
    if (["--root", "--components", "--probes"].includes(flag)) {
      const value = argv[++index];
      if (!value || value.startsWith("--")) throw usageError(`Missing value for ${flag}.`);
      if (flag === "--root") {
        if (!path.isAbsolute(value)) throw usageError("--root must be an absolute dependency root.");
        result.root = path.resolve(value);
      } else if (flag === "--components") result.components = csv(value, DOCTOR_GROUPS, flag);
      else result.probes = csv(value, PROBES, flag);
    } else if (flag === "--json") result.json = true;
    else if (flag === "--build-from-source") result.buildFromSource = true;
    else if (flag === "--yes") result.yes = true;
    else if (flag === "--dry-run") result.dryRun = true;
    else if (["--help", "-h"].includes(flag)) result.help = true;
    else throw usageError(`Unknown setup option: ${flag}`);
  }
  if (result.dryRun) result.command = "plan";
  if (result.command !== "doctor" && result.components.some((entry) => !GROUPS.includes(entry)))
    throw usageError("--components desktop is only supported by doctor.");
  if (result.probes.length && result.command !== "doctor")
    throw usageError("--probes is only supported by doctor, never plan or dry-run.");
  if (result.buildFromSource && (result.command === "doctor" || !result.components.includes("build")))
    throw usageError("--build-from-source requires plan or apply with the build component.");
  if (result.yes && originalCommand !== "apply") throw usageError("--yes is only supported by apply.");
  return result;
}

export function defaultSetupRoot(environment = process.env, platform = process.platform) {
  const configured = environment.GB_STUDIO_SETUP_ROOT;
  if (configured) {
    if (!path.isAbsolute(configured)) throw usageError("GB_STUDIO_SETUP_ROOT must be absolute.");
    return path.resolve(configured);
  }
  const parent = defaultDataRoot(environment, platform);
  if (!parent || !path.isAbsolute(parent))
    throw usageError("A per-user data directory is unavailable; supply --root with an absolute owned directory.");
  return path.join(parent, "modretro-chromatic");
}

async function jsonFile(filename) {
  const metadata = await lstatIfPresent(filename);
  if (!metadata) return undefined;
  if (!metadata.isFile() || metadata.isSymbolicLink() || metadata.size > MAX_JSON_BYTES)
    throw new Error(`Expected a bounded regular JSON file: ${filename}`);
  const value = JSON.parse(await readFile(filename, "utf8"));
  if (!value || Array.isArray(value) || typeof value !== "object")
    throw new Error(`Expected a JSON object: ${filename}`);
  return value;
}

async function noLinks(candidate) {
  const absolute = path.resolve(candidate);
  let current = path.parse(absolute).root;
  for (const part of absolute.slice(current.length).split(path.sep).filter(Boolean)) {
    current = path.join(current, part);
    const metadata = await lstatIfPresent(current);
    if (!metadata) break;
    if (metadata.isSymbolicLink())
      throw new Error(`Setup paths must not traverse symbolic links or junctions: ${current}`);
  }
}

function toolchainBindingIssue(root, boundToolchainRoot) {
  if (boundToolchainRoot && boundToolchainRoot !== path.join(root, "toolchain"))
    return "This session uses a separately configured toolchain. Keep that binding; do not install into a different root or recreate the plugin.";
  return undefined;
}

export async function validateSetupRoot(root, packageRoot = PACKAGE_ROOT, boundToolchainRoot) {
  if (!path.isAbsolute(root) || path.dirname(root) === root)
    throw new Error("Select a dedicated absolute dependency directory, not a filesystem root.");
  const requested = path.resolve(root);
  await noLinks(requested);
  let ancestor = requested;
  const missingParts = [];
  while (!(await lstatIfPresent(ancestor))) {
    missingParts.unshift(path.basename(ancestor));
    ancestor = path.dirname(ancestor);
  }
  const selected = path.join(await realpath(ancestor), ...missingParts);
  const source = await realpath(packageRoot);
  if (
    isPathWithin(source, selected) ||
    isPathWithin(selected, source) ||
    /[/\\]\.(?:codex|agents)[/\\]plugins[/\\]cache(?:[/\\]|$)/iu.test(selected)
  ) {
    throw new Error(
      "Dependencies must stay outside the plugin source and immutable cache; select a separate owned --root.",
    );
  }
  await noLinks(selected);
  const metadata = await lstatIfPresent(selected);
  if (metadata && !metadata.isDirectory()) throw new Error(`The setup root is not a directory: ${selected}`);
  const marker = await jsonFile(path.join(selected, MARKER));
  if (marker && (marker.schemaVersion !== 1 || marker.owner !== OWNER))
    throw new Error("This dependency root belongs to another installer.");
  if (metadata && !marker && (await readdir(selected)).length) {
    throw new Error(
      "Refusing a nonempty unowned dependency root. Use a new empty --root; existing toolchains are not adopted or replaced.",
    );
  }
  const bindingIssue = toolchainBindingIssue(selected, boundToolchainRoot);
  if (bindingIssue) throw Object.assign(new Error(bindingIssue), { code: "SETUP_PREFLIGHT" });
  return { root: selected, owned: Boolean(marker), exists: Boolean(metadata) };
}

async function atomicJson(filename, value) {
  await noLinks(path.dirname(filename));
  const previous = await lstatIfPresent(filename);
  if (previous && (!previous.isFile() || previous.isSymbolicLink()))
    throw new Error(`Refusing a redirected setup record: ${filename}`);
  const temporary = `${filename}.partial-${randomUUID()}`;
  await writeFile(temporary, `${JSON.stringify(value, null, 2)}\n`, { flag: "wx", mode: 0o600 });
  await rename(temporary, filename);
}

// Only a matching, owned, ready receipt is a rollback point. The backup name is derived
// from the active intent, never a path supplied by the journal. Replaying is idempotent
// if the process was interrupted between either rename and the receipt commit.
async function restoreCompiler(root, receiptPath, target, current) {
  const prior = current?.previous;
  if (!prior) return current;
  if (
    current.owner !== OWNER ||
    current.id !== "cli" ||
    current.destination !== target ||
    current.ownedDestination !== true ||
    !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/u.test(current.runId) ||
    prior.owner !== OWNER ||
    prior.id !== "cli" ||
    prior.destination !== target ||
    prior.ownedDestination !== true ||
    prior.status !== "ready" ||
    prior.previous ||
    current.status === "ready"
  )
    throw new Error("Invalid compiler rollback record.");
  const preserved = path.join(root, "quarantine", "cli-" + current.runId);
  const failed = path.join(root, "quarantine", "failed-cli-" + current.runId);
  await noLinks(preserved);
  await noLinks(target);
  if (await lstatIfPresent(preserved)) {
    if (await lstatIfPresent(target)) {
      if (await lstatIfPresent(failed)) throw new Error("Compiler recovery destination occupied.");
      await rename(target, failed);
    }
    await rename(preserved, target);
  }
  if (!(await lstatIfPresent(target))) throw new Error("Previous compiler missing during recovery.");
  await atomicJson(receiptPath, prior);
  return prior;
}

async function ownRoot(root, packageRoot, boundToolchainRoot) {
  let validation = await validateSetupRoot(root, packageRoot, boundToolchainRoot);
  if (!validation.exists) {
    await mkdir(validation.root, { recursive: true, mode: 0o700 });
    validation = await validateSetupRoot(root, packageRoot, boundToolchainRoot);
  }
  await noLinks(validation.root);
  if (!validation.owned)
    await writeFile(path.join(validation.root, MARKER), `${JSON.stringify({ schemaVersion: 1, owner: OWNER })}\n`, {
      flag: "wx",
      mode: 0o600,
    });
  return validation.root;
}

export async function acquireSetupLock(root, runId = randomUUID()) {
  const directory = path.join(root, ".setup-lock");
  try {
    await mkdir(directory, { mode: 0o700 });
  } catch (error) {
    if (error.code !== "EEXIST") throw error;
    const owner = await jsonFile(path.join(directory, "owner.json"));
    throw Object.assign(
      new Error(
        `Another setup owns ${directory}. Do not delete a live lock. If its recorded process has ended, preserve/move this lock directory before retrying.`,
      ),
      { code: "SETUP_LOCKED", lockOwner: owner ?? null, lockPath: directory },
    );
  }
  const owner = {
    schemaVersion: 1,
    owner: OWNER,
    pid: process.pid,
    startedAt: new Date().toISOString(),
    runId,
    phase: "dependencies",
  };
  try {
    await writeFile(path.join(directory, "owner.json"), `${JSON.stringify(owner)}\n`, { flag: "wx", mode: 0o600 });
  } catch (error) {
    await rmdir(directory).catch(() => {});
    throw error;
  }
  return async () => {
    const actual = await jsonFile(path.join(directory, "owner.json"));
    const entries = await readdir(directory);
    if (actual?.runId !== runId || actual?.pid !== process.pid || entries.length !== 1 || entries[0] !== "owner.json")
      throw new Error("Setup lock changed; it was preserved instead of removing another owner's state.");
    await unlink(path.join(directory, "owner.json"));
    await rmdir(directory);
  };
}

function componentOrder(groups) {
  const result = [];
  if (groups.includes("build")) result.push("gbdk", "cli");
  if (groups.includes("emulator")) result.push("uv", "emulator");
  return result;
}

function tasksFor(groups) {
  return [
    groups.includes("runtime") && "authoring",
    groups.includes("build") && "projectBuild",
    groups.includes("emulator") && "play",
    groups.includes("desktop") && "desktop",
  ].filter(Boolean);
}

function componentIds(id) {
  return id === "emulator" ? ["python", "pyboy", "pillow"] : [id];
}
function metadataReady(report, id) {
  return componentIds(id).every((name) =>
    report.components.some((entry) => entry.id === name && entry.status === "ready"),
  );
}

function destinations(root, platform, arch) {
  const toolchain = path.join(root, "toolchain", ".local");
  const target = `${platform}-${arch}`;
  return {
    gbdk: path.join(toolchain, "gbdk"),
    cli: path.join(toolchain, "vendor", "gb-studio"),
    uv: path.join(root, "uv", target),
    emulator: path.join(toolchain, "pyboy-venv"),
  };
}

function sourcesFor(id, target, buildFromSource, brokerPython) {
  if (id === "gbdk") return [GBDK_RELEASES[target]].filter(Boolean);
  if (id === "cli") {
    const bundled = bundledCompiler(target, buildFromSource);
    return bundled ? bundled.downloads : Object.values(SOURCE_RELEASES);
  }
  if (id === "uv") return [UV_RELEASES[target]].filter(Boolean);
  return [
    ...(brokerPython ? [{ source: "Hermes CPython", version: "3.13 or 3.14" }] : []),
    { source: DEPENDENCY_CATALOG.python.source, version: DEPENDENCY_CATALOG.python.installVersion },
    {
      source: "https://pypi.org/simple",
      packages: [
        `pyboy==${DEPENDENCY_CATALOG.pyboy.installVersion}`,
        `pillow==${DEPENDENCY_CATALOG.pillow.installVersion}`,
      ],
    },
  ];
}

export async function planSetup(options = {}) {
  const platform = options.platform ?? process.platform;
  const arch = options.arch ?? process.arch;
  const environment = options.environment ?? process.env;
  let root = path.resolve(options.root ?? defaultSetupRoot(environment, platform));
  const packageRoot = options.packageRoot ?? PACKAGE_ROOT;
  const groups = (options.components ?? DEFAULT_COMPONENTS).filter((entry) => entry !== "runtime");
  if (groups.some((entry) => !GROUPS.includes(entry)) || new Set(groups).size !== groups.length)
    throw usageError("Invalid setup components.");
  if (!groups.length) throw usageError("Choose build or emulator: the runtime needs no setup.");
  let rootIssue;
  let bindingIssue;
  try {
    root = (await validateSetupRoot(root, packageRoot)).root;
    bindingIssue = toolchainBindingIssue(root, options.boundToolchainRoot);
  } catch (error) {
    rootIssue = error.message;
  }
  let lock;
  if (!rootIssue && (await lstatIfPresent(path.join(root, ".setup-lock")))) {
    await noLinks(path.join(root, ".setup-lock"));
    lock = {
      path: path.join(root, ".setup-lock"),
      owner: (await jsonFile(path.join(root, ".setup-lock", "owner.json"))) ?? null,
      automaticRecovery: false,
    };
    rootIssue = "An installer lock exists. Inspect its recorded owner; do not retry or remove a live lock.";
  }
  const { detectDependencies } = await import("./dependency-doctor.mjs");
  const report = await (options.detect ?? detectDependencies)({
    packageRoot,
    setupRoot: root,
    runtimeRoot: packageRoot,
    toolchainRoot: path.join(root, "toolchain"),
    pythonPath: path.join(root, "toolchain", ".local", "pyboy-venv", "bin", "python"),
    environment,
    platform,
    arch,
    requestedTasks: tasksFor(groups),
  });
  const target = `${platform}-${arch}`;
  const targets = destinations(root, platform, arch);
  const supported = SUPPORTED_SETUP_PLATFORMS.includes(target);
  const brokerPython = options.environment?.HERMRETRO_BROKER_PYTHON;
  const components = componentOrder(groups).map((id) => {
    const ready = id === "uv" && metadataReady(report, "emulator") ? true : metadataReady(report, id);
    return {
      id,
      action:
        id === "cli" && options.buildFromSource
          ? "rebuild-from-source"
          : ready
            ? "reuse-after-check"
            : "install-or-repair",
      destination: targets[id],
      version:
        id === "emulator"
          ? `${brokerPython ? "Hermes CPython 3.13/3.14 or " : ""}Python ${DEPENDENCY_CATALOG.python.installVersion}; PyBoy ${DEPENDENCY_CATALOG.pyboy.installVersion}; Pillow ${DEPENDENCY_CATALOG.pillow.installVersion}`
          : DEPENDENCY_CATALOG[id].installVersion,
      sources: sourcesFor(id, target, options.buildFromSource, brokerPython),
    };
  });
  return {
    schemaVersion: 1,
    mode: "plan",
    passive: true,
    platform: target,
    supported,
    root,
    roots: report.roots,
    components,
    requestedComponents: [...groups],
    report,
    canApply: supported && !rootIssue && !bindingIssue,
    ...(rootIssue ? { rootIssue } : {}),
    ...(bindingIssue ? { bindingIssue } : {}),
    ...(lock ? { lock } : {}),
    writes: [
      "Only the selected owned dependency root: downloads, caches, staging, component receipts and toolchain. The installed plugin is unchanged.",
    ],
    consentRequired: true,
    activation: "not-selected",
    nextSteps: [
      rootIssue ||
        bindingIssue ||
        (!supported
          ? "This platform has no packaged installer; no changes will be attempted."
          : "Review versions, sources and destinations, then run apply with --yes for these components."),
      "Doctor metadata checks do not execute a compiler or import emulator packages. Explicit apply verifies tools and may download/build dependencies.",
      "PATH/profile edits, desktop launch and access changes are separate actions.",
    ],
  };
}

async function hashFile(filename) {
  const metadata = await lstat(filename);
  if (!metadata.isFile() && !metadata.isSymbolicLink())
    throw new Error(`Expected a regular component file: ${filename}`);
  const hash = createHash("sha256");
  let size = 0;
  for await (const chunk of createReadStream(filename)) {
    size += chunk.length;
    if (size > 512 * 1024 * 1024) throw new Error("Component identity file is oversized.");
    hash.update(chunk);
  }
  return hash.digest("hex");
}

function primaryFile(id, destination) {
  return path.join(
    destination,
    ...(id === "cli"
      ? ["out", "cli", "gb-studio-cli.js"]
      : id === "gbdk"
        ? ["bin", "lcc"]
        : id === "emulator"
          ? ["bin", "python"]
          : ["uv"]),
  );
}

// Chromatic 1.0.35 leaves an existing installation alone if its reuse check could not even launch.
function assertReusableProbe(checked) {
  assertProbeCleanup(checked);
  const blocked = checked.probeResults?.find((result) => result.status === "fail" && result.executed === false);
  if (blocked) {
    const failure = new Error(
      `Dependency check could not start: ${blocked.error ?? blocked.name}. Existing tools were left in place.`,
    );
    failure.code = "PROBE_NOT_STARTED";
    throw failure;
  }
}

/** Probe failures may be returned reports, not thrown subprocess errors. */
function assertProbeCleanup(checked) {
  const unconfirmed = (checked.probeResults ?? []).filter((result) => result.exitObserved === false);
  if (!unconfirmed.length) return;
  const first = unconfirmed[0];
  throw Object.assign(
    new Error(
      "A dependency probe did not confirm owned subprocess cleanup. Do not repair or retry until process-tree exit is confirmed.",
    ),
    {
      code: "PROBE_CLEANUP_UNCONFIRMED",
      details: {
        exitObserved: false,
        ...(typeof first.leaderExitObserved === "boolean" ? { leaderExitObserved: first.leaderExitObserved } : {}),
        ...(Number.isSafeInteger(first.pid) ? { pid: first.pid } : {}),
        cleanupErrors: unconfirmed.flatMap((result) => result.cleanupErrors ?? []),
        stdout: unconfirmed.map((result) => result.output ?? "").join("\n"),
        stderr: unconfirmed.map((result) => result.error ?? "").join("\n"),
      },
    },
  );
}

function serializedError(error) {
  let execution;
  const recovery = {};
  let current = error;
  for (let depth = 0; current && depth < 5; depth++, current = current.cause) {
    const details = current.details;
    if (details && typeof details === "object") {
      // Download and storage recovery is independent of subprocess cleanup: bounded diagnostics, never arbitrary error data.
      for (const name of ["source", "path", "partialPath", "cachePath", "expected", "actual"]) {
        if (recovery[name] === undefined && typeof details[name] === "string")
          recovery[name] = details[name].slice(0, 4096);
      }
      for (const name of ["attempt", "timeoutMs"]) {
        if (recovery[name] === undefined && Number.isSafeInteger(details[name])) recovery[name] = details[name];
      }
      for (const name of ["quarantineConfirmed", "retryStopped", "transient"]) {
        if (recovery[name] === undefined && typeof details[name] === "boolean") recovery[name] = details[name];
      }
      if (
        recovery.quarantineError === undefined &&
        details.quarantineError &&
        typeof details.quarantineError === "object"
      ) {
        recovery.quarantineError = {
          code: String(details.quarantineError.code ?? "UNKNOWN").slice(0, 128),
          message: String(details.quarantineError.message ?? "Quarantine failed").slice(0, 1024),
        };
      }
      for (const name of ["quarantined", "cleanupErrors"]) {
        if (recovery[name] === undefined && Array.isArray(details[name]) && typeof details.exitObserved !== "boolean") {
          recovery[name] = details[name].slice(0, 8).map((entry) => String(entry).slice(0, 1024));
        }
      }
    }
    if (details && typeof details.exitObserved === "boolean") {
      execution = {
        exitObserved: details.exitObserved,
        ...(typeof details.leaderExitObserved === "boolean" ? { leaderExitObserved: details.leaderExitObserved } : {}),
        pid: details.pid,
        exitCode: details.exitCode,
        cleanupErrors: Array.isArray(details.cleanupErrors)
          ? details.cleanupErrors.slice(0, 8).map((entry) => String(entry).slice(0, 1024))
          : [],
        stdoutTail: String(details.stdout ?? "").slice(-8192),
        stderrTail: String(details.stderr ?? "").slice(-8192),
      };
      break;
    }
  }
  return {
    message: String(error?.message ?? error).slice(0, 8192),
    ...(error?.code ? { code: error.code } : {}),
    ...(error?.phase ? { phase: error.phase } : {}),
    ...(Object.keys(recovery).length ? { details: recovery } : {}),
    ...(execution ? { execution } : {}),
  };
}

export async function applySetup(options = {}) {
  if (options.yes !== true)
    throw usageError("No changes made. Review plan, then explicitly authorize downloads and changes with apply --yes.");
  if (options.dryRun) return planSetup(options);
  const plan = await planSetup(options);
  if (!plan.canApply)
    throw Object.assign(new Error(plan.rootIssue ?? plan.bindingIssue ?? "Unsupported setup platform."), {
      code: "SETUP_PREFLIGHT",
      plan,
    });
  if (Number(process.versions.node.split(".")[0]) < 22) throw new Error("Use Node.js 22 or newer.");
  const packageRoot = options.packageRoot ?? PACKAGE_ROOT;
  const platform = options.platform ?? process.platform;
  const arch = options.arch ?? process.arch;
  if (platform !== process.platform || arch !== process.arch) {
    if (!options.installComponent)
      throw new Error(
        "Cross-platform installation is unsupported; platform overrides are for isolated fixture adapters only.",
      );
  }
  const root = await ownRoot(plan.root, packageRoot, options.boundToolchainRoot);
  const runId = randomUUID();
  const release = await acquireSetupLock(root, runId);
  const operation = options.environment?.HERMRETRO_INSTALL_OPERATION;
  const run = {
    ...(typeof operation === "string" && /^[a-f0-9]{16}$/u.test(operation) ? { operation } : {}),
    schemaVersion: 1,
    owner: OWNER,
    runId,
    platform: plan.platform,
    startedAt: new Date().toISOString(),
    status: "running",
    root,
    activityVersion: 1,
    selectedComponents: plan.requestedComponents,
    components: [],
    activation: "not-selected",
  };
  const onProgress = options.onProgress ?? (() => {});
  const signal = options.signal;
  const receiptRoot = path.join(root, "receipts");
  const targets = destinations(root, platform, arch);
  const cancelled = () => signal?.aborted;
  try {
    for (const directory of [
      receiptRoot,
      path.join(root, "runs"),
      path.join(root, "staging"),
      path.join(root, "quarantine"),
      path.join(root, "toolchain", ".local"),
    ]) {
      await noLinks(directory);
      await mkdir(directory, { recursive: true, mode: 0o700 });
    }
    const { detectDependencies, probeDependencies } = await import("./dependency-doctor.mjs");
    const detect = options.detect ?? detectDependencies;
    const probe = options.probe ?? probeDependencies;
    const reportOptions = {
      packageRoot,
      setupRoot: root,
      runtimeRoot: packageRoot,
      toolchainRoot: path.join(root, "toolchain"),
      pythonPath: primaryFile("emulator", targets.emulator),
      environment: options.environment ?? process.env,
      platform,
      arch,
      requestedTasks: tasksFor(plan.requestedComponents),
    };
    const detectScope = (id) =>
      id === "cli" ? ["node", "cli"] : id === "emulator" ? ["python", "pyboy", "pillow"] : [id];
    let baselineReport;
    const lockedReport = () => (baselineReport ??= detect(reportOptions));
    let anyMutated = false;
    const order = plan.components.map(({ id }) => id);
    let writing = Promise.resolve();
    const persist = () => {
      run.components.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
      const snapshot = structuredClone(run);
      writing = writing.then(async () => {
        await atomicJson(path.join(root, "runs", `${runId}.json`), snapshot);
        await atomicJson(path.join(root, "last-run.json"), snapshot);
      });
      return writing;
    };
    await persist();
    // Only initialize shared configuration if a component actually needs installation.
    let environment;
    async function reusable(id, prior) {
      if (prior && (prior.owner !== OWNER || prior.id !== id || prior.destination !== targets[id])) return false;
      if (["installing", "prepared", "failed", "blocked", "cancelled"].includes(prior?.status)) return false;
      if (!prior?.primarySha256) return true;
      return hashFile(primaryFile(id, targets[id])).then(
        (hash) => hash === prior.primarySha256,
        () => false,
      );
    }
    let wheels;
    const stopWheels = new AbortController();
    async function playChain() {
      try {
        await installChain(["uv", "emulator"]);
      } finally {
        stopWheels.abort();
        await wheels;
      }
    }
    async function installChain(ids, waitForGbdk) {
      let emulatorCheck;
      for (const component of plan.components.filter(({ id }) => ids.includes(id))) {
        const id = component.id;
        if (cancelled() || run.unsafeToRetry) {
          run.components.push({
            id,
            status: "not-run",
            reason: run.unsafeToRetry ? "Owned process exit is unconfirmed" : "cancelled",
          });
          continue;
        }
        const prerequisite = id === "cli" ? "gbdk" : id === "emulator" ? "uv" : undefined;
        if (
          prerequisite &&
          run.components.some(
            (item) => item.id === prerequisite && ["failed", "blocked", "cancelled"].includes(item.status),
          )
        ) {
          run.components.push({ id, status: "blocked", reason: `${prerequisite} did not become ready` });
          await persist();
          continue;
        }
        const entry = { id, destination: targets[id], startedAt: new Date().toISOString(), status: "checking" };
        run.components.push(entry);
        onProgress({ phase: id, message: `Checking ${id}` });
        const receiptPath = path.join(receiptRoot, `${id}.json`);
        let prior, createdPartial;
        try {
          await noLinks(targets[id]);
          prior = await jsonFile(receiptPath);
          const originalPrior = prior;
          if (id === "cli") prior = await restoreCompiler(root, receiptPath, targets.cli, prior);
          const restoredCli = prior !== originalPrior;
          if (restoredCli) anyMutated = true;
          // Rosetta installs used the same receipt name for a different uv directory.
          // Preserve that record under the setup lock. It grants no rights over native uv.
          if (
            id === "uv" &&
            plan.platform === "darwin-arm64" &&
            prior?.schemaVersion === 1 &&
            prior.owner === OWNER &&
            prior.id === id &&
            prior.ownedDestination === true &&
            prior.destination === path.join(root, "uv", "darwin-x64")
          ) {
            await rename(receiptPath, path.join(root, "quarantine", `uv-receipt-${runId}.json`));
            prior = undefined;
            anyMutated = true;
          }
          if (prior && (prior.owner !== OWNER || prior.id !== id || prior.destination !== targets[id]))
            throw new Error(`Invalid ${id} ownership receipt; it was not replaced.`);
          let report = restoredCli
            ? await detect({ ...reportOptions, onlyComponents: detectScope(id) })
            : await lockedReport();
          if (waitForGbdk && (prior || metadataReady(report, "cli") || (await lstatIfPresent(targets.cli)))) {
            await waitForGbdk();
            report = await detect({ ...reportOptions, onlyComponents: detectScope(id) });
          }
          // A healthy existing emulator needs no installer-only uv installation.
          if (
            id === "uv" &&
            metadataReady(report, "emulator") &&
            (await reusable("emulator", await jsonFile(path.join(receiptRoot, "emulator.json"))))
          ) {
            const checked = await probe(report, { probes: ["emulator-import"], signal });
            entry.probes = checked.probeResults;
            assertReusableProbe(checked);
            if (checked.probesPassed) {
              emulatorCheck = checked;
              Object.assign(entry, { status: "not-needed", reason: "Existing emulator import check passed" });
              await persist();
              continue;
            }
          }
          let ready = metadataReady(report, id) && !(id === "cli" && options.buildFromSource);
          // A receipt left by an install that did not finish names no component to reuse: what detection found may be
          // another copy (a desktop application's CLI), or the one that install was replacing.
          if (ready) ready = await reusable(id, prior);
          const namedProbe =
            id === "cli"
              ? "cli-version"
              : id === "gbdk"
                ? "gbdk-version"
                : id === "emulator"
                  ? "emulator-import"
                  : undefined;
          if (ready && namedProbe) {
            // No emulator writes between the uv decision and this receipt and primary-file check.
            const checked =
              id === "emulator" && emulatorCheck
                ? emulatorCheck
                : await probe(report, { probes: [namedProbe], signal });
            entry.probes = checked.probeResults;
            assertReusableProbe(checked);
            ready = checked.probesPassed === true;
          }
          if (ready) {
            if (id === "cli" && !options.installComponent) {
              const cli = report.components.find((component) => component.id === "cli");
              await ensurePlayerRuntime(cli.path, { setupRoot: root, signal, onProgress });
            }
            Object.assign(entry, {
              status: "reused",
              evidence: namedProbe ? "metadata-and-explicit-probe" : "compatible-metadata-and-receipt",
            });
            await persist();
            continue;
          }
          if (cancelled())
            throw Object.assign(new Error("Setup cancelled before installation."), { code: "ABORT_ERR" });
          anyMutated = true;
          const occupied = await lstatIfPresent(targets[id]);
          if (occupied && !prior?.ownedDestination)
            throw new Error(
              `Refusing to repair an unowned occupied component: ${targets[id]}. Preserve it and select a new root.`,
            );
          // The previous component keeps working until its replacement is prepared and verified in staging; only the
          // emulator, which is prepared in its final place, is moved aside first.
          const preservePrevious = async () => {
            if (!(await lstatIfPresent(targets[id]))) return;
            const quarantine = path.join(root, "quarantine", `${id}-${runId}`);
            await rename(targets[id], quarantine);
            entry.preservedPrevious = quarantine;
          };
          if (occupied && id === "emulator") await preservePrevious();
          const stageRoot = path.join(root, "staging", `${id}-${runId}`);
          await mkdir(stageRoot, { mode: 0o700 });
          const intent = {
            schemaVersion: 1,
            owner: OWNER,
            id,
            destination: targets[id],
            stageRoot,
            runId,
            ownedDestination: true,
            status: "installing",
          };
          if (id === "cli" && occupied && prior?.status === "ready") intent.previous = prior;
          await atomicJson(receiptPath, intent);
          Object.assign(entry, { status: "installing", stageRoot });
          // Persist the attempt before touching any prefix, including retries that are later paused.
          if (id === "uv" || id === "gbdk") entry.archiveSha256 = component.sources[0].sha256;
          await persist();
          onProgress({ phase: id, message: `Preparing ${id} in the selected dependency root` });
          let verifiedHost;
          async function verifyPrepared(prepared) {
            checkSetupAbort(signal);
            await atomicJson(receiptPath, {
              ...intent,
              status: "prepared",
              version: prepared.version,
              provenance: prepared.provenance,
            });
            entry.activity = { stage: "verifying" };
            await persist();
            report = await detect({ ...reportOptions, onlyComponents: detectScope(id) });
            if (!metadataReady(report, id))
              throw Object.assign(
                new Error(`Prepared ${id} did not pass shared metadata detection; its partial outcome is retained.`),
                { code: "COMPONENT_PROBE_FAILED" },
              );
            if (namedProbe) {
              const checked = await probe(report, { probes: [namedProbe], signal });
              entry.probes = checked.probeResults;
              assertProbeCleanup(checked);
              if (!checked.probesPassed)
                throw Object.assign(new Error(`Prepared ${id} failed its explicit ${namedProbe} probe.`), {
                  code: "COMPONENT_PROBE_FAILED",
                });
            }
            const digest = hashFile(primaryFile(id, targets[id]));
            return prepared.provenance?.interpreter ? digest.catch(pythonAccessError) : digest;
          }
          const context = {
            waitForGbdk,
            io: options.componentIO,
            async verifyHost(prepared) {
              verifiedHost = await verifyPrepared(prepared);
            },
            async onHostFallback(failure) {
              entry.hostFallback = failure;
              await atomicJson(receiptPath, intent);
              await persist();
            },
            packageRoot,
            buildFromSource: options.buildFromSource,
            setupRoot: root,
            toolchainRoot: path.join(root, "toolchain"),
            nodeExecutable: process.execPath,
            stageRoot,
            finalPath: targets[id],
            environment: options.environment ?? process.env,
            brokerPython: options.environment?.HERMRETRO_BROKER_PYTHON,
            platform,
            arch,
            signal,
            onPartialCreated(info) {
              createdPartial = info;
            },
            onProgress(event) {
              onProgress(event);
              if (entry.status !== "installing") return;
              if (event.phase === "download-complete") entry.archiveBytes = (entry.archiveBytes ?? 0) + event.bytes;
              const { phase, bytes, total, rate } = event;
              const stage = {
                "extract-start": "extracting",
                "component-prepare": "preparing",
                downloading: "downloading",
                retrying: "retrying",
                verifying: "verifying",
                python: "python",
                packages: "packages",
              }[phase];
              if (!stage) return;
              entry.activity =
                stage === "downloading" ? { stage, bytes, total, rate, sampledAt: Date.now() } : { stage };
              // The next awaited component write also observes any queued write failure.
              void persist().catch(() => {});
            },
          };
          let prepared;
          if (options.installComponent) prepared = await options.installComponent(id, context);
          else {
            const { installComponent } = await import("./setup-components.mjs");
            const { setupEnvironment } = await import("./setup-io.mjs");
            environment ??= setupEnvironment(context);
            const shared = await environment;
            if (id === "uv" || id === "emulator") {
              // The broker's minor version is only a download hint. The private interpreter is probed before use.
              const minor = options.environment?.HERMRETRO_BROKER_PYTHON_MINOR;
              if (context.brokerPython && minor && !wheels) {
                const stop = signal ? AbortSignal.any([signal, stopWheels.signal]) : stopWheels.signal;
                wheels = prefetchWheels({ ...context, signal: stop }, minor).catch(() => undefined);
              }
              if (id === "emulator") context.wheels = wheels;
            }
            prepared = await installComponent(id, context, shared);
          }
          if (cancelled())
            throw Object.assign(
              new Error("Setup cancelled after component preparation; retained staging is recorded."),
              {
                code: "ABORT_ERR",
              },
            );
          if (!prepared || typeof prepared.preparedPath !== "string" || !isPathWithin(root, prepared.preparedPath))
            throw new Error("Installer returned a path outside its owned dependency root.");
          if (prepared.promotion === "already-final") {
            if (prepared.preparedPath !== targets[id] || id !== "emulator")
              throw new Error("Unexpected non-relocatable component result.");
          } else {
            if (!isPathWithin(stageRoot, prepared.preparedPath))
              throw new Error("Prepared component must belong to this operation's staging directory.");
            await noLinks(path.dirname(targets[id]));
            await mkdir(path.dirname(targets[id]), { recursive: true, mode: 0o700 });
            if (occupied) await preservePrevious();
            if (await lstatIfPresent(targets[id]))
              throw new Error("Component destination appeared during setup; it was preserved.");
            await rename(prepared.preparedPath, targets[id]);
          }
          const primarySha256 = verifiedHost ?? (await verifyPrepared(prepared));
          checkSetupAbort(signal);
          delete intent.previous;
          const receipt = {
            ...intent,
            status: "ready",
            completedAt: new Date().toISOString(),
            version: prepared.version,
            primarySha256,
            provenance: prepared.provenance,
          };
          await atomicJson(receiptPath, receipt);
          Object.assign(entry, {
            status: "prepared",
            version: prepared.version,
            primarySha256,
            completedAt: receipt.completedAt,
            provenance: prepared.provenance,
          });
          await persist();
        } catch (error) {
          Object.assign(entry, {
            status:
              cancelled() || error.code === "ABORT_ERR"
                ? "cancelled"
                : error.code === "GBDK_NOT_READY"
                  ? "blocked"
                  : "failed",
            error: serializedError(error),
            completedAt: new Date().toISOString(),
          });
          if (entry.status === "failed" && createdPartial && entry.archiveSha256) {
            entry.failedPartial = await failedPartial(root, entry.archiveSha256, createdPartial).catch(() => undefined);
          }
          if (entry.error.execution?.exitObserved === false) run.unsafeToRetry = true;
          const current = await jsonFile(receiptPath).catch(() => undefined);
          if (id === "cli" && current?.runId === runId && current.previous && !run.unsafeToRetry) {
            await restoreCompiler(root, receiptPath, targets.cli, current);
          } else if (current?.runId === runId && current.status !== "ready")
            await atomicJson(receiptPath, { ...current, status: entry.status, error: entry.error });
          await persist();
        }
      }
    }
    // A fresh compiler can be assembled while GBDK downloads. The CLI owns its
    // normal stage and receipt, but attachment waits for the committed GBDK probe.
    const parallelBuild =
      !options.installComponent &&
      bundledCompiler(plan.platform, options.buildFromSource) &&
      plan.components.some((c) => c.id === "cli" && c.action === "install-or-repair") &&
      !(await lstatIfPresent(targets.cli)) &&
      !(await lstatIfPresent(path.join(receiptRoot, "cli.json")));
    const build = installChain(parallelBuild ? ["gbdk"] : ["gbdk", "cli"]);
    const chains = [build, playChain()];
    if (parallelBuild) {
      chains.push(
        installChain(["cli"], async () => {
          await build;
          checkSetupAbort(signal);
          const gbdk = run.components.find((item) => item.id === "gbdk");
          if (run.unsafeToRetry || !["prepared", "reused"].includes(gbdk?.status))
            throw Object.assign(new Error("GBDK did not become ready."), { code: "GBDK_NOT_READY" });
        }),
      );
    }
    // Even a journal failure must drain every sibling before cleanup releases the root.
    const outcomes = await Promise.allSettled(chains);
    for (const outcome of outcomes) if (outcome.status === "rejected") throw outcome.reason;
    run.report = anyMutated || !baselineReport ? await detect(reportOptions) : await baselineReport;
    const errors = run.components.filter((entry) => ["failed", "blocked", "cancelled"].includes(entry.status));
    // A prior probe never overrides a later missing dependency; uv is installer-only, unneeded by a usable emulator.
    const notReady = plan.components
      .filter((entry) => entry.id !== "uv" && !metadataReady(run.report, entry.id))
      .map((entry) => entry.id);
    if (notReady.length)
      run.readinessError = {
        code: "SETUP_INCOMPLETE",
        message: `The final dependency check is not ready for: ${notReady.join(", ")}.`,
        components: notReady,
      };
    run.status = cancelled() ? "cancelled" : errors.length || notReady.length ? "partial" : "complete";
    run.completedAt = new Date().toISOString();
    run.nextSteps =
      run.status === "complete"
        ? [
            "The selected dependency components are prepared.",
            ...(!plan.requestedComponents.includes("build")
              ? [
                  "Game builds and official browser previews were not selected. A new playable game needs build dependencies; add emulator for local stepped play.",
                ]
              : []),
            "Dependencies are ready. Continue the requested build or playtest with the existing installed plugin; do not recreate or reinstall it.",
          ]
        : [
            "Inspect retained component errors and paths; successful components are preserved.",
            "Retry the same explicit apply command after resolving the reported cause. Known-owned partial components are preserved under quarantine before retry.",
            "A stale setup lock is never stolen or used to kill a process. Verify its recorded owner has ended before preserving/moving that lock.",
          ];
    await persist();
    // The journal is authoritative. Housekeeping cannot turn a completed installation into a failure.
    if (!options.buildFromSource) await cleanupSetup(run, targets, jsonFile, signal).catch(() => {});
  } catch (error) {
    run.status = cancelled() ? "cancelled" : "partial";
    run.error = serializedError(error);
    if (run.error.execution?.exitObserved === false) run.unsafeToRetry = true;
    run.completedAt = new Date().toISOString();
    // Root/lock failures may prevent recording. Return the in-memory outcome too.
    await atomicJson(path.join(root, "last-run.json"), run).catch((failure) => {
      run.recordingError = serializedError(failure);
    });
  } finally {
    if (run.unsafeToRetry)
      run.cleanupError = {
        message:
          "An owned process may still be running. Installer lock retained; verify process-tree exit before any retry.",
        lockPath: path.join(root, ".setup-lock"),
      };
    else {
      try {
        await release();
      } catch (error) {
        run.cleanupError = serializedError(error);
      }
    }
  }
  if (run.cleanupError) {
    await atomicJson(path.join(root, "last-run.json"), run).catch((error) => {
      run.recordingError = serializedError(error);
    });
    await atomicJson(path.join(root, "runs", `${runId}.json`), run).catch(() => {});
  }
  return run;
}

export const SETUP_USAGE = `hermretro engine packaged setup (installs dependencies only, never the plugin)
Usage: node setup.mjs [doctor|plan|apply] [--root ABSOLUTE_PATH]
  --components runtime,build,emulator[,desktop]  Default: runtime,build,emulator (desktop: doctor only)
  --probes cli-version,gbdk-version,emulator-import  Doctor only; explicitly executes these checks
  --build-from-source  Rebuild the CLI from pinned sources, even if already installed
  --yes      Required by apply before downloads or changes
  --dry-run  Passive plan; never downloads, installs or probes
  --json     Machine-readable result
  --help     This help
Doctor without --root inspects configured/recorded bindings. Plan/apply target the
owned per-user root; pass the same --root to doctor to inspect that target.
Node bootstrap is a prerequisite; the desktop editor is optional for build/play.
`;

function printResult(result, json) {
  if (json) {
    process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
    return;
  }
  if (result.mode === "plan") {
    process.stdout.write(`Passive setup plan: ${result.platform}\nRoot: ${result.root}\n`);
    for (const item of result.components) {
      process.stdout.write(`[${item.action}] ${item.id} ${item.version ?? ""}\n  ${item.destination}\n`);
      for (const source of item.sources)
        process.stdout.write(
          `  Source: ${source.url ?? source.source}${source.sha256 ? ` (SHA-256 ${source.sha256})` : ""}\n`,
        );
    }
    for (const next of result.nextSteps) process.stdout.write(`${next}\n`);
  } else if (result.components?.some((entry) => "requiredVersion" in entry)) {
    process.stdout.write(`Doctor: ${result.mode}; readiness based on ${result.readinessBasis}\n`);
    for (const entry of result.components)
      process.stdout.write(
        `[${entry.status}] ${entry.id}: required ${entry.requiredVersion}, detected ${entry.detectedVersion ?? "unknown"}\n  ${entry.path ?? "No selected path"}\n`,
      );
    for (const [name, task] of Object.entries(result.tasks))
      process.stdout.write(`${name}: ${task.ready ? "ready by metadata" : "not ready"}\n`);
    if (result.probeResults) process.stdout.write(`Explicit probes: ${JSON.stringify(result.probeResults)}\n`);
    for (const next of result.nextSteps ?? []) process.stdout.write(`${next}\n`);
  } else {
    process.stdout.write(`Setup ${result.status}; activation: ${result.activation}\nRoot: ${result.root}\n`);
    for (const entry of result.components ?? [])
      process.stdout.write(`[${entry.status}] ${entry.id}${entry.error ? `: ${entry.error.message}` : ""}\n`);
    if (result.readinessError) process.stdout.write(`Final readiness: ${result.readinessError.message}\n`);
    if (result.cleanupError) process.stdout.write(`Cleanup failure: ${result.cleanupError.message}\n`);
    for (const next of result.nextSteps ?? []) process.stdout.write(`${next}\n`);
  }
}

export async function runSetup(argv = process.argv.slice(2), options = {}) {
  const selected = parseSetupArguments(argv);
  if (selected.help) return { help: SETUP_USAGE };
  if (selected.command === "plan") return planSetup({ ...options, ...selected });
  if (selected.command === "apply") return applySetup({ ...options, ...selected });
  const { detectDependencies, probeDependencies } = await import("./dependency-doctor.mjs");
  const report = await detectDependencies({
    packageRoot: options.packageRoot ?? PACKAGE_ROOT,
    ...(selected.root ? { setupRoot: selected.root } : {}),
    environment: options.environment ?? process.env,
    requestedTasks: tasksFor(selected.components),
  });
  return selected.probes.length
    ? probeDependencies(report, { probes: selected.probes, signal: options.signal })
    : report;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const controller = new AbortController();
  const cancel = () => controller.abort(new Error("Setup cancelled by the operator."));
  process.once("SIGINT", cancel);
  process.once("SIGTERM", cancel);
  try {
    const result = await runSetup(process.argv.slice(2), {
      signal: controller.signal,
      onProgress: ({ phase, message, label, elapsedMs }) =>
        process.stderr.write(
          `[${phase}] ${message ?? label ?? "Working"}${elapsedMs === undefined ? "" : ` (${Math.round(elapsedMs / 1000)}s)`}\n`,
        ),
    });
    if (result.help) process.stdout.write(result.help);
    else printResult(result, process.argv.includes("--json"));
    if (controller.signal.aborted || result.status === "cancelled") process.exitCode = 130;
    else if (result.status && result.status !== "complete") process.exitCode = 1;
    else if (result.mode === "plan" && !result.canApply) process.exitCode = 1;
    else if (["detect", "probe"].includes(result.mode) && (!result.ready || result.probesPassed === false))
      process.exitCode = 1;
    if (result.cleanupError) process.exitCode = 1;
  } catch (error) {
    if (process.argv.includes("--json"))
      process.stdout.write(
        `${JSON.stringify({ status: "rejected", error: serializedError(error), ...(error.lockOwner ? { lockOwner: error.lockOwner } : {}), ...(error.plan ? { plan: error.plan } : {}) })}\n`,
      );
    else process.stderr.write(`hermretro engine setup: ${error.message}\n`);
    process.exitCode = error.exitCode ?? 1;
  } finally {
    process.off("SIGINT", cancel);
    process.off("SIGTERM", cancel);
  }
}
