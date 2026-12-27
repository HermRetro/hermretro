import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { runtimeExecutablePaths } from "../../../engine/src/platform.js";
import { cStudio } from "../c-game-fixture.mjs";

const toolchain = process.env.GB_STUDIO_TOOLCHAIN_ROOT;
const paths = toolchain && runtimeExecutablePaths(toolchain);
const skip = !paths || !existsSync(paths.gbdkCompiler) || !existsSync(paths.emulatorPython)
  ? "Set GB_STUDIO_TOOLCHAIN_ROOT to test V3 with GBDK and PyBoy" : false;
const meta = { "hermretro/runtime": 3, "hermretro/playtests": true };

test("V3 bare C keeps typed checks, incremental builds and a recorded route", { skip }, async (t) => {
  const { call, write, attempt } = await cStudio(t, "Tides", { ...meta, "hermretro/foundation": "bare" });
  const main = `#include <gb/gb.h>
int16_t tide;
void main(void) {
  for (;;) { tide = joypad() & J_A ? -23 : 3; vsync(); }
}`;
  await write("src/main.c", main);
  await write("play-routes.json", JSON.stringify({crest: {moves:["a:5"], expect:{tide:-23}}}));
  const result = await call("rom_build");
  assert.ok(result.rom, JSON.stringify(result.diagnostics));
  assert.equal(result.routeChecks.results[0].status, "passed", JSON.stringify(result.routeChecks));
  const run = await attempt("emulator_run", { romPath: result.rom.path }, { ...meta, "hermretro/verify":"crest" });
  assert.equal(run.structuredContent?.recording?.outcome, "passed", JSON.stringify(run.structuredContent));
  await write("src/main.c", main.replace("-23", "-24"));
  const next = await call("rom_build");
  assert.equal(next.incremental.compiled, 1);
  assert.notEqual(next.rom.sha256, result.rom.sha256);
  assert.equal(next.routeChecks.results[0].status, "failed");
});

test("V3 runtime compiles and reuses the unchanged core", { skip }, async (t) => {
  const { call } = await cStudio(t, "Wind", meta);
  const result = await call("rom_build");
  assert.ok(result.rom, JSON.stringify(result.diagnostics));
  assert.equal(result.routeChecks.results[0].status, "passed", JSON.stringify(result.routeChecks));
  const next = await call("rom_build");
  assert.equal(next.rom.sha256, result.rom.sha256);
  assert.equal(next.incremental.compiled, 0);
  assert.ok(next.incremental.reused >= 2);
});

test("V3 rejects stale package inputs, compiles custom hooks and leaves a previous ROM usable", { skip }, async (t) => {
  const { execFile } = await import("node:child_process");
  const { promisify } = await import("node:util");
  const { readFile } = await import("node:fs/promises");
  const { root, call, write, attempt } = await cStudio(t, "Mist", meta);
  const script = "assets/art/make.py";
  const convert = (...args) => promisify(execFile)(paths.emulatorPython, ["-B", script, ...args], { cwd: root });
  const old = await call("rom_build");
  const bytes = await readFile(old.rom.path);
  const source = "assets/plugins/local.mist/src/plugin.c";
  await write("assets/plugins/local.mist/plugin.json", JSON.stringify({
    id:"local.mist", api:1, version:"1.0.0", requires:["drift@^1.0.0"], state:{fog:"u8"}, hooks:["update"],
  }));
  const hook = "void HR(update)(void) BANKED { if (pressed & J_B) HR(fog) += 2; }";
  await write(source, hook);
  await write(script, `from hermretro import Game
g = Game()
g.use("local.mist")
g.check("clear", "b:5 -:4", hrp_local__mist_fog=2)
g.build()
`);
  assert.equal((await attempt("rom_build")).isError, true);
  assert.deepEqual(await readFile(old.rom.path), bytes);
  await convert();
  const built = await call("rom_build");
  assert.equal(built.routeChecks.results[0].status, "passed", JSON.stringify(built.routeChecks));
  await write(source, hook.replace("+= 2", "+= 3"));
  await assert.rejects(convert(), /changed since/);
  assert.equal((await attempt("rom_build")).isError, true);
  await convert("accept", "local.mist");
  const next = await call("rom_build");
  assert.equal(next.routeChecks.results[0].status, "failed");
  assert.equal(next.incremental.compiled, 1);
  assert.ok(next.incremental.reused > 1);
});
