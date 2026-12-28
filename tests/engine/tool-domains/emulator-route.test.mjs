import assert from "node:assert/strict";
import test from "node:test";
import { playStep, stepReport } from "../../../engine/src/tool-domains/emulator-route.js";
import { emulatorSchemas } from "../../../engine/src/tool-domains/emulator-schemas.js";

const leg = (buttons = [], frames = 6) => ({ inputs: [{ buttons, frames }] });
const waiting = { scene: { id: "a", name: "Results" }, live: { ui: { waitingForInput: true, buttons: ["a"] } } };
function player() {
  const calls = [];
  return {
    calls,
    service: {
      async playStep(options, signal, plan) {
        const startFrame = calls.length * 6;
        calls.push(options);
        if (signal?.aborted) throw new Error("cancelled");
        return {
          startFrame,
          frame: startFrame + 6,
          samples: [{ frame: startFrame + 6, inputIndex: 0 }],
          watch: plan?.stops?.[0].terms[0].value === (1 | (12 << 8)) ? { stopped: { frame: 6, stop: 0 } } : {},
          recordingSpan: { sessionId: "s", branchId: "b", fromActionIndex: calls.length - 1, toActionIndex: calls.length },
        };
      },
    },
    async stepSymbols() {
      return {
        sceneAddress: 42,
        scenes: [
          { id: "a", name: "Results", symbol: "scene_results", bank: 1, address: 12 },
          { id: "b", name: "Jump 1", symbol: "scene_jump", bank: 1, address: 24 },
          { id: "c", name: "scene_results", symbol: "other", bank: 1, address: 36 },
        ],
        variable: () => ({ address: 100 }),
      };
    },
    async stepWatch({ until }) {
      if (until[0]?.scene === "unknown") throw new Error("unknown scene");
      return { plan: {}, describe: () => (until[0]?.scene === "Results" ? { stopped: { frame: 6 } } : {}) };
    },
    async stepLiveState() {
      return waiting;
    },
  };
}
test("a missed condition includes the blocking dialogue and skips later inputs", async () => {
  const emulator = player();
  const until = { scene: "Jump 1" };
  const route = [{ ...leg(["start"]), until }, leg(["left"])];
  const result = await playStep(emulator, emulatorSchemas.emulatorStep.parse({ route }));
  assert.equal(emulator.calls.length, 1);
  assert.deepEqual(result.watchResult.route.steps[0].unmet, until);
  assert.deepEqual(result.liveState, waiting);
  const plain = await playStep(emulator, { ...leg(), until: [until] });
  assert.deepEqual(plain.watchResult.unmet, [until]);
  assert.deepEqual(plain.liveState, waiting);
});
test("Guided counts only executed presses, including presses before the final release", async () => {
  const missed = await playStep(player(), {
    route: [{ ...leg(), expect: { scene: "Jump 1" } }, leg(["start"])],
  });
  assert.equal(missed.watchResult.route.status, "stopped");
  assert.equal(missed.pressed, false);
  const early = { inputs: "-:6 start:4", until: { scene: "Results" } };
  assert.equal((await playStep(player(), { route: [early] })).pressed, false);
  assert.equal((await playStep(player(), { route: [early, leg(["a"]), leg()] })).pressed, true);
  assert.equal((await playStep(player(), { route: [{ inputs: "a:2 -:4" }] })).pressed, true);
});

