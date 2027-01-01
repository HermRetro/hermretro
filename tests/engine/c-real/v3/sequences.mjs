import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test("a sequence branches out of a loop and stays skippable during that loop", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(turns=0,done=0)
g.player()
cue=g.sequence("gate",("while","turns<4",[("wait",3),("do","++turns")]),
    ("switch","turns",{4:[("do","done=1")]},[("do","done=2")]))
g.controls(a=cue)
g.check("finish","a:2 -:48",scene=0,scene_result=1,turns=4,done=1)
g.check("skip","a:2 start:3 -:30",scene=0,scene_result=2,done=0)
g.build()`,
  );
});

test(
  "parallel cutscenes branch after a choice and skipping releases the window, camera and controls",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(answer=0,gate=0,ended=0,px=0,ax=0)
g.room("cliff",["."*36]*18)
g.player(at=(16,64))
g.actor("scout",at=(80,48))
g.dialogue("offer","Open?",choices={"Yes":"answer=1","No":"answer=2"},speed=0)
cue=g.sequence("welcome",
    ("parallel",("walk","player",48,64,15),("pan",116,72,20),("walk","scout",68,48,6)),
    ("say","offer"), ("if","answer==1",[("do","gate=1")],[("do","gate=2")]),
    ("wait",4),("track",),finish="++ended")
g.on("pressed & J_A",cue)
g.native("px=hero.x; ax=actors[1].x;",phase="render")
g.route("accept",("a:4 -:48",{"scene":1,"dialogue":1,"px":48,"ax":68,"hr_locks":3,"camera_locked":1,"camera_x":36}),
 ("right:5 -:5 left:5 -:5 a:4 -:34",{"scene":0,"scene_result":1,"answer":1,"gate":1,"ended":1,"camera_locked":0,"hr_locks":0}))
g.check("no","a:4 -:50 down:4 -:4 a:5 -:38",answer=2,gate=2,ended=1,overflow=0)
g.check("skip","a:4 -:50 start:4 -:26",scene_result=2,hr_locks=0,dialogue=0,camera_locked=0,ended=1,answer=0,retries=0)
g.build()`,
    );
  },
);

test("cinematics run without a player and can be interrupted while gameplay is frozen", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(handled=0,done=0,cue=0)
cue=g.sequence("intro",("wait",16),("until","held & J_B"),("do","done=1"),skip=None,cancel="++handled")
g.on("pressed & J_A",cue)
g.on("scene && (pressed & J_SELECT)","hr_cancel_scene()",phase="input")
g.check("cancel","a:4 -:12 select:6",handled=1,scene_result=3,hr_locks=0,done=0)
g.check("finish","a:4 -:24 b:5 -:4",handled=0,scene_result=1,hr_locks=0,done=1)
g.build()`,
  );
});
