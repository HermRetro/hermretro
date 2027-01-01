import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test(
  "carry, throw and pull keep a box outside solid tiles",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(bx=0,by=0)
g.room("store",["..............","..@C.....#....",".............."])
g.player(at="@").ability("carry").ability("throw",speed=6,distance=72).ability("pull")
g.crate(at="C")
g.native("bx=actors[1].x; by=actors[1].y;",phase="events")
g.route("throwBox",("b:4 -:4",{"carrying":1,"bx":16,"by":0}),("right+b:3 -:28",{"bx":64,"by":8,"thrown":255,"carrying":255,"overflow":0}))
g.check("pull","left+b:24 -:6",bx=8,by=8,carrying=255)
g.build()`,
    );
  },
);

test(
  "grid momentum crosses ice and stops on the first dry tile",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(px=0)
g.terrain("i",("11111111 22222222 ")*4,"ice")
g.room("rink",["#@ii..#"])
g.player(at="@",controller="grid",speed=2)
g.native("px=hero.x;",phase="events")
g.check("slip","right:2 -:32",px=32,overflow=0)
g.build()`,
    );
  },
);

test(
  "a ledge catch, climb and landing are stable without repeated jumps",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(px=0,py=0)
g.room("jetty",["."*20]*4 + ["....####............"]*5 + ["#"*20])
g.player(at=(8,64),controller="platformer").ability("ledge_grab")
g.on("pressed & J_SELECT","hero.x=24; hero.y=29; hero.vx=hero.vy=hero.xs=hero.ys=0; grounded=0")
g.native("px=hero.x; py=hero.y;",phase="events")
g.route("mantle",("select+right:9 -:8",{"hanging":1,"px":24,"py":32}),
 ("up:5 -:20",{"hanging":0,"grounded":1,"px":32,"py":24,"lost":0}))
g.build()`,
    );
  },
);

test(
  "directional gravity walks on walls and turns onto a ceiling",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(px=0,py=0)
g.player(at=(40,40),controller="gravity",gravity_direction="left").ability("invert")
g.native("px=hero.x; py=hero.y;",phase="events")
g.route("shift",("-:24",{"px":0,"py":40,"grounded":1}), ("select:5 -:45",{"px":0,"py":0,"grounded":1,"lost":0}))
g.build()`,
    );
  },
);

test(
  "vehicle coasts into a bend and brakes, while swimming has buoyancy and diving",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(turned=0,coast=0,braked=0,rose=0,sank=0)
g.room("street",["@"+"."*39]+["."*40]*20)
g.room("bay",["~"*20]*10+["....@"+"~"*15]+["~"*20]*7,controller="swim")
g.player(at="@",controller="vehicle",speed=3,acceleration_frames=8,steering=4).ability("dive")
g.on("heading>0 && hero.vx>0 && hero.vy>0","turned=1")
g.on("!held && throttle>0","coast=1")
g.on("held & J_B && !throttle && !hero.vx && !hero.vy","braked=1")
g.on("pressed & J_SELECT","hr_go(ROOM_bay,-1,-1)")
g.on("stage==1 && hero.y < 78","rose=1")
g.on("stage==1 && diving && hero.y > 88","sank=1")
g.route("drive",("a:15 -:5",{"coast":1}), ("right+a:14 b:24",{"turned":1,"braked":1,"overflow":0}),
 ("select:4 -:42",{"stage":1,"rose":1,"in_water":1}), ("a:20",{"sank":1,"diving":1}))
g.build()`,
    );
  },
);

test(
  "a wide actor cannot be set down over an interior solid tile or a second crate",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(open=0,blocked=0)
g.room("dock",["."*20,"....#...............","."*20,"."*20])
g.player(at=(16,8)).ability("carry")
g.crate(at=(16,16),width=24)
g.crate("case2",at=(40,24))
g.native("blocked=hr_clear(&actors[1],24,8)+hr_clear(&actors[1],24,24); open=hr_clear(&actors[1],64,8);",phase="events")
g.check("inspect","b:4 -:8 b:6",carrying=1,open=1,blocked=0)
g.build()`,
    );
  },
);

