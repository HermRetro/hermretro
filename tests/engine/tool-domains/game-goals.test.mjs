import assert from "node:assert/strict";
import test from "node:test";
import { PNG } from "pngjs";
import { ProofRun, verifyPresentation } from "../../../engine/src/tool-domains/game-proofs.js";
import { cGame } from "../c-game-fixture.mjs";
import {
  fileGoal,
  gameGoals,
  goalSteps,
  retireGoals,
  runGoal,
  startGoals,
} from "../../../engine/src/tool-domains/game-goals.js";

const project = { projectRoot: "one" };
const search = { moves: ["left:1", "right:2 -:1"], expect: { x: 3 }, depth: 4 };
const fixed = { steps: [{ inputs: "start:2 -:3", expect: { stage: 0, wind: -1 } }] };
const read = (entries, routes = new Map()) => gameGoals(entries, routes, 4, 14400);

test("panel checks require enough pixels and an earlier reference, with no second boot", () => {
  const first = { inputs: "-:1", expect: { phase: 0 } };
  const area = { nonblank: true, region: [156, 142, 4, 2] };
  const game = (proof) => ({ panel: { steps: [first, { inputs: "a:1", expect: { phase: 1 }, proof }] } });
  const readPanel = (proof) => gameGoals(game(proof), new Map(), 32, 2, 3).get("panel").steps[1].proof;
  assert.deepEqual(readPanel(area), { ...area, minimum: 1 });
  assert.equal(readPanel({ ...area, changedFrom: 0 }).changedFrom, 0);
  assert.throws(() => read(game(area)));
  for (const invalid of [
    { nonblank: false }, { nonblank: 1 }, { region: undefined }, { region: [157, 142, 4, 2] },
    { region: [0, 0, 1, 1] }, { minimum: 0 }, { minimum: 8 }, { minimum: 1.5 },
    { changedFrom: 1 }, { changedFrom: -1 }, { changedFrom: null }, { sameAs: 0 },
    { without: "a" }, { audio: true }, { ignore: [] },
  ]) assert.throws(() => readPanel({ ...area, ...invalid }));
});

test("a flash, an old panel and a changed delivery frame fail different screen checks", () => {
  const region = [156, 142, 4, 2];
  const proof = { nonblank: true, region, minimum: 3, changedFrom: 0 };
  const rows = [{ index: 0, frame: 10 }, { index: 1, frame: 21 }];
  function sample(frame, colors) {
    const image = new PNG({ width: 160, height: 144 });
    image.data.fill(255);
    for (const [i, color] of colors.entries()) {
      const offset = (142 + Math.floor(i / 4)) * 160 + 156 + i % 4;
      image.data[4 * offset] = color;
    }
    return { frame, pngBase64: PNG.sync.write(image).toString("base64") };
  }
  const before = sample(10, []);
  const after = sample(21, [0, 0, 0, 0, 0, 200, 200, 42]);
  const check = () => new ProofRun([{}, { proof }]);
  const flat = check().compare(rows, [before, sample(21, Array(8).fill(0))]);
  assert.match(flat.problem, /0 pixels differ/);
  const stale = check().compare(rows, [sample(10, [0, 0, 0, 0, 0, 200]), after]);
  assert.match(stale.problem, /2 pixels changed/);
  const run = check();
  const { problem, comparisons } = run.compare(rows, [before, after]);
  assert.equal(problem, undefined);
  assert.deepEqual(comparisons, [{ step: 1, frame: 21, nonblank: 3, changedFrom: 0, pixels: 8 }]);
  assert.equal(verifyPresentation(run.receipts, rows, [before, after]), undefined);
  assert.match(verifyPresentation(run.receipts, rows, [after, after]), /step 0.*pixels/);
  assert.match(verifyPresentation(run.receipts, rows, [before, before]), /step 1.*pixels/);
});

test("paired comparisons revalidate whole routes including the omitted-button path", () => {
  const enter = {inputs:"-:6",expect:{lamp:0}};
  const tap = {inputs:"a+b:2 -:4",expect:{lamp:1},proof:{without:"a",field:"lamp",region:[0,0,8,8],minimum:1}};
  const reset = {inputs:"start:6",expect:{lamp:0},proof:{sameAs:0}};
  const run = (steps,max=30)=>gameGoals({light:{steps}},new Map(),32,max,3);
  assert.equal(run([enter,tap,reset]).size,1);
  assert.throws(()=>run([enter,tap,reset],29),/29 frames/);
  assert.throws(()=>read({light:{steps:[enter,tap,reset]}}));
  for (const proof of [
    {without:"select"},{without:"a",field:"other"},{without:"a",minimum:1},
    {without:"a",region:[2,3,2,2],minimum:6},{without:"a",region:[150,1,16,8]},
    {without:"a",audio:"yes"},{without:"a",observed:1},{sameAs:0},
    {sameAs:1},{sameAs:0,ignore:[[0,0,160,144]]},
  ]) assert.throws(()=>run([enter,{...tap,proof}]));
});

