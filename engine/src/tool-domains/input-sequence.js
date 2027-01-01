import { EmulatorError } from "../emulator/emulator-errors.js";

// Expand before ordinary step validation, recording and route preflight. Never infer releases.
export function expandInputs(step) {
  if (typeof step.inputs !== "string") return step;
  const inputs = step.inputs
    .trim()
    .split(/\s+/u)
    .map((part) => parseInput(part));
  return { ...step, inputs };
}

// A bounded step may end in the middle of a chord. Controls and delivery
// must use the same prefix, including neutral input, as the passing run.
export function playedSteps(steps, reached) {
  if (!reached?.length) return steps;
  const result = steps.slice();
  for (const { step, frames } of reached) {
    const inputs = [];
    let left = frames;
    for (const input of expandInputs(steps[step]).inputs) {
      const duration = Math.min(left, input.frames);
      inputs.push({ ...input, frames: duration });
      left -= duration;
      if (!left) break;
    }
    if (!Number.isInteger(frames) || frames < 1 || left) throw new EmulatorError("Invalid transition time.");
    result[step] = { ...steps[step], inputs };
  }
  return result;
}

export function parseInput(part, location) {
  const match = /^(-|[a-z]+(?:\+[a-z]+)*):([1-9]\d{0,3})$/u.exec(part);
  if (!match) {
    if (location) throw new EmulatorError(location + ": use a:2, -:6 or right+b:$run. Omit literal zero durations.");
    throw new EmulatorError('Use buttons:frames, e.g. "a:2 -:6 right+b:20".');
  }
  return { buttons: match[1] === "-" ? [] : match[1].split("+"), frames: Number(match[2]) };
}
