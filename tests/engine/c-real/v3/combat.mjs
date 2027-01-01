import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test("a timed shield protects through the last lit tick and needs a fresh press", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(armed=0)
g.player(at=(40,40),health=3)
g.enemy("spark",at=(40,40),behavior="still").collisions(actors="armed")
g.controls(a="armed=1",phase="input")
g.combat.shield(frames=4,cooldown=3)
g.test("edge","a+b:4",sync=True).expect(guarding=4,shield_wait=0,hero={"health":3}).then(
    "b:1",guarding=0,shield_wait=3,hero={"health":2}).then(
    "b:5",guarding=0,shield_wait=0).then("-:1 b:1",guarding=1,shield_wait=0,overflow=0)
g.test("cool","b:1 -:3 b:1",sync=True).expect(guarding=0,shield_wait=3).then(
    "-:1 b:1",guarding=0,shield_wait=1).then("-:1 b:1",guarding=1,shield_wait=0)
g.build()`,
  );
});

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

test("straight shots on every axis hit the nearest pixel and use placement order for ties", { skip }, async (t) => {
  await compose(t,`from hermretro import Game
g=Game()
g.player(at=(76,68),controller="none").attack("shot", speed=16, cooldown=4)
for axis in ("UP","RIGHT","DOWN","LEFT"):
    g.on("held & J_"+axis,"facing=J_"+axis,phase="before_movement")
for i, (dx,dy) in enumerate([(1,0),(-1,0),(0,1),(0,-1)]):
    for name, distance in (("far",16),("near",9),("same",9)):
        g.enemy(name+str(i), at=(80+dx*distance,72+dy*distance), behavior="still", width=1,height=1).drop(name)
    press=["right","left","down","up"][i]+"+a:5 -:8"
    g.route("order"+str(i), (press,{"near":1,"same":0,"far":0}),
            (press,{"near":1,"same":1,"far":0}), (press,{"near":1,"same":1,"far":1,"overflow":0}))
g.build()`);
});

test("straight bolts break only the closest wall and respect ties on all four axes", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(changed=0)
g.terrain("X",["33333333"]*8,"breakable")
field=g.world.layout(20,18,".")
g.player(at=(80,72),controller="none").attack("shot", speed=16, cooldown=4)
for i,(name,dx,dy) in enumerate([("right",1,0),("left",-1,0),("down",0,1),("up",0,-1)]):
    g.on("held & J_"+name.upper(),"facing=J_"+name.upper(),phase="before_movement")
    x,y=84+dx*12,76+dy*12
    if dx<0 or dy<0: x+=dx; y+=dy
    field.rect(x//8,y//8,1,1,"X" if name!="up" else "#")
    for tag,step in [("near",-1),("behind",0)]:
        g.enemy(name+tag,at=(x+step*dx,y+step*dy),behavior="still",width=1,height=1).drop(tag)
    press=name+"+a:4 -:10"
    breaks=int(name!="up")
    g.route(name,(press,{"near":1,"behind":0,"changed":0}),
            (press,{"near":1,"behind":0,"changed":breaks}),
            (press,{"near":1,"behind":breaks,"changed":breaks,"overflow":0}))
g.room("arena",field)
g.native("changed=hr_progress.changed;",phase="events")
g.build()`,
  );
});

test("aim keeps shallow positive and negative slopes all the way to a one-pixel target", { skip }, async (t) => {
  await compose(t,`from hermretro import Game
g=Game(target_y=0)
g.use("combat",grace=100)
g.player(at=(76,68),controller="none",width=1,height=1)
g.enemy("gun",at=(8,63),width=1,height=1,behavior="still",distance=135).attack("shot",speed=2,telegraph=0)
g.on("pressed & J_A","hero.y=52",phase="before_movement")
g.native("target_y=hero.y;",phase="events")
for name, button, y in (("down","-",68),("up","a",52)):
    g.route(name,(button+":5 -:6",{"target_y":y,"lost":0,"shots_active":0}),
            ("-:131",{"target_y":y,"lost":1,"shots_active":0}))
g.build()`);
});

test("fixed shots strafe with the player and stop on intervening terrain", { skip }, async (t) => {
  await compose(t,`from hermretro import Game
g=Game()
g.room("ring",["."*20]*7+["....#..............."]+["."*20]*10)
g.player(at=(32,96)).attack("shot",direction="up",speed=16)
g.enemy("left",at=(32,32),behavior="still").drop("hits")
g.enemy("right",at=(72,32),behavior="still").drop("hits")
g.route("strafe",("a:6 -:8",{"hits":0,"shots_active":0}),("right:19 right+a:4 -:18",{"hits":1,"shots_active":0}))
g.build()`);
});

test("defeat effects see the struck instance and the awarded loot exactly once", { skip }, async (t) => {
  await compose(t, `from hermretro import Game
g = Game(calls=0, last_x=0, paid=0)
g.room("path",["#@...E...E.....#"])
g.player(at="@").attack("shot",speed=8,cooldown=4,repeat=True)
g.enemy("beetle",at="E",behavior="still").drop("gems",3).on_defeat(
    "++calls","last_x=other->x", "paid=gems")
g.test("tally","a:24 -:24").expect(calls=2,paid=6,gems=6,last_x=72,overflow=0)
g.build()`);
});

test("weapon chains and scoring streaks advance and expire independently", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
g.player(at=(24,48)).attack("shot",cooldown=3,combo=3,button="a")
g.scoring(window=12,maximum=4)
g.on("pressed & J_B","hr_award(10)")
g.hud("HITS {attack_combo} X{combo} P{score:3}")
g.test("separate","a+b:1 -:5 a+b:1",sync=True).expect(
    attack_combo=2,combo=2,score=30).then(
    "-:20",attack_combo=2,combo=0,score=30).then(
    "b:1",attack_combo=2,combo=1,score=40).then(
    "-:50",attack_combo=0,combo=0,score=40,overflow=0)
g.build()`,
  );
});

test("lethal melee damage retries without input and Start still restarts", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
g.player(at=(16,32),health=1,auto_retry=True)
g.enemy("guard",at=(32,32),behavior="still").attack("melee",reach=16,telegraph=0)
g.test("retry","-:65",sync=True).expect(retries=1,lost=0,hero={"health":1}).then(
    "start:1 -:3",retries=0,lost=0,hero={"health":1})
g.build()`,
  );
});
