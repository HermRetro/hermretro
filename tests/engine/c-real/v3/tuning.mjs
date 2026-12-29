import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test(
  "movement changes affect the same input and rewind and restart restore the original speed",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(pace=0)
g.room("track")
g.player(at=(16,32),speed=2)
g.controls(a=g.motion.tune(speed=4,accel=64),b=g.motion.tune(speed=None,accel=None),phase="update")
g.native("pace="+g.motion.read("speed")+";",phase="after_collision")
g.rewind(steps=8,every=1)
g.test("pace","right:2",sync=True).expect(hero={"x":20},pace=2).then(
    "a+right:2",hero={"x":28},pace=4).then("select:2",hero={"x":20},pace=2).then(
    "right:1",hero={"x":22},pace=2).then("a+right:2 b+right:1",hero={"x":32},pace=2)
g.on("pressed & J_UP","lost=1")
g.test("reset","a:2 up:2",sync=True).expect(pace=4,lost=1).then("start:5 -:4 right:1",hero={"x":18},pace=2)
g.build()`,
    );
  },
);

test("double tapping the same direction launches a dash with a live distance and duration", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
g.room("rail")
g.player(at=(32,40)).ability("dash",button="double_tap")
g.controls(a=g.motion.tune(dash=5,dash_frames=3,cooldown=4),phase="update")
g.test("pair","a:1 right:1 -:1 left:1 -:1",sync=True).expect(hero={"x":32},dashing=0).then(
    "left:1",hero={"x":27},dashing=2).then("-:2",hero={"x":17},dashing=0).then(
    "-:16 right:1 -:16 right:1",hero={"x":21},dashing=0,overflow=0)
g.build()`,
  );
});

test("a changed jump uses the new launch, release cut, gravity and terminal speed", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
g.room("well",["."*20]*16+["#"*20]*2)
g.player(at=(32,120),controller="platformer",restart=False)
change=g.motion.tune(speed=3,accel=48,brake=48,turn=32,run=4,climb=2,jump=5,gravity=8,
                     terminal=2,coyote=4,buffer=2,dash=5,dash_frames=3,cooldown=7,grid=8)
g.controls(b=change,phase="update")
g.test("hop","-:8 a+b:1",sync=True).expect(hero={"y":115,"vy":-80}).then(
    "-:1",hero={"y":113,"vy":-32}).then("-:8",hero={"vy":32}).then(
    "-:12",grounded=1,hero={"y":120},overflow=0)
g.build()`,
  );
});
