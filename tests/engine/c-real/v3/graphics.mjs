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
    assert.ok(!build.diagnostics?.some((d) => d.code === "COMPILER_WARNING"), JSON.stringify(build.diagnostics));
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
    for (let x = 0; x < 160; x++) assert.equal(screen.data[4 * x] > 180, [0, 15].includes(x % 16));
  },
);

test("animated terrain shares its moving pattern without changing identical static tiles", { skip }, async (t) => {
  const { images, build } = await compose(
    t,
    `from hermretro import Game
g=Game(step=0)
off=["11111111"]*8
on=["33333333"]*8
g.animated_tile("ripple",[off,on],speed=2,when="step")
g.tile("wall",off)
g.terrain("r","ripple","water")
g.terrain("#","wall","solid")
g.room("pond",["r#"*10]*18)
g.on("pressed & J_A","step=2")
g.on("step","--step",phase="render")
g.check("rest","-:6",screen=True,step=0,upload_peak=0)
g.check("glow","a:5 -:14",screen=True,step=0,upload_peak=1,overflow=0,uploads=0)
g.build()
`,
  );
  const screen = (name) =>
    PNG.sync.read(images[build.routeChecks.results.find((r) => r.name === name).screens[0].image - 1]);
  const glow = screen("glow"),
    rest = screen("rest");
  for (let y = 0; y < 144; y++)
    for (let x = 0; x < 160; x++) {
      const index = 4 * (x + y * 160);
      assert.equal(glow.data[index] !== rest.data[index], x % 16 < 8);
    }
});

test("long tile transfers span frames, restore banks and report rejected jobs", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(stored=0, switched=0)
g.functions.append("""static const uint8_t bars[192]={ 255, 255, [64]=255, [128]=255, [160]=255, [191]=255 };""")
g.native("""
if(pressed & J_A){
    hr_transfer(1,12,bars,0);
    for (uint8_t i=0;i<4;i++) hr_transfer(16+i,1,bars+16*i,0);
    switched=CURRENT_BANK;
}
if(!uploads && upload_peak) {
    uint8_t dst[16];
    get_bkg_data(12,1,dst);
    stored=(dst[15]==255 && switched==CURRENT_BANK);
}
""")
g.check("queued","a:7 -:24",stored=1,uploads=0,upload_peak=4,upload_wait=3,upload_rejected=1,overflow=1,uploaded=0)
g.build()
`,
  );
});
