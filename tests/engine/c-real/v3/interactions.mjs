import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test("pickup and enemy callbacks can call the game's private functions", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(order=0)
g.room("hall",["#@..E.....#"])
g.player(at="@").attack("shot",speed=6)
g.pickup("key",at="@",effect="tally(1)")
g.enemy("bat",at="E",behavior="still").on_defeat("tally(2)")
g.helper(file="score.c")
g.test("clear","-:1 a:15",sync=True).expect(key=1,order=12,overflow=0)
g.build()`,
    { "assets/art/score.c": "static void tally(uint8_t n) { order=order*10+n; }" },
  );
});

test("local choices claim one press in priority order and let guarded misses fall through", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(winner=0,listens=0,unused=0,open_now=0)
g.player(at=(40,32))
g.trigger("sign","note(1)",at=(40,32),button="a")
g.trigger("bell","note(2)",at=(40,32),button="a",priority=2,when="allowed()",once=True)
g.trigger("ear","++listens",at=(40,32),button="a",consume=False)
g.trigger("switcher","open_now=1",at=(40,32),button="b")
g.controls(a="++unused")
g.helper(file="rules.c")
g.test("owners","a:4 -:2",sync=True).expect(winner=1,listens=1,unused=0).then(
    "b:1 -:1 a:4",winner=12,listens=2,unused=0).then("-:2 a:1",winner=121,listens=3).then(
    "right:12 -:1 a:2",winner=121,listens=3,unused=1,overflow=0)
g.build()`,
    {
      "assets/art/rules.c": `static void note(uint8_t value) { winner=10*winner+value; }
static uint8_t allowed(void) { return open_now != 0; }`,
    },
  );
});

test("facing and reach use both live hitboxes in all directions", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(mark=0)
g.player(at=(48,48),speed=1).hitboxes((2,2,4,4))
for dx,dy,points,key in [(12,0,1,'right'),(-12,0,2,'left'),(0,12,3,'down'),(0,-12,4,'up')]:
    g.trigger("post_"+key,f"mark={points}",at=(48+dx,48+dy),button="b",reach=8,facing=True).hitboxes((2,2,4,4))
    g.test(key,"b:1 -:1",sync=True).expect(mark=0).then(key+"+b:1",mark=points,overflow=0)
g.build()`,
  );
});

test("entry and exit edges latch per actor and continuous triggers retain the old behavior", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(entries=0,inside=0,exits=0,top=0)
g.player(at=(8,56))
g.trigger("line","++entries",edge="enter",at=(24,56))
g.trigger("clear","++exits",edge="leave",at=(24,56))
g.trigger("count","++inside",at=(24,56))
g.trigger("first","top=1",priority=4,at=(24,56))
g.trigger("second","top=2",priority=4,at=(24,56))
g.test("through","right:6 -:4",sync=True).expect(entries=1,inside=6,exits=0,top=1).then(
    "right:8",entries=1,inside=11,exits=1).then("left:5 -:4",entries=2,exits=1,top=1,overflow=0)
g.build()`,
  );
});

test("a crossing moves the player into the next trigger immediately and a distant teleport fires leave once", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(jumped=0,arrived=0,left=0)
g.player(at=(8,32),width=8,height=8)
g.trigger("pad","++jumped; hero.x=80",edge="enter",at=(24,32))
g.trigger("bell","++arrived",edge="enter",at=(80,32))
g.trigger("out","++left",edge="leave",at=(80,32))
g.on("pressed & J_A","hero.x=56",phase="before_movement")
g.on("pressed & J_B","hero.y=120",phase="input")
g.test("warp","-:4",sync=True).expect(jumped=0,arrived=0,left=0).then(
    "a:1",jumped=1,arrived=1,left=0,hero={"x":80}
).then("-:3 b:2 -:4",jumped=1,arrived=1,left=1,overflow=0)
g.build()`,
  );
});

test("zones use the first footprint, repeat on a fresh press and enter the next before leaving", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(rings=0,order=0,visits=0)
g.room("dock",["."*40]*18)
g.room("cab")
g.player(at=(16,56),controller="none")
g.spawn("player",room="cab",at=(16,56))
g.zone("plate","++rings",at=(24,56),size=(16,8),button="b",leave="order=order*10+2",room="dock")
g.zone("ride","++visits",at=(0,0),size=(160,144),room="cab")
g.zone("harbor","order=1",at=(32,0),size=(288,144),room="dock")
g.controls(a="hero.x=32",right="hero.x=312",down="hr_go(ROOM_cab,16,56)",up="hr_go(ROOM_dock,32,56)")
g.test("edge","-:6",sync=True).expect(hr_zone=0,rings=0,actor_count=1).then(
    "a:2 -:3",zone="plate",rings=1,order=0).then("b:6",rings=2).then("-:2 b:3",rings=3).then(
    "-:2 right:2",zone="harbor",order=12).then("down:3 -:12",room="cab",zone="ride",visits=1).then(
    "up:3 -:12",room="dock",zone="plate",rings=4,visits=1,overflow=0)
g.build()`,
  );
});

