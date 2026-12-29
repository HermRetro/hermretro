import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { PNG } from "pngjs";
import { starter, modify, archive, nativeBuild, add } from "./native-project.mjs";
import { compose, skip, paths } from "./fixture.mjs";

function rgb(image, x, y) {
  const index = 4 * (y * image.width + x);
  return [...image.data.subarray(index, index + 3)];
}

test("overlapping CGB sprite pieces keep their own colors and priority after a revision", { skip }, async (t) => {
  const { images } = await compose(
    t,
    `from hermretro import Game
g=Game()
g.palette("ember","000000 ff0000 aa0000 550000")
g.palette("moss","000000 00ff00 00aa00 005500")
front=dict(x=4,pixels=["1"*8]*8,colors="ember")
back=dict(pixels=["1"*8]*8,colors="moss")
g.art.metasprite("cape",(12,8),[back,front])
g.draw("cape",24,32)
g=g.revise({"sprite:cape":{"pieces":[front,back]}})
g.check("layers","-:50",screen=True,overflow=0)
g.build()`,
  );
  const image = PNG.sync.read(images[0]);
  const left = rgb(image, 25, 34);
  const center = rgb(image, 29, 34);
  assert.ok(left[1] > 200 && left[0] < 25, left);
  assert.ok(center[0] > 200 && center[1] < 25, center);
  assert.deepEqual(center, rgb(image, 34, 34));
  assert.deepEqual(rgb(image, 36, 34), rgb(image, 0, 0));
});

test(
  "Studio sprite palettes, piece overlap and background priority survive on the cartridge",
  { skip, timeout: 120000 },
  async (t) => {
    const project = await starter(t);
    await modify(project, "project/settings.gbsres", (settings) => {
      settings.defaultSpritePaletteIds[1] = "default-bg-1";
    });
    for (const [file, color] of [
      ["default_sprites", "00FF00"],
      ["default_bg_1", "FF0000"],
    ]) {
      await modify(project, "project/palettes/" + file + ".gbsres", (palette) => {
        palette.colors = [color, color, color, color];
      });
    }
    const marker = new PNG({ width: 16, height: 16 });
    marker.data.fill(255);
    await add(project, "assets/sprites/marker.png", PNG.sync.write(marker));
    await modify(project, "assets/sprites/marker.png.gbsres", (sheet) => {
      const tiles = sheet.states[0].animations[0].frames[0].tiles;
      Object.assign(tiles[1], { x: 4, priority: true, objPalette: "OBP1", paletteIndex: 1 });
    });
    const { build } = await compose(
      t,
      `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
g=p.game()
assert g.sprite_height==16
g.check("layers","-:48",overflow=0)
g.build()`,
      await archive(project),
    );
    const { rom } = await nativeBuild(project);
    const probe = fileURLToPath(new URL("./studio_layers.py", import.meta.url));
    await promisify(execFile)(paths.emulatorPython, ["-B", probe, rom, build.rom.path]);
  },
);
