import assert from "node:assert/strict";
import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test("press groups toggle once, leave guarded misses and evaluate shared conditions once", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(lamp=0,permit=0,opened=0,taken=0,leaks=0,gates=0)
g.controls(b="lamp=!lamp",a=("permit","++opened"),after="++taken",phase="input")
g.controls("++gates",start="permit=1",select="permit=0",phase="input")
g.on("pressed & (J_A|J_B|J_START|J_SELECT)","++leaks",phase="input")
g.test("toggle","-:4 a:1 -:2",sync=True).expect(leaks=1,taken=0,gates=0).then(
    "b+a:3 -:2",lamp=1,opened=0,taken=1,leaks=1,gates=0
).then("start+select:3 -:2",permit=1,gates=1,leaks=1,taken=1).then(
    "a:2 -:2 b:1 -:1",lamp=0,opened=1,leaks=1,gates=1,taken=3,overflow=0)
g.build()`,
  );
});

test(
  "named states, guarded priority and one action per turn survive held and simultaneous inputs",
  { skip },
  async (t) => {
    const { call } = await compose(
      t,
      `from hermretro import Game
g=Game(dew=0, turns=0, charge=1, leak=0)
screen=g.states("screen", "pick play wilt bloom")
g.controls(screen.is_("pick"), a=screen.set("play"))
g.controls(screen.is_("play"), b="dew+=5", a="++dew", select=("charge","charge=0;dew+=2"), after="++turns")
g.on("pressed & J_SELECT", "++leak")
g.on("dew>=7", screen.set("bloom"))
g.controls(screen.is_("bloom"),a=screen.set("pick"))
g.test("grow","a+select:24").expect(screen="play",turns=0).then("-:4 b+a+select:12").expect(dew=5,turns=1,charge=1,leak=0).then("-:4 select:22").expect(screen="bloom",dew=7,turns=2,charge=0,leak=0)
g.route("exhausted",("a:5 -:6 select:4 -:4 select:6",{"screen":"play","dew":2,"turns":1,"leak":1}),("-:6 a+select:6",{"dew":3,"turns":2,"leak":1,"late":0}))
g.build()`,
    );
    const { lastConversion } = await call("project_inspect", { summary: true });
    assert.deepEqual(lastConversion.states.screen, { pick: 0, play: 1, wilt: 2, bloom: 3 });
    assert.deepEqual(lastConversion.controls[1], {
      when: "screen=play",
      priority: ["b", "a", "select"],
      guarded: ["select"],
      consume: true,
      phase: "events",
    });
  },
);

test("pause, restart and unconsumed presses are visible to the next author", { skip }, async (t) => {
  const { call } = await compose(
    t,
    `from hermretro import Game
g=Game(hits=0, seen=0)
g.player()
g.pause("select")
screen=g.states("scene_id", {"pick":11, "play":42},initial="play")
g.controls(screen.is_("play"),a="++hits",consume=False)
g.on("pressed & J_A","++seen")
g.controls(b=screen.set("pick"))
g.route("back",("a:5 -:5 b:5",{"hits":1,"seen":1,"scene_id":"pick"}),("-:4 start:6 -:8",{"scene_id":"play","hits":0,"seen":0}))
g.check("freeze","select:5 -:4 a:6",paused=1,hits=0,seen=0)
g.build()`,
  );
  const { lastConversion } = await call("project_inspect", { summary: true });
  assert.equal(lastConversion.pause, "select");
  assert.equal(lastConversion.restart, "button");
  assert.equal(lastConversion.controls[0].consume, false);
});
