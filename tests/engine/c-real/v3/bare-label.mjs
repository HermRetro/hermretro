import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { readFile } from "node:fs/promises";
import { promisify } from "node:util";
import { cMain, cStudio, shown } from "../../c-game-fixture.mjs";
import { meta, paths } from "./fixture.mjs";

async function generate(t, script) {
  const studio = await cStudio(t, "Letters", { ...meta, "hermretro/foundation": "bare" });
  const {root, write} = studio;
  const source = new URL("../../../../skills/c-game-development/templates/art/", import.meta.url);
  for (const file of ["gbart.py", "gbfont.py", "gbtiles.py", "gbexport.py", "gbatlas.py", "gbactors.py", "gbpaint.py", "gbpalette.py"]) {
    await write("art/" + file, await readFile(new URL(file, source)));
  }
  await write("art/labels.py", script);
  await promisify(execFile)(paths.emulatorPython, ["-B", "-m", "art.labels"], { cwd: root });
  return studio;
}

export async function verifyTallActors(t) {
  const studio = await generate(t, `
from pathlib import Path
from art.gbart import blank
from art.gbactors import poses
from art.gbatlas import pack
images = []
for n in range(65):
    cell = blank(8, 16)
    cell[0][0] = 3
    cell[1] = [(n >> bit) & 1 for bit in range(8)]
    cell[13][2] = 2
    images.append(cell)
sheet = poses([*images, images[-1][::-1]], tall=True)
assert sheet.counts == (128, 2)
Path("src/wings.h").write_text(sheet.header("wings"))
Path("src/bg.h").write_text(pack(blank(160,144)).header("bg"))
`);
  await studio.write("src/main.c", cMain(
    ['#include "wings.h"', '#include "bg.h"', "const uint16_t colors[4]={0x7fff,0,0,0};"],
    "set_bkg_palette(0,1,colors); set_sprite_palette(0,1,colors); draw_bg(); SPRITES_8x16; load_wings(); " +
    "show_wings(0,63,8,8,0); show_wings(1,64,24,8,0); show_wings(2,65,40,-8,0);",
  ));
  const image = await shown(studio);
  const dark = [];
  for (let i = 0; i < 160 * 144; i++) if (image.data[4*i] < 128) dark.push([i % 160, Math.floor(i/160)]);
  assert.deepEqual(dark, [
    [46,6],[40,7],[8,8],[24,8],
    [8,9],[9,9],[10,9],[11,9],[12,9],[13,9],[30,9],
    [10,21],[26,21],
  ]);
}

// Check all six displayed tiles against an independent bitmap, including spaces.
export async function verifyBareLabel(t, script) {
  const { call, write } = await generate(t, script);
  await write(
    "src/main.c",
    cMain(
      ['#include "label.h"', "uint8_t ready;", "const uint16_t colors[4]={0x7fff,0x0123,0x1234,0};"],
      "set_bkg_palette(0,1,colors); set_bkg_data(32,sizeof letters/16,letters); set_bkg_tiles(0,0,sizeof label,1,label); ready=1;",
    ),
  );
  const bits = {
    G: [14, 17, 16, 23, 17, 17, 15, 0],
    O: [14, 17, 17, 17, 17, 17, 14, 0],
    "!": [4, 4, 4, 4, 4, 0, 4, 0],
  };
  const mask = Array.from({ length: 8 }, (_, y) =>
    [..."GO GO!"].map((ch) => ((bits[ch]?.[y] ?? 0) << 2).toString(2).padStart(8, "0")).join(""),
  );
  const proof = { nonblank: true, region: [0, 0, 48, 8], mask };
  await write("play-routes.json", JSON.stringify({ sign: [["-:60", { ready: 1 }, proof]] }));
  const build = await call("rom_build");
  assert.equal(build.verification, "passed", JSON.stringify(build.routeChecks));
  assert.equal(build.routeChecks.results[0].comparisons[0].matchedPixels, 384);
}

