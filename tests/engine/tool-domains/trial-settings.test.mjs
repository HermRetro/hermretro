import assert from "node:assert/strict";
import test from "node:test";
import { planTrials, trialsSchema } from "../../../engine/src/tool-domains/trial-plan.js";
import { rememberTrial, trialSettings } from "../../../engine/src/tool-domains/trial-settings.js";
import { playStep } from "../../../engine/src/tool-domains/emulator-route.js";

const plan = (input) => planTrials(trialsSchema.parse(input), {});

test("a trial cannot silently lose a selector in its setup, release, targets or verdict", () => {
  const fields = { hp: 2, ["__proto__"]: 1 };
  for (const extra of [{ start: fields }, { release: fields }, { explore: { targets: [fields] } }, { expect: fields }]) {
    const parsed = trialsSchema.safeParse({ inputs: "a:2", ...extra });
    assert.equal(parsed.success, false);
    assert.match(parsed.error.message, /Unsupported variable name/);
  }
});

test("ranges and explicit settings produce identical cases, including omitted actions", () => {
  const run = (a, b) => plan({ inputs: ["a:$a -:$b", "right:$b"], vary: { a, b } });
  assert.deepEqual(run("0..6:2", "2..4"), run([0, 2, 4, 6], [2, 3, 4]));
  assert.equal(plan({ inputs: "-:$wait", vary: { wait: "1..32" } }).rows.length, 32);
  assert.equal(plan({ inputs: "-:$wait", vary: { wait: "1..31:4" } }).rows.at(-1)[0], 29);
});

test("time, input and variation errors give a fix before execution", () => {
  const run = (a) => plan({ inputs: "a:$a -:1", vary: { a } });
  for (const a of ["-32769..0", "2..1", "0..65536", "1..2:0", "1..2:-1", "0..32", "1..2.5", [2, 2]])
    assert.throws(() => run(a), /vary.a/);
  assert.throws(() => run("-1..2"), /frames for \$a/);
  assert.throws(() => run("3000..3003"), /12010 frames across 4/);
  assert.throws(() => plan({ inputs: ["-:$x", "b:$x"], vary: { x: "1..17" } }), /34 cases/);
  assert.throws(() => plan({ inputs: "a:$hold" }), /Missing \$hold.*"hold"/);
  assert.throws(() => plan({ inputs: "a:1", vary: { unused: [1] } }), /start: unused/);
  assert.throws(() => plan({ inputs: ["-:4", "a:1 -:0"] }), /inputs\[1\] token 2/);
});

test("saved trial defaults never carry a boot mode, writes, checks, or private state", () => {
  const routes = new Map();
  const recipe = { inputs: "a:$n", setup: "-:1", vary: { n: "1..4" }, read: ["hp"] };
  rememberTrial(routes, {
    ...recipe,
    saveAs: "jump",
    boot: "fresh",
    start: { hp: 4 },
    until: { variable: "hp", equals: 3 },
    guard: "hp",
    expect: { hp: 5 },
    detail: "full",
  });
  assert.deepEqual(trialSettings({ reuse: "jump" }, routes), { reuse: "jump", ...recipe });
  assert.deepEqual(trialSettings({ reuse: "jump", vary: { n: [1] } }, routes).vary, { n: [1] });
  assert.deepEqual(trialSettings({ route: "jump" }, routes), {
    route: "jump",
    inputs: recipe.inputs,
    setup: recipe.setup,
  });
  assert.throws(() => trialSettings({ route: "jump", reuse: "jump" }, routes), /instead/);
  assert.throws(() => trialSettings({ reuse: "typo" }, routes), /Saved here: jump/);
  for (let i = 0; i < 24; i++) rememberTrial(routes, { ...recipe, saveAs: "r" + i });
  assert.equal(routes.size, 24);
  assert.equal(routes.has("jump"), false);
});

