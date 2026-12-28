import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test("shots pass an intangible enemy and hit it once tangible", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(tangible=0)
g.room("test", ["#@..E..T.....#"])
g.player(at="@").attack("shot",speed=16,cooldown=5)
g.enemy("shade",at="E",behavior="still").collisions(actors="tangible")
g.enemy("target",at="T",behavior="still").drop("hits")
g.controls(b="tangible=1",phase="update")
g.test("pierce","a:4 -:20",sync=True).expect(hits=1,actors={"shade":{"enabled":1,"health":1}}).then(
    "b:4 -:4 a:4 -:20",actors={"shade":{"enabled":0}},hits=1,overflow=0)
g.build()`,
  );
});

test("a player can release a pressure plate in place and opt out of platform carry", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(ghost=1)
g.room("lift_room")
g.player(at=(32,16),controller="none").collisions(actors="!ghost")
g.platform("lift",at=(32,24),width=32,distance=32,speed=1,delay=1)
g.puzzle.plate("pad",at=(4,2),roles="player")
g.controls(b="ghost=!ghost",phase="input")
g.test("ride","b:1",sync=True).expect(pad=1).then("-:9",hero={"x":42},pad=0).then(
    "b:2 -:4",hero={"x":42},overflow=0)
g.test("float","-:10",sync=True).expect(pad=0,hero={"x":32},overflow=0)
g.build()`,
  );
});

test("actor and world collisions switch separately and leave the actor visible", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(ghost=0,phase_wall=0)
g.room("hall",["@..*..#....."])
g.controls(a="ghost=!ghost", b="phase_wall=!phase_wall",phase="input")
g.player(at="@").collisions(world="!phase_wall",actors="!ghost")
g.pickup("key",at="*")
g.test("ghost","a:4 -:4 right:26",sync=True).expect(hero={"x":40,"hidden":0},key=0).then(
    "a:4 -:4 left:10",key=1,hero={"x":20,"enabled":1},overflow=0)
g.test("walk","b:4 -:4 right:40",sync=True).expect(hero={"x":80},key=1).then(
    "b:4 -:4 left:24",hero={"x":56},overflow=0)
g.test("bounded","b:4 -:4 left:5",sync=True).expect(hero={"x":0})
g.build()`,
  );
});

test("contact filters apply independently to moving instances and a grid crate", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(awake_box=0)
g.room("court",["@.C..E......"])
g.player(at="@",controller="grid",speed=2,health=3)
g.crate("box",at="C").collisions(actors="awake_box")
g.enemy("fly",at="E",behavior="patrol",distance=8).collisions(actors=False)
g.on("pressed & J_A","awake_box=1")
g.test("pass","right:24",sync=True).expect(hero={"x":48,"health":3},actors={"box":{"x":16},"fly":{"enabled":1,"hidden":0}}).then(
    "a:4 -:4 left:22",hero={"x":24,"health":3},overflow=0)
g.build()`,
  );
});
