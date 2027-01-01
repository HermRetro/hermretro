import assert from "node:assert/strict";
import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test("grid selection skips held input, respects edges and moves the displayed cursor", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(moved=0,blocked=0,selected=0,closed=0)
g.sprite("box",["33333333"]*8)
g.cursor("pick",3,2,start=1,when="!closed",after="++moved",sprite="box",at=(16,32),step=(24,16))
g.controls(left="++blocked",a="selected=pick",b="closed=1")
g.test("step","left:32").expect(pick=0,moved=1,blocked=0).prove(
    "left",field="pick",region=(16,32,8,8),minimum=64).then(
    "-:8 left:8",pick=0,moved=1,blocked=1).then("-:4 down+a:8",pick=3,moved=2,selected=3).then(
    "b:4 -:8 right:8",pick=3,moved=2,closed=1)
g.check("priority","down+right:20",pick=2,moved=1)
g.build()`,
  );
});

test("single row and column selections can wrap and share the pad", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(moves=0)
g.cursor("col",4,1,wrap=True,after="++moves")
g.cursor("row",1,3,wrap=True,after="++moves")
g.test("wrap","up+left:12").expect(col=3,row=2,moves=2).then("-:4 down+right:12",col=0,row=0,moves=4)
g.build()`,
  );
});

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

test("grid gates, single-use actions and reset work through sixteen real checkpoints", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(token=0, turns=0, escaped=0)
g.retry()
g.grid("cell",3,2,start=3,walls=[4],gates={2:"token"},enter={0:"token=1",2:"cell=5",5:"escaped=1"},after="++turns")
g.once("lift","b","cell=0",when="token")
for sync in [False,True]:
    route=g.test("clock" if sync else "video","right:12",screen=[8,15],sync=sync).expect(cell=3,turns=0)
    route.then("b:6",lift=1).then("up:20",token=1,cell=0,turns=1)
    route.then("right:6",cell=1).then("-:4 right:6",cell=5,escaped=0,turns=3)
    route.then("b:6",lift=0,cell=0).then("right:6",cell=1)
    route.then("b:6",cell=1).then("start+up:6",cell=3,turns=0,lift=1,token=0)
    for i in range(7):
        route.then("-:4 right:6",cell=3,turns=0)
    route.same_as(14)
g.build()`,
  );
});

test("closed gates preserve the turn and cannot trigger entry actions", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(passkey=0,visits=0)
g.grid("cell",2,1,gates={1:"passkey"},enter={1:"++visits"})
g.controls(a="passkey=1")
g.test("gate","right:20").expect(cell=0,visits=0).then("a:4 right:16",cell=1,visits=1)
g.build()`,
  );
});

test("sixteen synchronized fields are read on the same tick", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
values={f"flag{i}":i for i in range(16)}
g=Game(**values)
g.check("all","-:2",sync=True,**values)
g.build()`,
  );
});