test("tick comparisons charge the omitted-button prefix and require explicit pixel-only mode", () => {
  const opening = {inputs:"-:6",expect:{lamp:0}};
  const tap = {inputs:"a+b:2 -:4",expect:{lamp:1},proof:{without:"a",region:[0,0,8,8],minimum:1}};
  const run = (proof,max=30)=>gameGoals({check:{probe:"sync",steps:[
    opening,tap,{inputs:"-:6",expect:{lamp:1},proof},
  ]}},new Map(),32,max,3);
  const pixels = {sameAs:0,pixelsOnly:true};
  assert.equal(run(pixels).size,1);
  assert.throws(()=>run(pixels,29),/29 frames/);
  assert.throws(()=>run({sameAs:0}),/reassert/);
  assert.throws(()=>run({sameAs:2,pixelsOnly:true}),/earlier/);
  assert.throws(()=>run({...pixels,pixelsOnly:1}));
  tap.proof.audio=true;
  assert.throws(()=>run(pixels),/audio/);
});

test("generated checks are bounded inputs, never memory writes, presets or verdicts", () => {
  const goals = read({ smoke: fixed, door: search });
  assert.deepEqual(goals.get("door"), { ...search, screen: false });
  assert.deepEqual(goals.get("smoke"), { ...fixed, screen: false });
  assert.equal(read(undefined).size, 0);
  for (const bad of [
    null,
    [],
    { "../a": fixed },
    { first: fixed, second: fixed, third: fixed, fourth: fixed, fifth: fixed },
    ...[
      { ...search, start: { x: 3 } },
      { ...search, expect: {} },
      { ...search, status: "passed" },
      { ...search, moves: [] },
      { ...search, moves: ["up+a+down:1"] },
      { ...search, inputs: "left+right:3" },
      { ...search, depth: 0 },
      { ...search, moves: ["right:$n"] },
      { ...search, expect: { win: 32768 } },
      { ...search, moves: ["a:3600", "b:3600", "select:3600", "start:3600"] },
      { ...fixed, steps: [] },
      { ...fixed, inputs: "a:1" },
      { ...fixed, screen: "yes" },
      { steps: [{ ...fixed.steps[0], path: "file" }] },
      { steps: [{ ...fixed.steps[0], expect: { "x:i16": 3 } }] },
      ...["a:0", "a:3600 -:1", "-:1 ".repeat(65), "down+down:1", "right+b+left:1", "nope:3", "x"].map((inputs) => ({
        steps: [{ inputs, expect: { x: 1 } }],
      })),
    ].map((request) => ({ check: request })),
  ])
    assert.throws(() => read(bad), JSON.stringify(bad));
});

test("file goals share input limits but accept no injected hints, starts, or results", () => {
  const entry = { moves: ["left+a:4", "up+right:8"], expect: { score: 4 } };
  assert.deepEqual(fileGoal("gate", entry), { ...entry, depth: 12, screen: false });
  for (const extra of [
    { inputs: "left:1" },
    { start: { score: 4 } },
    { status: "passed" },
    { depth: 33 },
    { moves: ["up+down:1"] },
    { moves: ["a:3600", "a:3600", "a:3600", "a:3600"] },
  ])
    assert.throws(() => fileGoal("gate", { ...entry, ...extra }));
  const files = new Map([["gate", { goal: entry }]]);
  assert.throws(() => gameGoals({ hold: search }, files, 4, 7199), /7199/);
  assert.equal(gameGoals({ hold: search }, files, 4, 7200).size, 1);
  assert.throws(() => gameGoals({ hold: { ...search, setup: "start:4" } }, files, 4, 7203), /7203/);
  assert.equal(gameGoals({ hold: { ...search, setup: "start:4" } }, files, 4, 7204).size, 1);
  assert.throws(() => read({ gate: { ...search, setup: "up+down:1" } }), /opposite/);
  const named = { "record.pearls": 65535, "motes[2].x": 42 };
  assert.deepEqual(fileGoal("named", { ...entry, expect: named }).expect, named);
  assert.throws(() => fileGoal("bad", { ...entry, expect: { "../x": 1 } }));
  assert.throws(() => read({ gate: fixed }, files), /distinct/);
});

