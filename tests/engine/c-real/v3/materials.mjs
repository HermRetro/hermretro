import assert from "node:assert/strict";
import test from "node:test";
import { PNG } from "pngjs";
import { compose, skip } from "./fixture.mjs";

test("materials fall, spread, burn out and turn off disconnected wire loops", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(grains=0, wet=0, fired=0, endfire=0, charged=0, far=0, unplugged=0, gone=0)
g.room("yard",[
"#s.#..~#....",
"#..#...#ftt.",
"#..#...#....",
"########....",
"!www.ww.....",
".www........"])
g.simulate(sand="s",water="~",fire="f",fuel="t",wire="w",live="W",source="!")
g.native("""
if (material_changes && material_steps != gone) {
    grains=(hr_get(8,16)==TERRAIN_sand) + (hr_get(16,16)==TERRAIN_sand);
    wet=!!((hr_at(32,16)|hr_at(40,16)|hr_at(48,16)) & MAT_WATER);
    if (hr_at(72,8)&MAT_HURT) fired=1;
    endfire=(!hr_get(64,8)&&!hr_get(72,8)&&!hr_get(80,8));
    charged=!!(hr_at(24,40)&MAT_TRIGGER);
    far=!!(hr_at(40,32)&MAT_TRIGGER);
    gone=material_steps;
}""",phase="events")
g.on("pressed & J_A", "unplugged=hr_put(0,32,0)")
g.check("settle","-:170",grains=1,wet=1,fired=1,endfire=1,charged=1,far=0,overflow=0,late=0)
g.check("power","-:125 a:8 -:100",unplugged=1,charged=0,far=0,overflow=0)
g.build()
`,
  );
});

test("a full 128-cell simulation conserves every grain and drop without a late frame", { skip }, async (t) => {
  const { images } = await compose(
    t,
    `from hermretro import Game
g=Game()
g.room("tank",["s~"*8]*3+["."*16]*5)
g.simulate(sand="s",water="~",pause=0)
g.check("pressure","-:1680",late=0,overflow=0,material_blocked=0,screen=True,**{"hr_progress.changed":128})
g.build()`,
  );
  const { width, data } = PNG.sync.read(images[0]);
  assert.equal(width, 160);
  const tiles = new Map();
  for (let y = 0; y < 64; y += 8)
    for (let x = 0; x < 128; x += 8) {
      let tile = "";
      for (let j = 0; j < 8; j++) {
        const offset = 4 * ((y + j) * width + x);
        tile += data.toString("hex", offset, offset + 32);
      }
      tiles.set(tile, (tiles.get(tile) ?? 0) + 1);
    }
  assert.deepEqual(
    [...tiles.values()].sort((a, b) => a - b),
    [24, 24, 80],
  );
});

test("a terrain edit while a material patch is pending cancels the stale spread", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(rescued=0,safe=0,tower=0)
g.room("yard",[".ft",".##"])
g.simulate(fire="f",fuel="t",water="~")
g.on("material_busy==MATERIAL_PUBLISH && !rescued","rescued=hr_put(0,0,TERRAIN_water)")
g.native("safe=!(hr_at(8,0)&MAT_HURT); tower=!!(hr_at(16,0)&MAT_SOLID);",phase="events")
g.check("soak","-:120",rescued=1,safe=1,tower=1,overflow=0)
g.build()`,
  );
});

test("overlapping terrain index buckets stay independent after a retained cartridge reboot", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(one=0,two=0,num=0)
g.room("far",["#"*48])
g.use("world",changes=32)
g.save.enable(slots=1,autoload=True)
g.on("pressed & J_A","hr_put(104,0,0); hr_put(128,0,0); hr_store(0)")
g.on("pressed & J_B","hr_put(104,0,TERRAIN_u35); hr_put(128,0,0)")
g.native("one=hr_at(104,0); two=hr_at(128,0); num=hr_progress.changed;",phase="events")
g.reboot("restored","a:12 -:64",after="b:10 -:32",expect={"one":1,"two":0,"num":2,"overflow":0})
g.build()`,
  );
});
