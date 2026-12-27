import test from "node:test";
import { compose, skip } from "./fixture.mjs";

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
