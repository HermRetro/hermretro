import assert from "node:assert/strict";
import test from "node:test";
import { PNG } from "pngjs";
import { compose, skip } from "./fixture.mjs";

// Check every visible pixel, including the partial tile at either edge.
function assertMap(image, label, expected, height = 144) {
  const { width, data } = PNG.sync.read(image);
  const scale = width / 160;
  for (let y = 0; y < height; ++y) {
    for (let x = 0; x < 160; ++x) {
      const i = 4 * (y * width + x) * scale;
      const channels = data.subarray(i, i + 3);
      const color = channels.indexOf(Math.max(...channels));
      assert.equal(color, expected(x, y), label + " pixel " + x + "," + y);
    }
  }
}

test("sixteen active 8x8 actors and a scrolling room sustain a frame per update", { skip }, async (t) => {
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
});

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
    assertMap(images[0], "fold", (x, y) => ((x >> 3) + 2 * (y >> 3)) % 3);
  },
);

test("fast room copies restore attributes and respect edits after a doorway or battery reload", { skip }, async (t) => {
  const { images, build } = await compose(
    t,
    `from hermretro import Game
g=Game(wall=0,lines=0,pages=0,stages=0)
for mark,ink in zip("RGB",["ff0000","00ff00","0000ff"]):
    g.terrain(mark,["11111111"]*8,material="solid" if mark=="R" else "",colors=f"000000 {ink} 777777 ffffff")
g.room("old",["R"*20]*18)
g.room("new",["BG"*10,"GB"*10]*9)
g.save.enable(slots=1,autoload=True)
g.on("pressed & J_A","hr_put(152,136,TERRAIN_u66); hr_store(0)")
g.on("pressed & J_RIGHT","hr_go(ROOM_new,-1,-1)")
g.on("pressed & J_LEFT","hr_go(ROOM_old,-1,-1)")
g.native("wall=hr_at(152,136)&MAT_SOLID;",phase="events")
g.check("base","-:16",stage=0,wall=1,screen=True)
g.check("other","a:10 -:30 right:6 -:30",stage=1,wall=0,screen=True)
g.check("back","a:10 -:30 right:6 -:30 left:6 -:30",stage=0,wall=0,screen=True,overflow=0)
g.reboot("keep","a:10 -:30",after="-:60",expect={"wall":0,"stage":0,"overflow":0})
g.build()`,
  );
  const screen = (name) => images[build.routeChecks.results.find((row) => row.name === name).screens[0].image - 1];
  assertMap(screen("base"), "base", () => 0);
  assertMap(screen("back"), "return", (x, y) => (x >= 152 && y >= 136 ? 2 : 0));
  assertMap(screen("other"), "new room", (x, y) => ((x >> 3) % 2 === (y >> 3) % 2 ? 2 : 1));
});

test("a seeded dungeon supplies its own playable route through a key and a locked door", { skip }, async (t) => {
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
});

test("a full four-region room keeps its own changes after visiting a second resident map", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(probes=0, dirty=0)
g.room("north", ["."*16+"#"*16]*16+["~"*16+"^"*16]*16)
g.room("south", ["#"*16+"."*16]*16+["^"*16+"~"*16]*16)
g.on("pressed & J_A","dirty=hr_put(255,255,TERRAIN_u35)")
g.on("pressed & J_DOWN","hr_go(ROOM_south,0,0)")
g.on("pressed & J_UP","hr_go(ROOM_north,0,0)")
g.on("pressed & J_B","hr_go(stage,0,0)")
g.on("pressed & J_START","hr_reset_world()")
g.native("""
    probes = !!(hr_at(120,127) & MAT_SOLID)
           + 2 * !!(hr_at(128,127) & MAT_SOLID)
           + 4 * !!(hr_at(127,128) & MAT_WATER)
           + 8 * !!(hr_at(255,255) & MAT_HURT)
           + 16 * !!(hr_at(255,255) & MAT_SOLID);
""",phase="events")
g.route("probe",("-:20",{"probes":14}),("a:6 -:12",{"dirty":1,"probes":22}),
        ("b:4 -:10",{"stage":0,"probes":22}),
        ("down:4 -:40",{"stage":1,"probes":1}),("up:4 -:40",{"stage":0,"probes":22}),
        ("start:4 -:40",{"stage":0,"probes":14,"overflow":0}))
g.build()`,
  );
});

test("room clearance respects partial rows, region boundaries and live edits after a return", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(probes=0,dirty=0)
for name,wall in (("north",16),("south",4)):
    rows=["."*24]*40
    rows[wall]="."*16+"#"+"."*7
    g.room(name,rows)
g.world.clear("north",0,0,16,16)
g.on("pressed & J_A","dirty=hr_put(128,8,TERRAIN_u35)")
g.on("pressed & J_DOWN","hr_go(ROOM_south,-1,-1)")
g.on("pressed & J_UP","hr_go(ROOM_north,-1,-1)")
g.on("pressed & J_START","hr_reset_world()")
g.native("""
    probes = hr_room_clear(stage,112,113,16,16)
           + 2 * hr_room_clear(stage,113,112,16,16)
           + 4 * hr_room_clear(stage,113,113,16,16)
           + 8 * hr_room_clear(stage,113,17,16,16)
           + 16 * hr_room_clear(stage,128,8,1,1)
           + 32 * hr_room_clear(stage,128,25,8,32)
           + 64 * hr_room_clear(stage,0,318,8,3)
           + 128 * hr_room_clear(stage,128,2,8,255);
""",phase="events")
g.route("rows",("-:16",{"stage":0,"probes":59}),
        ("down:4 -:40",{"stage":1,"probes":23}),
        ("up:4 -:40",{"stage":0,"probes":59}),
        ("a:4 -:16",{"dirty":1,"probes":43}),
        ("down:4 -:40",{"stage":1,"probes":23}),
        ("up:4 -:40",{"stage":0,"probes":43}),
        ("start:4 -:40",{"stage":0,"probes":59,"overflow":0}))
g.build()`,
  );
});

