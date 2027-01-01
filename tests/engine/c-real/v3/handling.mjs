import assert from "node:assert/strict";
import test from "node:test";
import { compose, skip } from "./fixture.mjs";

for (const [directions, priority, face, x, y, heading] of [
  [4, "horizontal", "move", 42, 38, 1],
  [4, "first", "move", 40, 36, 4],
  [4, "recent", "move", 42, 38, 1],
  [8, "first", "move", 42, 36, 4],
  [8, "first", "horizontal", 42, 36, 1],
  [8, "horizontal", "fixed", 38, 36, 1],
]) {
  test(
    `${directions} directions, ${priority} priority and ${face} facing resolve the second input`,
    { skip },
    async (t) => {
      const { build } = await compose(
        t,
        `from hermretro import Game
g=Game()
g.player(at=(40,40),speed=2,directions=${directions},axis_priority="${priority}",face="${face}")
g.test("turn","up:1",sync=True).expect(facing=${face === "move" ? 4 : 1}).then(
    "up+${face === "fixed" ? "left" : "right"}:1",hero={"x":${x},"y":${y}},facing=${heading})
g.build()`,
      );
      assert.deepEqual(
        (build.diagnostics ?? []).filter((entry) => entry.code === "COMPILER_WARNING"),
        [],
      );
    },
  );
}

test("turning, braking, start speed, toggle running and facing are independently adjustable", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
g.player(at=(48,48),speed=4,acceleration_frames=8,turn_frames=2,stop_frames=4,start_speed=2,
    face="horizontal").ability("run",style="toggle",speed=6,acceleration_frames=3,button="select")
g.test("turn","right:1",sync=True).expect(hero={"vx":32}).then(
    "right:4",hero={"vx":64}).then("left:1",hero={"vx":32},facing=2).then(
    "-:2",hero={"vx":0}).then("select+up:1",hero={"vy":-32},motion={"running":1},facing=2).then(
    "up:3",hero={"vy":-96},motion={"running":1}).then("select:1",hero={"vy":-80},motion={"running":0})
g.build()`,
  );
});

test("held jumps, reduced air jumps and a drop chord do not steal one another", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
g.room("roof",["."*20]*12+["="*20]+["."*20]*4+["#"*20])
p=g.player(at=(24,88),controller="platformer",jump_button="b",drop_jump=True,
           jump_height=18,time_to_apex=8,jump_hold=3,hold_speed=3,jump_cut=25,air_control=False)
p.ability("double_jump",extra=2,strength=50).ability("float",button="a",terminal=8)
g.test("arc","-:6 a:1",sync=True).expect(grounded=1,jumps=0).then(
    "b:1",hero={"vy":-64},jumps=1).then("right+b:3",hero={"vy":-48,"vx":0},motion={"hold_left":0}).then(
    "-:1",hero={"vy":-8}).then("b:1",jumps=2,hero={"vy":-32}).then("-:2 b:1",jumps=3,hero={"vy":-32}).then(
    "-:3 b:1",jumps=3).then("a:5",motion={"floating":1},hero={"vy":8},overflow=0)
g.test("drop","-:5 down:5",sync=True).expect(grounded=1,hero={"y":88}).then(
    "down+b:2 -:38",grounded=1,jumps=0,hero={"y":128},overflow=0)
g.build()`,
  );
});

test("dash binding, axis, cooldown and jump cancel have explicit update boundaries", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
g.room("lane",["."*20]*17+["#"*20])
p=g.player(at=(16,128),controller="platformer")
p.ability("dash",button="select",distance=24,frames=6,cooldown=12,from_state="ground",axis="horizontal",
          require_input=True,jump_after=2,gravity=True)
g.test("burst","-:5 select:1 -:1 up+select:1 -:1",sync=True).expect(hero={"x":16},dashing=0).then(
    "right+select:1 -:1",hero={"x":24},dashing=4,motion={"wait_dash":11}).then(
    "a:1",dashing=0,jumps=1,grounded=0).then("a:12 right+select:1",dashing=0,grounded=0,overflow=0)
g.build()`,
  );
});

test("breaking contact resets a crate push and rewind restores the exact delay", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
g.room("floor")
g.player(at=(16,32)).ability("push",delay=3)
g.crate("chest",at=(24,32))
g.rewind(steps=8,every=1)
g.test("delay","right:2",sync=True).expect(actors={"chest":{"x":24}},motion={"push_wait":1}).then(
    "-:1 right:3",hero={"x":16},motion={"push_wait":0}).then(
    "right:2",actors={"chest":{"x":28}},hero={"x":20}).then(
    "select:3",actors={"chest":{"x":24}},motion={"push_wait":1}).then(
    "right:3",actors={"chest":{"x":28}},hero={"x":20},overflow=0)
g.build()`,
  );
});

