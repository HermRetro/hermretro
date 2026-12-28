import assert from "node:assert/strict";
import test from "node:test";
import { PNG } from "pngjs";
import { compose, skip, paths } from "./fixture.mjs";
import { execFile } from "node:child_process";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

function pixelAt(bytes) {
  const { width, height, data } = PNG.sync.read(bytes);
  const scale = width / 160;
  assert.equal(height, 144 * scale);
  return (x, y) => data.readUInt32BE((y * width + x) * scale * 4);
}

test("a cutoff can coincide with or divide a scrolling band without disturbing the next band", { skip }, async (t) => {
  const { images, build } = await compose(
    t,
    `from hermretro import Game
g=Game()
g.room("field",["b"*20]*18)
g.terrain("b",[[1]*8]*8)
g.terrain("s",[[2]*8]*8)
g.terrain("v",[[3]*8]*8)
g.band(0,["s"]*3,drift=1)
g.band(32,["v"]*3,wave=1)
for i in range(4): g.hud("MAP",row=i)
g.ui.overlay(y=16,cutoff=21)
g.controls(a="hr_overlay_cutoff(24)", b="hr_overlay_cutoff(37)", select="hr_overlay_cutoff(0)")
for name,key,stop in [("inside","-",21),("same","a",24),("wave","b",37),("none","select",144)]:
    g.check(name,key+":4 -:32",screen=True,hr_window_bottom=stop,overflow=0)
g.build()`,
  );
  const screen = (name) => pixelAt(images[build.routeChecks.results.find((r) => r.name === name).screens[0].image - 1]);
  const plain = screen("none"),
    paper = screen("inside")(88, 17);
  const sky = plain(88, 1),
    field = plain(88, 30),
    water = plain(88, 39);
  assert.equal(new Set([paper, sky, water, field]).size, 4);
  for (const [name, stop] of [
    ["inside", 21],
    ["same", 24],
    ["wave", 37],
    ["none", 0],
  ]) {
    const pixel = screen(name);
    for (let y = 0; y < 144; y++) {
      const bg = y < 24 ? sky : y >= 32 && y < 56 ? water : field;
      assert.equal(pixel(88, y), y >= 16 && y < stop ? paper : bg, `${name} at y=${y}`);
    }
  }
});

test("window clipping follows slides, hides, and spares sprites below and left of the overlay", { skip }, async (t) => {
  const { images, root, build } = await compose(
    t,
    `from hermretro import Game
g=Game(target="compatible")
g.room("terrace",["x"*20]*18)
g.terrain("x",[[1]*8]*8)
g.sprite("gem",[[2]*8]*8)
for i,(x,y) in enumerate([(8,32),(48,32),(48,42)]):
    g.actor("stone"+str(i),sprite="gem",at=(x,y))
g.ui.glyph("X",[31]*8)
g.hud("X")
g.hud("X",row=1)
g.ui.overlay(x=32,y=28,cutoff=41)
g.controls(a="hr_overlay_slide(0,0,8); hr_overlay_cutoff(6)",b="hr_overlay_cutoff(0)",select="hr_overlay(80,56); hr_overlay_cutoff(72)")
g.menu("quit",{"OK":""},button="start")
g.check("clip","-:28",screen=True,hr_window_top=28,hr_window_bottom=41,hr_window_left=32,overflow=0)
g.check("shift","a:3 -:20",screen=True,hr_window_top=0,hr_window_bottom=6,overflow=0)
g.check("hide","b:5 -:18",screen=True,hr_window_top=144,hr_window_bottom=144,overflow=0)
g.test("modal","start:4 -:18").expect(dialogue="quit",hr_window_top=136,hr_window_left=0).then(
    "b:4 -:18",dialogue=0,hr_window_left=32,hr_window_bottom=41,overflow=0)
g.build()`,
  );
  const screen = (name) => pixelAt(images[build.routeChecks.results.find((r) => r.name === name).screens[0].image - 1]);
  const [first, second, third] = ["clip", "shift", "hide"].map(screen);
  const bg = first(0, 0),
    paper = first(56, 32),
    gem = first(8, 32);
  assert.equal(new Set([bg, paper, gem, first(34, 32)]).size, 4);
  assert.equal(first(48, 32), paper);
  assert.equal(first(48, 42), gem);
  assert.equal(third(48, 32), gem);
  for (let y = 0; y < 144; y++) {
    assert.equal(first(56, y), y >= 28 && y < 41 ? paper : bg, `clipped at y=${y}`);
    assert.equal(second(56, y), y < 6 ? paper : bg, `moved at y=${y}`);
    assert.equal(third(56, y), bg, `hidden at y=${y}`);
  }
  await promisify(execFile)(paths.emulatorPython, ["-B", fileURLToPath(new URL("overlay-lines.py", import.meta.url))], {
    cwd: root,
    timeout: 30000,
  });
});
