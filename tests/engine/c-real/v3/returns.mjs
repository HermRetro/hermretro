import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test("nested returns preserve direction and position across a power cycle", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(depth=0,discarded=0)
g.use("world",stack=2)
g.room("town")
g.room("shop")
g.room("cellar")
hero=g.player(at=(40,32),room="town",restart=False)
g.spawn(hero,room="shop",at=(8,16))
g.spawn(hero,room="cellar",at=(64,32))
g.on("pressed & J_A","hr_push(stage==0?ROOM_shop:ROOM_cellar,-1,-1)")
g.on("pressed & J_B","hr_pop()")
g.on("pressed & J_SELECT","hr_pop_all()")
g.on("pressed & J_START","hr_store(0)")
g.on("pressed & J_DOWN","discarded=hr_drop_return()")
g.on("pressed & J_UP","hr_clear_returns()")
g.native("depth=hr_progress.depth;",phase="render")
g.save.enable(slots=1,autoload=True)
first="left:4 -:8 a:4 -:32 "
nested=first+"right:4 -:6 a:4 -:32 "
g.test("back",nested,sync=True).expect(room="cellar",depth=2).then(
    "b:5 -:32",room="shop",depth=1,hero={"x":16,"y":16},facing=1).then(
    "b:5 -:32",room="town",hero={"x":32,"y":32},facing=2,depth=0,overflow=0)
g.test("bounded",nested+"a:4 -:12").expect(room="cellar",depth=2,overflow=8)
g.test("clear",nested+"up:5 -:16").expect(room="cellar",depth=0,overflow=0).then(
    "select:5 -:32",room="cellar",depth=0,overflow=8)
g.test("discard",nested+"down:5 -:20").expect(room="cellar",depth=1,discarded=1).then(
    "b:4 -:36",room="town",depth=0,facing=2,hero={"x":32})
g.reboot("oldest",nested+"start:5 -:90",after="-:60 select:4 -:50",
    expect=dict(stage=0,depth=0,facing=2,save_ok=1,overflow=0))
g.build()`,
  );
});

test("a return to the original doorway requires leaving before the next entry", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(depth=0)
g.room("town",["@..D......"])
g.room("inn",["@..B......"])
hero=g.player(at="@",room="town")
g.spawn(hero,at="@",room="inn")
g.door("visit",room="town",at="D",to="inn",push=True)
g.door("leave",room="inn",at="B",to="return",pop_all=True)
g.native("depth=hr_progress.depth;",phase="render")
g.test("again","right:10 -:40",sync=True).expect(room="inn",depth=1).then(
    "right:10 -:64",room="town",depth=0,overflow=0).then(
    "left:6 -:4 right:8 -:40",room="inn",depth=1,overflow=0)
g.build()`,
  );
});

test("empty and conflicting return requests preserve the room, history and terrain", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(depth=0,wall=0,removed=9)
g.room("first",["#..."])
g.room("last")
g.on("pressed & J_A","hr_put(0,0,0); hr_push(ROOM_last,0,0); hr_pop_all()")
g.on("pressed & J_B","hr_clear_returns(); removed=hr_drop_return(); hr_go(ROOM_first,-1,-1)")
g.native("depth=hr_progress.depth; wall=hr_at(0,0);",phase="render")
g.test("arrival","a:4 -:40").expect(stage=1,depth=1,overflow=8).then(
    "b:4 -:40",stage=0,depth=0,wall=0,removed=0)
g.build()`,
  );
});

test("preflight a destination across four regions without losing the active map or its edits", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(ok=0,other=0,inside=0,mine=0,invalid=0)
home=g.room("home",["."*20,".#"+"."*18]+["."*20]*16)
loft=g.room("loft",["."*42]*16+["."*16+"#"+"."*25]+["."*42]*19)
entry=g.world.clear(loft,"120","120",16,16)
edge=g.world.clear("loft",119,119,9,9)
first=g.world.clear(home,8,8,1,1)
outside=g.world.clear(loft,335,287,2,1)
g.controls(a="hr_go(ROOM_loft,-1,-1)", b="ok=hr_put(128,128,0)",select="hr_go(ROOM_home,-1,-1)")
g.native(f"""
other={entry};
inside={edge};
invalid={outside} || hr_room_clear(255,0,0,8,8) || hr_room_clear(0,-1,0,1,1);
mine=!{first} && (stage!=ROOM_home || (hr_at(8,8)&MAT_SOLID)!=0);
""",phase="events")
g.test("view","-:10").expect(stage=0,other=0,inside=1,mine=1,invalid=0).then(
    "a:3 -:20",stage=1,other=0,inside=1,mine=1,invalid=0
).then("b:3 -:8",ok=1,other=1,mine=1).then(
    "select:3 -:20",stage=0,other=1,mine=1,invalid=0,overflow=0)
g.build()`,
  );
});
