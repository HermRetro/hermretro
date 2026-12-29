import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test("an empty cursor scene can move, cancel and handle its own action button", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(back=0,clicks=0)
g.pointer(at=(8,32),speed=2,on_cancel="++back")
g.controls(a="++clicks")
g.test("empty","right:5 a:3 -:3 b:4 -:4",sync=True).expect(
    hero={"x":18,"y":32},pointer_focus=0,back=1,clicks=1,overflow=0)
g.build()`,
  );
});

test("cursor focus selects a single live hotspot and does not fire clicks through dialogue", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(clicks=0,secret=0,over=0,left_box=0,backs=0,leaked=0)
g.room("loft",["."*20]*4+["..#X...............Y"]+["."*20]*13)
g.pointer(at=(8,32),speed=2,on_cancel="++backs")
g.hotspot("floor","++clicks",at="X",size=(24,16))
talk=g.dialogue("hint","LIGHT",speed=0,on_close="secret=1")
g.hotspot("lamp",talk,at="X",size=(24,16),priority=4,when="!secret",enter="++over",leave="++left_box")
g.hotspot("book","clicks+=10",at="Y")
g.on("pressed & J_A","++leaked")
g.test("pick","right:8",sync=True).expect(focus="lamp",over=1,hero={"x":24}).then(
    "a:15",dialogue="hint",clicks=0,leaked=0,over=1).then(
    "-:4 a:12",dialogue=0,secret=1,focus="floor",left_box=1,leaked=0,clicks=0).then(
    "-:4 a:20",clicks=1,leaked=0).then("select:3 -:12",focus="book",hero={"x":156}).then(
    "right:16 a:5 -:6 b:4",focus="book",hero={"x":159},clicks=11,backs=1,overflow=0)
g.test("cycle","select:3 -:4",sync=True).expect(focus="lamp").then("select:3 -:8",focus="book").then(
    "left:78 -:5",hero={"x":0},pointer_focus=0,over=2,left_box=2)
g.build()`,
  );
});

test(
  "screen actors keep their pointer targets and offscreen activity does not collect or wake neighbors",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(hits=0,away=0,alert=0,guard=0,collision=1)
g.room("hall",["."*52]*18)
g.pointer(at=(216,48),cycle="start",cancel=None)
g.camera.bounds("hall",x=160,y=0)
badge=g.actor("badge",at=(56,48),pinned=True)
g.hotspot("dial","++hits",actor=badge,leave="++away")
g.actor("watch",at=(8,24),always_awake=True).on("1","alert=1")
g.actor("sleepy",at=(8,40)).on("1","guard=1")
g.native("collision=HR_WORLD_BODY(&actors[1]) || HR_CONTACT_BODY(&actors[1]) || actors[2].persistent;",phase="render")
g.test("dial","-:8",sync=True).expect(focus="dial",camera_x=160,alert=1,guard=0,collision=0).then(
    "a:3 right:14",hits=1,away=1,pointer_focus=0).then(
    "start:4 -:8",focus="dial",hero={"x":220,"y":52},overflow=0)
g.build()`,
    );
  },
);

test("cursor targets follow live actors, disappear when disabled and rewind", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(hits=0,away=0)
g.pointer(at=(16,48),cycle="start",confirm="b",cancel=None)
g.room("loft")
m=g.actor("moth",at=(16,48))
g.hotspot("wing","hr_take(&actors[1]); ++hits",actor=m,leave="++away")
go=g.task("fly",("walk","moth",56,48,10),start=False)
g.controls(a=go,phase="input")
g.rewind(steps=12,every=1)
g.test("flight","-:4",sync=True).expect(focus="wing").then(
    "a:1 -:14",pointer_focus=0,actors={"moth":{"x":56}},away=1).then(
    "start:3 -:4",focus="wing",hero={"x":60,"y":52}).then(
    "b:3 -:4",hits=1,away=2,pointer_focus=0).then(
    "select:8",hits=0,away=1,focus="wing",actors={"moth":{"alive":True}}).then(
    "-:4 b:3 -:4",hits=1,away=2,pointer_focus=0,overflow=0)
g.build()`,
  );
});

test("a held press entering a new room cannot pick twice and normal play regains collisions", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(trips=0,exits=0)
g.room("desk")
g.room("safe")
g.room("hall",["."*20]*5+["...#................"]+["."*20]*12,controller="topdown")
player=g.pointer(at=(16,40),room="desk")
for room in ("safe","hall"): g.spawn(player,room=room,at=(16,40))
g.hotspot("drawer","++trips; hr_go(ROOM_safe,-1,-1)",at=(16,40),room="desk",leave="++exits")
g.hotspot("coin","++trips; hr_go(ROOM_hall,-1,-1)",at=(16,40),room="safe",leave="++exits")
g.test("twice","a:50",sync=True).expect(room="safe",trips=1,exits=1,focus="coin").then(
    "-:4 a:30 right:18",room="hall",pointer_focus=0,trips=2,exits=2,hero={"x":16},overflow=0)
g.build()`,
  );
});
