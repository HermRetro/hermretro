import test from "node:test";
import { starter, modify, archive, add } from "./native-project.mjs";
import { compose, skip } from "./fixture.mjs";

test("early and late input tasks share one snapshot across task groups", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(before=0,after=0,calls=0)
g.player(at=(24,48),restart=False)
for i in range(7):
    g.task("idle"+str(i),("wait",1),start=False)
g.listen("early",("do","before=hero.x"),button="a")
g.listen("late",("do","after=hero.x; ++calls"),button="b")
g.tasks.listeners.after_movement("late")
g.native("if (pressed & J_START) { hr_task_stop(TASK_late); hr_task_start(TASK_late); }",phase="before_movement")
g.test("move","right+a+b:1",sync=True).expect(before=24,after=26,calls=1).then(
    "right:2",hero={"x":30},calls=1)
g.test("cancel","b+start:1",sync=True).expect(after=0,calls=0).then(
    "-:2",after=24,calls=1,overflow=0)
g.build()`,
  );
});

test("nested task locks stop steering and input callbacks, then release on cancellation", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(runs=0,taps=0,rejected=0,retired=0,stops=0)
g.player(at=(24,48),restart=False)
g.task("cinema",("lock",),("lock",),("unlock",),("wait",80),handle="worker",cancel="++stops")
g.task("visitor",("do","++runs"),loop=True)
g.listen("open",("do","++taps"),button="a")
g.controls(start="rejected=!hr_task_pause(TASK_cinema)",b="hr_thread_stop(worker)",phase="input")
g.native("retired=worker<0;",phase="render")
g.test("stop","right:4 right+a:2",sync=True).expect(
    tasks={"cinema":"running"},hr_script_owner=1,hr_script_depth=1,hero={"x":24},runs=0,taps=0
).then("start:2 -:4",rejected=1,hero={"x":24},runs=0).then(
    "b:3 -:3",hr_script_owner=0,hr_script_depth=0,tasks={"cinema":"stopped"},retired=1,stops=1
).then("right+a:4 -:4",hero={"x":32},taps=1,stops=1,overflow=0)
g.build()`,
  );
});

test("locking on entry covers the first update and is not reacquired while a step waits", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(first=-1,other=0)
g.task("start",("do","first=ticks"),("wait",8),("unlock",),("wait",12),locked=True)
g.task("test",("do","other=1"),locked=True)
g.test("opener","-:4",sync=True).expect(
    first=0,other=0,hr_script_depth=1
).then("-:9",other=1,hr_script_depth=0,tasks={"start":"running","test":"done"})
g.build()`,
  );
});

test("a locked join lends time to the child, restores its depth and can be rewound", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(played=0,returned=0)
g.player(at=(8,16),restart=False)
g.task("intro",("lock",),("lock",),("join","song"),("unlock",),("do","returned=hr_script_depth"),("wait",6))
g.task("song",("wait",7),("do","played=1"))
g.rewind(steps=16,every=1)
g.test("restore","right:7",sync=True).expect(
    hr_waiting=1,hr_script_owner=0,hero={"x":8},played=0
).then("right:8",hr_waiting=0,hr_script_owner=1,hero={"x":8},played=1,returned=1).then(
    "select:8",hr_waiting=1,played=0,returned=0,hero={"x":8}
).then("-:24",hr_waiting=0,played=1,returned=1,hr_script_depth=0,overflow=0)
g.build()`,
  );
});

test(
  "a stopped waiter releases controller ownership and a forged handle cannot stop a regular task",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(bogus=2,busy=0)
g.player(at=(16,32),restart=False)
g.task("intro",("lock",),("join","sentinel"),handle="worker")
g.task("sentinel",("do","++busy"),loop=True)
g.task("rescue",("wait",3),("terminate","bogus"),("terminate","worker"))
g.test("rescue","-:4",sync=True).expect(hr_waiting=1).then(
   "-:12 right:5",hr_waiting=0,tasks={"intro":"stopped","sentinel":"running","rescue":"done"},hero={"x":26},overflow=0)
g.build()`,
    );
  },
);

test(
  "controller pauses leave background scripts and rate limits running",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(ready=0,hits=0,live=0)
g.player(at=(16,32),restart=False)
g.task("demo",("controller",False),("wait",18),("controller",True))
g.task("count",("rate","ready",8,[("do","++hits")]),loop=True)
g.task("sky",("do","++live"),loop=True)
g.test("pause","right:6",sync=True).expect(hr_scene_paused=1,live=7,hits=1,hero={"x":16}).then(
   "right:9",hr_scene_paused=1,hits=2,live=16,hero={"x":16}
).then("-:10 right:4",hr_scene_paused=0,hits=4,hero={"x":24},overflow=0)
g.build()`,
    );
  },
);

test("the rate limit crosses timer wrap without an early hit or a stalled task", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(ready=-4,hits=0,before=0,after=0)
g.native("ticks=65532u;",phase="enter")
g.task("count",("rate","ready",8,[("do","++hits")]),loop=True)
g.native("if(ticks==3) before=ready; if(ticks==4) after=ready;",phase="render")
# Video frames let this cartridge start with an intentionally nonzero tick counter.
g.check("wrap","-:48",before=4,after=12,overflow=0)
g.build()`,
  );
});

test("Studio push stores a room before travel, with the original position and facing on pop", { skip }, async (t) => {
  const project = await starter(t);
  const event = (name, args = {}) => ({ command: "EVENT_" + name, args });
  let shop;
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    shop = {
      ...scene,
      id: "shop",
      name: "Shop",
      symbol: "scene_shop",
      _index: 1,
      script: [event("AWAIT_INPUT", { input: ["b"] }), event("SCENE_POP_STATE")],
    };
    scene.script = [
      {
        ...event("IF_FALSE", { variable: "0" }),
        children: {
          true: [
            event("SET_TRUE", { variable: "0" }),
            event("ACTOR_SET_DIRECTION", { actorId: "player", direction: "left" }),
            event("SCENE_PUSH_STATE"),
            event("AWAIT_INPUT", { input: ["a"] }),
            event("SWITCH_SCENE", { sceneId: "shop", x: 3, y: 5, direction: "right" }),
          ],
        },
      },
    ];
  });
  await add(project, "project/scenes/shop/scene.gbsres", shop);
  await compose(
    t,
    `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
g=p.game()
g.state(depth=0,before_x=0,before_y=0,restored=0)
g.native("depth=hr_progress.depth; if (!stage && depth) { before_x=hero.x; before_y=hero.y; } if (!stage && !depth && before_x) restored=hero.x==before_x && hero.y==before_y;",phase="render")
g.test("go","-:24",sync=True).expect(stage=0,depth=1,facing=2).then(
    "a:4 -:45",stage=1,depth=1,facing=1
).then("b:4 -:45",stage=0,depth=0,restored=1,facing=2,overflow=0)
g.build()`,
    await archive(project),
  );
});
