import test from "node:test";
import { compose, skip } from "./fixture.mjs";

for (const [direction, at, perp, expect] of [
  ["right", "16,48", "down", "camera_x=32,hero={'x':48,'y':58},facing=1"],
  ["left", "168,48", "up", "camera_x=0,hero={'x':136,'y':38},facing=2"],
  ["down", "48,16", "right", "camera_y=32,hero={'x':58,'y':48},facing=8"],
  ["up", "48,152", "left", "camera_y=0,hero={'x':38,'y':120},facing=4"],
])
  test(`a ${direction} rail keeps screen placement and aim across the final scroll step`, { skip }, async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game()
g.room("air",["."*24]*22)
g.shooter(direction="${direction}",at=(${at}),movement="rail",fire=False,scroll=3,every=2)
g.camera.follow(smooth=3,dead_x=16,dead_y=16)
g.test("limit","${direction}:12 ${perp}:5 -:42",sync=True).expect(${expect},scroll_end=1,scroll_wall=0,overflow=0)
g.build()`,
    );
  });

test("scrolling never pushes a ship through a wall, and a paused camera can resume around it", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
g.room("valley",["."*32]*6+["......#"+"."*25]+["."*32]*11)
g.shooter(at=(8,48),fire=False)
g.controls(b="scroll_paused=!scroll_paused")
g.test("blocked","-:72",sync=True).expect(hero={"x":40,"health":3},scroll_x=40,camera_x=40,scroll_end=0).then(
    "b:2 down:8 -:20",hero={"x":40,"y":64},camera_x=40,scroll_paused=1).then(
    "b:4 -:90",hero={"x":96,"y":64},scroll_end=1,camera_x=96,overflow=0)
g.build()`,
  );
});

test("wall damage uses actor recovery, while free movement and shots can aim together", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
g.room("bay",["."*20]*6+["....#"+"."*15]+["."*20]*11)
g.shooter(at=(8,48),scroll=0,aim="move",walls="hurt",damage=2,fire={"speed":4}).recovery(60,knockback=0)
g.enemy("eye",at=(24,16),behavior="still").drop("hits")
g.test("strike","right:18",sync=True).expect(hero={"x":24,"health":1},scroll_wall=2,lost=0).then(
    "up:1 a:10 -:6",hits=1,hero={"x":24,"y":46},facing=4,lost=0,overflow=0)
g.build()`,
  );
});

test("pass-through flight ignores terrain and preserves hits on enemies", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
g.room("trench",["."*20]*6+["....#"+"."*15]+["."*20]*11)
g.shooter(at=(8,48),walls="pass",fire=False)
g.enemy("orb",at=(64,48),behavior="still")
g.test("pass","right:19",sync=True).expect(hero={"x":46,"health":3}).then(
    "right:10",hero={"health":2},scroll_wall=0,overflow=0)
g.build()`,
  );
});
