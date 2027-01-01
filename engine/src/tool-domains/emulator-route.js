import { isDeepStrictEqual } from "node:util";
import { expandInputs } from "./input-sequence.js";
import { strongerGap } from "./play-feedback.js";
import { compileStepWatch, resolveStepScene } from "../debug/step-watch.js";
import { EmulatorError } from "../emulator/emulator-errors.js";
import {
  MAX_EMULATOR_FRAMES,
  MAX_EMULATOR_STEP_INPUTS,
  MAX_EMULATOR_STEP_SAMPLES,
  MAX_EMULATOR_WATCH_EVENTS,
  MAX_V3_LIVE_ROUTE_INPUTS,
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

function combinedBudget(route, monitor, liveV3) {
  // V3 live routes thin their pictures after execution. Other modes need an image per endpoint.
  if (!liveV3 && route.length > MAX_EMULATOR_STEP_SAMPLES)
    throw new EmulatorError(`One route returns at most ${MAX_EMULATOR_STEP_SAMPLES} samples. Nothing advanced.`);
  const inputs = route.flatMap(({ inputs }) => inputs);
  if (monitor || liveV3) {
    const limit = liveV3 ? MAX_V3_LIVE_ROUTE_INPUTS : MAX_EMULATOR_STEP_INPUTS;
    const frames = inputs.reduce((sum, item) => sum + item.frames, 0);
    if (inputs.length > limit || frames > MAX_EMULATOR_FRAMES)
      throw new EmulatorError(
        `Route has ${inputs.length}/${limit} inputs and ${frames}/${MAX_EMULATOR_FRAMES} frames. Split across calls. Nothing advanced.`,
      );
  }
  if (!liveV3) stepInputs({ inputs });
}

async function preflightSymbols(emulator, debug) {
  const symbols = await emulator.stepSymbols();
  if (debug) {
    if (Object.keys(debug).length !== 1 || !debug.variableNames?.length)
      throw new EmulatorError("Use debug.variableNames for final C values.");
    symbols.checkDebugNames?.(debug.variableNames);
    for (const name of debug.variableNames) symbols.variable(name);
  }
  return symbols;
}

async function prepare(emulator, route, debug, watch) {
  const symbols =
    debug || watch || route.some(({ until, expect }) => until || expect)
      ? await preflightSymbols(emulator, debug)
      : undefined;
  return route.map(({ until, expect }) => {
    if (expect) symbols.validate?.(expect);
    if (expect?.scene === "changes")
      throw new EmulatorError("Use scene changes with until, or expect an exact scene name.");
    const sceneId = expect?.scene ? resolveStepScene(symbols.scenes, expect.scene).id : undefined;
    const names = expect ? expectedVariables(expect, symbols) : [];
    const addresses = new Set(names.map((name) => symbols.variable(name).address));
    if (addresses.size !== names.length) throw new EmulatorError("Name each expected variable only once.");
    const plan = until || watch ? compileStepWatch({ until: until ? [until] : [], watch }, symbols) : undefined;
    return { sceneId, names, plan };
  });
}

function feedbackReport(observation, previous) {
  return {
    changed: observation.samples.at(-1).sha256 !== previous,
    signalFrames: observation.audioProof?.signalFrames ?? null,
    measuredFrames: observation.audioProof?.frames ?? 0,
  };
}

function appendEvents(report, { events = [], eventsTruncated }) {
  report.events ??= [];
  const remaining = MAX_EMULATOR_WATCH_EVENTS - report.events.length;
  report.events.push(...events.slice(0, remaining));
  if (eventsTruncated || events.length > remaining) report.eventsTruncated = true;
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

// A watch may stop in the middle of a hold. Only inputs that advanced frames count.
function pressedDuring({ inputs, buttons }, frames) {
  if (!inputs) return frames > 0 && buttons.length > 0;
  for (const hold of inputs) {
    if (frames <= 0) break;
    if (hold.frames && hold.buttons.length) return true;
    frames -= hold.frames;
  }
  return false;
}

export async function playRoute(
  emulator,
  route,
  signal,
  probes,
  { perStep = false, audioSteps, feedback, debug, watch, liveV3 = false } = {},
) {
  // File routes have a shared budget at load time. V3 live routes can span
  // multiple controller requests. Validate every request before playing any.
  if (!perStep) combinedBudget(route, probes?.monitor, liveV3);
  if (perStep || liveV3) {
    for (const [index, { inputs }] of route.entries()) {
      try {
        stepInputs({ inputs });
      } catch (cause) {
        throw new EmulatorError(`Step ${index}: ${cause.message}. Nothing advanced.`, { cause });
      }
    }
  }
  const plans = await prepare(emulator, route, debug, watch);
  const watched = {};
  let previous = feedback ? (await emulator.service.observe()).samples.at(-1).sha256 : undefined;
  const steps = [];
  const samples = [];
  let last;
  let gaps;
  const monitor = [];
  let span;
  let offset = 0;
  let pressed = false;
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
    pressed ||= pressedDuring({ inputs }, frame - startFrame);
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
      Object.assign(step, feedbackReport(last, previous));
      previous = last.samples.at(-1).sha256;
    }
    steps.push(step);
    const sample = last.samples.at(-1);
    samples.push({ ...sample, inputIndex: offset + sample.inputIndex });
    offset += inputs.length;
    const report = plan?.describe(last.watch);
    if (watch) appendEvents(watched, report);
    if (until) {
      step.stopped = report.stopped;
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
        return combined(last, steps, samples, span, watched, pressed, state);
      }
    }
  }
  const result = combined(last, steps, samples, span, watched, pressed);
  // A saved route may have been shortened before dispatch. Report only executed assertions.
  if (route.some((step) => step.expect)) result.watchResult.route.asserted = true;
  return result;
}

