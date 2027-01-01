import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test("rewind restores the scene clock alongside independent native tracks", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
from hermretro.actors.clips import FrameMask
g=Game(mismatch=0,replayed=0)
g.sprite("off","1")
g.sprite("lit","2")
g.actor("beacon",sprite="off",at=(8,16)).animation("idle","off lit",speed=FrameMask(3))
g.actor("torch",sprite="off",at=(32,16)).animation("idle","off lit",speed=3)
g.rewind(steps=12,every=1,fields=[])
g.native("""
    if (rewinding) ++replayed;
    if (hr_clip_tick!=(uint8_t)updates) mismatch|=1;
    /* The masked loop advances on room setup, then on updates 0,4,8,... */
    if (updates && actors[0].frame!=2-(((updates+3u)>>2)&1u)) mismatch|=2;
    if (updates && actors[1].frame!=1+(((updates-1u)/3u)&1u)) mismatch|=4;
""",phase="render")
g.check("undo","-:16 select:7 -:15",sync=True,mismatch=0,replayed=7,overflow=0)
g.build()`,
  );
});

test("one-frame clips keep independent clocks and switch poses on the first tick", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(first=0,second=0,shown=0)
g.sprite("off","1")
g.sprite("lit","2")
for i,name in enumerate(("west","east")):
    lamp=g.actor(name,sprite="off",at=(24+32*i,48))
    lamp.animation("idle","off",speed=4)
    lamp.animation("flash","lit",speed=3+2*i)
g.controls(a="HR_CLIP(&actors[0],CLIP_west_flash); HR_CLIP(&actors[1],CLIP_east_flash)",
    b="HR_CLIP(&actors[0],CLIP_west_idle)",phase="input")
g.native("""
    first=actors[0].clock;
    second=actors[1].clock;
    shown=(actors[0].pose==POSE_lit)+2*(actors[1].pose==POSE_lit);
""",phase="render")
g.test("flash","a:1",sync=True).expect(first=3,second=5,shown=3).then(
    "-:2",first=1,second=3,shown=3).then("-:1",first=3,second=2,shown=3).then(
    "b:1",first=4,second=1,shown=2).then("-:1",first=3,second=5,shown=2,
        actors={"west":{"frame":1},"east":{"frame":1}},overflow=0)
g.build()`,
  );
});

test("seeking wraps a paused track without firing events and rewind restores its rate", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(blinks=0,shown=0)
g.sprite("openEye","111 121 111")
g.sprite("closedEye","222")
owl=g.actor("owl",sprite="openEye",at=(48,56))
owl.animation("idle","openEye closedEye openEye",speed=[60,3,5],events={1:"++blinks"})
g.controls(a=g.playback(owl,speed=0,frame=4), b=g.playback(owl,speed=2,loop=False),
   start=g.playback(owl,frame=0,speed="default",loop=True),phase="input")
g.native("shown=actors[0].pose==POSE_closedEye;",phase="render")
g.rewind(steps=20,every=1)
g.test("seek","a:4 -:3",sync=True).expect(
    blinks=0,shown=1,actors={"owl":{"frame":2}}
).then("b:1 -:6",blinks=0,shown=0,actors={"owl":{"frame":3}}).then(
    "select:10",blinks=0,shown=1,actors={"owl":{"frame":2}}
).then("-:12",blinks=0,shown=1).then("start:3 -:58",blinks=1,shown=1,overflow=0)
g.build()`,
  );
});

test("clip overrides are per placement, can hold a nonlooping pose and restore its successor", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
g.sprite("blue","111")
g.sprite("red","222")
p=g.actor("gem",sprite="blue",at=(16,32))
p.animation("idle","blue")
p.animation("flash","blue red",speed=3,loop=False,then="idle")
g.actor("other",sprite="blue",at=(40,32)).animation("idle","blue red",speed=3)
g.controls(a=g.playback(p,clip="flash",frame=0,loop=False),
           b=g.playback(p,loop="default"),phase="input")
g.test("hold","a:3 -:16",sync=True).expect(
    actors={"gem":{"frame":2},"other":{"frame":1}}
).then("b:2 -:5",actors={"gem":{"frame":1}},overflow=0)
g.build()`,
  );
});

test("held animation frames keep their delays, event order and successor clip", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(age=0,began=0,first_gap=0,last_gap=0,hits=0)
g.sprite("wide","111")
g.sprite("shut","222")
owl=g.actor("owl",sprite="wide",at=(56,40))
owl.animation("idle","wide",speed=40)
owl.animation("blink_left","wide shut wide",speed=[7,2,5],loop=False,then="idle",
    events={0:"began=age",1:"first_gap=age-began; ++hits",2:"last_gap=age-began; ++hits"})
g.native("++age;",phase="input")
g.controls(a="HR_CLIP(&actors[0],CLIP_owl_blink_left)",phase="input")
g.test("blink","-:3 a:1 -:6",sync=True).expect(hits=0,actors={"owl":{"clip":2,"frame":1}}).then(
    "-:2",hits=1,first_gap=7,actors={"owl":{"frame":2}}
).then("-:12",hits=2,last_gap=9,actors={"owl":{"clip":1,"frame":1}},overflow=0)
g.build()`,
  );
});
