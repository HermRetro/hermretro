import assert from "node:assert/strict";
import test from "node:test";
import { cMain, cStudio, shown } from "../c-game-fixture.mjs";

const skip = !process.env.GB_STUDIO_TOOLCHAIN_ROOT;
const meta = { "hermretro/playtests": true };

test(
  "HermRetro searches with controller inputs, preserves live state and returns one exact playable path",
  { skip },
  async (t) => {
    const studio = await cStudio(t, "Explore", meta);
    const { call, attempt, write } = studio;
    await write(
      "src/main.c",
      cMain(
        ["volatile int16_t x; volatile uint8_t hazard, ready, age;"],
        "ready=1;",
        "uint8_t pad=joypad(); if(pad&J_RIGHT)x++; if(pad&J_LEFT)x--; hazard=(pad&J_B)!=0; if(pad&J_A)age=4; else if(age)age--; ready=!age;",
      ),
    );
    await shown(studio);
    await call("emulator_run", { romPath: "build/game.gbc", restart: true, recording: {} });
    await call("emulator_step", { inputs: "right:2" });
    const before = await call("emulator_status");
    const until = { variable: "x:i16", equals: -5 };
    const args = {
      inputs: ["left+b:8", "left:3", "right:2"],
      until,
      explore: { progress: "x:i16", lower: true, avoid: { variable: "hazard", equals: 1 } },
    };
    const search = async (changes) => (await call("emulator_trials", { ...args, ...changes })).exploration;
    const found = await search({});
    assert.equal(found.status, "found");
    assert.equal(found.inputs, "left:7");
    assert.equal(found.after[found.variables.indexOf("x:i16")], -5);
    assert.ok(found.excluded > 0);
    assert.deepEqual(await search({}), found);
    const partial = await search({ explore: { ...args.explore, depth: 1 } });
    assert.equal(partial.status, "partial");
    assert.equal(partial.inputs, "left:3");
    assert.equal(partial.trialPath, undefined);
    const blocked = await search({ inputs: "left+b:7" });
    assert.equal(blocked.status, "no_path");
    assert.equal(blocked.inputs, undefined);
    const simultaneous = await search({ inputs: "left:6 left+b:1" });
    assert.equal(simultaneous.status, "no_path");
    const ready = await search({
      inputs: "left+a:1 -:1",
      explore: { progress: "x:i16", lower: true, ready: "ready", depth: 1 },
    });
    assert.equal(ready.inputs, "a+left:1 -:4");
    assert.equal(ready.after[ready.variables.indexOf("ready")], 1);
    const varied = await search({ inputs: ["right:1", "left:$n"], vary: { n: "1..31" }, explore: {} });
    assert.equal(varied.status, "found");
    assert.equal(varied.inputs, "left:7");
    for (const edits of [
      { boot: "fresh" },
      { start: { hazard: 1 } },
      { setup: "-:1" },
      { expect: { hazard: 0 } },
      { explore: { lower: true } },
      { explore: { progress: "missing" } },
      { explore: { avoid: { variable: "hazard", equals: 0 } } },
      { until: undefined },
    ]) {
      assert.equal((await attempt("emulator_trials", { ...args, ...edits })).isError, true);
    }
    assert.equal((await attempt("emulator_trials", args, {})).isError, true);
    const after = await call("emulator_status");
    assert.deepEqual(after.recording, before.recording);
    assert.equal(after.frame, before.frame);
    assert.deepEqual(after.activeButtons, before.activeButtons);
    const step = await call("emulator_step", {
      trialPath: varied.trialPath,
      debug: { variableNames: ["x:i16"] },
      includeImages: false,
    });
    assert.equal(step.debug.variables[0].value, -5);
    assert.equal(step.frame, before.frame + found.frames);
    assert.ok(step.recordingSpan);
    assert.equal((await attempt("emulator_step", { trialPath: varied.trialPath })).isError, true);
    assert.equal((await call("emulator_status")).frame, step.frame);
    await call("emulator_close");
  },
);

