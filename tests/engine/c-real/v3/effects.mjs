import assert from "node:assert/strict";
import test from "node:test";
import { PNG } from "pngjs";
import { compose, skip } from "./fixture.mjs";

test(
  "weather and afterimages preserve the gameplay random stream and discard only excess particles",
  { skip },
  async (t) => {
    const { images } = await compose(
      t,
      `from hermretro import Game
g=Game(seed=35, sample=0, rain=1)
g.player(at=(60,64))
g.weather("rain",count=8,when="rain")
g.weather("snow",count=3,when="!rain")
g.on("pressed & J_B","rain=!rain")
g.trail(when="held & J_RIGHT",interval=3,duration=9)
g.on("pressed & J_A",g.burst("explosion","hero.x","hero.y",count=6,duration=24))
g.on("pressed & J_SELECT","sample=hr_random(255)")
g.check("pour","a:6 -:4",screen=True,particles=6,weather_count=8,overflow=0)
g.check("snow","b:6 -:7 right:18",screen=True,particles=3,weather_count=3,overflow=0)
g.route("pool",("a:4 -:3 a:5",{"particles":8,"particle_drops":4}),("-:40 select:6",{"particles":0,"overflow":0,"late":0,"sample":185}))
g.build()
`,
    );
    const [rain, snow] = images.map((image) => PNG.sync.read(image));
    const ink = (img) =>
      Array.from({ length: 160 * 144 }, (_, i) => img.data[4 * i]).filter((channel) => channel > 48).length;
    assert.ok(ink(rain) > 120);
    assert.ok(ink(snow) > 50);
    assert.notDeepEqual(rain.data, snow.data);
  },
);

test("a flash temporarily replaces lighting and restores the exact sprite and terrain colors", { skip }, async (t) => {
  const { images } = await compose(
    t,
    `from hermretro import Game
g=Game()
g.room("bay")
g.player(at=(54,56),restart=False)
g.lighting.tint("dusk","bb3000",strength=8,scope="background")
g.on("pressed & J_A",g.lighting.fade("dusk",every=2))
g.on("pressed & J_B",g.flash("ffffff",strength=8,duration=16))
g.on("pressed & J_START",g.lighting.fade(every=1))
g.check("dusk","a:6 -:22",screen=True,light_id=1,light_level=8,overflow=0)
g.check("flash","a:6 -:22 b:5",screen=True,light_id=1,light_level=8)
g.check("return_day","a:6 -:26 start:6 -:16",screen=True,light_id=0,light_level=0)
g.check("restore","a:6 -:22 b:6 -:24",screen=True,light_id=1,light_level=8,flash_left=0)
g.build()
`,
  );
  const [dusk, flash, restore, day] = images.map((img) => PNG.sync.read(img).data);
  assert.deepEqual(dusk, restore);
  assert.ok(dusk[0] > day[0] + 100);
  assert.equal(dusk.readUInt32BE((56 * 160 + 57) * 4), day.readUInt32BE((56 * 160 + 57) * 4));
  const white = flash.readUInt32BE(0);
  assert.ok(flash[0] > 240 && flash[1] > 240 && flash[2] > 240);
  for (let i = 0; i < flash.length; i += 4) assert.equal(flash.readUInt32BE(i), white);
});

test("cycling ambient colors reaches both endpoints without late frames", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(white=0,black=0)
g.lighting.tint("dark","000000").tint("noon","ffeeb2",strength=2)
g.lighting.cycle([("base",40),("dark",56),("noon",64)],every=2)
g.on("light_level==8 && light_id==1","black=1")
g.on("light_level==8 && light_id==2","white=1")
g.check("sun","-:240",white=1,black=1,late=0)
g.build()
`,
  );
});
