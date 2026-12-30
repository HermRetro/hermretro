import { expandInputs } from "./input-sequence.js";
import { strongerGap } from "./play-feedback.js";
import { compileStepWatch, resolveStepScene } from "../debug/step-watch.js";
import { EmulatorError } from "../emulator/emulator-errors.js";
import {
  MAX_EMULATOR_FRAMES,
  MAX_EMULATOR_STEP_INPUTS,
  MAX_EMULATOR_STEP_SAMPLES,
} from "../emulator/emulator-limits.js";
import { stepInputs } from "../emulator/emulator-validation.js";

function expectedVariables(expect, symbols) {
  const names = Object.keys(expect.variables ?? {});
  const limit = symbols.maxStepFields ?? 8;
  if ((!expect.scene && !names.length) || names.length > limit)
    throw new EmulatorError(
      `A route expectation needs ${symbols.scenes ? "a scene or " : ""}1–${limit} named variables.`,
    );
  return names;
}

function combinedBudget(route, monitor) {
  const inputs = route.flatMap(({ inputs }) =>
    inputs.map((input, index) => ({ ...input, sample: index === inputs.length - 1 })),
  );
  if (monitor) {
    const frames = inputs.reduce((sum, item) => sum + item.frames, 0);
    if (inputs.length > MAX_EMULATOR_STEP_INPUTS || frames > MAX_EMULATOR_FRAMES)
      throw new EmulatorError(
        `Route has ${inputs.length}/${MAX_EMULATOR_STEP_INPUTS} inputs and ${frames}/${MAX_EMULATOR_FRAMES} frames. Split across calls. Nothing advanced.`,
      );
  }
  stepInputs({ inputs });
}

async function prepare(emulator, route, debug) {
  const symbols =
    debug || route.some(({ until, expect }) => until || expect) ? await emulator.stepSymbols() : undefined;
  if (debug) {
    if (Object.keys(debug).length !== 1 || !debug.variableNames?.length)
      throw new EmulatorError("Use debug.variableNames for final C values.");
    for (const name of debug.variableNames) symbols.variable(name);
  }
  return route.map(({ until, expect }) => {
    if (expect) symbols.validate?.(expect);
    if (expect?.scene === "changes")
      throw new EmulatorError("Use scene changes with until, or expect an exact scene name.");
    const sceneId = expect?.scene ? resolveStepScene(symbols.scenes, expect.scene).id : undefined;
    const names = expect ? expectedVariables(expect, symbols) : [];
    const addresses = new Set(names.map((name) => symbols.variable(name).address));
    if (addresses.size !== names.length) throw new EmulatorError("Name each expected variable only once.");
    return { sceneId, names, plan: until ? compileStepWatch({ until: [until] }, symbols) : undefined };
  });
}

function mismatch(expect, state, sceneId, names) {
  if (state.error) return state.error;
  if (expect.scene && state.scene?.id !== sceneId)
    return `Expected scene ${expect.scene} (${sceneId}), observed ${state.scene?.name ?? "no scene"} (${state.scene?.id ?? "unknown"}).`;
  if (names.length !== (state.variables?.length ?? 0)) return "Missing or duplicate variable selector.";
  for (const [index, name] of names.entries()) {
    const actual = state.variables[index].value;
    if (actual !== expect.variables[name] && (actual & 65535) !== expect.variables[name])
      return `Expected ${name}=${expect.variables[name]}, observed ${actual}.`;
  }
}

export async function playRoute(
  emulator,
  route,
  signal,
  probes,
  { perStep = false, audioSteps, feedback, debug } = {},
) {
  // V2 files share a total frame budget at load time. Preflight every step
  // and resolve all selectors before committing even the first live input.
  if (perStep) {
    for (const [index, { inputs }] of route.entries()) {
      try {
        stepInputs({ inputs });
      } catch (cause) {
        throw new EmulatorError(`Step ${index}: ${cause.message}. Nothing advanced.`, { cause });
      }
    }
  } else combinedBudget(route, probes?.monitor);
  const plans = await prepare(emulator, route, debug);
  let previous = feedback ? (await emulator.service.observe()).samples.at(-1).sha256 : undefined;
  const steps = [];
  const samples = [];
  let last;
  let gaps;
  const monitor = [];
  let span;
  let offset = 0;
  for (const [index, { inputs, until, expect }] of route.entries()) {
    const { plan, names, sceneId } = plans[index];
    try {
      const observe = feedback || audioSteps?.has(index) ? { ...probes, audioProof: true } : probes;
      last = await emulator.service.playStep({ inputs }, signal, plan?.plan, observe);
      if (last.monitor) {
        monitor.push(last.monitor);
        last = { ...last, monitor };
      }
      gaps = strongerGap(gaps, last.inputGaps);
      if (gaps) last = { ...last, inputGaps: gaps };
    } catch (cause) {
      if (!steps.length) throw cause;
      const error = new EmulatorError(
        `Route interrupted at index ${index}. Do not repeat earlier inputs. ${cause.message}`,
        { cause },
      );
      error.execution = {
        status: "interrupted",
        completedSteps: steps,
        ...(span && { recordingSpan: span }),
        failedStep: cause.execution ?? { status: "unknown" },
      };
      error.cleanup = cause.cleanup;
      throw error;
    }
    const { frame, startFrame, recordingSpan } = last;
    if (index === 0) span = recordingSpan;
    else if (
      span &&
      recordingSpan &&
      span.sessionId === recordingSpan.sessionId &&
      span.branchId === recordingSpan.branchId &&
      span.toActionIndex === recordingSpan.fromActionIndex
    ) {
      const { fromActionIndex, fromFrame, fromPrefixPin } = span;
      span = {
        ...recordingSpan,
        fromActionIndex,
        fromFrame,
        fromPrefixPin,
        emptyInterval: fromActionIndex === recordingSpan.toActionIndex,
      };
    } else span = undefined;
    const step = { index, startFrame, frame, ...(span && { toActionIndex: span.toActionIndex }) };
    if (audioSteps?.has(index)) step.audioProof = last.audioProof;
    if (feedback) {
      const current = last.samples.at(-1).sha256;
      step.changed = current !== previous;
      previous = current;
      step.signalFrames = last.audioProof?.signalFrames ?? null;
      step.measuredFrames = last.audioProof?.frames ?? 0;
    }
    steps.push(step);
    const sample = last.samples.at(-1);
    samples.push({ ...sample, inputIndex: offset + sample.inputIndex });
    offset += inputs.length;
    if (plan) {
      step.stopped = plan.describe(last.watch).stopped;
      if (!step.stopped) step.unmet = until;
    }
    if (step.unmet || expect) {
      const state = await emulator.stepLiveState({
        variableNames: step.unmet && until.variable ? [until.variable] : names,
      });
      step.observed = { scene: state.scene?.name, variables: state.variables };
      if (expect && !step.unmet) step.problem = mismatch(expect, state, sceneId, names);
      if (step.unmet?.variables) {
        const reason = mismatch(expect, state, sceneId, names) ?? "The fields already matched at the start.";
        step.problem = `No new match in ${frame - startFrame} frames. ${reason}`;
      }
      if (step.unmet || step.problem) {
        step.problem ??= "Condition not reached within the frame budget.";
        return combined(last, steps, samples, span, state);
      }
    }
  }
  const result = combined(last, steps, samples, span);
  // A saved route may have been shortened before dispatch. Report only executed assertions.
  if (route.some((step) => step.expect)) result.watchResult.route.asserted = true;
  return result;
}