test("HermRetro chains turns around a hazard, unlocks a gate, and saves only confirmed moves", { skip }, async (t) => {
  const studio = await cStudio(t, "Waypoints", meta);
  const { call, attempt, write } = studio;
  await write(
    "src/main.c",
    cMain(
      ["volatile int16_t px; volatile uint8_t py, key, room, hp, boss;"],
      "hp=3; boss=2;",
      `uint8_t pad=joypad();
      if (pad & J_RIGHT) px++;
      if (pad & J_DOWN) py++;
      if (pad & J_UP && py) py--;
      if (px==1 && py<2 && hp) hp--;
      if (px==3 && py==2) key=1;
      if (px==3 && !py && key) room=2;
      if (room==2 && (pad & J_A) && boss) boss--;`,
    ),
  );
  await shown(studio);
  const before = await call("emulator_status");
  const targets = [{ "px:i16": 0, py: [2, 4] }, { "px:i16": 3, key: 1 }, { room: 2, py: 0 }, { boss: 0 }];
  const explore = { targets, avoid: { variable: "hp", below: 3 }, savePath: "gate" };
  const inputs = ["right:5", "down:5", "up:5", "a:5"];
  const result = (await call("emulator_trials", { inputs, explore })).exploration;
  assert.equal(result.status, "found");
  assert.ok(result.excluded > 0);
  assert.equal(result.inputs, "down:2 right:3 up:2 a:2");
  assert.deepEqual(result.targetFrames, [2, 5, 7, 9]);
  assert.equal(result.savedPath, "gate");
  const expect = { key: 1, room: 2, boss: 0, hp: 3 };
  const again = await call("emulator_trials", { route: "gate", expect });
  assert.deepEqual(again.failed, {});
  const partial = (
    await call("emulator_trials", {
      inputs,
      explore: { ...explore, depth: 2, savePath: "incomplete" },
    })
  ).exploration;
  assert.equal(partial.status, "partial");
  assert.deepEqual(partial.targetFrames, [2, 5]);
  assert.equal(partial.savedPath, undefined);
  assert.equal((await attempt("emulator_trials", { route: "incomplete" })).isError, true);
  const chained = (
    await call("emulator_trials", {
      inputs,
      explore: { targets: targets.slice(0, 3), avoid: explore.avoid },
      until: { variable: "boss", equals: 0 },
    })
  ).exploration;
  assert.equal(chained.inputs, result.inputs);
  assert.match(result.trialPath, /^[a-f0-9]{12}$/);
  const trial = { trialPath: result.trialPath };
  assert.equal((await attempt("emulator_step", trial, {})).isError, true);
  assert.equal((await attempt("emulator_step", { ...trial, inputs: "a:1" })).isError, true);
  assert.equal((await attempt("emulator_step", { ...trial, savedRoute: "gate" })).isError, true);
  assert.deepEqual(chained.targetFrames, [2, 5, 7]);
  for (const invalid of [
    [],
    [{}],
    [{ py: [2] }],
    [{ py: [2, 0] }],
    [{ py: -1 }],
    [{ py: [60, 256] }],
    [{ missing: 4 }],
  ]) {
    assert.equal((await attempt("emulator_trials", { inputs, explore: { targets: invalid } })).isError, true);
  }
  assert.equal((await call("emulator_status")).frame, before.frame);
  const step = await call("emulator_step", {
    trialPath: result.trialPath,
    debug: { variableNames: Object.keys(expect) },
    includeImages: false,
  });
  assert.deepEqual(
    step.debug.variables.map((entry) => entry.value),
    Object.values(expect),
  );
  assert.equal(step.frame, before.frame + result.frames);
  await call("emulator_run", { romPath: "build/game.gbc", restart: true });
  assert.equal((await call("emulator_status")).frame, before.frame);
  assert.equal((await attempt("emulator_step", trial)).isError, true);
  await call("emulator_close");
});

