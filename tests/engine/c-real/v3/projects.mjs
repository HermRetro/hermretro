import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { cStudio } from "../../c-game-fixture.mjs";
import { meta, skip } from "./fixture.mjs";

test("a relink rechecks cached callers before replacing a working ROM", { skip }, async (t) => {
  const { call, write } = await cStudio(t, "Relay", { ...meta, "hermretro/foundation": "bare" });
  await write(
    "src/main.c",
    `#include <gb/gb.h>
uint8_t launch(uint8_t n) BANKED;
uint8_t result;
void main(void) { result=launch(3); for(;;) vsync(); }`,
  );
  const caller = `#pragma bank 1
#include <gb/gb.h>
uint8_t guess(uint8_t n);
uint8_t launch(uint8_t n) BANKED { return guess(n); }`;
  const target = `#pragma bank 1
#include <gb/gb.h>
uint8_t guess(uint8_t n) { return n+2; }`;
  await write("src/choose.c", caller);
  await write("src/answer.c", target);
  await write("play-routes.json", JSON.stringify({ selected: { moves: ["-:10"], expect: { result: 5 } } }));
  const good = await call("rom_build");
  assert.equal(good.verification, "passed", JSON.stringify(good.diagnostics));
  const before = await readFile(good.rom.path);
  const moved = target.replace("bank 1", "bank 2");
  await write("src/answer.c", moved);
  const unsafe = await call("rom_build");
  assert.equal(unsafe.success, false, JSON.stringify(unsafe.diagnostics));
  const problem = unsafe.diagnostics.find((d) => d.code === "CROSS_BANK_CALL");
  assert.equal(problem?.resourcePath, "src/choose.c", JSON.stringify(unsafe.diagnostics));
  assert.match(problem.message, /launch.*bank 1.*guess.*bank 2/);
  assert.match(problem.suggestedAction, /BANKED/);
  assert.deepEqual(await readFile(good.rom.path), before);
  for (const [name, code] of [
    ["choose", caller],
    ["answer", moved],
  ]) {
    await write("src/" + name + ".c", code.replace("guess(uint8_t n)", "guess(uint8_t n) BANKED"));
  }
  const fixed = await call("rom_build");
  assert.equal(fixed.verification, "passed", JSON.stringify(fixed.diagnostics));
});

test("V3 bare C keeps typed checks, incremental builds and a recorded route", { skip }, async (t) => {
  const { root, call, write, attempt } = await cStudio(t, "Tides", { ...meta, "hermretro/foundation": "bare" });
  const starter = await readFile(path.join(root, "src/main.c"), "utf8");
  assert.match(starter, /#include <gb\/cgb.h>/);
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

test("a bare V3 game builds hand-generated art without running a converter", { skip }, async (t) => {
  const { call, write } = await cStudio(t, "Cable", { ...meta, "hermretro/foundation": "bare" });
  await write("assets/art/make.py", 'raise RuntimeError("must never run during a C build")');
  await write("src/baked/cable.h", "#define FIRST_STOP 3\n");
  await write("src/main.c", `#include <gb/gb.h>
#include "baked/cable.h"
uint8_t stop;
void main(void) { stop = FIRST_STOP; for (;;) vsync(); }`);
  await write("play-routes.json", JSON.stringify({ opening: [["-:8", { stop: 3 }]] }));
  const first = await call("rom_build");
  assert.equal(first.verification, "passed");
  await write("src/baked/cable.h", "#define FIRST_STOP 2\n");
  const second = await call("rom_build");
  assert.notEqual(second.rom.sha256, first.rom.sha256);
  assert.equal(second.verification, "failed");
});

test("V3 runtime compiles and reuses the unchanged core", { skip }, async (t) => {
  const { call, write } = await cStudio(t, "Wind", meta);
  const result = await call("rom_build");
  assert.ok(result.rom, JSON.stringify(result.diagnostics));
  assert.equal(result.routeChecks.results[0].status, "passed", JSON.stringify(result.routeChecks));
  const next = await call("rom_build");
  assert.equal(next.rom.sha256, result.rom.sha256);
  assert.equal(next.incremental.compiled, 0);
  assert.ok(next.incremental.reused >= 2);

  // Bypassing hr_run leaves drift_x at zero, the old check's target.
  await write("src/main.c", `#include <gb/gb.h>
volatile uint8_t alive;
void main(void) { alive = 73; for (;;) vsync(); }`);
  await write("play-routes.json", JSON.stringify({ alive: [["-:8", { alive: 73 }]] }));
  const custom = await call("rom_build");
  assert.equal(custom.success, true);
  assert.equal(custom.verification, "failed");
  const checks = Object.fromEntries(custom.routeChecks.results.map((row) => [row.name, row.status]));
  assert.deepEqual(checks, { left_edge: "failed", alive: "passed" }, JSON.stringify(custom.routeChecks));
});

test("V3 compact bare checks inspect, replay and invalidate with the file", { skip }, async (t) => {
  const { write, call, attempt } = await cStudio(t, "Bloom", { ...meta, "hermretro/foundation": "bare" });
  await write(
    "src/main.c",
    `#include <gb/gb.h>
uint8_t open;
uint8_t cells[15];
void main(void) {
  for (uint8_t i = 0; i < 15; ++i) cells[i] = i;
  for (;;) { open = (joypad() & J_A) != 0; vsync(); }
}`,
  );
  const cells = Object.fromEntries(Array.from({ length: 15 }, (_, i) => [`cells[${i}]`, i]));
  const routes = {
    rest: [["-:8", { open: 0, ...cells }]],
    tap: [
      ["a:8", { open: 1 }],
      ["-:8", { open: 0 }],
    ],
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
  routes.rest[0][1]["cells[14]"] = 99;
  routes.tap[1][1].open = 1;
  await save();
  assert.match((await verify()).content[0].text, /Route changed/);
  const next = await call("rom_build");
  assert.equal(next.rom.sha256, rom.sha256);
  assert.equal(next.verification, "failed");
  const lastField = next.routeChecks.results[0];
  assert.equal(lastField.status, "failed");
  assert.equal(lastField.expected["cells[14]"], 99);
  assert.equal(lastField.observed.variables.find((v) => v.name === "cells[14]").value, 14);
  const miss = next.routeChecks.results[1];
  assert.equal(miss.step, 1);
  assert.deepEqual(miss.expected, { open: 1 });
  assert.equal(miss.observed.variables[0].value, 0);
  assert.equal(miss.screens.length, 1);
  routes.rest[0][1].extra = 1;
  await save();
  const over = await call("rom_build");
  assert.equal(over.verification, "error");
  assert.match(over.routeChecks.problem, /1–16 C globals/);
});

test("V3 object sizes survive caching, identify failed links and stay out of routine receipts", { skip }, async (t) => {
  const { call, write } = await cStudio(t, "Sizes", { ...meta, "hermretro/foundation": "bare" });
  await write("src/main.c", "#include <gb/gb.h>\nvoid main(void) { for (;;) vsync(); }\n");
  const cost = (bytes) =>
    write(
      "src/tiles.c",
      `#pragma bank 255
#include <stdint.h>
uint8_t scratch[37];
const uint8_t leaves[${bytes}] = { 7 };
`,
    );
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
