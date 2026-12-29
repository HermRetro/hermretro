import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { compose, fixture, skip } from "./fixture.mjs";

test("a dual-mode SGB cartridge exposes its header and still plays on the color handheld", { skip }, async (t) => {
  const { build, call } = await compose(t, await fixture("supergb"));
  assert.deepEqual(build.diagnostics ?? [], []);
  const rom = await readFile(build.rom.path);
  assert.equal(rom[0x143], 0x80);
  assert.equal(rom[0x146], 3);
  assert.equal(rom[0x14b], 0x33);
  const report = await call("project_inspect", { summary: true });
  assert.equal(report.settings.sgb, true, JSON.stringify(report).slice(0, 430));
});

test("SGB multiplayer falls back to a single controller on a color handheld", { skip }, async (t) => {
  const { build } = await compose(t, await fixture("controllers"));
  assert.deepEqual(build.diagnostics ?? [], []);
});

test("detection alone adds no border or color data", { skip }, async (t) => {
  const { build, root } = await compose(
    t,
    `from hermretro import Game
g=Game(target="compatible",found=0)
g.on(g.sgb.detect(),"found=1")
g.check("color","-:10",found=0,hr_sgb=0)
g.build()`,
  );
  const source = await readFile(root + "/src/baked/game_sgb.c", "utf8");
  assert.deepEqual(build.diagnostics ?? [], []);
  assert.doesNotMatch(source, /const uint8_t (border_tiles|style_data)/);
  assert.equal((await readFile(build.rom.path))[0x146], 3);
});