test(
  "Moving targets and projectile damage are judged on private copies, including the hit frame",
  { skip },
  async (t) => {
    const studio = await cStudio(t, "Combat", meta);
    const { call, attempt, write } = studio;
    await write(
      "src/main.c",
      cMain(
        ["volatile int16_t px,bx; volatile uint8_t life,enemy,shot,age;"],
        "life=3; enemy=4; bx=10;",
        `uint8_t pad=joypad();
 if(pad&J_RIGHT)px++;
 if(pad&J_LEFT)px--;
 if(++age==4){age=0; bx++;}
 shot=(pad&J_B)!=0;
 if(shot && life)life--;
 if(((pad&J_A) && px==bx) || shot) { if(enemy)enemy--; }`,
      ),
    );
    await shown(studio);
    await call("emulator_run", { romPath: "build/game.gbc", restart: true, recording: {} });
    const before = await call("emulator_status");
    const explore = { hit: "enemy", protect: "life", track: [["px:i16", "bx:i16"]] };
    const args = { inputs: ["b:1", "left:4", "right+a:4"], explore };
    const search = async (changes) => (await call("emulator_trials", { ...args, ...changes })).exploration;
    const partial = await search({ explore: { ...explore, depth: 1 } });
    assert.equal(partial.status, "partial");
    assert.equal(partial.inputs, "a+right:4");
    assert.equal((await search({ inputs: "b:1" })).status, "no_path");
    assert.equal((await search({ inputs: "b:1", explore: { hit: "enemy" } })).status, "found");
    const found = await search({ explore: { ...explore, avoid: { variable: "shot", equals: 1 } } });
    assert.equal(found.status, "found");
    assert.ok(found.excluded > 0);
    assert.equal(found.after[found.variables.indexOf("enemy")], 3);
    assert.equal(found.after[found.variables.indexOf("life")], 3);
    assert.match(found.inputs, /^a\+right:\d+$/);
    assert.equal((await call("emulator_status")).frame, before.frame);
    for (const changes of [
      { until: { variable: "life", equals: 1 } },
      { explore: { ...explore, protect: "enemy" } },
      { explore: { ...explore, track: [["life", "life"]] } },
      { explore: { ...explore, track: [["life"]] } },
    ]) {
      assert.equal((await attempt("emulator_trials", { ...args, ...changes })).isError, true);
    }
    const live = await call("emulator_step", {
      trialPath: found.trialPath,
      debug: { variableNames: ["enemy", "life"] },
      includeImages: false,
    });
    assert.deepEqual(
      live.debug.variables.map((v) => v.value),
      [3, 3],
    );
    assert.ok(live.recordingSpan);
    await call("emulator_close");
  },
);

test("find only advances on a confirmed controller path and records live assertions", { skip }, async (t) => {
  const studio = await cStudio(t, "Find", meta);
  const { call, attempt, write } = studio;
  await write("src/main.c", cMain(["volatile uint8_t x, hp;"], "hp=3;", "if(joypad()&J_RIGHT)x++;"));
  await shown(studio);
  const boot = await call("emulator_run", { romPath: "build/game.gbc", recording: {} });
  const before = await call("emulator_status");
  const find = {
    inputs: ["right:3", "-:1"],
    explore: { targets: [{ x: 7 }], protect: "hp" },
    saveAs: "walk",
    expect: { x: 7, hp: 3 },
  };
  for (const bad of [
    { find, inputs: "a:1" },
    { find: { ...find, start: { x: 6 } } },
    { find: { ...find, expect: { bad: 1 } } },
  ])
    assert.equal((await attempt("emulator_step", bad)).isError, true);
  assert.equal((await attempt("emulator_step", { find }, {})).isError, true);
  const miss = await call("emulator_step", { find: { ...find, explore: { ...find.explore, depth: 1 } } });
  assert.equal(miss.advancedFrames, 0);
  assert.equal(miss.exploration.status, "partial");
  assert.equal(miss.unmet, undefined);
  assert.deepEqual((await call("emulator_status")).recording, before.recording);
  const played = await call("emulator_step", { find, includeImages: false });
  assert.equal(played.search.status, "found");
  assert.equal(played.route.status, "completed");
  assert.equal(played.frame, before.frame + 7);
  assert.ok(played.recordingSpan);
  const next = await call("emulator_step", {
    find: { tactics: "walk", explore: { targets: [{ x: 10 }] }, expect: { hp: 2 } },
  });
  assert.equal(next.route.status, "stopped");
  await call("emulator_recording", { action: "stop", outcome: "failed" });
  const replay = await call("emulator_replay", {
    romPath: "build/game.gbc",
    recordingPath: boot.recording.recordingPath,
    recording: false,
  });
  assert.equal(replay.replay.status, "matched");
  await call("emulator_close");
});
