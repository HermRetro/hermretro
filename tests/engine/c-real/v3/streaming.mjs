import assert from "node:assert/strict";
import test from "node:test";
import { PNG } from "pngjs";
import { compose, skip } from "./fixture.mjs";

test(
  "sixteen active 8x8 actors and a scrolling room sustain a frame per update",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(px=0)
g.room("dock",["."*80]*20)
g.player(at=(16,64))
drop=g.prefab("jewel",role="pickup")
for n in range(15):
    g.spawn(drop,at=(16+(n%5)*26,8+n//5*16))
g.native("px=hero.x;",phase="events")
g.route("steady",("-:120",{"overflow":0,"late":0,"peak":16}),("right:160 -:30",{"overflow":0,"late":0,"px":336}))
g.build()`,
    );
  },
);

test(
  "diagonal streaming restores the correct tile and color on both sides of a wrapping boundary",
  { skip },
  async (t) => {
    const { images } = await compose(
      t,
      `from hermretro import Game
g=Game()
for mark,ink in zip("RGB",["ff0000","00ff00","0000ff"]):
    g.terrain(mark,["11111111"]*8,colors=f"000000 {ink} 777777 ffffff")
g.room("quilt",["".join("RGB"[(x+2*y)%3] for x in range(64)) for y in range(64)])
g.on("pressed & J_A","camera_x=camera_y=240")
g.on("pressed & J_B","camera_x=camera_y=256")
g.on("pressed & J_SELECT","camera_x=camera_y=248")
g.check("fold","a:8 -:28 b:8 -:18 select:8 -:22",screen=True,camera_x=248,camera_y=248,overflow=0)
g.build()`,
    );
    const screen = PNG.sync.read(images[0]);
    const scale = screen.width / 160;
    for (let y = 0; y < 18; y++)
      for (let x = 0; x < 20; x++) {
        const i =
          4 * ((y * 8 + 4) * scale * screen.width + (x * 8 + 4) * scale);
        const channels = [...screen.data.subarray(i, i + 3)];
        assert.equal(
          channels.indexOf(Math.max(...channels)),
          (x + 2 * y) % 3,
          `tile ${x},${y} color ${channels}`,
        );
      }
  },
);

test(
  "a seeded dungeon supplies its own playable route through a key and a locked door",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(seed=9)
r=g.world.dungeon("workshop",width=20,height=18,rooms=5,extras="k")
g.player(at="@",controller="grid")
g.pickup("key",at="k")
g.door("gate",at="D",requires={"key":1})
g.world.strict=True
g.route("finish",(r.inputs("@","k")+" -:4",{"key":1}), (r.inputs("k","D")+" -:12",{"won":1,"overflow":0,"lost":0}))
g.build()`,
    );
  },
);

test("a full four-region room keeps its own changes after visiting a second resident map", { skip }, async (t) => {
  await compose(t,`from hermretro import Game
g=Game(probes=0, dirty=0)
g.room("north", ["."*16+"#"*16]*16+["~"*16+"^"*16]*16)
g.room("south", ["#"*16+"."*16]*16+["^"*16+"~"*16]*16)
g.on("pressed & J_A","dirty=hr_put(255,255,TERRAIN_u35)")
g.on("pressed & J_DOWN","hr_go(ROOM_south,0,0)")
g.on("pressed & J_UP","hr_go(ROOM_north,0,0)")
g.native("""
    probes = !!(hr_at(120,127) & MAT_SOLID)
           + 2 * !!(hr_at(128,127) & MAT_SOLID)
           + 4 * !!(hr_at(127,128) & MAT_WATER)
           + 8 * !!(hr_at(255,255) & MAT_HURT)
           + 16 * !!(hr_at(255,255) & MAT_SOLID);
""",phase="events")
g.route("probe",("-:20",{"probes":14}),("a:6 -:12",{"dirty":1,"probes":22}),
        ("down:4 -:40",{"stage":1,"probes":1}),("up:4 -:40",{"stage":0,"probes":22,"overflow":0}))
g.build()`);
});
