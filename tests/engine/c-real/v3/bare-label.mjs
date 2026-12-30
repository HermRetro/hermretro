import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { readFile } from "node:fs/promises";
import { promisify } from "node:util";
import { cMain, cStudio } from "../../c-game-fixture.mjs";
import { meta, paths } from "./fixture.mjs";

// A bare project has no Game converter. Run the documented generator, then
// check all six displayed tiles against an independent bitmap, including spaces.
export async function verifyBareLabel(t, script) {
  const { root, call, write } = await cStudio(t, "Letters", { ...meta, "hermretro/foundation": "bare" });
  const source = new URL("../../../../skills/c-game-development/templates/art/", import.meta.url);
  for (const file of ["gbart.py", "gbfont.py", "gbtiles.py", "gbexport.py"]) {
    await write("art/" + file, await readFile(new URL(file, source)));
  }
  await write("art/labels.py", script);
  await promisify(execFile)(paths.emulatorPython, ["-B", "-m", "art.labels"], { cwd: root });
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