test("a dense bank-local map survives scrolling, a corner edit, eviction and reset", { skip }, async (t) => {
  let seed = 17;
  const rows = Array.from({ length: 47 }, () =>
    Array.from({ length: 63 }, () => {
      seed = (seed * 25173 + 13849) & 65535;
      return "RGB"[(seed >> 8) % 3];
    }).join(""),
  );
  rows[46] = rows[46].slice(0, 62) + "R";
  const { images, build } = await compose(
    t,
    `from hermretro import Game
g=Game(changed=0,blocked=0)
for mark,color in zip("RGB",["ff0000","00ff00","0000ff"]):
    g.terrain(mark,["11111111"]*8,"solid" if mark=="B" else "",f"000000 {color}",name=mark)
g.room("pier",${JSON.stringify(rows)})
g.actor("rock",at=(16,16))
g.use("bodies")
g.on("pressed & J_A","camera_x=344;camera_y=232")
g.on("pressed & J_B","changed=hr_put(496,368,TERRAIN_B)")
g.on("pressed & J_SELECT","camera_x=camera_y=0")
g.on("pressed & J_START","hr_reset_world()")
g.native("blocked=!hr_terrain_clear(496,368,8,8);",phase="events")
g.check("original","a:6 -:24",camera_x=344,camera_y=232,blocked=0,screen=True)
g.check("edited","a:6 -:24 b:4 -:12 select:6 -:28 a:6 -:28",changed=1,blocked=1,overflow=0,screen=True)
g.check("reset","b:4 -:10 start:6 -:24 a:6 -:24",blocked=0,screen=True,overflow=0)
assert g.build()["mapBytes"] == 63*47`,
  );
  assert.deepEqual(build.diagnostics ?? [], []);
  for (const run of build.routeChecks.results) {
    assertMap(images[run.screens[0].image - 1], run.name, (x, y) => {
      const edited = run.name === "edited" && x >= 152 && y >= 136;
      return "RGB".indexOf(edited ? "B" : rows[29 + (y >> 3)][43 + (x >> 3)]);
    });
  }
});

test(
  "diagonal scrolling keeps the right and left fringes valid while a window opens and closes",
  { skip },
  async (t) => {
    const { images, build } = await compose(
      t,
      `from hermretro import Game
g=Game()
# Vary both the tile pattern and its palette so a fault in either bank shows.
colors=["ff0000","00ff00","0000ff"]
for i,mark in enumerate("RGB"):
    stripe="1"*i+"2"+"1"*(7-i)
    g.terrain(mark,[stripe]*8,colors=f"000000 {colors[i]} {colors[(i+1)%3]}")
g.room("sea",["".join("RGB"[(x+2*y)%3] for x in range(96)) for y in range(80)])
g.hud("NORTH",when="camera_x & 8")
g.on("held & J_RIGHT","camera_x+=2;camera_y+=2")
g.on("held & J_LEFT","camera_x-=2;camera_y-=2")
g.check("wrap","right:73 -:6",screen=True,camera_x=146,camera_y=146,late=0)
g.check("out","right:133 -:6",screen=True,camera_x=266,camera_y=266,late=0)
g.check("back","right:175 left:44 -:6",screen=True,camera_x=262,camera_y=262,late=0)
g.build()`,
    );
    for (const row of build.routeChecks.results) {
      const scroll = { wrap: 146, out: 266, back: 262 }[row.name];
      assertMap(
        images[row.screens[0].image - 1],
        row.name,
        (x, y) => {
          const color = (((x + scroll) >> 3) + 2 * ((y + scroll) >> 3)) % 3;
          return ((x + scroll) & 7) === color ? (color + 1) % 3 : color;
        },
        scroll & 8 ? 136 : 144,
      );
    }
  },
);
