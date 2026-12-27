import assert from "node:assert/strict";
import test from "node:test";
import { PNG } from "pngjs";
import { compose, skip } from "./fixture.mjs";

test(
  "a CGB illustration displays 288 distinct colors, then restores the map, sprites and input",
  { skip },
  async (t) => {
    const { images, build } = await compose(
      t,
      `from hermretro import Game
from PIL import Image
g=Game(back=0)
pic=Image.new("RGB",(160,144))
for y in range(144):
    for x in range(160):
        c=(x//40)*4+(x%4)
        pic.putpixel((x,y),(c*16,y//8*12,248-(c*16)))
g.background("base",Image.new("RGB",(160,144),"#912414"))
g.player(at=(36,48))
show=g.illustration("bands",pic)
g.on("pressed & J_SELECT",show+"; back=1")
g.check("detail","select:10 -:72",screen=True,picture=1)
g.check("return","select:12 -:25 a:8 -:32",screen=True,picture=0,back=1,overflow=0)
g.build()`,
    );
    assert.ok(
      !build.diagnostics?.some((d) => d.code === "COMPILER_WARNING"),
      JSON.stringify(build.diagnostics),
    );
    const [sheet, room] = images.map((data) => PNG.sync.read(data));
    const palette = new Set();
    const color = (screen, x, y) => screen.data.readUInt32BE((y * 160 + x) * 4);
    for (let y = 0; y < 144; y++)
      for (let x = 0; x < 160; x++) {
        const c = color(sheet, x, y);
        palette.add(c);
        assert.equal(c, color(sheet, x, y & ~7), `stripe ${x},${y}`);
      }
    assert.equal(palette.size, 288);
    assert.equal(color(room, 0, 0), color(room, 159, 143));
    assert.notEqual(color(room, 39, 50), color(room, 0, 0));
  },
);

test(
  "mirror-deduplicated backgrounds keep their orientation, collision layer and overlay markers",
  { skip },
  async (t) => {
    const { images } = await compose(
      t,
      `from hermretro import Game
from PIL import Image
g=Game(px=0)
pic=Image.new("RGB",(160,144),"#000000")
for x in range(20):
    side=7 if x%2 else 0
    pic.paste((255,255,255),(x*8+side,0,x*8+side+1,144))
r=g.background("base",pic,markers=["."*20]*5+[".@..w"+"."*15]+["."*20]*12,materials={"w":"solid"})
g.player(at="@")
g.native("px=hero.x;",phase="events")
g.check("stop","right:18 -:12",screen=True,px=24,overflow=0)
assert g.build()["artwork"]["base"]["newTiles"]==1`,
    );
    const screen = PNG.sync.read(images[0]);
    for (let x = 0; x < 160; x++)
      assert.equal(screen.data[4 * x] > 180, [0, 15].includes(x % 16));
  },
);
