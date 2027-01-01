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

test("live V3 routes check up to 16 endpoints and keep the final sample within the image budget", async () => {
  const emulator = player();
  const run = (route) => playStep(emulator, emulatorSchemas.emulatorStep.parse({ route }), undefined, undefined, { v3: true });
  const route = Array.from({ length: 16 }, () => ({ inputs: "-:6", expect: { scene: "Results" } }));
  assert.throws(() => run([...route, leg()]));
  await assert.rejects(playStep(emulator, { route: Array(9).fill(leg()) }), /8 samples/);
  await assert.rejects(run([...route.slice(0, 15), leg([], 3600)]), /3600 frames/);
  assert.equal(emulator.calls.length, 0);
  const { observation, watchResult } = await run(route);
  assert.equal(watchResult.route.steps.length, 16);
  assert.equal(watchResult.route.asserted, true);
  assert.deepEqual(observation.samples.map((s) => s.inputIndex), [1, 3, 5, 7, 9, 11, 13, 15]);
  assert.equal(observation.samples.at(-1).frame, observation.frame);
  assert.equal(observation.recordingSpan.toActionIndex, 16);
});

test("V3 rejects two input sources before interpreting debug options", async () => {
  const step = { inputs: "a:4 -:8" };
  const options = { ...step, route: [step], debug: { variableNames: ["hits"] }, feedback: true };
  await assert.rejects(playStep({}, options, undefined, {monitor:{}}, {v3:true}), /Omit top-level inputs.*Nothing advanced/);
});

test("one repeated V3 recipe executes once and preserves its assertion", async () => {
  const emulator = player();
  emulator.stepLiveState = async () => ({ variables: [{ name: "moves", value: 1 }] });
  const play = (args) => playStep(emulator, emulatorSchemas.emulatorStep.parse(args), undefined, undefined, { v3: true });
  const inputs = [{ buttons: ["a"], frames: 4 }, { buttons: [], frames: 8 }];
  const leg = { inputs: "a:4 -:8", expect: { variables: { moves: 1 } } };
  const route = [leg];
  for (const bad of [
    { route, inputs: "a:5 -:7" },
    { route, inputs: "b:4 -:8" },
    { route, inputs: [{ ...inputs[0], sample: true }, inputs[1]] },
    { route, inputs, sampleCount: 2 },
    { route, inputs, frames: 12 },
    { route: [leg, leg], inputs },
    { route: [{ ...leg, until: { variable: "moves", equals: 1 } }], inputs },
  ]) await assert.rejects(play(bad), /Nothing advanced/);
  assert.deepEqual(emulator.calls, []);
  const { watchResult } = await play({ inputs, route, debug: { variableNames: ["moves"] } });
  assert.equal(watchResult.route.asserted, true);
  assert.deepEqual(emulator.calls, [{ inputs }]);
  const mismatch = await play({ inputs, route: [{ ...leg, expect: { variables: { moves: 2 } } }] });
  assert.equal(mismatch.watchResult.route.status, "stopped");
  assert.match(mismatch.watchResult.route.steps[0].problem, /moves=2, observed 1/);
  assert.equal(emulator.calls.length, 2);
});

test("V3 compares a repeated frame count without shortening any input or altering its samples", async () => {
  const emulator = player();
  const run = (args) => playStep(emulator, args, undefined, undefined, { v3: true });
  await assert.rejects(
    run({ inputs: "a:2 -:2 a:2 -:2 a:2 -:394", frames: 400 }),
    /404 frames.*400.*Nothing advanced/,
  );
  await assert.rejects(run({ inputs: "a:2", frames: 3 }), /2 frames.*3/);
  await assert.rejects(run({ inputs: "a:2", frames: 2, sampleCount: 0 }), /sample count/);
  assert.deepEqual(emulator.calls, []);
  const inputs = [{ buttons: ["a"], frames: 2, sample: true }, { buttons: [], frames: 4 }];
  await run({ inputs, frames: 6 });
  assert.deepEqual(emulator.calls, [{ inputs }]);
});