test("HermRetro diagnoses combined route limits without dispatching or changing other engines", async () => {
  const route = [{ inputs: "a:1 ".repeat(33) }, { inputs: "-:1 ".repeat(32) }];
  await assert.rejects(playStep({}, { route }, undefined, { monitor: {} }), /65\/64 inputs and 65\/3600 frames/);
  await assert.rejects(playStep({}, { route }), /requires 1–64 inputs/);
  await assert.rejects(playStep({}, { route, debug: {} }, undefined, { monitor: {} }), /expect.variables/);
  await assert.rejects(playStep({}, { route, debug: {} }), /Use route alone/);
});

test("targets use the worker's reordered probes and check signed bounds before dispatch", () => {
  const names = ["px:i16", "py", "hp", "room"];
  const checks = {
    validate() {},
    variable(name, expected) {
      const index = names.indexOf(name);
      assert.ok(index >= 0);
      if (expected !== undefined && index && !(expected >= 0 && expected <= 255)) throw new Error("Outside u8");
      return { name, symbol: name, address: 0xc000 + 2 * index, length: index ? 1 : 2, signed: !index };
    },
  };
  const goal = { variable: "room", equals: 3 };
  const run = (targets, extra = {}) =>
    planTrials(
      trialsSchema.parse({
        inputs: "left:8",
        read: ["py"],
        until: goal,
        explore: { targets, avoid: { variable: "hp", below: 1 }, savePath: "found", ...extra },
        saveAs: "moves",
      }),
      checks,
    );
  const result = run([{ "px:i16": [-12, -8], py: 72 }, { room: 2 }]);
  assert.deepEqual(result.names, ["room", "hp", "py", "px:i16"]);
  assert.deepEqual(result.request.explore.targets, [
    [
      [3, -12, -8],
      [2, 72, 72],
    ],
    [[0, 2, 2]],
  ]);
  assert.equal(result.request.explore.hasUntil, true);
  assert.throws(() => run([{ py: 1 }], { savePath: "moves" }), /different names/);
  assert.throws(() => run([{ py: [2, 256] }]), /Outside u8/);
  assert.throws(() => run([{ py: [1, 0] }]), /min,max/);
  assert.throws(() => run([{}]), /global/);
  assert.throws(() => run(Array(9).fill({ py: 0 })));
});

test("combat goals preserve probe order across exclusions and optional waypoints", () => {
  const names = ["px", "foe", "hp", "shield", "shot", "room"];
  const checks = {
    validate() {},
    variable(name) {
      return { name, symbol: name, address: 0xc000 + names.indexOf(name), length: 1, signed: false };
    },
  };
  const explore = {
    hit: "shield",
    protect: "hp",
    track: [["px", "foe"]],
    avoid: { variable: "shot", equals: 1 },
    targets: [{ room: 3 }],
  };
  const result = planTrials(trialsSchema.parse({ inputs: "a:3", read: ["foe"], explore }), checks);
  const options = result.request.explore;
  assert.equal(result.names[0], "shot");
  assert.equal(result.names[options.hit], "shield");
  assert.equal(result.names[options.protect], "hp");
  assert.deepEqual(
    options.track[0].map((index) => result.names[index]),
    ["px", "foe"],
  );
  assert.equal(result.names[options.targets[0][0][0]], "room");
  assert.equal(options.hasUntil, false);
});

test("tactics reuse steering but never destinations or assertions, ordinary reuse stays unchanged", () => {
  const routes = new Map();
  const track = [["x", "foe"]];
  rememberTrial(routes, {
    saveAs: "combat",
    inputs: ["left:3", "right+a:5"],
    explore: { hit: "hp", protect: "health", track, targets: [{ room: 3 }], savePath: "exit" },
  });
  const next = trialSettings({ tactics: "combat", explore: { hit: "shield", protect: "armor" } }, routes);
  assert.deepEqual(next.explore, { track, hit: "shield", protect: "armor" });
  assert.deepEqual(next.inputs, ["left:3", "right+a:5"]);
  assert.equal(trialSettings({ reuse: "combat" }, routes).explore, undefined);
  assert.throws(() => trialSettings({ tactics: "combat" }, routes), /goal/);
  assert.throws(() => trialSettings({ tactics: "combat", explore: {}, route: "combat" }, routes), /goal/);
});
