import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test("turn history wraps, ignores failed moves, and drops stale branches and saves", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(lamps=-4,turns=0,cursor=0)
mark=g.undo("lamps","turns",steps=2)
g.controls("!undone",a=("turns<3",f"{mark}; lamps+=2; ++turns"),right="++cursor")
g.save.enable(slots=1)
g.controls(start="hr_store(0)",select="hr_restore(0)")
g.test("ring","a:2 -:2 a:2 -:2 a:2 -:2 a:2 -:2 right:4 -:60",sync=True).expect(
    lamps=2,turns=3,undo_depth=2,cursor=1).then("b:15 -:4",lamps=0,turns=2,undo_depth=1,cursor=1).then(
    "b:3 -:3 b:3 -:2",lamps=-2,turns=1,undo_depth=0).then(
    "a:2 -:3 b+a:1",lamps=-2,turns=1,undo_depth=0,undone=1,overflow=0)
g.test("load","a:3 -:3 start:3 -:40 a:4 -:4").expect(turns=2,undo_depth=2).then(
    "select:4 -:40 b:4",turns=1,undo_depth=0,save_ok=1)
g.build()`,
  );
});

test("a crate, switch and timed logic operate one patch after movement", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(px=0,box=0,blocked=0)
g.room("lab",["############","#@.Bp..X...#","############"])
g.player(at="@",controller="grid").ability("push")
g.crate(at="B")
g.puzzle.plate("pad",at="p",roles="crate")
g.puzzle.switch("lever",at=(3,1),reach=4)
g.puzzle.connect("both","pad","lever",delay=3,hold=6)
g.puzzle.gate("shutter","both",at="X")
g.native("px=hero.x; box=actors[1].x; blocked=hr_at(56,8)&MAT_SOLID;",phase="events")
g.route("link",("right:8 -:8",{"px":24,"pad":1,"box":32,"blocked":1}),("a:6 -:8",{"lever":1,"both":1,"shutter":1,"blocked":0}),("a:2 -:1",{"both":1,"lever":0}),("-:15",{"blocked":1,"shutter":0,"pad":1,"overflow":0}))
g.build()`,
  );
});

test("an occupied puzzle gate waits for clearance, including across partial field saves", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(px=0,blocked=0)
g.room("lock",["#@..X....#"])
g.player(at="@",controller="grid",restart=False)
g.puzzle.signal("power","held & J_B")
g.puzzle.gate("shutter","power",at="X")
g.native("px=hero.x; blocked=hr_at(32,0)&MAT_SOLID;",phase="events")
g.save.enable(fields=["px"])
g.on("pressed & J_START","hr_store(0)")
g.on("pressed & J_SELECT","hr_restore(0)")
g.route("safe",("right+b:12 -:6",{"px":32,"shutter":1,"blocked":0,"puzzle_waiting":1}), ("start:90",{"save_ok":1}), ("right:8 -:8",{"px":48,"shutter":0,"blocked":1,"puzzle_waiting":0}), ("select:90",{"px":32,"blocked":0,"shutter":1,"puzzle_waiting":1}),("left:8 -:8",{"px":16,"blocked":1,"shutter":0,"puzzle_waiting":0,"overflow":0}))
g.build()`,
  );
});

test("grid undo remembers pushes across walking, idle, a full buffer and interrupted motion", { skip }, async (t) => {
  await compose(t, `from hermretro import Game
g=Game(moves=0,taken=0,undos=0)
g.room("mill",["."*20]*18)
g.player(at=(16,32),width=16,height=16,controller="grid",grid=16).ability("push")
g.crate("bin",at=(32,32),width=16,height=16)
g.puzzle.plate("pad",at=(11,5),roles="crate")
g.puzzle.gate("shutter","pad",at=(14,4),size=(2,2))
g.puzzle.undo(steps=2,fields=["taken","moves"])
g.on("push_started","++moves")
g.on("push_undone","++undos")
g.on("pressed & J_A","taken=1")
g.test("moving","right:4 b:8 -:8").expect(hero={"x":16},actors={"bin":{"x":32}},push_depth=0,moves=0,undos=1)
g.test("walk","right:20 -:12").expect(shutter=1,push_depth=2,moves=3).then(
    "down:4 -:12 left:4 -:160 a:6 -:4",taken=1,hero={"x":48,"y":48},shutter=1).then(
    "b+right:12 -:6",hero={"x":48,"y":32},actors={"bin":{"x":64}},shutter=0,push_depth=1,moves=2,undos=1,taken=0).then(
    "b:5 -:8 b:5 -:8",hero={"x":32},actors={"bin":{"x":48}},push_depth=0,moves=1,undos=2).then(
    "right:4 -:8",moves=2,push_depth=1).then("start:6 -:8",push_depth=0,moves=0,undos=0,overflow=0)
g.build()`);
});

test("blocked attempts and room changes never invent a push", { skip }, async (t) => {
  await compose(t, `from hermretro import Game
g=Game()
g.room("shed",[".@C.#..."])
g.room("store",[".@C....."])
g.player(at="@",controller="grid").ability("push")
g.crate(at="C")
g.puzzle.undo(button="select")
g.on("pressed & J_B", "hr_go(ROOM_store,-1,-1)")
g.test("stall","right:30 -:5").expect(hero={"x":16},push_depth=1).then(
    "b:5 -:8 select:5 -:8",room="store",hero={"x":8},push_depth=0,overflow=0)
g.build()`);
});

test("rewinding a push discards its future and loading a game resets push history", { skip }, async (t) => {
  await compose(t, `from hermretro import Game
g=Game(moves=0)
g.room("boxroom",[".@C........"])
g.player(at="@",controller="grid",restart=False).ability("push")
g.crate(at="C")
g.puzzle.undo(steps=2,fields=["moves"])
g.on("push_started","++moves")
g.rewind(steps=8,every=2,button="select")
g.save.enable(slots=1)
g.on("pressed & J_START","hr_store(0)")
g.on("pressed & J_A","hr_restore(0)")
g.test("future","-:14 right:3 -:4").expect(moves=1,push_depth=1).then(
    "select:10 -:4 b:4 -:6",hero={"x":8},push_depth=0,moves=0,overflow=0)
g.test("storage","start:8 -:90 right:3 -:12").expect(push_depth=1,moves=1).then(
    "a:8 -:90",push_depth=0,overflow=0)
g.build()`);
});

test("a gate and a moving machine leave the player's progression points intact", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(states=4)
g.room("workshop",["..X................."]+["."*20]*17)
g.player()
g.puzzle.signal("power","held & J_B")
g.puzzle.gate("shutter","power",at="X")
mill=g.machine("mill",["###","###"],at=(8,3))
mill.variant("open",["###","#.#"])
g.on("pressed & J_A",mill.show("open"))
g.progress.levels([10,30])
g.on("pressed & J_A","xp+=10")
g.test("change","a+b:8").expect(level=2,points=1,states=4,shutter=1,machine_refused=0).then(
    "-:8",shutter=0,level=2,points=1,states=4)
g.build()`,
  );
});
