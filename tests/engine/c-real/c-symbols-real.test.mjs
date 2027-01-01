// A C game's variables read by name from the build the engine's emulator (PyBoy) runs, built by the real GBDK, all
// from the toolchain GB_STUDIO_TOOLCHAIN_ROOT names. Skipped, saying so, without one: the fast checks skip it, and the
// acceptance check runs it with its toolchain (tests/acceptance/c_games.py). By hand:
//   GB_STUDIO_TOOLCHAIN_ROOT=<setup root>/toolchain node --import ./tests/engine/register.mjs --test tests/engine/c-real/c-symbols-real.test.mjs
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { runtimeExecutablePaths } from "../../../engine/src/platform.js";
import { cMain, cStudio, shown } from "../c-game-fixture.mjs";

const TOOLCHAIN = process.env.GB_STUDIO_TOOLCHAIN_ROOT;
const tools = TOOLCHAIN ? runtimeExecutablePaths(TOOLCHAIN) : undefined;
const MISSING =
  tools && existsSync(tools.gbdkCompiler) && existsSync(tools.emulatorPython)
    ? false
    : `no GBDK and PyBoy in GB_STUDIO_TOOLCHAIN_ROOT (${TOOLCHAIN ?? "unset"})`;
if (MISSING) test(`C symbols with the real toolchain: skipped, ${MISSING}`, { skip: MISSING }, () => {});

test("a variable in cartridge RAM is refused while the cartridge has none, the game has it disabled, or it has more than one bank", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t, "Saves");
  const saving = (body) => cMain(["__at(0xA010) uint8_t saved;"], body);
  const refusal = async (said) => {
    const result = await studio.attempt("emulator_inspect", { view: "memory", symbol: "saved", length: 1 });
    assert.equal(result.structuredContent.code, "SYMBOL_NOT_READABLE", result.structuredContent.error);
    assert.equal(result.structuredContent.value, undefined);
    assert.match(result.structuredContent.error, said);
  };
  await studio.write("src/main.c", saving("ENABLE_RAM; saved = 0x5A;"));
  await shown(studio);
  await refusal(/saved is in cartridge RAM, and this cartridge has none/);
  await studio.write("gbdk.json", JSON.stringify({ name: "Saves", author: "", saveKiB: 8 }));
  await studio.write("src/main.c", saving("ENABLE_RAM; saved = 0x5A; DISABLE_RAM;"));
  await shown(studio);
  await refusal(/reads 0xFF in every byte on this frame, as it does while the game has it disabled: the tool cannot tell/);
  await studio.write("gbdk.json", JSON.stringify({ name: "Saves", author: "", saveKiB: 32 }));
  await studio.write("src/main.c", saving("ENABLE_RAM; SWITCH_RAM(0); saved = 0x11; SWITCH_RAM(1); saved = 0x22;"));
  await shown(studio);
  await refusal(/has 32 KiB of it in 4 banks: its window at 0xa000 shows whichever bank the game has selected/);
  await studio.call("emulator_close");
});

