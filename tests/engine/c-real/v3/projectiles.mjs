import test from "node:test";
import { compose, skip } from "./fixture.mjs";

for (const [spread, wait] of [
  ["every", 0],
  ["two", 1],
  ["four", 3],
]) {
  test(`spread ${spread} checks skipped pixels and keeps the nearest hit`, { skip }, async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(nearby=0,far=0,spent=0,fired=0)
g.player(at=(16,56))
g.use("projectiles",spread="${spread}")
for name,x in (("far",32),("nearby",25)):
    g.actor(name,at=(x,56),width=1)
    g.shots.target(name,1,hits={3:"++"+name+";spent=updates-fired"})
g.shots.define("dart",speed=15.9375,box=(0,0,1,1))
g.controls(a="fired=updates;"+g.shots.fire("dart",aim="right"),phase="input")
g.test("thin","a:1 -:4",sync=True).expect(nearby=1,far=0,flights=0,spent=${wait},overflow=0)
g.build()`,
    );
  });
}

test("four stationary piercing shots take separate turns and fire once when a slot is reused", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(bells=0)
g.player(at=(16,56))
g.actor("bell",at=(56,56))
g.shots.target("bell",1,hits={3:"++bells"})
g.use("projectiles",slots=4,spread="four")
g.shots.define("pulse",speed=0,life=9,pierce=True)
g.controls(a=";".join([g.shots.launch("pulse",56,56,64)]*4),phase="input")
g.test("echo","a:1",sync=True).expect(flights=4,bells=1).then(
    "-:1",bells=2).then("-:1",bells=3).then("-:1",bells=4).then(
    "-:8",bells=4,flights=0).then("a:1 -:11",bells=8,flights=0,overflow=0)
g.build()`,
  );
});

test("expiration and screen exit flush pending hits before a slot is reclaimed", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(short_hit=0,edge_hit=0)
g.player(at=(16,56))
g.use("projectiles",spread="four")
for name,x,y,life in (("short_hit",24,56,1),("edge_hit",154,80,20)):
    g.actor(name,at=(x,y),width=1)
    g.shots.target(name,1,hits={3:"++"+name})
    g.shots.define(name+"shot",speed=15,life=life,box=(0,0,1,1))
g.controls(a=g.shots.launch("short_hitshot",16,56,64),b=g.shots.launch("edge_hitshot",148,80,64),phase="input")
g.test("short","a:1",sync=True).expect(short_hit=1,flights=0)
g.test("edge","b:1 -:1",sync=True).expect(edge_hit=1,flights=0)
g.build()`,
  );
});

test("a 15px shot hits the nearest thin target even when the far target was placed first", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(close=0,far=0)
g.player(at=(16,56))
for name,x in (("far",29),("close",25)):
    g.actor(name,at=(x,56),width=1)
    g.shots.target(name,1,hits={3:"++"+name})
g.shots.define("dart",speed=15,box=(0,0,1,1))
g.controls(a=g.shots.fire("dart",aim=64))
g.check("thin","a:5 -:6",close=1,far=0,flights=0,overflow=0)
g.build()`,
  );
});

test("a fractional piercing shot preserves its definition when the launcher is reloaded", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(near_hits=0,far_hits=0,wrong=0)
g.player(at=(16,56))
for name,x in (("near_hits",32),("far_hits",48)):
    g.actor(name+"Plate",at=(x,56))
    g.shots.target(name+"Plate",2,hits={1:"++"+name,2:"++wrong"})
g.shots.define("wave",speed=0.5,life=90,group=1,mask=[2],pierce=True)
g.shots.define("dart",speed=5,group=2,mask=[2])
g.controls(a=";".join((g.shots.load(0,"wave"),g.shots.fire(0,aim="right"),g.shots.load(0,"dart"))),b=g.shots.fire(0,aim="right"))
g.test("pass","a:3 -:113",sync=True).expect(near_hits=1,far_hits=1,wrong=0,flights=0).then("b:3 -:12",wrong=1,near_hits=1,far_hits=1,overflow=0)
g.build()`,
  );
});

test("aim preserves long and oblique slopes and hit actions can launch a return shot", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(tag=0,back=0,east=0,south=0)
g.player(at=(16,16))
g.actor("target",at=(128,56))
g.shots.define("beam",speed=5,group=1,mask=[2])
g.shots.define("reply",speed=5,group=2,mask=[0])
g.shots.target("target",2,hits={1:"++tag;"+g.shots.fire("reply",source="target",target="player")})
g.shots.target("player",0,hits={2:"++back"})
g.controls(a=g.shots.fire("beam",target="target"))
g.native("east=hr_aim(1,1024);south=hr_aim(1024,-1);")
g.check("exchange","a:4 -:78",tag=1,back=1,east=64,south=128,flights=0,overflow=0)
g.build()`,
  );
});

test("grouped body contacts start both handlers and respect the enabled flag and grace period", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(bumps=0,touches=0)
g.player(at=(32,32))
g.actor("pad",at=(32,32))
g.shots.target("player",0,hits={2:"++bumps"})
g.shots.target("pad",2,touch="++touches")
g.controls(a=g.actor_ref("pad")+".enabled=0")
g.test("touch","-:4",sync=True).expect(bumps=1,touches=1).then("a:2 -:30",bumps=1,touches=1)
g.build()`,
  );
});

for (const spread of ["every", "four"]) {
  test(`rewind restores slots, a shot in flight and contact intervals with spread ${spread}`, { skip }, async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(bells=0,taps=0,equipped=0)
g.player(at=(16,56))
g.actor("mark",at=(49,56))
g.actor("pad",at=(16,56))
g.shots.target("mark",1,hits={3:"++bells"})
g.shots.target("pad",2,touch="++taps")
g.shots.define("ring",speed=2)
g.shots.define("blank",mask=[])
g.controls(a=g.shots.load(0,"ring")+";"+g.shots.fire(0,aim="right"),b=g.shots.load(0,"blank"),phase="input")
g.use("projectiles",slots=1,grace=16,spread="${spread}")
g.native("equipped=hr_launchers[0];",phase="render")
g.rewind(steps=14,every=1)
g.test("step","a:1 -:7",sync=True).expect(equipped=1,flights=1,bells=0,taps=1).then(
    "b:1 -:10",equipped=2,flights=0,bells=1,taps=2
).then("select:12",equipped=1,flights=1,bells=0,taps=1).then(
    "-:13",equipped=1,flights=0,bells=1,taps=2,overflow=0)
g.build()`,
    );
  });
}
