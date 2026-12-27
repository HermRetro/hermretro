import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test("charged bolts hit a thin target, honor resistance and award loot once", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g = Game(hp=0)
g.room("test", ["#@...E.......#"])
g.player(at="@").attack("shot",speed=16,charge=6,damage=2,element="fire",cooldown=5)
g.enemy("beetle",at="E",behavior="still",width=1,health=2).resist(fire=50).drop("gems",3)
g.native("hp=actors[1].health;",phase="events")
g.route("power",("a:15",{"gems":0,"hp":2}),("-:24",{"gems":3,"hp":0,"shots_active":0}),
        ("a:12 -:30",{"gems":3,"overflow":0}))
g.check("tap","a:2 -:20",hp=1,gems=0)
g.build()`,
  );
});

test("telegraphed shots can be blocked or parried back at their source", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
g.room("fort",["#@....T.......#"])
g.player(at="@")
g.combat.block(parry=40)
g.enemy("cannon",behavior="turret",distance=96,at="T").drop("broken")
g.check("danger","-:80",lost=1,parries=0,broken=0)
g.check("reflect","b:80",lost=0,parries=1,broken=1,overflow=0)
g.build()`,
  );
});

test("a melee combo respects invulnerability and changes boss phases", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(hp=0, phase=0)
g.room("pit",["#@.B.#"])
g.player(at="@").attack(combo=3,reach=30,cooldown=8,status="stun",duration=8)
g.boss("ant",at="B",speed=0,health=6,damage=0).drop("crown")
g.native("hp=actors[1].health; phase=actors[1].phase;",phase="events")
g.route("series", ("a:3 -:42",{"hp":5,"combo":1}),
        ("a:3 -:42",{"hp":3,"phase":1,"combo":2}), ("a:3 -:10",{"hp":0,"crown":1,"combo":3}))
g.check("immunity","a:3 -:10 a:3 -:6", hp=5,crown=0)
g.build()`,
  );
});
