import assert from "node:assert/strict";
import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test("a scrolling circuit waits for input and clocks the player and independent rivals", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(px=0,py=0,ox=0,oy=0)
g.race.track("circuit",width=38,height=28,laps=1)
g.race.driver(speed=4,acceleration_frames=1,steering=1,grip=90)
g.race.rival("ace",speed=1.75)
g.race.rival("bolt",speed=3.0,lane=-1)
g.native("px=hero.x; py=hero.y; ox=actors[1].x; oy=actors[1].y;",phase="events")
g.check("fair","-:300",race_started=0,race_time=0,race_place=1)
g.check("miss","a:100 -:600",race_lap=0,race_next=2,race_finishers=2,race_place=3,ox=32,oy=32)
g.route("lap",("a:60 a+right:4 a:38 a+right:4 a:58 a+right:4 a:38 -:6",{"race_lap":1,"race_last":204,"race_done":1,"race_time":204,"race_place":1,"late":0,"overflow":0}),screen=True)
g.build()`,
  );
});

test("a hand-built track counts multiple laps, remembers the best split and resets", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
g.room("court",["."*20]*18)
g.race.course([(3,3),(15,3),(15,15),(3,15)], laps=2, reach=7)
g.player(controller="grid",at=(24,24),speed=2)
g.race.rival("pacer",lane=1,speed=1)
lap="right:48 down:48 left:48 up:48"
g.route("visit",
    (lap,{"race_lap":1,"race_done":0,"race_current":2,"race_best_lap":1,"race_best":189}),
    ("-:620",{"race_place":2,"race_finishers":1,"race_lap":1}),
    (lap,{"race_lap":2,"race_place":2,"race_last":812,"race_best":189,"race_best_lap":1,"race_current":2,"race_done":1}),
    ("start:20 -:10",{"race_lap":0,"race_place":1,"race_time":0,"race_finishers":0,"race_best":0}))
g.build()`,
  );
});

test("a full-speed diagonal race streams dense scenery alongside two rivals and a live clock", { skip }, async (t) => {
  const { build } = await compose(
    t,
    `from hermretro import Game
from random import Random

g=Game()
rng=Random(29)
for tile,color in zip("RGB",["ad5f57","336650","425082"]):
    g.terrain(tile,["11111111"]*8,colors=f"000000 {color}")
g.terrain("X",["33333333"]*8,"solid")
g.room("lake",["X"*81]+["X"+"".join(rng.choices("RGB",k=79))+"X" for _ in range(59)]+["X"*81])
g.race.course([(40,6),(64,30),(40,54),(16,30)],laps=2,reach=17)
car=g.race.driver(speed=3,acceleration_frames=1,steering=1,grip=48)
g.race.rival("blue",speed=2.8,lane=1)
g.race.rival("green",speed=2.6,lane=-1)
g.camera.follow(car,smooth=2,dead_x=1,dead_y=1)
g.hud("P{race_place} L{race_lap} T{race_time:4}",when="!race_done")
g.hud("FINISH",when="race_done",row=1)
lap="a:89 a+right:4 " * 4
g.check("finish",lap*2+"-:10",race_lap=2,race_done=1,race_place=2,race_finishers=1,late=0,dropped=0,overflow=0)
assert g.build()["mapBytes"] == 81*61`,
  );
  assert.deepEqual(build.diagnostics ?? [], []);
});

test("a wrong-way finish needs a fresh crossing from the last checkpoint side", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
g.room("yard", ["."*20]*18)
g.race.course([(10,7),(16,7),(16,14),(4,14),(4,7)],reach=7,laps=1)
g.player(controller="grid",at=(80,56),speed=2)
g.route("direction",
        ("right:24 down:28 left:48 up:28",{"race_next":0,"race_lap":0}),
        ("up:8 right:48 down:8 left:24 -:14",{"race_next":0,"race_lap":0}),
        ("left:12 right:12",{"race_next":1,"race_lap":1,"race_done":1}))
g.build()`,
  );
});

test("fast grip affects only high forward throttle and reverse cannot score", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
g.room("yard",["."*40]*24)
g.race.course([(20,10),(32,10),(32,19),(4,19),(4,10)],reach=8,laps=1)
g.race.driver(dx=-96,speed=3,steering=6,grip=6,fast_grip=3,acceleration_frames=16,friction=2)
g.check("slow","a:10 a+right:1",sync=True,heading=1,throttle=33,hero={"vy":6})
g.test("fast","a:30 a+right:1",sync=True).expect(heading=1,throttle=48,hero={"vy":3}).then("a+right:4",hero={"vy":15})
# Start this test just after the last checkpoint, with the car facing west.
g.on("pressed & J_SELECT", "race_next=0; heading=8")
g.route("reverse",
        ("select:3 down:70", {"race_lap":0, "race_next":0}),
        ("a:45", {"race_lap":0, "race_next":0}),
        ("b:20 right:44 -:8 a:45", {"race_lap":1, "race_done":1, "overflow":0}))
g.build()`,
  );
});

test("the frame timer counts missed VBlanks, ignores pause, and saturates at the limit", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
g.pause("select")
g.race.track("base",clock="frames")
g.race.driver()
g.native("if(ticks==3) { vsync(); vsync(); }",phase="events")
g.native("if(pressed & J_B) { race_time=race_split=65534u; vsync(); vsync(); }",phase="events")
g.test("slow","a:6",sync=True).expect(late=2,race_time=8,race_split=8).then(
  "select:1 -:8",paused=1,race_time=8).then(
  "select:1 -:2",paused=0,race_time=11).then(
  "b:1 -:1",race_time=65535,race_split=65535,hr_vblanks=3).then(
  "-:8",race_time=65535,race_split=65535,hr_vblanks=1,overflow=0)
g.build()`,
  );
});