test("a variable in work RAM's window at 0xd000 is read while the game has bank 1 selected, and refused while it has another", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t, "Banks");
  const banking = (body) => cMain(["__at(0xCFFF) volatile uint8_t edge[2];", "__at(0xD010) volatile uint8_t marker;", "volatile uint8_t lives = 7;"], body);
  const read = (symbol, length = 1) => studio.attempt("emulator_inspect", { view: "memory", symbol, length });
  await studio.write("src/main.c", banking("edge[0] = 5; SVBK_REG = 2; marker = 0x22; SVBK_REG = 1; marker = 0x11; SVBK_REG = 0;"));
  await shown(studio);
  assert.equal((await read("marker")).structuredContent.value, 0x11, "bank 0 in SVBK selects bank 1");
  assert.equal((await read("edge", 2)).isError, undefined);
  await studio.write("src/main.c", banking("edge[0] = 5; SVBK_REG = 1; marker = 0x11; SVBK_REG = 2; marker = 0x22;"));
  await shown(studio);
  for (const [symbol, length, address] of [
    ["marker", 1, "0xd010"],
    ["edge", 2, "0xcfff"],
  ]) {
    const refused = (await read(symbol, length)).structuredContent;
    assert.equal(refused.code, "SYMBOL_NOT_READABLE", refused.error);
    assert.equal(refused.value, undefined);
    assert.match(refused.error, new RegExp(`${symbol} \\(${address}\\) reaches work RAM's window at 0xd000, which shows bank 2 on this frame`));
  }
  assert.equal((await read("edge")).structuredContent.value, 5);
  assert.equal((await read("lives")).structuredContent.value, 7);
  const held = await studio.call("emulator_inspect", { view: "memory", region: "wram", bank: 1, offset: 0x10, length: 1 });
  assert.equal(held.hex, "11", "bank 1 still holds the value the name was given");
  await studio.call("emulator_close");
});

const COUNTER = [
  cMain(
    ['#include "far.h"', "volatile uint16_t frames;", "volatile uint8_t lives = 3;", "volatile uint32_t big;", "uint8_t buffer[300];", "const uint8_t table[4] = {1, 2, 3, 4};", "__at(0xA010) uint8_t saved;"],
    "ENABLE_RAM; saved = 0x5A; big = 0x11223344; buffer[0] = 7; buffer[255] = 9;",
    "frames++;",
  ),
  "#pragma bank 255\n#include <gb/gb.h>\n#include <stdint.h>\nBANKREF(far_data)\nconst uint8_t far_data[4] = {1, 2, 3, 4};\n",
  "#include <gb/gb.h>\n#include <stdint.h>\nBANKREF_EXTERN(far_data)\nextern const uint8_t far_data[];\n",
];

test("a C variable is read by name from the running build, each width, and refused with why", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t, "Counter");
  await studio.write("gbdk.json", JSON.stringify({ name: "Counter", author: "", saveKiB: 8 }));
  const [mainSource, far, farHeader] = COUNTER;
  await studio.write("src/main.c", mainSource);
  await studio.write("src/far.c", far);
  await studio.write("src/far.h", farHeader);
  await shown(studio);
  const read = (symbol, length) => studio.call("emulator_inspect", { view: "memory", symbol, length });
  const before = await read("frames", 2);
  assert.deepEqual([before.symbol, before.region, before.length], ["frames", "wram", 2]);
  await studio.call("emulator_step", { buttons: [], frames: 10 });
  assert.equal((await read("frames", 2)).value, before.value + 10, "ten frames counted ten");
  assert.equal((await read("lives", 1)).value, 3);
  const big = await read("big", 4);
  assert.deepEqual([big.hex, big.value], ["44332211", undefined]);
  const buffer = await read("buffer", 256);
  assert.deepEqual([buffer.hex.length, buffer.hex.slice(0, 2), buffer.hex.slice(-2)], [512, "07", "09"]);
  const saved = await read("saved", 1);
  assert.deepEqual([saved.region, saved.address, saved.value], ["sram", "0xa010", 0x5a]);
  const bank = await read("_current_bank", 1);
  assert.equal(bank.region, "hram");

  const refusal = async (input, code, said) => {
    const result = await studio.attempt("emulator_inspect", { view: "memory", length: 1, ...input });
    assert.equal(result.structuredContent.code, code, result.structuredContent.error);
    assert.match(result.structuredContent.error, said);
  };
  await refusal({ symbol: "frams" }, "SYMBOL_NOT_FOUND", /Nearest: frames/);
  await refusal({ symbol: "far_data" }, "SYMBOL_NOT_READABLE", /in bank \d+ at 0x4\w+: a banked symbol/);
  await refusal({ symbol: "table" }, "SYMBOL_NOT_READABLE", /outside work RAM, high RAM and cartridge RAM/);
  await refusal({ symbol: "buffer", length: 257 }, "INVALID_INPUT", /1 to 256 bytes/);

  const record = path.join(studio.root, "build/game.gbc.debug/build.json");
  const built = await readFile(record, "utf8");
  await writeFile(record, JSON.stringify({ romSha256: "0".repeat(64) }));
  await refusal({ symbol: "frames" }, "SYMBOLS_DO_NOT_MATCH", /not the build the selected game's symbols describe/);
  await writeFile(record, built);
  assert.equal((await read("lives", 1)).value, 3);

  await studio.write("scratch/other.c", "#include <gb/gb.h>\nvoid main(void) { for (;;) vsync(); }\n");
  const other = await studio.call("rom_build", { sourcePath: "scratch/other.c" });
  await studio.call("emulator_run", { romPath: other.outputPath });
  await refusal({ symbol: "frames" }, "SYMBOLS_DO_NOT_MATCH", /running ROM \(\w+\) is not the build/);
  await studio.call("emulator_close");
});

