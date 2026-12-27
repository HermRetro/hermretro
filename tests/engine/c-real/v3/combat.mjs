import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test(
  "charged bolts hit a thin target, honor resistance and award loot once",
  { skip },
  async (t) => {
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
  },
);

test(
  "telegraphed shots can be blocked or parried back at their source",
  { skip },
  async (t) => {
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
  },
);

test(
  "a melee combo respects invulnerability and changes boss phases",
  { skip },
  async (t) => {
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
  },
);

test(
  "multipart hitboxes leave a real opening for the player and for projectiles",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(alive=0,cleared=0)
g.player(at=(16,48),width=2,height=2).attack("shot",speed=10)
g.enemy("arch",at=(48,40),width=24,height=24,behavior="still",speed=0).hitboxes((0,0,24,6),(0,16,24,8))
g.native("alive=actors[1].enabled; if(hero.x>80) cleared=1;",phase="events")
g.check("gap","a:4 right:48",cleared=1,lost=0,alive=1)
g.check("beam","down:6 right:2 a:4 -:12",alive=0,lost=0)
g.build()`,
    );
  },
);

test(
  "an attack uses the selected animation window and can hit a target entering late",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(opened=0,at_open=0,damage_done=0,at_end=0,first_frame=0)
g.sprite("raise","...1.... ..111...")
g.art.swap("swing","raise","141934 99d4e1 5af5dd ffffff")
p=g.player(at=(20,64))
p.animation("idle","raise")
p.animation("attack","raise swing raise",speed=[6,8,4],loop=False,then="idle",
 events={0:"first_frame=actors[1].health",1:"opened=1; at_open=actors[1].health",2:"at_end=actors[1].health"})
p.attack("melee",window=1,cooldown=2,damage=1)
g.enemy("target",at=(96,64),health=2,behavior="still",speed=0)
g.on("opened && actors[1].x>48","actors[1].x=34")
g.native("damage_done=2-actors[1].health;",phase="events")
g.check("timed","a:4 -:42",opened=1,first_frame=2,at_open=2,at_end=1,damage_done=1,overflow=0)
g.build()`,
    );
  },
);

test(
  "directional frames change contact shapes and draw socket layers with shared patterns",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(face=0,protected_now=0,touch=0)
g.sprite("eye",["12222221"]*8)
g.art.swap("alt","eye","123456 afe6ee a43762 444422")
p=g.player(at=(32,32),sprite="eye")
p.animation("run",{"left":"eye","right":"alt"},speed=4,boxes={0:[]},sockets={"tip":[(8,0)]})
p.animation("idle","eye")
p.layer("eye",socket="tip")
g.native("face=hero.pose; protected_now=!hr_intersects(&hero,hero.x,hero.y,8,8);",phase="render")
g.route("turn",("right:10",{"face":1,"peak":2,"protected_now":1}),("left:8",{"face":0,"protected_now":1}),("-:8",{"protected_now":0,"overflow":0}))
g.build()`,
    );
  },
);