function combined(last, steps, samples, span, liveState) {
  const startFrame = steps[0].startFrame;
  const advancedFrames = last.frame - startFrame;
  const execution = {
    status: "completed",
    startFrame,
    frame: last.frame,
    advancedFrames,
    steps,
    ...(span && { recordingSpan: span }),
  };
  const { watch: _watch, recordingSpan: _span, ...observation } = last;
  const route = { status: liveState ? "stopped" : "completed", steps };
  return {
    observation: {
      ...observation,
      startFrame,
      advancedFrames,
      samples,
      execution,
      ...(span && { recordingSpan: span }),
    },
    watchResult: { route },
    liveState,
  };
}

// On success the order gives the index and previous endpoint. Keep each replay binding point.
// Stopped routes always carry their original expectations, observations and failure.
export function stepReport(result, detail) {
  if (detail === "full" || result?.route?.status !== "completed") return result;
  const steps = result.route.steps.map(({ frame, toActionIndex, changed, signalFrames, measuredFrames }) => ({
    frame,
    ...(toActionIndex !== undefined && { toActionIndex }),
    ...(changed !== undefined && { changed, signalFrames, measuredFrames }),
  }));
  return { ...result, route: { ...result.route, steps } };
}

// A route's assertions and recording span always cover all played steps. Only
// thin the returned pictures, including the last one even on an early miss.
async function liveRoute(emulator, route, signal, probes, { debug, sampleCount, feedback }) {
  if (
    sampleCount !== undefined &&
    (!Number.isInteger(sampleCount) || sampleCount < 1 || sampleCount > MAX_EMULATOR_STEP_SAMPLES)
  )
    throw new EmulatorError("Choose 1–8 samples from the route endpoints.");
  const result = await playRoute(emulator, route.map(expandInputs), signal, probes, { debug, feedback });
  const { samples } = result.observation;
  if (sampleCount < samples.length) {
    result.observation.samples = Array.from(
      { length: sampleCount },
      (_, i) => samples[Math.floor(((i + 1) * samples.length) / sampleCount) - 1],
    );
  }
  if (debug && !result.liveState?.error) result.liveState = await emulator.stepLiveState(debug);
  return result;
}

export async function playStep(emulator, { debug, until, watch, route, ...options }, signal, probes, budget) {
  if (route) {
    if (
      budget?.v3 &&
      !budget.perStep &&
      !until &&
      !watch &&
      Object.keys(options).every((k) => k === "sampleCount" || k === "feedback")
    )
      return liveRoute(emulator, route, signal, probes, { debug, ...options });
    if (probes?.monitor && (watch || debug))
      throw new EmulatorError(
        "Remove watch and debug from route calls. Use expect.variables inside each step, or use inputs with debug.",
      );
    if (until || watch || debug || Object.keys(options).length)
      throw new EmulatorError("Use route alone with image options. Put conditions and assertions inside its steps.");
    return playRoute(emulator, route.map(expandInputs), signal, probes, budget);
  }
  let sequenceSamples;
  if (budget?.v3) {
    if (options.inputs !== undefined) {
      sequenceSamples = options.sampleCount;
      delete options.sampleCount;
    } else if (options.frames !== undefined && options.buttons === undefined) {
      options.buttons = [];
    }
  }
  const watched = until === undefined && watch === undefined ? undefined : await emulator.stepWatch({ until, watch });
  const { watch: answer, ...observation } = await emulator.service.playStep(
    expandInputs(options),
    signal,
    watched?.plan,
    probes,
    sequenceSamples,
  );
  const watchResult = watched?.describe(answer);
  if (until && !watchResult.stopped) {
    watchResult.unmet = until;
    const variableNames = until.map((item) => item.variable).filter(Boolean);
    debug ??= variableNames.length ? { variableNames } : {};
  }
  const liveState = debug === undefined ? undefined : await emulator.stepLiveState(debug);
  return { observation, liveState, watchResult };
}
