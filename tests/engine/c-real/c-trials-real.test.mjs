import assert from "node:assert/strict";
import test from "node:test";
import { builtFiles, cMain, cStudio, shown } from "../c-game-fixture.mjs";

const skip = !process.env.GB_STUDIO_TOOLCHAIN_ROOT;
const meta = { "hermretro/playtests": true };

test(
  "power cycles see the selected cartridge image and cannot change the live save, recording or release",
  { skip },
  async (t) => {
    const studio = await cStudio(t, "Cycle", meta);
    const { call, write, attempt } = studio;
    await write("gbdk.json", JSON.stringify({ name: "Cycle", author: "", saveKiB: 32 }));
    await write(
      "src/main.c",
      cMain(
        ["__at(0xbfff) volatile uint8_t saved;", "volatile uint8_t stage;"],
        "ENABLE_RAM; SWITCH_RAM(3); stage = saved == 23 ? 3 : 1; saved = 23; DISABLE_RAM;",
      ),
    );
    await shown(studio);
    await call("emulator_run", { romPath: "build/game.gbc", recording: {} });
    const files = await builtFiles(studio.root);
    const before = await call("emulator_status");
    const run = (args) => call("emulator_trials", { inputs: "-:2", read: ["stage"], ...args });
    assert.equal((await attempt("emulator_trials", { inputs: "-:1" }, {})).isError, true);
    assert.deepEqual((await run({ boot: "retained" })).rows, [[122, 3]]);
    assert.deepEqual((await run({ boot: "corrupt", corruptByte: 32767 })).rows, [[122, 1]]);
    assert.deepEqual((await run({ boot: "corrupt", corruptByte: 0 })).rows, [[122, 3]]);
    assert.deepEqual((await run({ boot: "fresh", release: { stage: 1 } })).failed, {});
    const wrong = await run({ boot: "fresh", release: { stage: 3 } });
    assert.deepEqual(wrong.failed.release, [0]);
    assert.deepEqual(wrong.observedStart, [[0, 120, 1]]);
    assert.deepEqual((await run({ start: { stage: 9 } })).rows, [[before.frame + 2, 9]]);
    assert.equal(
      (await attempt("emulator_trials", { boot: "fresh", inputs: "-:1", start: { stage: 9 }, release: { stage: 9 } }))
        .isError,
      true,
    );
    assert.deepEqual((await run({ boot: "retained" })).rows, [[122, 3]]);
    const after = await call("emulator_status");
    assert.equal(after.frame, before.frame);
    assert.ok(before.recording);
    assert.deepEqual(after.recording, before.recording);
    assert.deepEqual(await builtFiles(studio.root), files);
    assert.equal((await call("emulator_inspect", { view: "memory", symbol: "stage", length: 1 })).value, 1);
    await call("emulator_close");
  },
);

test(
  "an isolated jump grid rewinds held input and exposes a transient drop, a missed wait and the widest HUD",
  { skip },
  async (t) => {
    const studio = await cStudio(t, "Jump", meta);
    const { call, attempt } = studio;
    await studio.write(
      "src/main.c",
      cMain(
        ["volatile int16_t x; volatile uint8_t hp=5, age, jumped, score=9;"],
        "",
        "uint8_t pad=joypad(); if(pad&J_RIGHT)x++; if(pad&J_A)jumped++; if(pad&J_B){age++; hp=age==2?4:5; score=age==2?100:9;}",
      ),
    );
    await shown(studio);
    await call("emulator_step", { buttons: ["right"], frames: 3 });
    const before = await call("emulator_status");
    const grid = await call("emulator_trials", {
      inputs: "a:$hold -:2",
      start: { "x:i16": "$pos" },
      vary: { pos: [-2, -1, 0, 1, 2], hold: [1, 2, 3] },
      read: ["x:i16", "jumped"],
      saveAs: "jump",
      compare: "jumped",
    });
    assert.equal(grid.rows.length, 15);
    assert.deepEqual(
      grid.rows.map((row) => row.slice(-2)),
      grid.rows.map(([pos, hold]) => [pos, hold]),
    );
    assert.ok(grid.adjacent.changes.length);
    assert.equal(grid.evidence, undefined);
    const sweep = await call("emulator_trials", {
      reuse: "jump",
      vary: { hold: "1..5:2" },
      saveAs: "short",
    });
    assert.deepEqual(sweep.columns, ["hold", "frame", "x:i16", "jumped"]);
    assert.deepEqual(
      sweep.rows.map((row) => row.at(-1)),
      [1, 3, 5],
    );
    assert.equal(sweep.temporary, undefined);
    assert.equal(sweep.adjacent, undefined);
    assert.equal(
      (await attempt("emulator_trials", { reuse: "short", saveAs: "short", vary: { hold: "0..200" } })).isError,
      true,
    );
    assert.deepEqual((await call("emulator_trials", { reuse: "short" })).rows, sweep.rows);
    const wait = await call("emulator_trials", {
      route: "jump",
      vary: { hold: [1, 5] },
      until: { variable: "jumped", equals: 2 },
      detail: "full",
    });
    assert.deepEqual(wait.failed.until, [0]);
    assert.equal(wait.rows[1][1], before.frame + 2);
    const idle = await call("emulator_trials", {
      inputs: ["b:6", "-:6"],
      guard: "hp",
      hud: [{ x: 144, y: 0, text: "{score}" }],
      expect: { hp: 5 },
      detail: "full",
    });
    assert.deepEqual(idle.failed, {});
    assert.equal(idle.evidence[0].drop.frame, before.frame + 2);
    assert.equal(idle.evidence[0].hud.clipped[0].right, 8);
    assert.deepEqual(idle.evidence[1].hud.clipped, []);
    assert.equal(idle.evidence[1].drop, undefined);
    for (const options of [
      { inputs: ["-:2", "invalid:3"] },
      { inputs: "-:1", start: { hp: 256 } },
      { inputs: "-:1", boot: "retained" },
      { inputs: "-:1", read: ["typo"] },
      { inputs: "-:3600", vary: { x: [1, 2, 3, 4] }, start: { hp: "$x" } },
    ]) {
      assert.equal((await attempt("emulator_trials", options)).isError, true);
    }
    const after = await call("emulator_status");
    assert.deepEqual(after.activeButtons, before.activeButtons);
    assert.equal(after.frame, before.frame);
    await call("emulator_close");
  },
);

