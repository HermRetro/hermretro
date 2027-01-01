import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test("clock pauses, single steps once per edge and gates only the chosen controller", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(moves=0, playing=0, leaked=0)
g.pause("start",step="select")
g.use("drift",speed=2)
g.freeze("drift",when="held & J_B")
g.on("pressed & J_START", "++leaked")
g.on("held & J_RIGHT","++moves")
g.on("pressed & J_A","++playing")
g.route("step", ("start:6 -:8 right+a:12",{"paused":1,"hrp_drift_x":76,"moves":0,"playing":0}),
        ("select+right:15 -:12",{"paused":1,"hrp_drift_x":78,"moves":1,"playing":0}),
        ("select+right:4 -:5 start:4 -:6",{"paused":0,"hrp_drift_x":80,"moves":2,"leaked":0}),
        ("b+right:10 -:5",{"hrp_drift_x":80,"moves":12}),("right:6 -:3",{"hrp_drift_x":92,"moves":18,"leaked":0}))
g.build()`,
  );
});

test("clock retains short press and release edges through slow motion and hit stop", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(taps=0, lifts=0)
g.native("slow=8;",phase="init")
g.on("pressed & J_B", "stopped=12",phase="input")
g.on("pressed & J_A", "++taps")
g.on("released & J_A", "++lifts")
g.route("tap",("a:1 -:12",{"taps":1,"lifts":1}),("b:1 a:1 -:4",{"taps":1,"lifts":1}),
    ("-:24",{"taps":2,"lifts":2}),("-:32",{"taps":2,"lifts":2}))
g.build()`,
  );
});

test("clock hook replacement preserves init, event order and native game actions", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(calls=0)
g.use("drift",speed=5)
g.replace("before_movement","if (pressed & J_A) hrp_drift_y += 10;",system="drift")
g.replace("update","if (pressed & J_A) calls=1;")
g.on("pressed & J_A && calls==1","calls=2")
g.check("swapped","right:10 a:4 -:12",hrp_drift_x=76,hrp_drift_y=78,calls=2)
g.build()`,
  );
});

test("a menu consumes its own dismissal without replaying buffered edges on resume", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(taps=0,chosen=0)
g.menu("list",{"Back":"chosen=1"},button="select")
g.pause("start")
g.native("slow=8;",phase="init")
g.on("pressed & J_A","++taps")
g.route("close",("select:4 -:4",{"dialogue":1}),("a:1 -:24",{"chosen":1,"taps":0,"dialogue":0}),("a:1 -:15",{"taps":1}))
g.build()`,
  );
});