test("after a frame step the game is in its next update: a changed count says one completed, and a copy taken at its completion holds that update's value", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t, "Updates");
  const update = (work) =>
    cMain(["volatile uint8_t level, copy, updates;", "volatile uint16_t sink;"], "", `level++; for (uint16_t i = 0; i < ${work}; i++) sink++; copy = level; updates++;`);
  const read = async (symbol) => (await studio.call("emulator_inspect", { view: "memory", symbol, length: 1 })).value;
  for (const [work, everyOther] of [
    [300, false],
    [900, true],
  ]) {
    await studio.write("src/main.c", update(work));
    await shown(studio);
    const counts = [await read("updates")];
    for (let step = 0; step < 8; step += 1) {
      await studio.call("emulator_step", { buttons: [], frames: 1 });
      const [level, copy, updates] = [await read("level"), await read("copy"), await read("updates")];
      assert.equal(level, (updates + 1) & 0xff, `${work}: the next update has already changed level`);
      assert.equal(copy, updates, `${work}: the copy taken as the last update completed holds its level`);
      counts.push(updates);
    }
    const advanced = counts.slice(1).map((count, index) => (count - counts[index]) & 0xff);
    const alternates = advanced.every((step, index) => step <= 1 && step !== advanced[index + 1]);
    assert.ok(everyOther ? alternates : advanced.every((step) => step === 1), `${work}: ${advanced}`);
    await studio.call("emulator_close");
  }
});

test("a C game asking for source debugging is told it does not apply, and what does", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t, "Debug");
  const build = await studio.call("rom_build");
  const says = ({ code, error }, expected) => {
    assert.equal(code, expected, error);
    assert.match(error, /^This game is written in C: GB Studio's source debugging/);
    assert.match(error, /no rebuild changes that\. Read a variable by its C name with emulator_inspect/);
  };
  const told = async (tool, input, code) => says((await studio.attempt(tool, input)).structuredContent, code);
  await told("emulator_run", { romPath: build.rom.path, debugMode: "source" }, "SOURCE_DEBUG_UNAVAILABLE");
  await studio.call("emulator_run", { romPath: build.rom.path });
  const missing = await studio.attempt("emulator_step", { buttons: [], frames: 2, until: [{ variable: "missing_global", changes: true }] });
  assert.equal(missing.structuredContent.code,"SYMBOL_NOT_FOUND");
  const scene = await studio.attempt("emulator_step",{buttons:[],frames:2,watch:{scene:true}});
  assert.equal(scene.structuredContent.code,"INVALID_INPUT");
  await told("emulator_debug", {}, "SOURCE_DEBUG_DISABLED");
  says((await studio.call("emulator_step", { buttons: [], frames: 2, debug: {} })).debug, "SOURCE_DEBUG_DISABLED");
  await studio.call("emulator_close");
});

