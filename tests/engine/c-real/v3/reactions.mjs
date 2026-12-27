import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test("seek around walls, stop in sight and flee after damage without losing frames", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(blocked=0, spotted=0)
g.room("store", ["############","#..........#","#..#.......#","#@.#.E.....#","#..#.......#","#..........#","############"])
g.player(at="@").attack("shot",damage=1,speed=6)
enemy=g.enemy("warden",at="E",behavior="seek",distance=96,speed=2,health=2)
enemy.react("flee",health=1).react("still", near=12,seen=True)
g.native("if (hr_at(actors[1].x, actors[1].y)&MAT_SOLID) blocked=1; if(actors[1].ai==AI_STILL) spotted=1;",phase="events")

g.rewind(steps=6,every=2)
g.check("pursuit","-:260",spotted=1,blocked=0,overflow=0,late=0)
g.test("hurt","-:200").expect(actors={"warden":{"behavior":"still"}},lost=0).then("up+a:1 -:80",actors={"warden":{"behavior":"flee","y":8,"health":1}},blocked=0,lost=0)
g.build()`,
  );
});

test("alert expires while stationary, ordered reactions restore independent prefab modes", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(alarm=0, startled=0)
g.player(at=(16,24),restart=False)
bat=g.prefab("bat",role="enemy",behavior="patrol",distance=8,speed=1)
bat.react("still",alerted=True).react("flee",when="alarm")
g.spawn(bat,at=(96,24))
g.spawn(bat,at=(88,56),behavior="orbit")
g.on("pressed & J_A","hr_noise(96,24,16)")
g.on("pressed & J_B","alarm=!alarm")
g.on("actors[1].ai==AI_STILL","startled=1")
g.test("react","a:8").expect(startled=1)
g.route("resume",("a:8 b:8",{"actors[1].ai":0,"actors[2].ai":4}),("-:90",{"actors[1].ai":4}),("b:5",{"actors[1].ai":1,"actors[2].ai":6}))
g.build()`,
  );
});

test("prefab rules follow live instances across placement changes, removal and sleep", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(count=0,removed=0)
g.room("dark", ["."*48])
g.actor("decoy",at=(8,0))
moth=g.prefab("moth")
for x in [24,40,320]:
    g.spawn(moth,at=(x,0))
moth.on("pressed & J_A", "other->state=1",phase="update")
moth.on("pressed & J_B", "hr_take(other); ++removed")
moth.on("other->state", "++count")
g.on("1","count=0")
g.route("active",("a:8",{"count":2,"removed":0}),("b:4",{"count":0,"removed":2}),
        ("-:10",{"count":0,"removed":2,"overflow":0}))
g.build()`,
  );
});
