import assert from "node:assert/strict";
import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test("nested loops yield across tasks, select cases and release their owner on stop", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(pulses=0,summa=0,miss=0,closed=0)
g.task("pulse",("while","1",[("do","++pulses")]))
g.task("scan",("while","local->i<4",[
    ("do","++local->i;local->j=0"),
    ("if","local->i==2",[("continue",)],[]),
    ("while","1",[
        ("do","++local->j"),
        ("switch","local->j",{1:[("do","summa+=local->i")],2:[("break",)]},[("do","++miss")]),
    ]),
]),("switch","summa",{-1:[("do","++miss")]},[("do","closed=1")]),
   local={"i":0,"j":0})
g.task("once",("wait",3),("stop",),("do","++miss"),loop=True)
g.test("work","-:100",sync=True).expect(summa=8,miss=0,pulses=50,closed=1,
    tasks={"scan":"done","pulse":"running","once":"stopped"})
g.build()`,
  );
});

test("two tasks pause, resume, stop and reinitialize separate locals", { skip }, async (t) => {
  const { call } = await compose(
    t,
    `from hermretro import Game
g=Game(first=0,second=0,cancels=0)
a=g.task("red",("do","first=++local->laps"),local={"laps":4},start=False,loop=True,cancel="++cancels")
b=g.task("blue",("do","second=++local->laps"),local={"laps":10},start=False,loop=True)
g.controls(a=a+"; "+b,b="hr_task_pause(TASK_red)",select="hr_task_resume(TASK_red)",
           start="hr_task_stop(TASK_red)",phase="input")
g.test("twins","a:1 -:4",sync=True).expect(first=9,second=15,tasks={"red":{"laps":9,"state":"running"}}).then(
    "b:1 -:4",first=9,second=20,tasks={"red":"paused","blue":"running"}).then(
    "select:1 -:1",first=11,second=22).then(
    "start:1 -:2 start:1 -:2",first=11,second=28,cancels=1,tasks={"red":"stopped"}).then(
    "a:1",first=5,second=29,cancels=1,overflow=0)
g.build()`,
  );
  const { lastConversion } = await call("project_inspect", { summary: true });
  assert.deepEqual(lastConversion.tasks, ["red", "blue"]);
});

test("a task owns input once and tasks started by callbacks wait for the next update", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(red=0,blue=0,other_press=0,joined=0)
g.task("one",("press","a"),("do","red=1; hr_task_start(TASK_three)"))
g.task("two",("press","a"),("do","blue=1"))
g.task("three",("do","red=2"),("wait",3),start=False)
g.task("four",("join","one"),("join","three"),finish="++joined")
g.on("pressed & J_A","++other_press")
g.test("queue","a:1",sync=True).expect(input_task=1,other_press=0,blue=0).then(
    "-:1",red=1,joined=0,tasks={"one":"done","three":"running"}).then(
    "-:1",red=2,joined=0).then("-:3",joined=1,blue=0,tasks={"two":"running","four":"done"}).then(
    "a:4",blue=1,other_press=0,overflow=0)
g.build()`,
  );
});

test("independent walks, a pan and dialogue release only their own resources", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(spoken=0)
g.room("roof",["."*40]*18)
g.player(at=(16,16),restart=False)
g.actor("left",at=(16,48))
g.actor("right",at=(80,48))
g.dialogue("hail","Hello",speed=0)
g.task("patrol",("walk","left",56,48,20),("wait",10),loop=True,start=False)
g.task("other",("walk","right",40,48,20),("wait",10),start=False)
g.task("view",("pan",160,72,20),("wait",20),("track",),start=False)
g.task("talk",("wait",4),("say","hail"),("do","spoken=1"),start=False)
g.controls(a="hr_task_start(1); hr_task_start(2); hr_task_start(3); hr_task_start(4)",
    b="hr_task_stop(TASK_patrol)",select="hr_task_stop(TASK_view)",phase="input")
g.test("move","a:1 -:3",sync=True).expect(actors={"left":{"x":24},"right":{"x":72}},camera_task=3,
    camera_locked=1,tasks={"patrol":"running","other":"running"}).then(
    "-:16",dialogue="hail",dialogue_task=4,hr_locks=1,spoken=0).then(
    "a:3 -:3 b:1 -:20",dialogue=0,dialogue_task=0,hr_locks=0,spoken=1,actors={"right":{"x":40}},
    camera_task=3,tasks={"patrol":"stopped"}).then("select:4 -:4",camera_task=0,camera_locked=0,overflow=0)
g.build()`,
  );
});

test("leaving cancels paused tasks and resets locals, missing actors fail once", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(stops=0,absent=0,started=0)
g.room("day")
g.room("night")
hero=g.player(room="day",restart=False)
g.spawn(hero,room="night",at=(8,8))
g.actor("guard",room="day",at=(16,40))
g.task("watch",("do","++local->visits"),("wait",200),local={"visits":3},room="day",
    cancel="++stops; started=hr_task_start(TASK_watch)")
g.task("bad",("walk","guard",24,40,8),room="night",cancel="++absent")
g.controls(a="hr_push(ROOM_night,-1,-1)",b="hr_pop()",select="hr_task_pause(TASK_watch)")
g.test("shift","-:8 select:3",sync=True).expect(tasks={"watch":{"visits":4,"state":"paused"}}).then(
    "-:5 a:3 -:48",room="night",tasks={"watch":"idle","bad":"failed"},stops=1,started=0,absent=1).then(
    "b:4 -:48",room="day",tasks={"watch":{"state":"running","visits":4},"bad":"idle"},stops=1,absent=1,overflow=0)
g.build()`,
  );
});