test("C waits, change logs, final reads and missed route conditions agree on the paused frame", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t, "Wait");
  await studio.write("src/main.c", cMain(["volatile uint16_t points;"], "points = 50000;", "if (joypad() & J_RIGHT) points++;"));
  await shown(studio);
  const variable = "points:u16";
  const read = { variableNames: [variable] };
  const step = await studio.call("emulator_step", {
    buttons: ["right"], frames: 60, until: [{variable, equals: 50003}], watch: read, debug: read, includeImages: false,
  });
  assert.equal(step.stopped.frame, step.frame);
  assert.equal(step.events.at(-1).value, 50003);
  assert.equal(step.debug.variables[0].value, 50003);
  const inputs = [{ buttons: [], frames: 4 }];
  const route = [{ inputs, expect: { variables: { [variable]: 50003 } } }, { inputs }];
  const compact = await studio.call("emulator_step", { route, includeImages: false });
  assert.deepEqual(compact.route.steps, compact.samples.map(({ frame }) => ({ frame })));
  assert.equal(compact.route.status, "completed");
  const full = await studio.call("emulator_step", { route, detail: "full", includeImages: false });
  assert.equal(full.route.steps[0].observed.variables[0].value, 50003);
  assert.equal(full.route.steps[1].startFrame, full.route.steps[0].frame);
  const missed = await studio.call("emulator_step", {
    route: [{inputs,until:{variable,equals:50012}},{inputs}], includeImages: false,
  });
  assert.equal(missed.route.status, "stopped");
  assert.equal(missed.route.steps.length, 1);
  assert.equal(missed.route.steps[0].observed.variables[0].value, 50003);
  await studio.call("emulator_close");
});

test("tap trials detect ignored, intermittent and spontaneous changes without moving the live game", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t);
  await studio.write("src/main.c", cMain(
    ["volatile int16_t hit;", "volatile uint8_t count;"],
    "hit = 0; count = 0;",
    "++count; if ((count & 1) && (joypad() & J_A)) { hit = -300; set_bkg_tile_xy(1, 0, count); } if (!(count & 1)) set_bkg_tile_xy(0, 0, count);",
  ));
  const build = await studio.call("rom_build");
  await studio.call("emulator_run", { romPath: build.rom.path, recording: {} });
  const step = (buttons) => studio.call("emulator_step", { buttons, frames: 4, includeImages: false });
  await step([]);
  const tap = { button: "a", variable: "hit:i16", expected: -300, offsets: 8 };
  const probe = (extra) => studio.call("emulator_input_test", { ...tap, ...extra });
  const status = () => studio.call("emulator_status");
  const before = await status();
  const recording = () => studio.call("emulator_recording", { action: "status" });
  const original = await recording();
  const observed = await studio.call("emulator_observe", {
    layout: [{ x: 88, y: 88, text: "LEAD BALLOON" }], includeImages: false,
  });
  assert.deepEqual(observed.layout, { boxes: 1, clipped: [{ index: 0, right: 24 }], overlaps: [] });
  assert.equal(observed.romSha256, build.rom.sha256);
  assert.equal(observed.frame, before.frame);
  const profile = await studio.call("emulator_input_test", {profileFrames: 60});
  assert.equal(profile.frame, before.frame);
  assert.equal(profile.romSha256, build.rom.sha256);
  assert.equal(profile.profile.joypad.activeFrames,30);
  assert.equal(profile.profile.joypad.longestGap,1);
  assert.equal(profile.profile.vsync.activeFrames,60);
  assert.equal(profile.profile.joypad.firstGaps.length,4);
  assert.deepEqual(profile.profile.render.find(r=>r.routine==="set_bkg_tile_xy"),
    {routine:"set_bkg_tile_xy",calls:30,peak:1,gapFrames:30});
  const single = await probe();
  assert.equal(single.romSha256, build.rom.sha256);
  assert.equal(single.responded, 4);
  assert.equal(single.profile.joypad.activeFrames, 4);
  assert.equal(single.passed, false);
  assert.equal(single.missedOffsets.length, 4);
  assert.equal((await probe({ hold: 2 })).passed, true);
  assert.equal((await probe({ button: "b" })).responded, 0);
  assert.equal((await probe({ variable: "count", expected: undefined })).responded, 0);
  assert.equal((await probe({ expected: 0 })).inconclusiveOffsets.length, 8);
  const after = await status();
  assert.equal(after.frame, before.frame);
  assert.deepEqual(after.activeButtons, []);
  assert.deepEqual(await recording(), original);
  assert.equal((await studio.call("emulator_inspect", { view: "memory", symbol: "hit", length: 2 })).value, 0);
  const refused = async (extra) => assert.equal((await studio.attempt("emulator_input_test", { ...tap, ...extra })).isError, true);
  await refused({ variable: "hit" });
  await refused({ offsets: 65 });
  await refused({profileFrames: 10});
  await refused({ within: 1, hold: 2 });
  await step(["a"]);
  await refused({});
  const held = await status();
  const heldRecording = await recording();
  const neutral = await studio.call("emulator_input_test", {profileFrames: 60});
  // A still held on the test copy would make the odd frames draw too.
  assert.equal(neutral.profile.render.find(r => r.routine === "set_bkg_tile_xy").calls, 30);
  assert.equal((await status()).frame, held.frame);
  assert.deepEqual((await status()).activeButtons, ["a"]);
  assert.deepEqual(await recording(), heldRecording);
  await refused({});
});

