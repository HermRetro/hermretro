import assert from "node:assert/strict";
import { mkdir, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { cChecks } from "../../../engine/src/debug/c-checks.js";
import { compileStepWatch } from "../../../engine/src/debug/step-watch.js";
import { playRoute, playStep } from "../../../engine/src/tool-domains/emulator-route.js";
import { emulatorSchemas } from "../../../engine/src/tool-domains/emulator-schemas.js";
import { cSymbolLocation, inspectCSymbols, noiVariables, readCSymbol } from "../../../engine/src/debug/c-symbols.js";
import { checkInspection } from "../../../engine/src/emulator/emulator-validation.js";
import { discoverProject } from "../../../engine/src/project/project.js";
import { DESCRIPTOR, cGame, engineServer } from "../c-game-fixture.mjs";
import { copyStarter } from "../support.mjs";

const ROM = "a".repeat(64);
const NOI = [
  "DEF .__.ABS. 0x0",
  "DEF l__BSS 0x0",
  "DEF _main 0x200",
  "DEF _table 0x222",
  "DEF ___bank_far_data 0x1",
  "DEF _frames 0xC0B1",
  "DEF _small 0xC0B3",
  "DEF _buffer 0xC0B4",
  "DEF _stack_top 0xDFFE",
  "DEF _saved 0xA010",
  "DEF __current_bank 0xFF90",
  "DEF _fast 0xFFFE",
  "DEF _far_data 0x14001",
  "",
].join("\n");

/** A C game holding `gameFiles` whose last build's debug folder holds `files` (build.json naming ROM and the game.noi
 * above unless given). */
async function built(t, files = {}, gameFiles = {}) {
  const game = await cGame(t, gameFiles);
  const debug = path.join(game.root, "build/game.gbc.debug");
  await mkdir(debug, { recursive: true });
  const all = { "build.json": JSON.stringify({ romSha256: ROM }), "game.noi": NOI, ...files };
  for (const [name, text] of Object.entries(all)) if (text !== undefined) await writeFile(path.join(debug, name), text);
  return { ...game, project: await discoverProject(game.root) };
}
async function refusal(promise, code, said) {
  await assert.rejects(promise, (error) => {
    assert.equal(error.code, code, error.message);
    if (said) assert.match(error.message, said);
    return true;
  });
}

test("V3 pages the running ROM's RAM globals and marks only known scalar widths", async (t) => {
  const types = {frames:{type:"u16",size:2}, small:{type:"i8",size:1}, buffer:{type:"u8",dimensions:[2],size:2}};
  const { project } = await built(t, {"build.json":JSON.stringify({romSha256:ROM, runtime:3, types, wramBanks:{stack_top:2}})});
  const list = (args = {}, runtime = 3, romDigest = ROM) =>
    inspectCSymbols({romDigest}, () => project, {view:"symbols", ...args}, runtime);
  const first = await list({limit:3});
  assert.deepEqual(first, {view:"symbols",symbols:{_current_bank:"bytes",buffer:"bytes",fast:"bytes"},total:6,next:3});
  assert.deepEqual(await list({offset:first.next}), {view:"symbols",symbols:{frames:"u16",saved:"bytes",small:"i8"},total:6});
  assert.deepEqual((await list({symbol:"RaM"})).symbols, {frames:"u16"});
  assert.deepEqual((await list({symbol:"missing"})).symbols, {});
  await assert.rejects(list({length:1}), /V3 symbols/);
  await assert.rejects(list({},2), /V3 symbols/);
  await refusal(list({},3,"b".repeat(64)), "SYMBOLS_DO_NOT_MATCH");
  await assert.rejects(list({view:"memory",symbol:"frams"}), /frames/);
  await refusal(list({ view: "memory", symbol: "job", length: 1 }), "SYMBOL_NOT_FOUND", /non-static.*view:symbols/);
  await refusal(list({ view: "memory", symbol: "_LCDC_REG" }), "SYMBOL_NOT_FOUND", /hardware registers.*WRAM/);
  await refusal(list({ view: "memory", symbol: "LCDC_REG", length: 24 }), "SYMBOL_NOT_FOUND", /hardware registers/);
});

test("only an exact V3 LCDC_REG inspection can request the private one-byte register read", async (t) => {
  const build = async (runtime, address = "0xFF40") => (await built(t, {
    "game.noi": NOI + `DEF _LCDC_REG ${address}\nDEF _alias 0xFF40\nDEF _STAT_REG 0xFF41\n`,
    "build.json": JSON.stringify({ romSha256: ROM, runtime }),
  })).project;
  const project = await build(3);
  const reads = [];
  const inspect = async (query) => {
    checkInspection(query);
    reads.push(query);
    return { ...query, address: "0xff40", frame: 123, hex: "83" };
  };
  const run = (args, runtime = 3, selected = project, romDigest = ROM) =>
    inspectCSymbols({ inspect, romDigest }, () => selected, { view: "memory", symbol: "LCDC_REG", ...args }, runtime);
  const read = { view: "memory", region: "lcdc", offset: 0, length: 1 };
  assert.equal(emulatorSchemas.emulatorInspect.safeParse(read).success, false);
  for (const args of [{ offset: 1 }, { length: 2 }, { view: "vram" }, { bank: 0 }])
    assert.throws(() => checkInspection({ ...read, ...args }));
  assert.equal((await run({ length: 1 })).value, 0x83);
  assert.equal((await run({})).value, 0x83);
  await refusal(run({ length: 2 }), "SYMBOL_NOT_READABLE", /one byte/);
  await refusal(run({ length: 1, bank: 0 }), "INVALID_INPUT");
  await refusal(run({ length: 1 }, 2), "SYMBOL_NOT_READABLE");
  await refusal(run({ length: 1 }, 3, await build(2)), "SYMBOL_NOT_READABLE");
  await refusal(run({ length: 1 }, 3, await build(3, "0xFF41")), "SYMBOL_NOT_READABLE");
  await refusal(run({ length: 1 }, 3, project, "b".repeat(64)), "SYMBOLS_DO_NOT_MATCH");
  for (const symbol of ["alias", "STAT_REG"]) await refusal(run({ symbol, length: 1 }), "SYMBOL_NOT_READABLE");
  const checks = await cChecks(project, ROM);
  assert.throws(() => checks.variable("LCDC_REG"), { code: "SYMBOL_NOT_READABLE" });
  assert.deepEqual(reads, [read, read]);
});

test("V3 reports missing debug globals together before playing any live step or route", async (t) => {
  const { project } = await built(t, { "build.json": JSON.stringify({ romSha256: ROM, runtime: 3, types: {} }) });
  const checks = await cChecks(project, ROM);
  const emulator = { stepSymbols: async () => checks, service: { playStep: () => assert.fail("advanced") } };
  const run = (request, variableNames) =>
    playStep(emulator, { ...request, debug: { variableNames } }, undefined, undefined, { v3: true });
  const names = ["frames", "banner_kind", "banner_kind:u8", "small", "hud_dirty", "actors[2].state"];
  for (const request of [{ frames: 0 }, { frames: 1 }, { route: [{ inputs: "a:1" }] }])
    await refusal(run(request, names), "SYMBOL_NOT_FOUND", /banner_kind, hud_dirty, actors\. Static.*view:symbols.*Nothing advanced/);
  await refusal(run({ frames: 1 }, ["small", "frams"]), "SYMBOL_NOT_FOUND", /Nearest: frames/);
  await refusal(run({ frames: 1 }, ["saved", "small"]), "SYMBOL_NOT_READABLE");
});

test("V3 symbol reads accept zero offset and bank only when consistent with the resolved address", async (t) => {
  const { project } = await built(t);
  const reads = [];
  const emulator = { romDigest: ROM, inspect: async (options) => { reads.push(options); return { hex: "0100" }; } };
  const read = (args, runtime = 3) =>
    inspectCSymbols(emulator, () => project, { view: "memory", symbol: "frames", length: 2, ...args }, runtime);
  assert.equal((await read({ bank: 0 })).value, 1);
  assert.equal((await read({ offset: 0 })).value, 1);
  for (const mixed of [{ offset: 1 }, { bank: 1 }, { region: "wram" }]) await assert.rejects(read(mixed));
  for (const mixed of [{ limit: 1 }, { visibleOnly: true }, { includeScanlineSummary: true }])
    await assert.rejects(read(mixed), /symbol and optional byte length/);
  for (const symbol of ["stack_top", "saved", "_current_bank"])
    await assert.rejects(read({ bank: 0, symbol }), /fixed work RAM/);
  await assert.rejects(read({ bank: 0 }, 2));
  await assert.rejects(read({ offset: 0 }, 2));
  assert.deepEqual(reads, Array(2).fill({ view: "memory", region: "wram", offset: 0xb1, length: 2 }));
});

test("game.noi's C variables are read by their C name, banked ones above 0xFFFF", () => {
  const variables = noiVariables(NOI);
  assert.deepEqual(
    [...variables],
    [
      ["main", 0x200],
      ["table", 0x222],
      ["__bank_far_data", 0x1],
      ["frames", 0xc0b1],
      ["small", 0xc0b3],
      ["buffer", 0xc0b4],
      ["stack_top", 0xdffe],
      ["saved", 0xa010],
      ["_current_bank", 0xff90],
      ["fast", 0xfffe],
      ["far_data", 0x14001],
    ],
  );
});

test("a variable of the running build is placed in work RAM, high RAM or cartridge RAM", async (t) => {
  const { project } = await built(t);
  for (const [symbol, length, location] of [
    ["frames", 2, { region: "wram", offset: 0xb1, address: "0xc0b1" }],
    ["small", 1, { region: "wram", offset: 0xb3, address: "0xc0b3" }],
    ["buffer", 256, { region: "wram", offset: 0xb4, address: "0xc0b4" }],
    ["stack_top", 2, { region: "wram", offset: 0x1ffe, address: "0xdffe" }],
    ["saved", 4, { region: "sram", offset: 0x10, address: "0xa010" }],
    ["_current_bank", 1, { region: "hram", offset: 0x10, address: "0xff90" }],
    ["fast", 1, { region: "hram", offset: 0x7e, address: "0xfffe" }],
  ]) {
    assert.deepEqual(await cSymbolLocation(project, ROM, symbol, length), location, symbol);
  }
});

test("the running ROM selects matching monochrome or color symbols across target changes", async (t) => {
  const { project, root } = await built(t);
  const mono = "d".repeat(64);
  const folder = path.join(root, "build/game.gb.debug");
  await mkdir(folder);
  await writeFile(path.join(folder, "build.json"), JSON.stringify({ romSha256: mono }));
  await writeFile(path.join(folder, "game.noi"), "DEF _frames 0xC234\n");
  assert.equal((await cSymbolLocation(project, mono, "frames", 1)).address, "0xc234");
  assert.equal((await cSymbolLocation(project, ROM, "frames", 1)).address, "0xc0b1");
  await refusal(cSymbolLocation(project, "b".repeat(64), "frames", 1), "SYMBOLS_DO_NOT_MATCH");
});

test("a read by name is refused with why: another ROM, stale or missing symbols, a missing, banked or ROM symbol", async (t) => {
  const { project } = await built(t);
  await refusal(cSymbolLocation(project, undefined, "frames", 2), "EMULATOR_NOT_RUNNING", /emulator_run/);
  await refusal(
    cSymbolLocation(project, "b".repeat(64), "frames", 2),
    "SYMBOLS_DO_NOT_MATCH",
    /running ROM \(bbbbbbbbbbbb\) is not the build .* \(aaaaaaaaaaaa\): build with rom_build/,
  );
  await refusal(
    cSymbolLocation(project, ROM, "frams", 2),
    "SYMBOL_NOT_FOUND",
    /no variable named frams \(a static one has no symbol\)\. Nearest: frames, fast, small\./,
  );
  await refusal(cSymbolLocation(project, ROM, "far_data", 1), "SYMBOL_NOT_READABLE", /bank 1 at 0x4001: a banked symbol/);
  await refusal(cSymbolLocation(project, ROM, "table", 1), "SYMBOL_NOT_READABLE", /at 0x0222, outside work RAM.*only variables/);
  await refusal(cSymbolLocation(project, ROM, "main", 1), "SYMBOL_NOT_READABLE", /outside work RAM/);
  await refusal(cSymbolLocation(project, ROM, "fast", 2), "SYMBOL_NOT_READABLE", /2 bytes from fast \(0xfffe\) run past the end of high RAM at 0xfffe/);
  await refusal(cSymbolLocation(project, ROM, "stack_top", 3), "SYMBOL_NOT_READABLE", /past the end of work RAM/);
  await refusal(cSymbolLocation(project, ROM, "buffer", 257), "INVALID_INPUT", /1 to 256 bytes/);

  const stale = await built(t, { "build.json": JSON.stringify({ romSha256: "c".repeat(64) }) });
  await refusal(cSymbolLocation(stale.project, ROM, "frames", 2), "SYMBOLS_DO_NOT_MATCH", /\(cccccccccccc\)/);
  const broken = await built(t, { "build.json": "{" });
  await refusal(cSymbolLocation(broken.project, ROM, "frames", 2), "SYMBOLS_DO_NOT_MATCH");
  const unbuilt = await built(t);
  await rm(path.join(unbuilt.root, "build"), { recursive: true });
  await refusal(cSymbolLocation(unbuilt.project, ROM, "frames", 2), "SYMBOLS_UNAVAILABLE", /no build\/game\.gbc\.debug\/build\.json/);
  const noSymbols = await built(t, { "game.noi": undefined });
  await refusal(cSymbolLocation(noSymbols.project, ROM, "frames", 2), "SYMBOLS_UNAVAILABLE", /game\.noi/);

  const studio = await discoverProject(await copyStarter(t));
  await refusal(cSymbolLocation(studio, ROM, "frames", 2), "NOT_C_GAME", /emulator_debug/);
});

test("a variable in cartridge RAM is read only when the cartridge has one bank of RAM and the game has it enabled", async (t) => {
  const { project } = await built(t);
  const asked = [];
  const emulator = (cartridgeRam) => ({
    romDigest: ROM,
    inspect: async (options) => {
      asked.push(options.cartridgeRam);
      const read = { view: "memory", region: options.region, offset: options.offset, length: options.length };
      return { ...read, hex: "5a01".slice(0, options.length * 2), ...(options.cartridgeRam ? { cartridgeRam } : {}) };
    },
  });
  await refusal(
    readCSymbol(emulator({ kib: 0, enabled: false }), project, "saved", 1),
    "SYMBOL_NOT_READABLE",
    /saved is in cartridge RAM, and this cartridge has none: give gbdk\.json a saveKiB/,
  );
  await refusal(
    readCSymbol(emulator({ kib: 8, enabled: false }), project, "saved", 1),
    "SYMBOL_NOT_READABLE",
    /reads 0xFF in every byte on this frame, as it does while the game has it disabled: the tool cannot tell that it is enabled/,
  );
  for (const [kib, banks] of [
    [32, 4],
    [128, 16],
  ]) {
    await refusal(
      readCSymbol(emulator({ kib, enabled: true }), project, "saved", 1),
      "SYMBOL_NOT_READABLE",
      new RegExp(`has ${kib} KiB of it in ${banks} banks: its window at 0xa000 shows whichever bank the game has selected.*A variable in work RAM is \\(from 0xd000 on, on a frame where the game has work RAM bank 1 selected\\), and so is one in cartridge RAM with saveKiB 8, one bank\\.`),
    );
  }
  const saved = await readCSymbol(emulator({ kib: 8, enabled: true }), project, "saved", 1);
  assert.deepEqual([saved.symbol, saved.region, saved.value, "cartridgeRam" in saved], ["saved", "sram", 0x5a, false]);
  assert.equal((await readCSymbol(emulator({ kib: 0, enabled: false }), project, "frames", 2)).value, 0x015a);
  assert.deepEqual(asked, [true, true, true, true, true, undefined]);
  const wram = { view: "memory", region: "wram", offset: 0, length: 1 };
  assert.throws(() => checkInspection({ ...wram, cartridgeRam: true }), /cartridgeRam is true, with the sram region/);
  assert.throws(() => checkInspection({ ...wram, region: "sram", cartridgeRam: 1 }), /cartridgeRam is true/);
});

test("a variable reaching work RAM's window at 0xd000 is read only while the game has bank 1 selected there", async (t) => {
  const { project } = await built(t, { "game.noi": `${NOI}DEF _edge 0xCFFF\n` });
  const asked = [];
  const emulator = (workRamBank) => ({
    romDigest: ROM,
    inspect: async (options) => {
      asked.push(options.workRamBank);
      const read = { view: "memory", region: options.region, offset: options.offset, length: options.length };
      return { ...read, hex: "5a01".slice(0, options.length * 2), ...(options.workRamBank ? { workRamBank } : {}) };
    },
  });
  for (const [symbol, address] of [
    ["stack_top", "0xdffe"],
    ["edge", "0xcfff"],
  ]) {
    await refusal(
      readCSymbol(emulator(2), project, symbol, 2),
      "SYMBOL_NOT_READABLE",
      new RegExp(`${symbol} \\(${address}\\) reaches work RAM's window at 0xd000, which shows bank 2 on this frame: GBDK places a variable there in bank 1.*bank 1 selected \\(SVBK, 0xff70, at 0 or 1\\)`),
    );
  }
  const edge = await readCSymbol(emulator(1), project, "edge", 2);
  assert.deepEqual([edge.value, "workRamBank" in edge], [0x015a, false]);
  assert.equal((await readCSymbol(emulator(1), project, "stack_top", 2)).value, 0x015a);
  assert.equal((await readCSymbol(emulator(2), project, "edge", 1)).value, 0x5a);
  assert.equal((await readCSymbol(emulator(2), project, "small", 1)).value, 0x5a);
  assert.deepEqual(asked, [true, true, true, true, undefined, undefined]);
  const wram = { view: "memory", region: "wram", offset: 0, length: 1 };
  assert.throws(() => checkInspection({ ...wram, region: "sram", workRamBank: true }), /workRamBank is true, with the wram region/);
  assert.throws(() => checkInspection({ ...wram, workRamBank: 1 }), /workRamBank is true/);
});

test("implicit memory widths need a matched V3 scalar and retain all explicit read bounds", async (t) => {
  const types = {
    frames: { type: "u16", size: 2 },
    small: { type: "i8", size: 1 },
    buffer: { type: "u8", dimensions: [2], size: 2 },
    fast: { type: "u16", size: 2 },
  };
  const build = (runtime) => built(t, { "build.json": JSON.stringify({ romSha256: ROM, runtime, types }) });
  const { project } = await build(3);
  const asked = [];
  const service = {
    romDigest: ROM,
    inspect: async ({ length }) => {
      asked.push(length);
      return { length, hex: "ff01".slice(0, length * 2) };
    },
  };
  const read = (name, length) => readCSymbol(service, project, name, length);
  assert.equal((await read("frames")).value, 511);
  assert.equal((await read("small")).value, 255);
  assert.equal((await read("frames", 1)).value, 255);
  await refusal(read("buffer"), "SYMBOL_NOT_READABLE", /buffer\[0\].*0 to 1/);
  await refusal(read("fast"), "SYMBOL_NOT_READABLE");
  await refusal(read("saved"), "INVALID_INPUT", /length/);
  for (const length of [0, -1, 257, 1.5]) await refusal(read("frames", length), "INVALID_INPUT");
  await refusal(readCSymbol(service, (await build(2)).project, "frames"), "INVALID_INPUT");
  service.romDigest = "b".repeat(64);
  await refusal(read("frames"), "SYMBOLS_DO_NOT_MATCH");
  assert.deepEqual(asked, [2, 1, 1]);
});

test("V3 can check for an inactive emulator without pretending RAM is readable", async (t) => {
  const game = await built(t);
  const call = await engineServer(t, game.root, game.toolchainRoot, {"hermretro/runtime":3});
  assert.deepEqual((await call("emulator_status")).structuredContent, {emulatorActive:false});
  assert.equal((await call("emulator_inspect", {view:"symbols"})).structuredContent.code, "EMULATOR_NOT_RUNNING");
});

test("emulator_inspect takes symbol with length alone, and needs a running build", async (t) => {
  const game = await built(t);
  const call = await engineServer(t, path.join(game.root, "gbdk.json"), game.toolchainRoot);
  const inspect = (input) => call("emulator_inspect", { view: "memory", symbol: "frames", length: 2, ...input });
  for (const extra of [{ region: "wram" }, { offset: 0 }, { bank: 0 }, { view: "vram" }, { view: "oam" }, { length: undefined }]) {
    const result = await inspect(extra);
    assert.equal(result.isError, true, JSON.stringify(extra));
    assert.match(result.structuredContent.error, /symbol and length, and no region, offset or bank/);
  }
  const result = await inspect({});
  assert.equal(result.structuredContent.code, "EMULATOR_NOT_RUNNING");
  assert.equal((await inspect({ symbol: "not-a-name" })).isError, true);
});

test("a game whose project file is GBDK.JSON has its variables read by name", async (t) => {
  const game = await built(t, {}, { "gbdk.json": undefined, "GBDK.JSON": JSON.stringify(DESCRIPTOR) });
  if (!(await readdir(game.root)).includes("GBDK.JSON")) {
    return t.skip("this filesystem does not keep the case of GBDK.JSON");
  }
  assert.equal((await cSymbolLocation(game.project, ROM, "frames", 2)).address, "0xc0b1");
  const call = await engineServer(t, path.join(game.root, "GBDK.JSON"), game.toolchainRoot);
  const result = await call("emulator_inspect", { view: "memory", symbol: "frames", length: 2 });
  assert.equal(result.structuredContent.code, "EMULATOR_NOT_RUNNING");
});

test("typed C checks use fixed WRAM, preflight every route step and reject stale symbols", async (t) => {
  const { project } = await built(t, { "game.noi": NOI + "DEF _edge 0xCFFF\n" });
  await refusal(cChecks(project, "0".repeat(64)), "SYMBOLS_DO_NOT_MATCH");
  const checks = await cChecks(project, ROM);
  for (const name of ["stack_top", "edge:u16", "saved", "fast"])
    assert.throws(() => checks.variable(name), { code: "SYMBOL_NOT_READABLE" });
  for (const variables of [{ small: 256 }, { "small:i8": -129 }, { frames: 2, "frames:u16": 2 }, { "frames:int": 1 }])
    assert.throws(() => checks.validate({ variables }), { code: "INVALID_INPUT" });
  const service = {
    inspect: async ({ offset, length }) => {
      assert.equal(offset, 0xb1);
      return { hex: "fffe".slice(0, length * 2) };
    },
  };
  const names = ["frames", "frames:i8", "frames:u16", "frames:i16"];
  const result = await checks.read(service, names);
  assert.deepEqual(result.variables.map(item => item.value), [255, -1, 65279, -257]);
  const watch = compileStepWatch({ until: [{ variable:"frames:u16", equals:65279 }], watch:{variableNames:["small:i8"]} }, checks);
  assert.deepEqual(watch.plan.probes, [
    { address:0xc0b1,length:2,signed:false }, { address:0xc0b3,length:1,signed:true },
  ]);
  const emulator = { stepSymbols:async()=>checks,service:{playStep:()=>assert.fail("advanced before preflight")} };
  const inputs = [{ buttons:[],frames:3 }];
  await refusal(playRoute(emulator,[{inputs},{inputs,until:{variable:"small",equals:333}}]),"INVALID_INPUT");
  await refusal(playRoute(emulator,[{inputs},{inputs,expect:{variables:{unknown:1}}}]),"SYMBOL_NOT_FOUND");
  await assert.rejects(playRoute(emulator,[{inputs,expect:{}}]),{ message:"A route expectation needs 1–8 named variables." });
});

test("only checked layouts may cross into bank 1, and an explicitly switched global stays unreadable", async (t) => {
  const { project } = await built(t, {
    "game.noi": NOI + "DEF _seam 0xCFFF\nDEF _overlay 0xD010\nDEF _ordinary 0xD020\n",
    "build.json": JSON.stringify({ romSha256: ROM, runtime: 3, wramBanks: { overlay: 2 } }),
  });
  const checks = await cChecks(project, ROM);
  assert.throws(() => checks.variable("overlay"), { code: "SYMBOL_NOT_READABLE" });
  const service = {
    inspect: async ({ offset, bank, workRamBank }) => {
      if (workRamBank) return { frame: 12, workRamBank: 2, hex: offset === 4095 ? "ab00" : "00" };
      assert.equal(bank, 1);
      return { frame: 12, bank, hex: offset === 0 ? "cd" : "ff" };
    },
  };
  const result = await checks.read(service, ["seam:u16", "ordinary:i8"]);
  assert.deepEqual(result.variables.map(item => item.value), [0xcdab, -1]);
  const moved = { inspect: async (args) => ({ ...await service.inspect(args), frame: args.bank ? 13 : 12 }) };
  await assert.rejects(checks.read(moved, ["seam:u16"]), /bank changed during inspection/);
});