function combined(last, steps, samples, span, watched, pressed, liveState) {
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
    pressed,
    watchResult: { route, ...watched },
    liveState,
  };
}

// Keep the broker's evidence out of the compact reply and the model's context.
export function attachStepEvidence(result, observation, pressed) {
  const evidence = { inputPressed: pressed };
  if (!result.structuredContent.genuineEmulatorFrames) {
    const { romSha256, diverged, execution, samples } = observation;
    Object.assign(evidence, {
      genuineEmulatorFrames: true,
      romSha256,
      diverged,
      execution: { status: execution?.status },
      samples: samples.map(({ sha256 }) => ({ sha256 })),
    });
  }
  result._meta = { ...result._meta, "hermretro/guided": evidence };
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

// An asserted step may repeat its recipe at the top level. Compare complete
// actions, including timing and sample markers. A wait can shorten a recipe.
function repeatedRecipe(steps, inputs, sampleCount) {
  if (steps.length !== 1 || !steps[0].expect || steps[0].until || sampleCount > 1) return false;
  return isDeepStrictEqual(expandInputs({ inputs }).inputs, steps[0].inputs);
}

// A route's assertions and recording span always cover all played steps. Only
// thin the returned pictures, including the last one even on an early miss.
async function liveRoute(
  emulator,
  route,
  signal,
  probes,
  { debug, watch, sampleCount, feedback, inputs, until, ...extra },
) {
  const steps = route.map(expandInputs);
  if (until || Object.keys(extra).length || (inputs !== undefined && !repeatedRecipe(steps, inputs, sampleCount)))
    throw new EmulatorError(
      "Put inputs and until inside each route step. Omit top-level inputs, buttons and frames. Nothing advanced.",
    );
  if (sampleCount === undefined) sampleCount = MAX_EMULATOR_STEP_SAMPLES;
  if (!Number.isInteger(sampleCount) || sampleCount < 1 || sampleCount > MAX_EMULATOR_STEP_SAMPLES)
    throw new EmulatorError("Choose 1–8 samples from the route endpoints.");
  const result = await playRoute(emulator, steps, signal, probes, {
    debug,
    watch,
    feedback,
    liveV3: true,
  });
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

function liveInput({ feedback, ...request }) {
  if (request.inputs === undefined) {
    if (request.frames !== undefined && request.buttons === undefined) request.buttons = [];
    return { feedback, request };
  }
  const { sampleCount, frames, ...sequence } = expandInputs(request);
  // When both durations are present, never trim or extend a hold to make them agree.
  if (frames !== undefined) {
    const actual = stepInputs(sequence, sampleCount).frames;
    if (actual !== frames)
      throw new EmulatorError(
        `Inputs total ${actual} frames, but frames is ${frames}. Use inputs alone or adjust the durations. Nothing advanced.`,
      );
  }
  return { feedback, request: sequence, sequenceSamples: sampleCount };
}

export async function playStep(emulator, { debug, until, watch, route, ...options }, signal, probes, budget) {
  if (route) {
    if (budget?.v3 && !budget.perStep) {
      return liveRoute(emulator, route, signal, probes, { debug, watch, until, ...options });
    }
    if (probes?.monitor && (watch || debug))
      throw new EmulatorError(
        "Remove watch and debug from route calls. Use expect.variables inside each step, or use inputs with debug.",
      );
    if (until || watch || debug || Object.keys(options).length)
      throw new EmulatorError("Use route alone with image options. Put conditions and assertions inside its steps.");
    return playRoute(emulator, route.map(expandInputs), signal, probes, budget);
  }
  const { request, feedback, sequenceSamples } = budget?.v3 ? liveInput(options) : { request: expandInputs(options) };
  const symbols = budget?.v3 && debug ? await preflightSymbols(emulator, debug) : undefined;
  if (symbols && !until && !watch && options.frames === 0 && Object.keys(options).length === 1)
    return { observation: await emulator.service.observe(), liveState: await emulator.stepLiveState(debug) };
  let watched;
  if (until || watch)
    watched = symbols ? compileStepWatch({ until, watch }, symbols) : await emulator.stepWatch({ until, watch });
  const previous = feedback ? (await emulator.service.observe()).samples.at(-1).sha256 : undefined;
  const { watch: answer, ...observation } = await emulator.service.playStep(
    request,
    signal,
    watched?.plan,
    feedback ? { ...probes, audioProof: true } : probes,
    sequenceSamples,
  );
  let watchResult = watched?.describe(answer);
  if (feedback) watchResult = { ...watchResult, ...feedbackReport(observation, previous) };
  if (until && !watchResult.stopped) {
    watchResult.unmet = until;
    const variableNames = until.map((item) => item.variable).filter(Boolean);
    debug ??= variableNames.length ? { variableNames } : {};
  }
  const liveState = debug === undefined ? undefined : await emulator.stepLiveState(debug);
  return { observation, liveState, watchResult, pressed: pressedDuring(request, observation.advancedFrames) };
}