test("file and generated checks share names, count and frame allowance", () => {
  const long = (n) =>
    new Map([
      [
        "written",
        {
          steps: Array.from({ length: n }, () => ({
            inputs: [{ buttons: [], frames: 3600 }],
          })),
        },
      ],
    ]);
  assert.equal(read({ round: search }, long(3)).size, 1);
  assert.throws(() => read({ written: fixed }, long(1)), /distinct/);
  assert.throws(() => read({ round: search }, long(4)), /14400/);
  assert.throws(() => read({ a: fixed, b: fixed, c: fixed, d: fixed }, long(1)), /four/);
});

test("inputs are scoped to project, worker and checked digest and cannot preserve a verdict", async (t) => {
  const worker = {};
  const settings = { ...search, inputs: "right:2" };
  const checks = { point: settings };
  const { root } = await cGame(t, { "src/baked/index.json": JSON.stringify({ checks }) });
  const project = { projectRoot: root };
  const history = startGoals(worker, project, "first", undefined, checks);
  const playback = [];
  const play = async ({ steps }) => {
    playback.push(steps[0].inputs);
    return { status: "passed", frame: 122 };
  };
  const noSearch = () => assert.fail("No search needed");
  const first = await runGoal("point", settings, history, play, noSearch, { images: [] });
  assert.equal(first.source, "preview");
  assert.equal(await goalSteps({}, project, "first", "point"), undefined);
  assert.equal(await goalSteps(worker, { projectRoot: "two" }, "first", "point"), undefined);
  await assert.rejects(goalSteps(worker, project, "second", "point"), /exact ROM/);
  assert.equal((await goalSteps(worker, project, "first", "point"))[0].inputs, "right:2");
  retireGoals(worker);
  await assert.rejects(goalSteps(worker, project, "first", "point"), /exact ROM/);
  const edit = startGoals(worker, project, "second");
  const reused = await runGoal("point", { ...settings, inputs: "left:1" }, edit, play, noSearch, { images: [] });
  assert.equal(reused.source, "replay");
  assert.deepEqual(playback, ["right:2", "right:2"]);
  const changed = startGoals(worker, project, "third");
  const different = await runGoal(
    "point",
    { ...settings, expect: { x: 5 }, inputs: "left:1" },
    changed,
    play,
    noSearch,
    { images: [] },
  );
  assert.equal(different.source, "preview");
  assert.equal(playback.at(-1), "left:1");
  startGoals(worker, project, "fourth");
  assert.equal(await goalSteps(worker, project, "fourth", "point"), undefined);
});

test("a broken fixed route stops, reports its exact expectation and never invokes a search", async () => {
  const worker = {};
  const history = startGoals(worker, project, "rom");
  const play = async ({ steps, screens }) => {
    assert.deepEqual(screens, []);
    assert.deepEqual(steps[0], { inputs: "start:2 -:3", expect: { variables: fixed.steps[0].expect } });
    return { status: "failed", step: 0, frame: 125, problem: "bad turn" };
  };
  const result = await runGoal("turn", fixed, history, play, () => assert.fail("A fixed route must not be repaired"), {
    images: [],
  });
  assert.deepEqual(result.expected, fixed.steps[0].expect);
  assert.equal(result.step, 0);
  assert.equal(await goalSteps(worker, project, "rom", "turn"), undefined);
});

test("V3 fixed checks may sample two distinct existing steps, while search and V2 stay boolean", () => {
  const select = (screen) => ({ steps: [...fixed.steps, ...fixed.steps], screen });
  const v3 = (capture) => gameGoals({ pan: capture }, new Map(), 32, 14400, 3).get("pan");
  assert.deepEqual(v3(select([0, 1])).screen, [0, 1]);
  assert.deepEqual(v3(select([0])).screen, [0]);
  assert.equal(v3(select(true)).screen, true);
  for (const bad of [[], [2], [-1], [0, 0], [true], [0, 1, 2], [1.5], ["0"]])
    assert.throws(() => v3(select(bad)), /pan/);
  assert.throws(() => v3({ ...search, screen: [0] }), /pan/);
  assert.throws(() => read({ pan: select([0, 1]) }), /pan/);
});
