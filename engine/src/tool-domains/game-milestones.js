// Transitions are timed in the emulated display clock. Gameplay tap counts
// advance when a simulation update receives a tap, even during slowdown.
import { planTrials } from "./trial-plan.js";

// Match GBDK's joypad bits, low to high.
const keys = ["right", "left", "up", "down", "a", "b", "select", "start"];
const counter = (button) => "hr_game_taps[" + keys.indexOf(button) + "]";

export function milestoneFrames(spec, frames) {
  const total = frames(spec.inputs);
  const counts = Object.values(spec.presses);
  if (counts.some((n) => n > total) || (!spec.events.length && !counts.length))
    throw new Error("Supply milestones or press counts within the input duration.");
  let next = 1;
  for (const [i, { first, last }] of spec.events.entries()) {
    next = Math.max(first, next);
    if (last < next || last > total) throw new Error("Milestone " + (i + 1) + " needs a separate frame in the inputs.");
    next++;
  }
  return total + (spec.setup ? frames(spec.setup) : 0);
}

function diagnosis(error, spec, plan, row, symbols) {
  if (error.button) {
    const button = error.button;
    const count = row.milestones.presses[button];
    return {
      problem:
        "Gameplay received " +
        count +
        " " +
        button.toUpperCase() +
        (count === 1 ? " press. Expected " : " presses. Expected ") +
        spec.presses[button] +
        ". Check locks, buffering and input consumption.",
    };
  }
  const { index, reason, offset } = error;
  const { first, last, expect } = spec.events[index];
  const names = Object.keys(expect);
  const message = {
    early: "happened early",
    missing: "never became true in its window",
    order: "happened out of order",
    simultaneous: "coincided with the previous change. Combine both expectations for a single event",
  }[reason];
  return {
    problem:
      "Milestone " + (index + 1) + " " + message + " (frame " + offset + ", expected " + first + "–" + last + ").",
    missed: index + 1,
    reason,
    offset,
    expected: expect,
    observed: Object.fromEntries(names.map((name) => [name, row.after[plan.names.indexOf(name)]])),
    references: symbols.references(names[0]),
  };
}

export async function runMilestones(spec, service, symbols, checkController, images) {
  const read = spec.events.flatMap((event) => Object.keys(event.expect));
  read.push(...Object.keys(spec.presses).map(counter));
  const plan = planTrials({ inputs: spec.inputs, setup: spec.setup, read }, symbols);
  const [{ setup, inputs }] = plan.request.cases;
  checkController(setup);
  checkController(inputs);
  const events = spec.events.map(({ first, last, expect }) => {
    for (const [name, value] of Object.entries(expect)) symbols.variable(name, value);
    return { first, last, values: plan.names.map((name) => (Object.hasOwn(expect, name) ? expect[name] : null)) };
  });
  plan.request.milestones = {
    events,
    screen: Boolean(images && spec.screen),
    presses: Object.fromEntries(
      Object.entries(spec.presses).map(([button, want]) => [
        button,
        { index: plan.names.indexOf(counter(button)), want },
      ]),
    ),
  };
  const {
    rows: [row],
  } = await service.trials(plan.request);
  const { reached, presses, error, samples } = row.milestones;
  const result = {
    source: spec.probe,
    status: error ? "failed" : "passed",
    startFrame: row.startFrame,
    frame: row.frame,
    reached,
    ...(presses && { presses }),
    ...(error && diagnosis(error, spec, plan, row, symbols)),
  };
  if (images && samples) {
    result.screens = samples.map(({ pngBase64, frame }) => {
      images.push({ type: "image", mimeType: "image/png", data: pngBase64 });
      return { image: images.length, frame };
    });
  }
  return result;
}