test("route captures each endpoint and stops on a wrong final value", async () => {
  const emulator = player();
  emulator.stepLiveState = async () => ({ ...waiting, variables: [{ name: "Bonus", value: 100 }] });
  const route = [
    { ...leg(), until: { scene: "Results" } },
    { ...leg(["a"]), expect: { variables: { Bonus: 1000 } } },
    leg(["left"]),
  ];
  const { observation, watchResult } = await playStep(emulator, { route });
  assert.equal(watchResult.route.status, "stopped");
  assert.equal(watchResult.route.steps[1].toActionIndex, 2);
  assert.match(watchResult.route.steps[1].problem, /1000.*100/);
  assert.deepEqual(
    observation.samples.map((s) => s.inputIndex),
    [0, 1],
  );
  assert.equal(observation.advancedFrames, 12);
  assert.equal(observation.recordingSpan.fromActionIndex, 0);
  assert.equal(observation.recordingSpan.toActionIndex, 2);
});
test("compact routes retain recording endpoints and leave full details available", async () => {
  const route = [{ ...leg(), until: { scene: "Results" } }, leg(["a"])];
  const { watchResult } = await playStep(player(), { route });
  const compact = stepReport(watchResult, "compact");
  assert.deepEqual(compact.route.steps, [
    { frame: 6, toActionIndex: 1 },
    { frame: 12, toActionIndex: 2 },
  ]);
  assert.ok(JSON.stringify(compact).length < JSON.stringify(watchResult).length * 0.6);
  assert.equal(stepReport(watchResult, "full"), watchResult);
  assert.equal(watchResult.route.steps[0].stopped.frame, 6);
  const miss = await playStep(player(), { route: [{ ...leg(), until: { scene: "Jump 1" } }] });
  assert.equal(stepReport(miss.watchResult, "compact"), miss.watchResult);
});
test("only a completed route that executed an expectation reports an assertion", async () => {
  const route = [leg(), { ...leg(), expect: { scene: "Results" } }];
  for (const count of [1, 2]) {
    const { watchResult } = await playStep(player(), { route: route.slice(0, count) });
    for (const detail of ["compact", "full"]) {
      assert.equal(stepReport(watchResult, detail).route.asserted, count === 2 ? true : undefined);
    }
  }
});

test("all budgets and selectors are checked before input", async () => {
  const emulator = player();
  for (const route of [
    [leg(), leg([], 3600)],
    [leg(), { ...leg(), until: { scene: "unknown" } }],
    [leg(), leg([], 0)],
    [leg(), { ...leg(), expect: {} }],
    [leg(), { ...leg(), expect: { variables: { Bonus: 5, var_bonus: 5 } } }],
  ]) {
    await assert.rejects(playStep(emulator, { route }));
  }
  await assert.rejects(playStep(emulator, { route: [{ ...leg(), expect: {} }] }), /needs a scene or 1–8 named variables/);
  await assert.rejects(playStep(emulator, { route: [leg()], ...leg() }));
  assert.equal(emulator.calls.length, 0);
});
test("a later interruption reports earlier execution", async () => {
  const emulator = player();
  const controller = new AbortController();
  emulator.stepLiveState = async () => {
    controller.abort();
    return waiting;
  };
  await assert.rejects(
    playStep(emulator, { route: [{ ...leg(), expect: { scene: "Results" } }, leg()] }, controller.signal),
    (error) => error.execution.completedSteps.length === 1 && error.execution.failedStep.status === "unknown",
  );
});

test("a scene symbol resolves once even when another scene uses that name", async () => {
  const emulator = player();
  emulator.stepLiveState = async () => ({ scene: { id: "c", name: "scene_results" } });
  const route = [{ ...leg(), expect: { scene: "scene_results" } }, leg(["a"])];
  const result = await playStep(emulator, { route });
  assert.equal(result.watchResult.route.status, "stopped");
  assert.match(result.watchResult.route.steps[0].problem, /scene_results \(a\).*scene_results \(c\)/);
  assert.equal(emulator.calls.length, 1);
});

test("a missed wait keeps an explicit variable-only debug request", async () => {
  const emulator = player();
  const debug = { includeScene: false, variableIds: ["0"] };
  emulator.stepLiveState = async (query) => {
    assert.deepEqual(query, debug);
    return { variables: [{ id: "0", value: 0 }] };
  };
  const result = await playStep(emulator, { ...leg(), until: [{ scene: "Jump 1" }], debug });
  assert.equal(result.liveState.variables[0].value, 0);
});

test("short inputs expand to the same actions, including neutral sets and multiple buttons", async () => {
  const emulator = player();
  const route = [{ inputs: "start:2 -:4" }, { inputs: "right+a:6" }];
  await playStep(emulator, { route });
  assert.deepEqual(emulator.calls, [
    { inputs: [{ buttons: ["start"], frames: 2 }, { buttons: [], frames: 4 }] },
    { inputs: [{ buttons: ["right", "a"], frames: 6 }] },
  ]);
  assert.equal(route[0].inputs, "start:2 -:4");
});

test("short inputs validate every leg and combined budgets before playing", async () => {
  for (const inputs of [" ", "a", "a:0", "a:1.5", "unknown:2", "right+right:2", "b:3600", "a:1 ".repeat(64)]) {
    const emulator = player();
    await assert.rejects(playStep(emulator, { route: [leg(), { inputs }] }));
    assert.deepEqual(emulator.calls, []);
  }
});