test("HermRetro catches an overflow between route endpoints and gaps beyond the first 120 frames", { skip }, async (t) => {
  const studio = await cStudio(t, "Sprites", meta);
  await studio.write(
    "src/main.c",
    cMain(
      ["volatile uint8_t age;"],
      "",
      "uint8_t i; uint8_t pad=joypad(); if(pad&J_A){age++; if(age==132)vsync();} for(i=0;i<11;i++) move_sprite(i,i?20:0,age==130?30:0);",
    ),
  );
  await shown(studio);
  const boot = await studio.call("emulator_run", { romPath: "build/game.gbc", recording: {} });
  const plain = await studio.attempt("emulator_step", { inputs: "-:1" }, {});
  assert.equal(plain.structuredContent.monitor, undefined);
  const raw = await studio.attempt("emulator_step", { route: [{ inputs: "a:150" }, { inputs: "-:8" }], includeImages: false });
  assert.equal(raw._meta?.spriteFrame, undefined);
  const step = raw.structuredContent;
  const [first, last] = step.monitor.steps;
  assert.equal(first.sprites.peak, 11);
  assert.equal(first.sprites.over, 1);
  assert.equal(first.sprites.excludedObjects, 1);
  assert.deepEqual(first.sprites.overLineSlots, [10]);
  assert.deepEqual(first.sprites.hiddenBlockers, [0]);
  assert.equal(first.sprites.longestOver, 1);
  assert.equal(first.sprites.overStart, first.sprites.frame);
  assert.equal(first.joypad.longestOffset, first.joypad.firstGaps[0]);
  assert.equal(first.sprites.examples[0].frame > first.startFrame + 120, true);
  assert.equal(first.joypad.activeFrames, 149);
  assert.ok(first.vsync.activeFrames >= 149);
  assert.equal(first.joypad.firstGaps[0] > 120, true);
  assert.equal(last.sprites.frames, 8);
  await studio.call("emulator_recording", { action: "stop", outcome: "passed" });
  const reply = await studio.attempt("emulator_replay", {
    romPath: "build/game.gbc",
    recordingPath: boot.recording.recordingPath,
    recording: false,
  });
  const replay = reply.structuredContent;
  assert.equal(reply._meta.spriteFrame.frame, first.sprites.firstRisk.frame);
  assert.ok(reply._meta.spriteFrame.data.startsWith("iVBOR"));
  assert.equal(replay.monitor.steps[0].riskPng, undefined);
  assert.equal(replay.replay.status, "matched");
  assert.equal(replay.monitor.steps[0].sprites.over, 1);
  assert.deepEqual(replay.monitor.steps[0].sprites.overLineSlots, [10]);
  assert.equal(replay.monitor.steps[0].sprites.frame, first.sprites.frame);
  await studio.call("emulator_close");

  // Align a single B tap with the original missing poll, carrying A through both transitions.
  await studio.call("emulator_run", { romPath: "build/game.gbc", initialFrames: first.startFrame });
  const offset = first.joypad.longestOffset;
  const tap = await studio.call("emulator_step", {
    inputs: `a:${offset} a+b:1 a:3`,
    includeImages: false,
  });
  assert.deepEqual(tap.monitor.steps[0].joypad.firstUnpolled, { button: "b", offset, frames: 1 });
  await studio.call("emulator_close");
});
