import assert from "node:assert/strict";
import test from "node:test";
import { PNG } from "pngjs";
import { compose, skip } from "./fixture.mjs";

function compare(images, build, name, expected) {
  const image = build.routeChecks.results.find((r) => r.name === name).screens[0].image;
  const { width, data } = PNG.sync.read(images[image - 1]);
  const scale = width / 160;
  for (let y = 0; y < 144; ++y) {
    for (let x = 0; x < 160; ++x) {
      const offset = 4 * (y * width + x) * scale;
      const color = [0, 1, 2].map((c) => Number(data[offset + c] > 160)).join("");
      assert.equal(color, expected(x, y), name + " pixel " + x + "," + y);
    }
  }
}

test(
  "a full 360-pattern scene in both CGB banks survives a doorway, edits, lighting and illustrations",
  { skip },
  async (t) => {
    const { images, build } = await compose(
      t,
      `from hermretro import Game
from PIL import Image
g=Game(wall=0)
for base,(room,hue) in enumerate([("shore","ff0000"),("deep","00ff00")]):
    c=g.canvas(160,144,f"000000 {hue} 0000ff ffffff").rect(0,0,160,144,1)
    for i in range(360):
        x,y=i%20*8,i//20*8
        c.pixel(x,y,3)
        for k in range(10):
            if ((i+base*360)>>k)&1:
                c.pixel(x+1+k%5,y+1+k//5,2)
    g.background(room,c,markers=["."*20]*17+["."*19+"w"],materials={"w":"solid"} if not base else {})
g.terrain("X",["11111111"]*8,colors="000000 ffff00 00ffff ffffff")
g.save.enable(slots=1,autoload=True)
g.lighting.tint("night","000000")
g.on("pressed & J_UP",g.lighting.fade("night",every=0))
g.on("pressed & J_DOWN",g.lighting.fade(every=0))
g.on("pressed & J_SELECT",g.illustration("pause",Image.new("RGB",(160,144),"#ffffff"),duration=8))
g.on("pressed & J_A","hr_put(152,136,TERRAIN_u88); hr_store(0)")
g.on("pressed & J_RIGHT","hr_go(ROOM_deep,-1,-1)")
g.on("pressed & J_LEFT","hr_go(ROOM_shore,-1,-1)")
g.native("wall=hr_at(152,136)&MAT_SOLID;",phase="events")
g.check("first","-:24",stage=0,wall=1,screen=True)
g.check("other","right:8 -:30",stage=1,wall=0,screen=True)
g.check("dark","right:8 -:30 up:8 -:15",stage=1,light_level=8,screen=True)
g.check("lit","right:8 -:30 up:8 -:15 down:8 -:15",stage=1,light_level=0,screen=True)
g.check("returning","a:8 -:35 right:8 -:40 left:8 -:40",stage=0,wall=0,overflow=0,screen=True)
g.check("resume","select:8 -:72",picture=0,stage=0,wall=1,overflow=0,screen=True)
g.reboot("kept","a:8 -:35",after="-:48",expect={"wall":0,"stage":0,"overflow":0})
g.build()`,
    );
    assert.ok(!build.diagnostics?.some((d) => d.code === "COMPILER_WARNING"), JSON.stringify(build.diagnostics));
    function mosaic(base, edited = false) {
      return (x, y) => {
        const id = (y >> 3) * 20 + (x >> 3);
        if (edited && id === 359) return "110";
        const a = x % 8,
          b = y % 8;
        if (!a && !b) return "111";
        if (a >= 1 && a <= 5 && b >= 1 && b <= 2 && (id + base * 360) & (1 << (a - 1 + (b - 1) * 5))) return "001";
        return base ? "010" : "100";
      };
    }
    compare(images, build, "first", mosaic(0));
    compare(images, build, "other", mosaic(1));
    compare(images, build, "dark", () => "000");
    compare(images, build, "lit", mosaic(1));
    compare(images, build, "returning", mosaic(0, true));
    compare(images, build, "resume", mosaic(0));
  },
);

test("scrolling over a page boundary preserves room-local color and orientation", { skip }, async (t) => {
  const { images, build } = await compose(
    t,
    `from hermretro import Game
g=Game()
c=g.canvas(73*8,80*8,"000000 ff0000 00ff00 0000ff")
for y in range(80):
    for x in range(73):
        c.rect(x*8,y*8,8,8,1+(x+y)%2)
        c.line(x*8+(7 if x%2 else 0),y*8,x*8+(7 if x%2 else 0),y*8+7,3)
g.background("slope",c,local=True)
g.terrain("X",["11111111"]*8,colors="000000 ffff00 00ffff ffffff")
g.on("pressed & J_START","hr_put(120,424,TERRAIN_u88)")
g.on("pressed & J_A","camera_x=64;camera_y=392")
g.on("pressed & J_B","camera_x=88;camera_y=400")
g.on("pressed & J_SELECT","camera_x=80;camera_y=392")
route="a:10 -:44 b:10 -:20 select:10 -:20"
g.check("edges",route,screen=True,camera_x=80,camera_y=392,overflow=0)
g.check("edited","start:4 -:8 "+route,screen=True,camera_x=80,camera_y=392,overflow=0)
g.build()`,
  );
  function scenery(x, y) {
    const u = x + 80,
      v = y + 392;
    if ([0, 15].includes(u % 16)) return "001";
    return ((u >> 3) + (v >> 3)) % 2 ? "010" : "100";
  }
  compare(images, build, "edges", scenery);
  compare(images, build, "edited", (x, y) => {
    if (x >= 40 && x < 48 && y >= 32 && y < 40) return "110";
    return scenery(x, y);
  });
});

test("compatible artwork preserves independent pixel orientation and solid areas", { skip }, async (t) => {
  const { images } = await compose(
    t,
    `from hermretro import Game
g=Game(target="compatible")
c=g.canvas().rect(0,0,160,144,3)
for x in range(20):
    p=x*8+(7 if x%2 else 0)
    c.line(p,0,p,143,0)
g.background("stone",c,markers=["."*20]*5+[".@..w"+"."*15]+["."*20]*12,materials={"w":"solid"},local=True)
g.player(at="@")
g.check("stop","right:30 -:16",screen=True,hero={"x":24,"y":40},overflow=0)
g.build()`,
  );
  const { data } = PNG.sync.read(images[0]);
  const first = data.readUInt32LE(0),
    other = data.readUInt32LE(4);
  assert.notEqual(first, other);
  for (let x = 0; x < 160; ++x) assert.equal(data.readUInt32LE(x * 4), [0, 15].includes(x % 16) ? first : other);
});
