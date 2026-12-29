import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test("an emote follows the hero through a bounce without taking over jump callbacks", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(launched=0)
g.room("dock",["."*20]*16+["#"*20]*2)
g.player(at=(16,120),controller="platformer",gravity=8,restart=False)
g.sprite("alert","222 121 222")
g.motion.on("jumpStart","++launched")
g.task("notice",("emote","player","alert",20))
g.controls(b=g.motion.bounce(4),phase="input")
g.test("hop","-:6 b:2",sync=True).expect(
    launched=1,grounded=0,hr_bubble_slot=1
).then("-:38",launched=1,grounded=1,hr_bubble_slot=0,overflow=0)
g.build()`,
  );
});

test(
  "a natural jump fires both edges once, a bounce respects detach and another binding replaces it",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(takeoffs=0,landings=0,drops=0,changed=0)
g.room("pier",["."*20]*16+["#"*20]*2)
g.player(at=(16,120),controller="platformer",restart=False,gravity=8)
g.motion.on("jumpStart","++takeoffs")
g.motion.on("groundStart","++landings")
g.motion.on("fallStart","++drops")
swap=g.motion.on("jumpStart","++changed",start=False)
g.controls(b=g.motion.off("jumpStart")+";"+g.motion.bounce(),start=swap+";"+g.motion.bounce(3),phase="input")
g.test("arcs","-:8 a:5 -:45",sync=True).expect(
    takeoffs=1,landings=1,drops=1,grounded=1
).then("b:2",grounded=0,takeoffs=1,motion_state=2).then("-:40",grounded=1,drops=2,landings=2).then(
    "start:1 -:38",takeoffs=1,changed=1,landings=3,drops=3,grounded=1,overflow=0)
g.build()`,
    );
  },
);

test("dash, ready and direct push edges respect cooldown and player script locks", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(dashes=0,exits=0,ready=0,pushed=0)
p=g.player(at=(32,56)).ability("dash",distance=16,frames=4,cooldown=9).ability("push")
g.crate("box",at=(56,56))
for e,name in (("dashStart","dashes"),("dashEnd","exits"),("dashReady","ready"),("pushStart","pushed")):
    g.motion.on(e,"++"+name)
g.task("hold",("do",g.motion.set("dash")),("wait",6),locked=True)
g.test("events","-:4",sync=True).expect(dashes=0,ready=0).then(
    "-:20",dashes=1,exits=1,ready=1,hero={"x":48}
).then("right:5 -:2",pushed=1,actors={"box":{"x":66}})
g.build()`,
  );
});

test(
  "blank blocks movement until released, rewind restores a detached callback and a deferred event starts a task",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(enters=0,leaves=0)
g.player(at=(32,48))
g.motion.on("blankStart",g.task("ping",("do","++enters"),start=False))
g.motion.on("blankEnd","++leaves")
g.controls(a=g.motion.set("blank"),b=g.motion.off("blankEnd")+";"+g.motion.set("ground"),start=g.motion.set("ground"),phase="input")
g.rewind(steps=12,every=1)
g.test("locks","a:3 right:5",sync=True).expect(
    enters=1,leaves=0,motion_state=7,hero={"x":32}
).then("b:2 right:3",leaves=0,hero={"x":38}).then("select:7",motion_state=7,enters=1,leaves=0).then(
    "start:1 right:3",leaves=1,hero={"x":38})
g.build()`,
    );
  },
);

test("state overrides without observers compose with turn undo and inverted gravity", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(turns=0)
g.room("vault",["#"*20]+["."*20]*17)
g.player(controller="platformer",at=(24,8),reverse=True,gravity=8)
g.controls(a=g.undo("turns")+";++turns;"+g.motion.bounce(),phase="input")
g.test("invert","-:4 a:3",sync=True).expect(turns=1,grounded=0,motion_state=2).then("b:2 -:40",turns=0,grounded=1)
g.build()`,
  );
});