test(
  "a fast one-pixel body crosses a thin pickup and trigger between updates",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(crossed=0,px=0)
g.player(at=(8,48),width=1).ability("dash",distance=48,frames=2)
g.pickup("bit",at=(17,48),width=1)
g.trigger("line","crossed++",once=True,at=(38,48),width=1)
g.trigger("aside","crossed+=10",once=True,at=(38,56),width=1)
g.native("px=hero.x;",phase="events")
g.check("dash","b:4 -:12",bit=1,crossed=1,px=56,overflow=0)
g.build()`,
    );
  },
);

test(
  "a 16px grid step checks both halves of the destination before walking or pushing",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game()
rows=["."*20 for i in range(18)]
rows[5] = ".#.........#........"
g.room("mill",rows)
g.player(at=(64,32),width=16,height=16,controller="grid",grid=16,speed=3).ability("push")
g.crate("box",at=(48,32),width=16,height=16)
g.test("left","left:30 -:4").expect(hero={"x":32},actors={"box":{"x":16}},late=0)
g.test("right","right:30 -:4").expect(hero={"x":64},actors={"box":{"x":48}},overflow=0)
g.test("corner","up:3 -:10 left:3 -:10 down:4 -:12").expect(hero={"x":48,"y":32},actors={"box":{"x":48,"y":48}})
g.build()`,
    );
  },
);

test(
  "a body straddling two crates leaves both in place even if the first can move",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game()
g.room("packing",["."*20]*5+["......#............."]+["."*20]*12)
g.player(at=(32,32),height=16).ability("push")
g.crate("top",at=(40,32))
g.crate("bottom",at=(40,40))
g.test("both","right:15").expect(hero={"x":32},actors={"top":{"x":40},"bottom":{"x":40}},overflow=0)
g.build()`,
    );
  },
);

test("negative grid steps cross coordinate 256 and clamp their final pixel on both axes", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
g.room("dock",["."*44]*42)
g.player(at=(256,256),controller="grid",speed=3)
g.test("turn","up:1",sync=True).expect(hero={"x":256,"y":253,"vy":-48}).then(
    "-:2",hero={"x":256,"y":248,"vy":-32}).then(
    "left:3",hero={"x":248,"y":248,"vx":-32}).then(
    "down:3 right:3 -:5",hero={"x":256,"y":256,"vx":0,"vy":0},overflow=0)
g.build()`,
  );
});

test("grid delay separates a tap from a held walk and the newest buffered turn wins", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
g.player(at=(24,24),controller="grid",speed=2,grid_delay=10,turn_buffer=2)
for frames in (1,4,5,9,10):
    g.check(f"tap{frames}",f"right:{frames} -:10",sync=True,hero={"x":32,"vx":0})
g.test("walk","right:10",sync=True).expect(hero={"x":32}).then(
    "right:1",hero={"x":34}).then("right:7",hero={"x":48},late=0)
g.check("retap","right:4 -:1 right:2 -:6",sync=True,hero={"x":40})
g.check("early","right:1 up:1 -:10",sync=True,hero={"x":32,"y":24})
g.check("corner","right:2 up:1 -:9",sync=True,hero={"x":32,"y":16})
g.check("replace","right:2 up:1 down:1 -:8",sync=True,hero={"x":32,"y":32})
g.check("roll","right:4 right+down:8",sync=True,hero={"x":32,"y":32})
g.build()`,
  );
});

test("grid input history reverses with the player and a push undo discards pending turns", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
g.player(at=(16,24),controller="grid",speed=2,grid_delay=12,turn_buffer=5).ability("push")
g.crate("box",at=(24,24))
g.puzzle.undo(steps=2)
g.rewind(steps=8,every=1)
g.test("undo","right:1 down:1 b:2 -:10",sync=True).expect(
    hero={"x":16,"y":24},actors={"box":{"x":24}},push_depth=0)
g.test("back","right:2 down:1 -:5",sync=True).expect(hero={"x":24,"y":32}).then(
    "select:5",hero={"x":22,"y":24}).then("-:5",hero={"x":24,"y":32},overflow=0)
g.build()`,
  );
});

test("planned grid routes use actual speed, step size and the first repeat delay", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
g.terrain("D","11111111 "*8)
r=g.room("turn",["########","#@.....#","######.#","######D#","########"])
g.player(at="@",controller="grid",speed=3,grid=4,grid_delay=9,turn_buffer=3)
path=r.inputs("@","D")
assert path=="right:27 down:15",path
g.test("end",path,sync=True).expect(hero={"x":48,"y":24},late=0)
g.build()`,
  );
});

test("a 16px grid route takes the reachable turn and never skips an intermediate wall", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
r=g.room("turn",["@.#..",".....","....D"])
g.player(at="@",controller="grid",grid=16)
g.door("exit",at="D")
assert r.path("@","D")[:2]==["right","down"]
path=r.inputs("@","D")
assert path=="down:8 right:16",path
g.check("exit",path,sync=True,won=1,overflow=0)
g.build()`,
  );
});
