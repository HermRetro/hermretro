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
    (lap,{"race_lap":1,"race_done":0,"race_best":189}),
    ("-:620",{"race_place":2,"race_finishers":1,"race_lap":1}),
    (lap,{"race_lap":2,"race_place":2,"race_last":812,"race_best":189,"race_done":1}),
    ("start:20 -:10",{"race_lap":0,"race_place":1,"race_time":0,"race_finishers":0,"race_best":0}))
g.build()`,
  );
});
