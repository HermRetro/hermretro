import assert from "node:assert/strict";
import test from "node:test";
import { compileArguments, readCGameSettings } from "../../../engine/src/build/c-game-settings.js";
import { memoryDiagnostics } from "../../../engine/src/build/c-memory.js";
import { workRam } from "../../../engine/src/build/c-wram.js";

const area = (name, address, size) => ({ name, address, size });
const placed = (name, address, size) => ({ ...area(name, address, size), resourcePath: "src/map.c" });
const layout = [area("_DATA", 0xc0a0, 0x500), area("_INITIALIZED", 0xc5a0, 0x60)];
const check = (variables, banks = {}, symbols = []) => workRam(layout, variables, symbols, banks);
const map = [
  "_CODE    00000200 00000020 = 32. bytes (REL,CON)",
  "_DATA    0000C0A0 00001D61 = 7521. bytes (REL,CON)",
  "_CODE_3  00034000 00004001 = 16385. bytes (REL,CON)",
].join("\n");

test("V2 hints leave standalone recipes and their preflight arguments intact", () => {
  const source = "src/probe.c";
  const descriptor = Buffer.from(JSON.stringify({ standaloneSource: source, hermretro: 2, wramBanks: { invalid: 8 } }));
  const settings = readCGameSettings(descriptor, 2);
  assert.deepEqual(settings, { standaloneSource: source, colorMode: "dmg", saveKiB: 0, title: "" });
  const flags = ["-Wf-MD", "-c", "-o", "probe.o", source];
  assert.deepEqual(compileArguments(source, "probe.o", true), flags);
  assert.deepEqual(compileArguments(source, "probe.o", true, true), flags);
  assert.deepEqual(compileArguments(source, "probe.o", false), ["-Isrc", ...flags]);
  assert.ok(compileArguments(source, "probe.o", false, true).includes("-Wf--i-code-in-asm"));
});

test("only an explicitly opted-in game in a V2 chat gets the larger stack reserve", () => {
  for (const [descriptor, runtimeVersion] of [[{}, 2], [{hermretro: 2}, undefined], [{hermretro: "2"}, 2], [{hermretro: 2}, 1]]) {
    const settings = readCGameSettings(Buffer.from(JSON.stringify(descriptor)), runtimeVersion);
    assert.deepEqual(memoryDiagnostics(map, [], settings).map((d) => d.code), ["ROM_BANK_OVERFLOW"]);
  }
  const settings = readCGameSettings(Buffer.from('{"hermretro":2}'), 2);
  const [rom, stack] = memoryDiagnostics(map, [], settings);
  assert.equal(rom.bank, 3);
  assert.equal(stack.code, "WORK_RAM_OVERFLOW");
  assert.match(stack.message, /512 bytes/);
  assert.equal(memoryDiagnostics(map.replace("1D61", "1D60"), [], settings).length, 1);
});

test("placed ranges respect shadow OAM, linker data, repeated pages, each other, and stack", () => {
  const a = placed("grid", 0xc600, 0x400);
  const b = placed("tiles", 0xca00, 0x1400);
  assert.deepEqual(workRam([...layout, layout[0]], [a, b], [], {}), {
    diagnostics: [], budget: { stackReserved: 512, contiguousFree: 0 },
  });
  assert.equal(check([b]).budget.contiguousFree, 0x400);
  for (const [start, size, other] of [[0xc09f, 1, "shadow OAM"], [0xc100, 1019, "_DATA"], [0xc5ff, 3, "_INITIALIZED"], [0xc9ff, 1, "grid"]]) {
    const [d] = check([a, placed("hero", start, size)]).diagnostics;
    assert.equal(d.code, "WORK_RAM_OVERLAP");
    assert.equal(d.resourcePath, "src/map.c");
    assert.ok(d.message.includes(other));
  }
  assert.equal(check([placed("hp", 0xddff, 2)]).diagnostics[0].code, "WORK_RAM_OVERFLOW");
  assert.deepEqual(check([a], {}, [{name: "_grid", address: a.address}]).diagnostics, []);
  assert.equal(check([], {}, [{name:"_asm", address:0xdf10}]).diagnostics[0].code, "WORK_RAM_OVERFLOW");
});

test("banked overlays require distinct banks and must not consume the runtime map", () => {
  const entries = [placed("rows", 0xd400, 0x100), placed("other", 0xd400, 1024)];
  assert.match(check(entries).diagnostics[0].message, /bank 1/);
  assert.deepEqual(check(entries, {other:2}).diagnostics, []);
  entries.push(placed("scene_map", 0xd000, 4096));
  assert.match(check(entries, {scene_map:2, other:2}).diagnostics[0].message, /scene_map/);
  assert.deepEqual(check(entries, {scene_map:2, other:3}).diagnostics, []);
  assert.deepEqual(check([placed("buffer", 0xd000, 4096)], {buffer:7}).diagnostics, []);
  assert.equal(check([placed("buffer", 0xcfff, 1)], {buffer:7}).diagnostics[0].code, "INVALID_WRAM_BANK");
  for (const wramBanks of [[], 7, {hp:8}, {hp:0}, {hp:1.5}, {hp:"2"}]) {
    const bytes = Buffer.from(JSON.stringify({hermretro:2, wramBanks}));
    assert.throws(() => readCGameSettings(bytes, 2), /wramBanks/);
    assert.doesNotThrow(() => readCGameSettings(bytes));
  }
});