test("a wall jump limit and kick release after the requested number of air updates", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
g.room("shaft",["#...#" + "."*15]*17+["#"*20])
p=g.player(at=(8,24),controller="platformer",jump_height=12,time_to_apex=8)
p.ability("wall_jump",limit=1,kick=4,frames=2).ability("slide",speed=1)
g.test("wall","left:8",sync=True).expect(sliding=1).then(
    "a:1",motion={"wall_jumps":1,"kick":2},hero={"vx":64}).then(
    "left:2",motion={"kick":0},hero={"vx":64}).then(
    "left:9 left+a:1",motion={"wall_jumps":1},hero={"x":8}).then(
    "-:48",grounded=1,motion={"wall_jumps":0},overflow=0)
g.build()`,
  );
});

test("ladder speed, walk-off, jump and drop controls can be chosen separately", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
g.terrain("H",[[1]*8]*8,"ladder")
g.room("tower",["....H"+"."*15]*17+["#"*20])
g.player(at=(32,104),controller="platformer").ability("climb",speed=3,jump=False,walk_off=False,drop=True)
g.test("climb","up:8",sync=True).expect(on_ladder=1,hero={"vy":-48}).then(
    "right+a:6",on_ladder=1,hero={"x":32,"vy":0},jumps=0).then(
    "down:4",hero={"vy":48}).then("down+a:2",on_ladder=0,jumps=0,hero={"vy":16},overflow=0)
g.build()`,
  );
});

test("flat grid push counts held ticks and starts again after release", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(pushes=0)
g.player(at=(16,32),controller="grid",speed=2).ability("push",delay=3)
g.crate("chest",at=(24,32))
g.motion.on("pushStart","++pushes")
g.test("delay","right:2",sync=True).expect(pushes=1,actors={"chest":{"x":24}},motion={"push_wait":1}).then(
    "-:1 right:3",pushes=2,hero={"x":16},motion={"push_wait":0}).then(
    "right:4",pushes=2,hero={"x":24},actors={"chest":{"x":32}})
g.build()`,
  );
});

test("a zero-delay push displays its clip until release without movement callbacks", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
g.sprite("rest",["11111111"]*8)
g.sprite("lean",["22222222"]*8)
p=g.player(at=(16,32),sprite="rest").ability("push")
p.animation("idle","rest").animation("push","lean")
g.crate("chest",at=(24,32))
g.test("pose","right:2",sync=True).expect(hero={"clip":2},actors={"chest":{"x":28}}).then(
    "-:2",hero={"clip":1})
g.build()`,
  );
});

test("grid repeat keeps a held push continuous through windup and the first cell", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(pushes=0)
g.player(at=(16,32),controller="grid",grid_delay=10,speed=2).ability("push",delay=3)
g.crate("chest",at=(24,32))
g.motion.on("pushStart","++pushes")
g.test("hold","right:2",sync=True).expect(pushes=1,hero={"x":16},motion={"push_wait":1}).then(
    "right:1",pushes=1,hero={"x":16},motion={"push_wait":0}).then(
    "right:4",pushes=1,hero={"x":24},actors={"chest":{"x":32}}).then(
    "right:6",pushes=1,hero={"x":24}).then(
    "right:1",pushes=1,hero={"x":26},actors={"chest":{"x":34}})
g.test("release","right:2 -:1 right:3",sync=True).expect(pushes=2,hero={"x":16}).then(
    "right:1",pushes=2,hero={"x":18},actors={"chest":{"x":26}})
g.build()`,
  );
});

for (const controller of ["platformer", "climb"]) {
  test(`resting on a ${controller} crate idles while a side push selects the push clip`, { skip }, async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game()
g.room("lane",["."*20]*17+["#"*20])
g.sprite("rest",["11111111"]*8)
g.sprite("lean",["22222222"]*8)
p=g.player(at=(16,112),controller="${controller}",sprite="rest").ability("push")
p.animation("idle","rest").animation("push","lean")
g.crate("base",at=(16,128))
g.crate("side",at=(24,120))
g.test("pose","-:24",sync=True).expect(grounded=1,hero={"y":120,"clip":1}).then(
    "right:4",hero={"clip":2})
g.build()`,
    );
  });
}

test("grid push windup keeps the newest held direction across a buffered turn", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
g.player(at=(24,24),controller="grid",speed=2,grid_delay=10,turn_buffer=2).ability("push",delay=3)
g.crate("chest",at=(32,32))
g.check("roll","right:4 right+down:8",sync=True,hero={"x":32,"y":32},actors={"chest":{"x":32,"y":40}})
g.check("cancel","right:4 right+down:2 right:4",sync=True,hero={"x":40,"y":24},actors={"chest":{"y":32}})
g.build()`,
  );
});

for (const delay of [0, 3]) {
  test(`carrying the crate ends the grid push during repeat with delay ${delay}`, { skip }, async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(pushes=0,ends=0)
g.player(at=(16,32),controller="grid",speed=2,grid_delay=10).ability("push",delay=${delay}).ability("carry")
g.crate("chest",at=(24,32))
g.motion.on("pushStart","++pushes")
g.motion.on("pushEnd","++ends")
g.test("pick","right:${4+delay}",sync=True).expect(pushes=1,ends=0,hero={"x":24}).then(
    "right+b:1",pushes=1,ends=1,actors={"chest":{"y":24}}).then(
    "right:1 right+b:1 right:3",pushes=1,ends=1,actors={"chest":{"x":32,"y":32}}).then(
    "right:1",pushes=2,ends=1,hero={"x":${delay ? 24 : 26}}).then(
    "right:3",pushes=2,ends=1,hero={"x":${delay ? 26 : 32}})
g.build()`,
    );
  });
}