test("V3 preflights final selectors even on ordinary steps and shares the table with watch", async () => {
  const emulator = player();
  const run = (args) => playStep(emulator, args, undefined, undefined, { v3: true });
  let lookups = 0;
  emulator.stepSymbols = async () => {
    lookups++;
    return { variable(name) {
      if (name === "missing") throw new Error("missing global");
      return { name, symbol: name, address: 0xc000, length: 1, signed: false };
    } };
  };
  const debug = { variableNames: ["hp"] };
  for (const args of [{ frames: 0 }, { frames: 6 }, { inputs: "a:6" }, { inputs: "a:6", watch: debug }])
    await assert.rejects(run({ ...args, debug: { variableNames: ["hp", "missing"] } }), /missing global/);
  assert.equal(emulator.calls.length, 0);
  const original = emulator.service.playStep;
  emulator.service.playStep = async (...args) => ({ ...await original(...args), watch: { events: [] } });
  await run({ inputs: "a:6", debug, watch: debug });
  assert.equal(lookups, 5);
  assert.equal(emulator.calls.length, 1);
  // Legacy debugging still reports a refused read after the step.
  emulator.stepLiveState = async () => ({ error: "missing" });
  const result = await playStep(emulator, { inputs: "b:3", debug: { variableNames: ["missing"] } });
  assert.equal(result.liveState.error, "missing");
  assert.equal(emulator.calls.length, 2);
});

test("only V3 live routes allow 128 inputs across separately validated controller steps", async () => {
  const batch = { inputs: "-:1 ".repeat(64) };
  for (const probes of [undefined, { monitor: {} }]) {
    const emulator = player();
    const run = (route) => playStep(emulator, { route }, undefined, probes, { v3: true });
    await assert.rejects(run([batch, batch, leg()]), /129\/128 inputs.*Nothing advanced/);
    await assert.rejects(run([leg(), { inputs: "a:1 ".repeat(65) }]), /Step 1: .*1–64 inputs.*Nothing advanced/);
    await assert.rejects(run([batch, { inputs: "wrong:1" }]), /Step 1: .*Nothing advanced/);
    await assert.rejects(run([batch, leg([], 3537)]), /3601\/3600 frames/);
    await assert.rejects(playStep(emulator, { route: [batch, leg()] }, undefined, probes), /64 inputs/);
    assert.equal(emulator.calls.length, 0);
    const result = await run([batch, batch]);
    assert.equal(result.watchResult.route.status, "completed");
    assert.deepEqual(emulator.calls.map(({ inputs }) => inputs.length), [64, 64]);
  }
});

test("route watches merge in frame order, respect the total event cap, and include the failed leg", async () => {
  const emulator = player();
  emulator.stepSymbols = async () => ({
    variable: (name) => ({ name, symbol: name, address: 0xc001, length: 1, signed: false }),
  });
  const play = emulator.service.playStep;
  emulator.service.playStep = async (options, signal, plan) => {
    assert.deepEqual(plan.logs, [0]);
    const result = await play(options, signal, plan);
    const events = Array.from({ length: 6 }, (_, i) => ({ frame: result.startFrame + i + 1, probe: 0, value: i }));
    return { ...result, watch: { events } };
  };
  const route = [...Array(5).fill(leg()), { ...leg(), until: { variable: "age", equals: 99 } }, leg()];
  const args = { route, watch: { variableNames: ["age"] } };
  const { watchResult } = await playStep(emulator, args, undefined, undefined, { v3: true });
  assert.equal(watchResult.route.status, "stopped");
  assert.equal(watchResult.route.steps.length, 6);
  assert.equal(watchResult.events.length, 32);
  assert.equal(watchResult.eventsTruncated, true);
  assert.deepEqual(watchResult.events.at(-1), { frame: 32, variable: "age", symbol: "age", value: 1 });
});
