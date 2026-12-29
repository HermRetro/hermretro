import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test("a solid interactive actor blocks both axes and releases the player when disabled", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(paid=0,open_gate=0,shape=0)
g.room("quay")
g.player(at=(16,40),speed=2)
g.trigger("keeper","++paid", at=(40,40), width=16, height=16, surface="solid flag1",
          button="a",reach=8,facing=True,always_awake=True).collisions(actors="!open_gate")
keeper=g.actor_ref("keeper")
g.controls(b="open_gate=1", phase="input")
g.on("1",f"shape={keeper}.surface")
g.test("pay","right:20 -:4 a:4 -:4",sync=True).expect(hero={"x":32},shape=9,paid=1).then(
  "b:3 -:2 right:16",hero={"x":64},paid=1,overflow=0)
g.build()`,
  );
});

test(
  "all four contacts, existing overlaps, one-way landing and placement checks respect actor surfaces",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(top=0,bottom=0,west=0,east=0,leave=0,land=0,through=0,blocked=0)
g.player(at=(16,40),controller="none",width=8,height=8)
g.actor("post",at=(40,40),width=8,height=8,surface="solid")
g.actor("cloud",at=(80,40),width=8,height=8,surface="platform")
g.native("""
   if (pressed & J_A) {
       hero.x=40; hero.y=8; top=hr_slide(&hero,0,56)==HR_FLOOR && hero.y==32;
       hero.y=64; bottom=hr_slide(&hero,0,-60)==HR_CEILING && hero.y==48;
       hero.x=16; hero.y=40; west=hr_slide(&hero,52,0)==HR_RIGHT && hero.x==32;
       hero.x=64; east=hr_slide(&hero,-52,0)==HR_LEFT && hero.x==48;
       hero.x=40; leave=!hr_slide(&hero,12,0) && hero.x==52;
       hero.x=80; hero.y=64; through=!hr_slide(&hero,0,-40) && hero.y==24;
       land=hr_slide(&hero,0,24)==HR_FLOOR && hero.y==32;
       blocked=!hr_clear(&hero,40,40) && hr_clear(&hero,80,40);
   }
""",phase="events")
g.check("touch","-:8 a:4 -:20",top=1,bottom=1,west=1,east=1,leave=1,land=1,through=1,blocked=1)
g.build()`,
    );
  },
);

test(
  "a grid push respects a solid actor while a pinned label and an inactive barrier let the crate through",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(released_gate=0)
g.room("mill")
g.player(at=(16,32),width=16,height=16,controller="grid",grid=16,speed=4).ability("push")
g.crate("bin",at=(32,32),width=16,height=16)
g.actor("label",at=(48,32),surface="solid",pinned=True)
g.actor("bar",at=(48,40),surface="solid").collisions(actors="!released_gate")
g.controls(a="released_gate=1",phase="input")
g.test("jam","right:16 -:6").expect(hero={"x":16},actors={"bin":{"x":32}}).then(
    "a:4 -:4 right:4 -:12",released_gate=1,hero={"x":32},actors={"bin":{"x":48}},overflow=0)
g.build()`,
    );
  },
);

test("task-driven platforms carry a rider across and up, disabling contact lets the lift pass", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(ghost=0)
g.player(at=(32,40),controller="platformer").collisions(actors="!ghost")
g.actor("lift", at=(32,48),width=32,height=8,surface="platform")
g.task("ride",("wait",6),("move_by","lift",24,0,{"speed":2}),("move_by","lift",0,-16,{"speed":2}))
g.controls(b="ghost=1",phase="input")
g.check("rider","-:45",sync=True,hero={"x":56,"y":24},actors={"lift":{"x":56,"y":32}},overflow=0)
g.check("ghost","b:2 -:32",sync=True,hero={"x":32},actors={"lift":{"x":56,"y":32}},overflow=0)
g.build()`,
  );
});
