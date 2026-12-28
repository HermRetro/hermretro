import assert from "node:assert/strict";
import test from "node:test";
import { cStudio } from "../../c-game-fixture.mjs";
import { meta, skip } from "./fixture.mjs";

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

test("V3 compact bare checks inspect, replay and invalidate with the file", { skip }, async (t) => {
  const { write, call, attempt } = await cStudio(t, "Bloom", { ...meta, "hermretro/foundation": "bare" });
  await write("src/main.c", `#include <gb/gb.h>
uint8_t open;
void main(void) {
  for (;;) { open = (joypad() & J_A) != 0; vsync(); }
}`);
  const routes = {
    rest: [["-:8", { open: 0 }]],
    tap: [["a:8", { open: 1 }], ["-:8", { open: 0 }]],
    bloom: { steps: [["a:6", { open: 1 }]], screens: [0] },
    hold: [["a:32", { open: 1 }]],
    delay: [{ inputs: "-:15" }, ["a:8", { open: 1 }]],
  };
  const save = () => write("play-routes.json", JSON.stringify(routes));
  await save();
  assert.deepEqual((await call("project_inspect", { summary: true })).routeNames, Object.keys(routes));
  const build = await attempt("rom_build");
  const { rom, verification, routeChecks } = build.structuredContent;
  assert.equal(verification, "passed", JSON.stringify(routeChecks));
  assert.equal(routeChecks.results.length, 5);
  assert.equal(build.content.filter((item) => item.type === "image").length, 1);
  const romPath = rom.path;
  const verify = () => attempt("emulator_run", { romPath }, { ...meta, "hermretro/verify": "tap" });
  const recording = await verify();
  assert.equal(recording.structuredContent?.recording?.outcome, "passed", JSON.stringify(recording.content[0]));
  await call("emulator_run", { romPath, restart: true });
  const replay = await call("emulator_step", { savedRoute: "tap", includeImages: false });
  assert.equal(replay.route.status, "completed");
  routes.tap[1][1].open = 1;
  await save();
  assert.match((await verify()).content[0].text, /Route changed/);
  const next = await call("rom_build");
  assert.equal(next.rom.sha256, rom.sha256);
  assert.equal(next.verification, "failed");
  const miss = next.routeChecks.results[1];
  assert.equal(miss.step, 1);
  assert.deepEqual(miss.expected, { open: 1 });
  assert.equal(miss.observed.variables[0].value, 0);
  assert.equal(miss.screens.length, 1);
});

test("V3 object sizes survive caching, identify failed links and stay out of routine receipts", { skip }, async (t) => {
  const { call, write } = await cStudio(t, "Sizes", { ...meta, "hermretro/foundation": "bare" });
  await write("src/main.c", "#include <gb/gb.h>\nvoid main(void) { for (;;) vsync(); }\n");
  const cost = (bytes) => write("src/tiles.c", `#pragma bank 255
#include <stdint.h>
uint8_t scratch[37];
const uint8_t leaves[${bytes}] = { 7 };
`);
  await cost(192);
  const full = await call("rom_build", { detail: "full" });
  assert.equal(full.success, true, JSON.stringify(full.diagnostics));
  const row = { source: "src/tiles.c", rom: 192, wram: 37 };
  assert.ok(full.objectBytes.rom > 192);
  assert.deepEqual(full.objectBytes.largestFiles[0], row);
  const cached = await call("rom_build", { detail: "full" });
  assert.equal(cached.incremental.compiled, 0);
  assert.deepEqual(cached.objectBytes, full.objectBytes);
  const compact = await call("rom_build");
  assert.equal(compact.objectBytes, undefined);
  assert.equal(compact.rom.sha256, full.rom.sha256);
  const link = await call("c_check");
  assert.deepEqual(link.objectBytes, full.objectBytes);
  const selected = await call("c_check", { files: ["src/tiles.c"] });
  assert.deepEqual(selected.objectBytes, { measured: 1, rom: 192, wram: 37, largestFiles: [row] });
  await cost(16500);
  const failed = await call("rom_build");
  assert.equal(failed.success, false);
  assert.deepEqual(failed.objectBytes?.largestFiles[0], { ...row, rom: 16500 }, JSON.stringify(failed.diagnostics));
});
