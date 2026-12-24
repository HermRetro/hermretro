// Compare a room projection with its compiled image, then play through a decorative tile into a solid one.
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { promisify } from "node:util";

import { PNG } from "pngjs";

import { cStudio, harness, MISSING, pieces, pixel, TEMPLATES, tools } from "./c-skill-support.mjs";

const generator = `
import sys
sys.path.insert(0, ".")
from pathlib import Path
from art.gbart import blank
from art.gbexport import c_array, png
from art.gbmap import Room
from art.gbpreview import animation, scene
from art.gbtiles import palette

colors = [(0,0,0), (255,0,0), (0,255,0), (0,0,255)]
banks = [colors, list(reversed(colors))]
room = Room(20, 18, {"floor":blank(8,8), "stone":blank(8,8,1)}, "floor",
            motifs={"arch":[["stone"]*3, ["stone", None, "stone"]]})
room.apply([{"fill":"stone", "area":[0,17,20,1]}, {"collision":9, "at":[6,5]},
            {"stamp":"arch", "at":[4,4]}, {"palette":1, "at":[5,4]}])
poses = [blank(8,8,2), blank(8,8,3)]
png("art/scene.png", *scene(room.render(banks), [("glow",24,40,poses[0],0)], [colors]))
Path("src/room.c").write_text(room.export("hall", first=7)
    + c_array("tints", b"".join(map(palette,banks)))
    + animation("glow", poses, [2,5], clip=True, loop=False))
`;

test("HermRetro room batch matches the ROM, keeps collision independent and plays the generated clip", { skip: MISSING }, async (t) => {
  const studio = await cStudio(t, { colorMode: "gbc-only" });
  for (const name of ["gbart", "gbtiles", "gbexport", "gbmap", "gbpreview"]) {
    await studio.write(`art/${name}.py`, await readFile(path.join(TEMPLATES, "art", name + ".py")));
  }
  await promisify(execFile)(tools.emulatorPython, ["-ISB", "-c", generator], { cwd: studio.root });
  const preview = PNG.sync.read(await readFile(path.join(studio.root, "art/scene.png")));
  await studio.writeAll({
    ...(await pieces("animation")),
    "src/main.c": harness({
      includes: ["animation.h"],
      top: `
        extern const unsigned char hall_tiles[], hall_map[], hall_attrs[], hall_collision[], tints[], glow_tiles[];
        extern const animation_clip_t glow_clip;
        animation_t pose;
        uint8_t col;
      `,
      setup: `
        set_bkg_palette(0, 2, (const palette_color_t *)tints);
        set_sprite_palette(0, 1, (const palette_color_t *)tints);
        set_bkg_data(7, 2, hall_tiles);
        set_bkg_tiles(0, 0, 20, 18, hall_map);
        VBK_REG = VBK_BANK_1;
        set_bkg_tiles(0, 0, 20, 18, hall_attrs);
        VBK_REG = VBK_BANK_0;
        set_sprite_data(0, 2, glow_tiles);
        set_sprite_tile(0, 0);
        col = 3;
      `,
      loop: `
        uint8_t keys = joypad();
        if ((keys & J_RIGHT) && col < 19 && hall_collision[5 * 20 + col + 1] != 9) col++;
        if (keys & J_A) set_sprite_tile(0, animation_tick(&pose, &glow_clip));
        move_sprite(0, col * 8 + 8, 56);
      `,
    }),
  });
  await studio.run(await studio.build(), { initialFrames: 150 });
  const screen = await studio.screen();
  assert.deepEqual(pixel(screen, 32, 32), [31, 0, 0]);
  assert.deepEqual(pixel(screen, 40, 32), [0, 31, 0]);
  assert.deepEqual(screen.data.map((v) => v >> 3), preview.data.map((v) => v >> 3));
  await studio.step(["right", "a"], 10);
  assert.equal(await studio.value("col"), 5);
  assert.deepEqual(pixel(await studio.screen(), 40, 40), [0, 0, 31]);
});