test("a checked revision moves a camera zone and reprioritizes overlapping click targets", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(taps=0,visits=0)
g.room("dock",["."*32]*18)
g.pointer(at=(40,40))
g.zone("old","visits=1",at=(16,0),size=(24,144),camera=True)
g.zone("shop","visits=2",at=(32,0),size=(24,144),camera=True)
g.hotspot("panel","taps=1",at=(32,40),size=(32,16))
g.hotspot("button","taps=2",at=(16,40))
edits={"zone:old":{"at":(160,0)},"hotspot:button":{"at":(38,40),"priority":2}}
impact=g.revise(edits,preview=True)
assert "room:dock" in impact["affected"] and not impact["rooms"]
g=g.revise(edits,revision=impact["revision"])
assert g.review("zone:shop")["overlaps"]==[]
g.test("click","-:6",sync=True).expect(visits=2,zone="shop",focus="button",taps=0).then(
    "a:4 -:4",taps=2,overflow=0)
g.build()`,
  );
});

test("a camera zone uses the viewport even with an idle player and a far edge", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(visited=0,left=0)
g.room("track",["."*48]*18)
g.player(controller="none",at=(16,64))
g.zone("watch","++visited",at=(224,0),size=(16,144),leave="++left",camera=True)
g.camera.bounds("track",x=(0,224))
g.controls(a="hr_limit_camera(64,0,64,0)",b="hr_limit_camera(65,0,65,0)",select="hr_limit_camera(0,0,0,0)")
g.test("edge","-:4 a:2 -:4",sync=True).expect(visited=0,hr_zone=0).then(
    "b:4 -:4",zone="watch",visited=1,hero={"x":16}).then(
    "select:4 -:4",hr_zone=0,left=1,overflow=0)
g.build()`,
  );
});

test("a nearby NPC uses its mapped button and releases dialogue cleanly", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
g.player(at=(16,40))
g.npc("ada","WAIT",button="b",at=(28,40),reach=8,facing=True)
g.test("talk","a:4 -:4").expect(dialogue=0).then("b:4 -:10",dialogue="ada").then(
    "a:4 -:7 left:4 -:2 b:3",dialogue=0,overflow=0)
g.build()`,
  );
});

test("a transparent trigger can still show a conditional pose when activated", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(lit=0)
g.sprite("empty",["........"]*8)
g.sprite("lamp",[".111111."]*8)
g.player(sprite="empty",at=(8,40))
g.trigger("gate","lit=1",at=(32,40),sprite="empty",edge="enter").pose("lamp",when="lit")
g.test("light","-:8",sync=True).expect(lit=0,peak=0).then("right:17",lit=1,peak=1,overflow=0)
g.build()`,
  );
});

test("live enemy and checkpoint roles still collide without scripted touch events", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(lit=0)
g.player(at=(40,40),health=3)
g.actor("statue",at=(40,40))
g.controls(a="actors[1].role=ROLE_CHECKPOINT",b="actors[1].role=ROLE_ENEMY; actors[1].damage=1",phase="input")
g.native("lit=checkpoint==stage && checkpoint_x==40 && checkpoint_y==40;",phase="events")
g.test("roles","-:5",sync=True).expect(lit=0,hero={"health":3}).then(
    "a:2 -:2",lit=1,hero={"health":3}
).then("b:2 -:4",lit=1,hero={"health":2},overflow=0)
g.build()`,
  );
});