// Fill both banks, then use the last tile in all four orientations.
export async function verifyBareAtlas(t, script) {
  const studio = await generate(t, script + `
for n in range(360):
    cell = blank(8, 8)
    cell[0][0] = 3
    for bit in range(9):
        cell[1 + bit // 5][bit % 5] = 3 * ((min(n,356) >> bit) & 1)
    flip = max(0, n - 356)
    blit(pic, cell, n % 20 * 8, n // 20 * 8, flip_x=flip & 1, flip_y=flip & 2)
# A short first map uploads the full shared banks. The second must draw without reloading.
top, bg = pack_many([pic[:8], pic])
assert bg.counts == (256, 101) and bg == pack(pic)
Path("src/map.h").write_text(top.header("top") + bg.header("map", load_tiles=False))
`);
  await studio.write("src/main.c", cMain(
    ['#include "bay.h"', '#include "map.h"', "uint16_t points;", "const uint16_t colors[4]={0x7fff,0x1234,0x4567,0};"],
    "set_bkg_palette(0,1,colors); draw_bay(); draw_top(); draw_map(); points=357;",
  ));
  const image = await shown(studio);
  for (let y=0; y<144; y++) for (let x=0; x<160; x++) {
    const n = (y >> 3)*20 + (x >> 3);
    const flip = Math.max(0, n - 356);
    const u = (x & 7) ^ (flip & 1 ? 7 : 0);
    const v = (y & 7) ^ (flip & 2 ? 7 : 0);
    const bit = (v - 1) * 5 + u;
    const ink = (!u && !v) || (u < 5 && bit >= 0 && bit < 9 && !!(Math.min(n, 356) & (1 << bit)));
    assert.equal(image.data[4*(160*y+x)] < 128, ink, `pixel ${x},${y}`);
  }
  const page = await studio.call("emulator_inspect", { view:"symbols", symbol:"POINTS" });
  assert.equal(page.symbols.points, "u16");
  const read = await studio.call("emulator_inspect", { view:"memory", symbol:"points" });
  assert.equal(read.value, 357);
}

export async function verifyBarePalette(t, script) {
  const studio = await generate(t, script + "\nassert not sky.conflicts\n");
  await studio.write("src/main.c", cMain(['#include "sky.h"'], "draw_sky();"));
  const image = await shown(studio);
  for (let i = 0; i < 160 * 144; i++) {
    const x = i % 160;
    const y = Math.floor(i / 160);
    const red = (x - 47) ** 2 + (y - 72) ** 2 <= 225;
    const blue = (x - 112) ** 2 + (y - 72) ** 2 <= 225;
    assert.equal(image.data[4 * i] > 128, red);
    assert.equal(image.data[4 * i + 1] > 128, false);
    assert.equal(image.data[4 * i + 2] > 128, blue);
  }
}

export async function verifyBareActors(t, script) {
  const studio = await generate(t, script + `
from art.gbart import blank, blit
from art.gbatlas import pack
faces = []
for n in range(129):
    face = blank(8,8)
    face[0][0] = 3
    face[1] = [(n >> bit) & 1 for bit in range(8)]
    faces.append(face)
sheet = poses([*faces, faces[-1][::-1]])
assert sheet.counts == (128, 1)
Path("src/test.h").write_text(sheet.header("test"))
Path("src/bg.h").write_text(pack(blank(160,144)).header("bg"))
`);
  await studio.write("src/main.c", cMain(
    ['#include "actors.h"', '#include "test.h"', '#include "bg.h"', "const uint16_t colors[4]={0x7fff,0,0,0};"],
    "set_bkg_palette(0,1,colors); set_sprite_palette(0,1,colors); draw_bg(); SPRITES_8x8; load_test(); " +
    "show_test(0,129,120,32,0); show_test(1,128,-7,24,0); show_test(2,0,256,10,0);",
  ));
  const image = await shown(studio);
  const dark = [];
  for (let i = 0; i < 160 * 144; i++) if (image.data[4*i] < 128) dark.push([i % 160, Math.floor(i/160)]);
  assert.deepEqual(dark, [[0,25],[127,38],[120,39]]);
  const summary = await studio.call("emulator_inspect", {view:"screen"});
  assert.equal(summary.colors, 2);
  assert.equal(summary.density.length, 18);
  assert.equal(summary.density[3], "1...................");
  assert.equal(summary.density[4], "...............1....");
  const rect = [120, 32, 8, 8];
  const crop = await studio.call("emulator_inspect", {view:"screen", rect});
  assert.equal(crop.frame, summary.frame);
  assert.deepEqual(crop.rows, [...Array(6).fill("........"), ".......1", "1......."]);
  assert.equal(crop.key["1"], image.data.subarray((39*160+120)*4,(39*160+120)*4+3).toString("hex"));
  assert.equal((await studio.call("emulator_status")).frame, summary.frame);
}