test("cancelling a dialogue releases its lock and never completes the cancelled task", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(waited=0,stops=0,done=0,starts=0)
g.dialogue("alarm","WAKE UP",speed=0)
g.task("warn",("say","alarm"),cancel="++stops",finish="++done")
g.native("if (dialogue_task && ++waited==12) hr_task_stop(TASK_warn);",phase="input")
g.task("retry",("do","if (++starts==1) { hr_task_stop(TASK_retry); hr_task_start(TASK_retry); }"),
        finish="done+=10")
g.test("talk","-:6",sync=True).expect(dialogue_task=1,hr_locks=1,starts=0).then(
    "-:40",dialogue=0,dialogue_task=0,hr_locks=0,stops=1,done=10,starts=2,
    tasks={"warn":"stopped","retry":"done"})
g.build()`,
  );
});

test(
  "a skipped cinematic restores a task camera and a removed walker cannot own a recycled slot",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(departed=0,events=0,failed=0)
g.room("ward",["."*40]*18)
g.player(at=(8,16),restart=False)
g.actor("miner",at=(40,32))
g.helper(file="story.c")
g.task("view",("pan",128,72,5),("wait",500))
g.task("walk",("walk","miner",144,32,240),cancel="gone()")
scene=g.sequence("visit",("do","log_event()"),("pan",200,72,5),("wait",120),finish="log_event()")
conflict=g.sequence("duel",("walk","miner",56,48,6),cancel="++failed")
g.controls(a=scene,b=conflict,select="hr_take(&actors[1]); hr_spawn(KIND_miner,72,32,0)")
g.test("view","-:10 b:4 -:12",sync=True).expect(failed=1,scene=0,camera_x=48,camera_task=1).then(
    "a:4 -:16",scene=1,camera_x=120,events=1).then(
    "start:3 -:8",scene=0,camera_x=48,camera_task=1,events=2,hr_locks=0).then(
    "select:4 -:64",actors={"miner":{"x":72}},departed=1,tasks={"walk":"failed"},overflow=0)
g.build()`,
      { "assets/art/story.c": "static void gone(void) { ++departed; }\nstatic void log_event(void) { ++events; }" },
    );
  },
);

test("rewinding transfers a walk and camera back to their first owner", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
g.room("quay",["."*40]*18)
g.player(at=(16,16),restart=False)
g.actor("runner",at=(16,40))
out=g.task("out",("walk","runner",36,40,10),("do","++local->laps"),local={"laps":0},start=False)
back=g.task("back",("walk","runner",16,40,10),start=False)
west=g.task("west",("pan",120,72,10),("wait",1),start=False)
east=g.task("east",("pan",168,72,16),("wait",16),start=False)
g.controls(a=";".join([out,back,west,east]),phase="input")
g.rewind(steps=12,every=1)
g.test("drop","a:1 -:13",sync=True).expect(camera_task=4,actors={"runner":{"x":28}},tasks={
    "out":{"state":"done","laps":1},"back":"running"}).then(
    "select:8",camera_task=3,camera_x=24,actors={"runner":{"x":28}},
    tasks={"out":{"state":"running","laps":0}}).then(
    "-:8",camera_task=4,actors={"runner":{"x":28}},tasks={"out":{"state":"done","laps":1}}).then(
    "-:30",tasks={"back":"done","east":"done"},camera_task=0,camera_locked=0,actors={"runner":{"x":16}},overflow=0)
g.build()`,
  );
});
