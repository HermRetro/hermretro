import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test("disabled named placements keep their slot when another actor spawns", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(slot=99)
g.room("port")
g.room("deck")
g.actor("pilot",at=(40,40),room="port")
sail=g.actor("sail",at=(56,40),room="port")
g.spawn(sail,at=(40,40),room="deck")
ref=g.actor_ref("pilot",room="port")
g.controls(a=f"hr_take(&{ref});hr_take(&actors[1]);slot=hr_spawn(KIND_sail,88,40,0)",
           b=f"{ref}.enabled=1",right="hr_go(ROOM_deck,-1,-1)",
           select="hr_take(&actors[0]);slot=hr_spawn(KIND_sail,96,40,0)")
g.test("reuse","a:3 -:8").expect(slot=1,actors={"pilot":{"enabled":0,"x":40},"sail":{"x":88}},room="port").then(
    "b:3 -:8",actors={"pilot":{"enabled":1,"x":40}},room="port"
).then("right:3 -:25 select:3 -:8",room="deck",slot=0,actors={"sail":{"x":96}},overflow=0)
g.build()`,
  );
});

test(
  "Actor waves restore prefab state, respect reserved slots and restart on entering another room",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(slot=99)
g.room("point")
g.room("base")
bird=g.prefab("bird",role="enemy",behavior="still",health=3,speed=2)
g.wave("flock",bird,at=(72,40),room="point",every=12,live=2,count=3)
g.pool(1)
g.on("pressed & J_A","actors[0].health=1; actors[0].x=10; actors[0].hurt=5; hr_take(&actors[0])")
g.on("pressed & J_B","slot=hr_spawn(KIND_bird,88,40,0)")
g.on("pressed & J_LEFT","hr_go(ROOM_base,-1,-1)")
g.on("pressed & J_RIGHT","hr_go(ROOM_point,-1,-1)")
g.rewind(steps=4,every=3)
g.route("retry",
 ("b:3 -:55",{"slot":2,"actor_count":3,"flock":2,"wait_flock":1,"actors[1].enabled":1,"actors[0].health":3}),
 ("a:4 -:20",{"flock":3,"actors[0].health":3,"actors[0].x":72,"actors[0].hurt":0,"actors[0].enabled":1}),
 ("a:4 -:35",{"flock":3,"actors[0].enabled":0,"actors[1].enabled":1,"overflow":0}),
 ("left:3 -:45",{"stage":1,"actor_count":0,"flock":0}),
 ("right:4 -:50",{"stage":0,"flock":2,"actor_count":2,"actors[0].health":3,"overflow":0}))
g.build()`,
    );
  },
);

test("a player-only pool refuses a spawn without overwriting the player", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(slot=0,px=0)
g.player(at=(8,40))
g.on("pressed & J_B","slot=hr_spawn(0,88,40,0)")
g.native("px=hero.x;",phase="events")
g.check("full","b:4 -:10",slot=255,px=8,actor_count=1,overflow=16)
g.build()`,
  );
});
