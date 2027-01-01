import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test("reading and erasing a slot never restores the game or changes the active slot", { skip }, async (t) => {
  await compose(t, `from hermretro import Game
g=Game(coins=0,preview=17,ok=0,exists=0)
g.save.enable(slots=2,fields=["coins"])
g.on("pressed & J_A","coins=-300; hr_store(0); coins=11")
g.on("pressed & J_B","coins=987; hr_store(1); coins=22")
g.on("pressed & J_LEFT","ok=hr_peek(0,SAVED_coins,&preview)")
g.on("pressed & J_RIGHT","ok=hr_peek(1,SAVED_coins,&preview)")
g.on("pressed & J_UP","ok=hr_erase(0); exists=hr_exists(0)")
g.on("pressed & J_DOWN","ok=hr_peek(1,192,&preview)")
g.on("pressed & J_SELECT","ok=hr_erase(2)")
g.on("pressed & J_START","ok=hr_restore(1)")
both="a:5 -:50 b:5 -:50 "
erase=both+"up:5 -:40 "
g.route("slots",("left:5 -:20",dict(ok=0,preview=17,save_error=1)),
    (both+"left:5 -:20",dict(ok=1,coins=22,preview=-300,save_slot=1,save_error=0)),
    ("down:5 -:20",dict(ok=0,coins=22,preview=-300,save_error=6)),
    ("select:5 -:20",dict(ok=0,save_error=5,save_slot=1)),
    ("right:5 -:20",dict(ok=1,coins=22,preview=987)),
    ("up:5 -:30",dict(ok=1,save_slot=1,exists=0,coins=22)),
    ("left:5 -:20",dict(ok=0,save_error=1,preview=987)),
    ("start:5 -:30",dict(ok=1,save_slot=1,coins=987)))
g.reboot("absent",erase,after="left:5 -:40",expect=dict(ok=0,save_error=1,preview=17,coins=0))
g.reboot("other",erase,after="right:5 -:40",expect=dict(ok=1,preview=987,coins=0,save_slot=0))
g.build()`);
});

test("erase menu needs confirmation and dismissing it preserves progress", { skip }, async (t) => {
  await compose(t, `from hermretro import Game
g=Game(gold=21,stored=0)
g.save.enable(slots=2,fields=["gold"])
g.save.menu("remove",action="erase",button="b")
g.on("pressed & J_SELECT","hr_store(1)")
g.on("pressed & J_START","stored=hr_exists(1)")
choose="b:5 -:6 down:5 -:6 a:5 -:6 "
g.route("confirm",("select:8 -:48 "+choose,dict(requested_slot=2,dialogue=1)),
    ("b:5 -:6 start:5 -:20",dict(stored=1,dialogue=0)),
    (choose+"a:5 -:30 start:5 -:24",dict(stored=0,dialogue=0,save_ok=1,save_slot=1)))
g.build()`);
});

test("three slots restore independently, reject an absent slot and preserve a large payload", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(coins=0,tail=0,loaded=0)
g.save.enable(slots=3,version=4,fields=["coins"]).blob("journal",760)
g.on("pressed & J_A","coins=27; journal[759]=43; hr_store(2); coins=0; journal[759]=0")
g.on("pressed & J_B","coins=88; hr_store(0); coins=0")
g.on("pressed & J_UP","loaded=hr_restore(2); tail=journal[759]")
g.on("pressed & J_DOWN","loaded=hr_restore(0); tail=journal[759]")
g.on("pressed & J_LEFT","loaded=hr_restore(1)")
g.route("separate", ("a:40 -:50 b:40 -:50",{"coins":0,"save_ok":1}), ("up:60",{"coins":27,"tail":43,"loaded":1}),
    ("left:20",{"loaded":0,"coins":27,"tail":43,"save_slot":2}), ("down:60",{"loaded":1,"coins":88,"tail":0}))
g.build()`,
  );
});

test(
  "a save restores the room, removed pickups, health, abilities, counters and terrain together",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(px=0, hp=0, wall=0, pickup=0)
g.room("west",["#@.*......#"])
g.room("east",["#@........#"])
g.player(at="@",health=4).ability("dash",unlocked=False)
g.pickup("key",at="*")
g.save.enable(fields=["key"])
g.on("pressed & J_A","hero.health=3; abilities|=ABILITY_DASH; hr_put(0,0,0); hr_store(1)")
g.on("pressed & J_B","key=0; abilities=0; hr_reset_world(); hr_go(ROOM_east,-1,-1)")
g.on("pressed & J_SELECT","hr_restore(1)")
g.native("px=hero.x; hp=hero.health; wall=hr_at(0,0); pickup=actors[1].enabled;",phase="events")
g.route("returning", ("right:12 -:20 a:80",{"hp":3,"key":1,"wall":0,"save_ok":1,"pickup":0}),
    ("b:60",{"stage":1,"key":0,"wall":1,"abilities":0}),
    ("select:100",{"stage":0,"hp":3,"key":1,"abilities":1,"wall":0,"pickup":0,"overflow":0}))
g.build()`,
    );
  },
);
