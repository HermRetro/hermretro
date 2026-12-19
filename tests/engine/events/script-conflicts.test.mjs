import assert from "node:assert/strict";
import test from "node:test";
import { authoringWarnings } from "../../../engine/src/events/event-catalog.js";

const number = (value) => ({ type: "number", value });
const events = (id) => [
  {
    command: "EVENT_SET_VALUE",
    id: id + "v",
    args: { variable: "2", value: { type: "mul", valueA: number(1520), valueB: number(100) } },
  },
  { command: "EVENT_ACTOR_MOVE_RELATIVE", id: id + "p", args: { actorId: "player" } },
  { command: "EVENT_TEXT_DRAW", id: id + "t", args: { location: "overlay", y: 0 } },
];
const thread = (id) => ({ command: "EVENT_THREAD_START", id, children: { true: events(id) } });
const codes = (scenes) => authoringWarnings({ scenes }).warnings.map((w) => w.code);
test("independent threads warn on shared writes, never just sequential or cross-scene writes", () => {
  const scene = { id: "a", type: "TOPDOWN", script: [thread("a"), thread("b")] };
  for (const code of [
    "MOVEMENT_WRITERS",
    "VARIABLE_WRITERS",
    "OVERLAY_WRITERS",
    "VALUE_OVERFLOW",
    "PLAYER_GRID_MOVEMENT",
  ])
    assert.ok(codes([scene]).includes(code), code);
  const separate = codes([
    { id: "a", script: [thread("a")] },
    { id: "b", script: [thread("b"), ...events("c")] },
  ]);
  assert.ok(!separate.some((c) => c.endsWith("_WRITERS")));
});
