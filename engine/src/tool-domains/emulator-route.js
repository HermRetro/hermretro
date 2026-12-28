import { expandInputs } from "./input-sequence.js";
import { strongerGap } from "./play-feedback.js";
import { compileStepWatch, resolveStepScene } from "../debug/step-watch.js";
import { EmulatorError } from "../emulator/emulator-errors.js";
import { MAX_EMULATOR_FRAMES, MAX_EMULATOR_STEP_INPUTS } from "../emulator/emulator-limits.js";
import { stepInputs } from "../emulator/emulator-validation.js";

function expectedVariables(expect, symbols) {
  const names = Object.keys(expect.variables ?? {});
  if ((!expect.scene && !names.length) || names.length > 8)
    throw new EmulatorError(`A route expectation needs ${symbols.scenes ? "a scene or " : ""}1–8 named variables.`);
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

async function prepare(emulator, route) {
  const symbols = route.some(({ until, expect }) => until || expect) ? await emulator.stepSymbols() : undefined;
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

export async function playRoute(emulator, route, signal, probes, { perStep = false } = {}) {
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
  const plans = await prepare(emulator, route);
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
      last = await emulator.service.playStep({ inputs }, signal, plan?.plan, probes);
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
      if (step.unmet || step.problem) {
        step.problem ??= "Condition not reached within the frame budget.";
        return combined(last, steps, samples, span, pressed, state);
      }
    }
  }
  const result = combined(last, steps, samples, span, pressed);
  // A saved route may have been shortened before dispatch. Report only executed assertions.
  if (route.some((step) => step.expect)) result.watchResult.route.asserted = true;
  return result;
}

function combined(last, steps, samples, span, pressed, liveState) {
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
    watchResult: { route },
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
  const steps = result.route.steps.map(({ frame, toActionIndex }) =>
    toActionIndex === undefined ? { frame } : { frame, toActionIndex },
  );
  return { ...result, route: { ...result.route, steps } };
}

export async function playStep(emulator, { debug, until, watch, route, ...options }, signal, probes, budget) {
  if (route) {
    if (probes?.monitor && (watch || debug))
      throw new EmulatorError(
        "Remove watch and debug from route calls. Use expect.variables inside each step, or use inputs with debug.",
      );
    if (until || watch || debug || Object.keys(options).length)
      throw new EmulatorError("Use route alone with image options. Put conditions and assertions inside its steps.");
    return playRoute(emulator, route.map(expandInputs), signal, probes, budget);
  }
  const watched = until === undefined && watch === undefined ? undefined : await emulator.stepWatch({ until, watch });
  const holds = expandInputs(options);
  const { watch: answer, ...observation } = await emulator.service.playStep(holds, signal, watched?.plan, probes);
  const watchResult = watched?.describe(answer);
  if (until && !watchResult.stopped) {
    watchResult.unmet = until;
    const variableNames = until.map((item) => item.variable).filter(Boolean);
    debug ??= variableNames.length ? { variableNames } : {};
  }
  const liveState = debug === undefined ? undefined : await emulator.stepLiveState(debug);
  return { observation, liveState, watchResult, pressed: pressedDuring(holds, observation.advancedFrames) };
}
