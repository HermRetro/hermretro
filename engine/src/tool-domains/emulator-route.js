import { EmulatorError } from "../emulator/emulator-errors.js";
import { stepInputs } from "../emulator/emulator-validation.js";

function expectedVariables(expect) {
  const names = Object.keys(expect.variables ?? {});
  if ((!expect.scene && !names.length) || names.length > 8)
    throw new EmulatorError("A route expectation needs a scene or 1–8 named variables.");
  return names;
}

// Validate the combined budget and resolve every selector before sending the first button.
async function prepare(emulator, route) {
  stepInputs({
    inputs: route.flatMap(({ inputs }) =>
      inputs.map((input, index) => ({ ...input, sample: index === inputs.length - 1 })),
    ),
  });
  const plans = [];
  for (const { until, expect } of route) {
    if (expect) {
      const names = expectedVariables(expect);
      if (expect.scene === "changes")
        throw new EmulatorError("Use scene changes with until, or expect an exact scene name.");
      await emulator.stepWatch({
        until: expect.scene ? [{ scene: expect.scene }] : [],
        ...(names.length ? { watch: { variableNames: names } } : {}),
      });
    }
    plans.push(until ? await emulator.stepWatch({ until: [until] }) : undefined);
  }
  return plans;
}

function mismatch(expect, state) {
  if (state.error) return state.error;
  if (expect.scene && state.scene?.name !== expect.scene && state.scene?.symbol !== expect.scene)
    return `Expected scene ${expect.scene}, observed ${state.scene?.name ?? "no scene"}.`;
  const names = Object.keys(expect.variables ?? {});
  if (names.length !== (state.variables?.length ?? 0)) return "Missing or duplicate variable selector.";
  for (const [index, name] of names.entries()) {
    const actual = state.variables[index].value;
    if (actual !== expect.variables[name] && (actual & 65535) !== expect.variables[name])
      return `Expected ${name}=${expect.variables[name]}, observed ${actual}.`;
  }
}

export async function playRoute(emulator, route, signal) {
  const plans = await prepare(emulator, route);
  const steps = [];
  const samples = [];
  let last;
  let span;
  let offset = 0;
  for (const [index, { inputs, until, expect }] of route.entries()) {
    const plan = plans[index];
    try {
      last = await emulator.service.playStep({ inputs }, signal, plan?.plan);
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
    steps.push(step);
    const sample = last.samples.at(-1);
    samples.push({ ...sample, inputIndex: offset + sample.inputIndex });
    offset += inputs.length;
    if (plan) {
      step.stopped = plan.describe(last.watch).stopped;
      if (!step.stopped) step.unmet = until;
    }
    if (step.unmet || expect) {
      const state = await emulator.stepLiveState({ variableNames: Object.keys(expect?.variables ?? {}) });
      step.observed = { scene: state.scene?.name, variables: state.variables };
      if (expect && !step.unmet) step.problem = mismatch(expect, state);
      if (step.unmet || step.problem) {
        step.problem ??= "Condition not reached within the frame budget.";
        return combined(last, steps, samples, span, state);
      }
    }
  }
  return combined(last, steps, samples, span);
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

export async function playStep(emulator, { debug, until, watch, route, ...options }, signal) {
  if (route) {
    if (until || watch || debug || Object.keys(options).length)
      throw new EmulatorError("Use route alone with image options. Put conditions and assertions inside its steps.");
    return playRoute(emulator, route, signal);
  }
  const watched = until === undefined && watch === undefined ? undefined : await emulator.stepWatch({ until, watch });
  const { watch: answer, ...observation } = await emulator.service.playStep(options, signal, watched?.plan);
  const watchResult = watched?.describe(answer);
  if (until && !watchResult.stopped) {
    watchResult.unmet = until;
    debug = { ...debug, includeScene: true };
  }
  const liveState = debug === undefined ? undefined : await emulator.stepLiveState(debug);
  return { observation, liveState, watchResult };
}
