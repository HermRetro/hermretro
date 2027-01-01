import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test("room buffers overlap between rooms, clear before entry and stay live until leave", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(target="compatible",readback=0,departed=0,clean=0)
dock=g.room("dock")
loft=g.room("loft")
assert dock.buffer("lamp",1)=="BUF_lamp"
dock.buffer("tide",2000,"i16")
loft.buffer("stars",4001)
g.native("""
if (stage==ROOM_dock) {
    clean = !BUF_lamp[0] && !BUF_tide[1999];
    BUF_lamp[0]=11;
    BUF_tide[1999]=-543;
} else {
    clean = !BUF_stars[0] && !BUF_stars[4000];
    BUF_stars[0]=17;
    BUF_stars[4000]=4;
}
""",phase="enter")
g.native("""
readback = stage==ROOM_dock ? BUF_lamp[0]+BUF_tide[1999] : BUF_stars[0]+BUF_stars[4000];
""")
g.native("departed=stage==ROOM_dock ? BUF_tide[1999] : BUF_stars[4000];",phase="leave")
g.controls(a="hr_go(1-stage, -1, -1)",b="hr_go(stage, -1, -1)")
g.route("travel",("-:6",{"stage":0,"readback":-532,"clean":1}),
    ("a:4 -:12",{"stage":1,"departed":-543,"clean":1,"readback":21}),
    ("b:4 -:12",{"stage":1,"departed":4,"clean":1,"readback":21}),
    ("a:4 -:12",{"stage":0,"departed":4,"clean":1,"readback":-532,"overflow":0}))
g.build()`,
  );
});

test("rewinding restores temporary bytes and loading a save starts them fresh", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(observed=0,credit=0)
g.room("desk").buffer("work",4,"u16")
g.rewind(steps=10,every=1)
g.save.enable()
g.controls(a="++credit; BUF_work[3]+=300",b="hr_store(0)",down="hr_restore(0)")
g.native("observed=BUF_work[3];",phase="events")
g.route("back",("a:3 -:4",{"observed":300,"credit":1}),
    ("a:2 -:1 select:5 -:2",{"observed":300,"credit":1}),
    ("b:12 -:6 a:4 -:4",{"observed":600,"credit":2}),
    ("down:16 -:10",{"observed":0,"credit":1,"save_ok":1}))
g.build()`,
  );
});
