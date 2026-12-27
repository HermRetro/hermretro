import assert from "node:assert/strict";
import test from "node:test";
import { cStudio } from "../c-game-fixture.mjs";
import { meta, paths, skip } from "./v3/fixture.mjs";

// Keep expensive compile-and-play cases in one worker. Per-feature files
// register independent tests, filterable with --test-name-pattern.
import "./v3/movement.mjs";
import "./v3/controllers.mjs";
import "./v3/racing.mjs";
import "./v3/streaming.mjs";
import "./v3/graphics.mjs";
import "./v3/effects.mjs";
import "./v3/machinery.mjs";
import "./v3/materials.mjs";
import "./v3/puzzle.mjs";
import "./v3/tactics.mjs";
import "./v3/compatible.mjs";
import "./v3/combat.mjs";
import "./v3/interface.mjs";
import "./v3/saves.mjs";
import "./v3/rpg.mjs";
import "./v3/market.mjs";
import "./v3/cards.mjs";
import "./v3/sequences.mjs";
import "./v3/audio.mjs";
import "./v3/studies.mjs";
import "./v3/clock.mjs";
import "./v3/views.mjs";
import "./v3/history.mjs";

test("V3 bare C keeps typed checks, incremental builds and a recorded route", { skip }, async (t) => {
  const { call, write, attempt } = await cStudio(t, "Tides", { ...meta, "hermretro/foundation": "bare" });
  const main = `#include <gb/gb.h>
int16_t tide;
void main(void) {
  for (;;) { tide = joypad() & J_A ? -23 : 3; vsync(); }
}`;
  await write("src/main.c", main);
  await write("play-routes.json", JSON.stringify({ crest: { moves: ["a:5"], expect: { tide: -23 } } }));
  const result = await call("rom_build");
  assert.ok(result.rom, JSON.stringify(result.diagnostics));
  assert.equal(result.routeChecks.results[0].status, "passed", JSON.stringify(result.routeChecks));
  assert.equal(result.verification, "passed");
  const run = await attempt("emulator_run", { romPath: result.rom.path }, { ...meta, "hermretro/verify": "crest" });
  assert.equal(run.structuredContent?.recording?.outcome, "passed", JSON.stringify(run.structuredContent));
  await write("src/main.c", main.replace("-23", "-24"));
  const next = await call("rom_build");
  assert.equal(next.incremental.compiled, 1);
  assert.notEqual(next.rom.sha256, result.rom.sha256);
  assert.equal(next.verification, "failed");
  assert.equal(next.success, true);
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
  await write(
    "assets/plugins/local.mist/plugin.json",
    JSON.stringify({
      id: "local.mist",
      api: 1,
      version: "1.0.0",
      requires: ["drift@^1.0.0"],
      state: { fog: "u8" },
      hooks: ["update"],
    }),
  );
  const hook = "void HR(update)(void) BANKED { if (pressed & J_B) HR(fog) += 2; }";
  await write(source, hook);
  await write(
    script,
    `from hermretro import Game
g = Game()
g.use("local.mist")
g.check("clear", "b:5 -:4", hrp_local__mist_fog=2)
g.build()
`,
  );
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

test(
  "a packaged controller can split logic into private headers and separately banked sources",
  { skip },
  async (t) => {
    const { promisify } = await import("node:util");
    const { execFile } = await import("node:child_process");
    const { root, write, call } = await cStudio(t, "Fog", meta);
    const convert = (...args) =>
      promisify(execFile)(paths.emulatorPython, ["-B", "assets/art/make.py", ...args], { cwd: root });
    const folder = "assets/plugins/local.fog";
    await write(
      folder + "/plugin.json",
      JSON.stringify({ id: "local.fog", api: 1, version: "1.0.0", hooks: ["update"], state: { amount: "u8" } }),
    );
    await write(folder + "/src/step.h", "void HR(change)(void) BANKED;");
    const helper = '#include "step.h"\nvoid HR(change)(void) BANKED { HR(amount) += 7; }';
    await write(folder + "/src/changes.c", helper);
    await write(
      folder + "/src/plugin.c",
      '#include "step.h"\nvoid HR(update)(void) BANKED { if (pressed & J_A) HR(change)(); }',
    );
    await write(
      "assets/art/make.py",
      `from hermretro import Game
g = Game().use("local.fog")
g.check("thick", "a:4 -:4", hrp_local__fog_amount=7)
g.build()
`,
    );
    await convert();
    const first = await call("rom_build");
    assert.equal(first.verification, "passed", JSON.stringify(first.diagnostics ?? first.routeChecks));
    await write(folder + "/src/changes.c", helper.replace("+= 7", "+= 8"));
    await convert("accept", "local.fog");
    const changed = await call("rom_build");
    assert.equal(changed.incremental.compiled, 1);
    assert.equal(changed.verification, "failed");
  },
);
