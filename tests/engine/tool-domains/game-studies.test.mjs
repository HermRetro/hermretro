import assert from "node:assert/strict";
import test from "node:test";
import { gameGoals } from "../../../engine/src/tool-domains/game-goals.js";

const idle = { probe: "idle", variable: "won", value: 1, frames: 60, policy: "forbid", setup: null };
const timing = {
  probe: "timing",
  inputs: "right:$n a:3",
  vary: { n: [0, 5, 10] },
  expect: { "actors[0].x": 20 },
  minimum: 1,
  setup: "start:2",
};
const read = (spec, frames = 14400) => gameGoals({ test: spec }, new Map(), 12, frames, 3);

test("V3 studies accept only controller actions and named selectors, with bounded work", () => {
  assert.equal(read(idle, 60).size, 1);
  assert.throws(() => read(idle, 59), /59/);
  assert.equal(read(timing, 30).size, 1);
  assert.throws(() => read(timing, 29), /29/);
  assert.throws(() => gameGoals({ idle }, new Map(), 4, 14400, 2));
  const sync = { probe: "sync", steps: [{ inputs: "right:3", expect: { "actors[0].x": 12 } }] };
  assert.equal(read(sync, 3).size, 1);
  assert.equal(read({ ...sync, screen: true }, 3).size, 1);
  assert.equal(read({ ...sync, screen: [0] }, 3).size, 1);
  assert.throws(() => read(sync, 2));
  for (const base of [{}, { probe: "sync" }]) {
    const full = { ...base, steps: Array(16).fill(sync.steps[0]), screen: [0, 15] };
    assert.equal(read(full, 48).size, 1);
    assert.throws(() => read(full, 47));
    assert.throws(() => read({ ...full, steps: [...full.steps, sync.steps[0]] }));
  }
  for (const spec of [
    { ...sync, entry: 4096 },
    { ...sync, screen: [] },
    { ...sync, screen: [1] },
    { ...sync, screen: [0, 0] },
    { ...sync, screen: "yes" },
    { ...sync, steps: [] },
    { ...sync, steps: Array(17).fill(sync.steps[0]) },
    { ...sync, steps: [{ inputs: "up+down:2", expect: { won: 1 } }] },
    { ...sync, steps: [{ inputs: "a:1", expect: { "0xc000": 1 } }] },
    { ...idle, variable: "C000:4" },
    { ...idle, start: { won: 1 } },
    { ...idle, setup: "up+down:4" },
    { ...idle, frames: 3601 },
    { ...timing, vary: { n: [3, 3] } },
    { ...timing, minimum: 4 },
    { ...timing, vary: { k: [1] } },
    { ...timing, inputs: "left+right:$n -:2" },
    { ...timing, inputs: "a:$n" },
    { ...timing, vary: { n: [10], x: [2] } },
    { ...timing, expect: {} },
    { ...timing, expect: { score: 80000 } },
    { ...timing, vary: { n: [3000, 3001, 3002, 3003] } },
    { ...timing, status: "passed" },
    { probe: "measure", inputs: "-:5", signals: { address: 123 }, expect: {}, setup: null },
    { probe: "response", variable: "x", button: "a", offsets: 64, hold: 5, within: 1, value: null },
  ])
    assert.throws(() => read(spec), JSON.stringify(spec));
});

test("V3 study limits count the pre-save path, cold boot and verification on the retained cartridge", () => {
  const spec = {
    probe: "reboot",
    inputs: "start:6 a:15",
    boot: 130,
    after: "-:30",
    expect: { score: 3 },
    corrupt: null,
  };
  assert.equal(read(spec, 181).size, 1);
  assert.throws(() => read(spec, 180), /180/);
  assert.throws(() => read({ ...spec, corrupt: -1 }));
});
