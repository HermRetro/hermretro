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
  for (const file of ["gbart.py", "gbfont.py", "gbtiles.py", "gbexport.py", "gbatlas.py"]) {
    await write("art/" + file, await readFile(new URL(file, source)));
  }
  await write("art/labels.py", script);
  await promisify(execFile)(paths.emulatorPython, ["-B", "-m", "art.labels"], { cwd: root });
  return studio;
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
bg = pack(pic)
assert bg.counts == (256, 101)
Path("src/map.h").write_text(bg.header("map"))
`);
  await studio.write("src/main.c", cMain(
    ['#include "bay.h"', '#include "map.h"', "uint16_t points;", "const uint16_t colors[4]={0x7fff,0x1234,0x4567,0};"],
    "set_bkg_palette(0,1,colors); draw_bay(); draw_map(); points=357;",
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