test("one-call mechanic check and automatic input gaps leave the live recording intact", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t, "Tempo");
  await studio.write("src/main.c", cMain(
    ["volatile int16_t x;", "volatile uint8_t ticks;"],
    "x = 0; ticks = 0;",
    "if ((++ticks & 1) && (joypad() & J_RIGHT)) x -= 2;",
  ));
  const build = await studio.call("rom_build");
  const romPath = build.rom.path;
  const tryInput = {button:"right",variable:"x:i16",expected:-2};
  const boot = await studio.call("emulator_run", {romPath, recording:{}, tryInput, initialFrames:200});
  assert.equal(boot.inputCheck.passed,true);
  assert.equal(boot.inputCheck.responded,1);
  assert.deepEqual(boot.inputCheck.values,{neutral:0,pressed:-2});
  const status = () => studio.call("emulator_status");
  const original = await status();
  assert.equal(original.frame,200);
  const refused = await studio.attempt("emulator_run",{romPath,restart:true,tryInput:{...tryInput,variable:"missing"}});
  assert.ok(refused.isError);
  assert.deepEqual((await status()).recording,original.recording);
  const start = await studio.call("emulator_observe",{includeImages:false});
  const play = options => studio.call("emulator_step",{...options,includeImages:false});
  const neutral = await play({inputs:"-:16",debug:{variableNames:["x:i16"]}});
  assert.equal(neutral.debug.variables[0].value,0);
  assert.equal(neutral.inputGaps.skipped,8);
  assert.equal(neutral.inputGaps.longestGap,1);
  assert.equal(neutral.inputGaps.startFrame,start.frame);
  const invalid = await studio.attempt("emulator_step",{route:[{inputs:"right:16"},{inputs:"a+a:2"}]});
  assert.ok(invalid.isError);
  assert.equal((await status()).frame,neutral.frame);
  const route = await play({route:[{inputs:"right+a:16 -:4", expect:{variables:{"x:i16":-16}}},{inputs:"-:4"}]});
  assert.equal(route.route.status,"completed");
  assert.equal(route.inputGaps.skipped,10);
  assert.equal(route.frame,neutral.frame+24);
  const reused = await studio.call("emulator_run",{romPath,tryInput:{button:"b",variable:"ticks"}});
  assert.equal(reused.inputCheck.passed,false);
  assert.equal(reused.frame,route.frame);
  await studio.call("emulator_close");
});
