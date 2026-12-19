// Only compare independent writers within one scene. Branches of the same thread are alternatives.
// These are leads for a playtest, never proof of a race or grounds for rejecting an edit.
const movement = new Set(["EVENT_ACTOR_MOVE_RELATIVE", "EVENT_ACTOR_MOVE_TO", "EVENT_ACTOR_SET_POSITION"]);
const arithmetic = {
  add: (a, b) => a + b,
  sub: (a, b) => a - b,
  mul: (a, b) => a * b,
  div: (a, b) => (b === 0 ? undefined : Math.trunc(a / b)),
};

function constant(value, depth = 0) {
  if (!value || depth > 32) return undefined;
  if (value.type === "number") return Number.isSafeInteger(value.value) ? value.value : undefined;
  if (!Object.hasOwn(arithmetic, value.type)) return undefined;
  const a = constant(value.valueA, depth + 1);
  const b = constant(value.valueB, depth + 1);
  if (a === undefined || b === undefined) return undefined;
  if (outside(a)) return a;
  if (outside(b)) return b;
  return arithmetic[value.type](a, b);
}

function outside(n) {
  return n < -32768 || n > 32767;
}

export function scriptConflicts(warn) {
  const scenes = new Map();
  return (place, event, args) => {
    if (event.command === "EVENT_SET_VALUE" && outside(constant(args.value)))
      warn(
        place,
        event,
        "VALUE_OVERFLOW",
        `A constant calculation in ${place.where} exceeds signed 16-bit range.`,
        "Keep intermediate values between -32768 and 32767 or verify intentional wrapping.",
      );
    if (!place.thread) return;
    if (!scenes.has(place.scene)) scenes.set(place.scene, new Map());
    const writers = scenes.get(place.scene);
    function writer(key, code, advice) {
      const previous = writers.get(key);
      if (!previous) writers.set(key, { thread: place.thread, where: place.where, id: event.id });
      else if (previous.thread !== place.thread)
        warn(
          place,
          event,
          code,
          `Separate scripts may both write ${key} in ${place.where} and ${previous.where} (events ${event.id} and ${previous.id}).`,
          advice,
        );
    }
    if (movement.has(event.command)) {
      const actor = !args.actorId || args.actorId === "$self$" ? place.owner.id : args.actorId;
      writer(
        `position of ${actor}`,
        "MOVEMENT_WRITERS",
        "Check for competing moves. Give one loop control of position or coordinate the scripts.",
      );
      if (actor === "player" && place.sceneType === "TOPDOWN" && event.command !== "EVENT_ACTOR_SET_POSITION")
        warn(
          place,
          event,
          "PLAYER_GRID_MOVEMENT",
          `Scripted player movement in ${place.where} may overlap native top-down input.`,
          "Test holding and releasing a direction during this move. Check the live player position.",
        );
    }
    if (event.command === "EVENT_SET_VALUE" && /^\d+$/.test(args.variable))
      writer(
        `global variable ${args.variable}`,
        "VARIABLE_WRITERS",
        "Check whether this is shared state or scratch space that needs separate variables.",
      );
    if (event.command === "EVENT_TEXT_DRAW" && args.location === "overlay" && Number.isInteger(args.y))
      writer(
        `overlay row ${args.y}`,
        "OVERLAY_WRITERS",
        "Check for overlapping text during play and after pause or dialogue.",
      );
  };
}
