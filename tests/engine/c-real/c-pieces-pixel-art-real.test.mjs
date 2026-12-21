// Rebuild a GBC project after changing its art. Check pixels on both builds and input after the edit.
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { promisify } from "node:util";

import { cStudio, harness, MISSING, pixel, TEMPLATES, tools } from "./c-skill-support.mjs";

const generator = `
from pathlib import Path
from art.gbart import blank, blit
from art.gbtiles import tiles, tilemap, palette
from art.gbexport import c_array
import sys

colors = [(0,0,0), (255,0,0), (0,255,0), (0,0,255)]
bg, ids = tilemap(blank(160, 144, 1), first=7)
sprite = blank(16, 16)
blit(sprite, blank(8, 8, int(sys.argv[1])), 0, 8)
blit(sprite, blank(8, 8, 3), 8, 0)
assets = {"colors": palette(colors), "bg": bg, "ids": ids, "hero": tiles(sprite, tall=True)}
Path('src/data.c').write_text(''.join(c_array(k,v) for k,v in assets.items()))
`;

test("pixel_art: GBC background, tall sprite ordering, palette and artwork revision", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t, { colorMode: "gbc-only" });
  for (const file of ["gbart.py", "gbtiles.py", "gbexport.py"]) {
    await studio.write("art/" + file, await readFile(path.join(TEMPLATES, "art", file)));
  }
  await studio.write("src/main.c", harness({
    top: "extern const unsigned char colors[], bg[], ids[], hero[]; uint8_t x;",
    setup: `
      set_bkg_palette(0, 1, (const palette_color_t *)colors);
      set_sprite_palette(0, 1, (const palette_color_t *)colors);
      set_bkg_data(7, 1, bg);
      set_bkg_tiles(0, 0, 20, 18, ids);
      SPRITES_8x16;
      set_sprite_data(0, 4, hero);
      set_sprite_tile(0, 0);
      set_sprite_tile(1, 2);
      x = 40;
    `,
    loop: "if (joypad() & J_RIGHT) x++; move_sprite(0, x, 48); move_sprite(1, x + 8, 48);",
  }));
  for (const ink of [2, 3]) {
    await promisify(execFile)(tools.emulatorPython, ["-ISB", "-c", "import sys; sys.path.insert(0, '.')\n" + generator, String(ink)], { cwd: studio.root });
    const build = await studio.build();
    await studio.run(build, { initialFrames: 150 });
    const screen = await studio.screen();
    assert.deepEqual(pixel(screen, 32, 32), [31, 0, 0]);
    assert.deepEqual(pixel(screen, 32, 40), ink === 2 ? [0, 31, 0] : [0, 0, 31]);
    assert.deepEqual(pixel(screen, 40, 32), [0, 0, 31]);
    await studio.step(["right"], 6);
    assert.ok((await studio.value("x")) > 40);
  }
});
