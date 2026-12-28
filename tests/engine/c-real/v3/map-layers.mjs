import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import test from "node:test";
import { PNG } from "pngjs";
import { compose, paths, skip } from "./fixture.mjs";

const color = (screen, x, y) => screen.data.readUInt32BE((y * 160 + x) * 4);
const layer = (name, data) => ({ name, type: "tilelayer", width: 20, height: 18, data });
const blank = () => Array(20 * 18).fill(0);

test("the same art over different surfaces preserves weighted routes and terrain replacement", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(first=0, second=0)
g.terrain("s",["1"*8]*8,name="slow")
g.terrain("f",["2"*8]*8,name="fast")
g.terrain("p",["3"*8]*8)
g.room("lane",[".sf."]).layer("snow",["pppp"])
g.tactics.board(costs={"s":5,"f":2})
g.native("first=(hr_get(8,0)==TERRAIN_slow);second=(hr_get(16,0)==TERRAIN_fast);",phase="events")
g.on("pressed&J_A",g.tactics.path((0,0),(3,0)))
g.on("pressed&J_B","hr_put(8,0,TERRAIN_empty)")
g.route("snow",("a:4 -:12",{"path_status":2,"path_cost":8,"first":1,"second":1}),
    ("b:5 -:6 a:4 -:12",{"path_status":2,"path_cost":4,"first":0,"second":1}))
g.build()`,
  );
});

test("decoration leaves an active simulation cell free for a moving grain", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(top=0,bottom=0)
g.terrain("p",["21"*4]*8)
g.room("jar",["s",".","."]).layer("glass",["p","p","p"])
g.simulate(sand="s")
g.native("top=hr_get(0,0);bottom=(hr_get(0,16)==TERRAIN_sand);",phase="events")
g.check("fall","-:48",top=0,bottom=1,overflow=0)
g.build()`,
  );
});

test(
  "room layers share one collision map, keep markers independent and put a canopy in front of the hero",
  { skip },
  async (t) => {
    const { images, build } = await compose(
      t,
      `from hermretro import Game
g=Game(px=0, wall=0)
g.terrain("f",["1"*8]*8)
g.terrain("o",["3......."]*8)
base=g.world.layout(20,18).stamp(5,5,["f"])
roof=g.world.layout(20,18).stamp(3,5,["o.o"])
r=g.room("garden",base)
r.layer("roof",roof,ink=0,priority=True)
r.layer("walls",g.world.layout(20,18).stamp(4,5,["w"]),role="collision",materials={"w":"solid"})
r.layer("starts",g.world.layout(20,18).stamp(1,5,["@....D"]),role="markers")
assert r.point("@")== (1,5) and len(r.path("@","D"))>5
g.sprite("playerArt",["2"*8]*8)
g.player(at="@",sprite="playerArt")
g.native("px=hero.x;wall=!!(hr_at(32,40) & MAT_SOLID);",phase="events")
g.check("wall","right:18 -:10",px=24,wall=1,screen=True)
g.build()`,
    );
    assert.deepEqual(build.diagnostics ?? [], []);
    const shot = PNG.sync.read(images[0]);
    const empty = color(shot, 0, 0),
      canopy = color(shot, 40, 40),
      floor = color(shot, 41, 40),
      player = color(shot, 25, 40);
    assert.equal(new Set([empty, canopy, floor, player]).size, 4);
    for (let y = 40; y < 48; y++) {
      assert.equal(color(shot, 24, y), canopy);
      assert.equal(color(shot, 32, y), empty);
      assert.equal(color(shot, 41, y), floor);
      for (let x = 25; x < 32; x++) assert.equal(color(shot, x, y), player);
    }
  },
);

for (const target of ["gbc", "compatible"]) {
  test(`all Tiled transforms and integer layer roles survive on ${target}`, { skip }, async (t) => {
    const ground = blank(),
      roof = blank(),
      blockers = blank(),
      markers = blank();
    for (let i = 0; i < 8; i++) {
      const flags = (i & 1 ? 0x80000000 : 0) + (i & 2 ? 0x40000000 : 0) + (i & 4 ? 0x20000000 : 0);
      ground[i] = 0x10000001 + flags;
      roof[40 + i] = 2 + flags;
    }
    blockers[124] = 1;
    markers[121] = 7;
    const file = JSON.stringify({
      orientation: "orthogonal",
      layers: [layer("Ground", ground), layer("Leaves", roof), layer("Solid", blockers), layer("Spawn", markers)],
    });
    const { images, build, root } = await compose(
      t,
      `from hermretro import Game
g=Game(target="${target}",px=0)
g.terrain("a",["1..2....","33......","........","........",".....3..","........","......2.","........"])
r=g.world.load("yard","assets/yard.tmj",{0:".",1:"a"},layer_name="Ground",layers={
  "Leaves":{"legend":{0:".",2:"a"}},
  "Solid":{"legend":{0:".",1:"#"},"role":"collision"},
  "Spawn":{"legend":{0:".",7:"@"},"role":"markers"}})
g.player(at="@")
g.native("px=hero.x;",phase="events")
g.check("straight","right:18 -:10",px=24,screen=True)
g.build()`,
      { "assets/yard.tmj": file },
    );
    assert.deepEqual(build.diagnostics ?? [], []);
    const panels = [PNG.sync.read(images[0])];
    if (target === "compatible") {
      const { stdout } = await promisify(execFile)(
        paths.emulatorPython,
        [
          "-B",
          "-c",
          `from pathlib import Path
import pyboy
from pyboy import PyBoy
boot=Path(pyboy.__file__).parent/"core"/"bootrom_dmg.bin"
gb=PyBoy("build/game.gbc",window="null",bootrom=str(boot),cgb=False,sound_emulated=False)
try:
    gb.set_emulation_speed(0)
    gb.tick(180,True)
    gb.screen.image.save("dmg.png")
finally:
    gb.stop(save=False)`,
        ],
        { cwd: root, timeout: 30000 },
      );
      assert.equal(stdout.trim(), "");
      const { readFile } = await import("node:fs/promises");
      panels.push(PNG.sync.read(await readFile(root + "/dmg.png")));
    }
    for (const panel of panels) {
      const shades = new Set();
      for (let y = 0; y < 8; y++)
        for (let x = 0; x < 8; x++) {
          const c = color(panel, x, y);
          shades.add(c);
          for (let i = 0; i < 8; i++)
            for (const row of [0, 16]) {
              let u = i & 4 ? y : x,
                v = i & 4 ? x : y;
              if (i & 1) u = 7 - u;
              if (i & 2) v = 7 - v;
              assert.equal(color(panel, i * 8 + u, row + v), c, `flag ${i} at ${x},${y} row ${row}`);
            }
        }
      assert.equal(shades.size, 4);
    }
  });
}
