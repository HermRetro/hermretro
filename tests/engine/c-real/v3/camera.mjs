import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test("room bounds constrain smooth follow, scripted jumps and shake without moving the avatar", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(outside=0,accepted=0,rejected=0)
g.room("hill",["."*50]*36)
g.room("shed",["."*24]*20)
p=g.player(at=(120,88),speed=4)
g.spawn(p,room="shed",at=(128,64))
g.camera.follow(smooth=2).bounds("hill",x=(32,80),y=24).bounds("shed",x=16,y=0)
g.controls(a="hr_frame_camera(240,200);hr_shake(20,12)",
  b="accepted=hr_limit_camera(55,24,55,24);rejected=!hr_limit_camera(56,0,28,60)",
  select="hr_go(ROOM_shed,-1,-1)")
g.on("stage==ROOM_hill && (camera_x<32 || camera_x>80 || camera_y!=24)","outside=1",phase="camera")
g.test("focus","-:5 left:20 -:4",sync=True).expect(camera_x=32,camera_y=24,hero={"x":40},outside=0).then(
    "a:1 -:25",camera_x=80,camera_y=24,outside=0).then(
    "b:2",camera_x=55,accepted=1,rejected=1,outside=0).then(
    "select:1 -:14",room="shed",camera_x=16,camera_y=0,hero={"x":128},overflow=0)
g.build()`,
  );
});

test("a scrolling barrier moves only with the base camera and can be released", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
hill=g.room("hill",["."*40]*18)
g.player(at=(76,56))
g.camera.bounds(hill,advance="right")
g.controls(b="hr_reset_camera_bounds()")
g.test("climb","right:24",sync=True).expect(camera_x=48).then(
    "-:1 left:20 -:2",camera_x=48,hero={"x":84}).then("b:1 -:2",camera_x=8,hero={"x":84},overflow=0)
g.build()`,
  );
});

for (const [direction, start, end] of [
  ["right", 24, 64],
  ["left", 168, 16],
]) {
  test(`a ${direction} shooter stops at the authored boundary without leaving the viewport`, { skip }, async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(rejected=0)
g.room("cloud",["."*50]*18)
g.shooter(direction="${direction}",at=(${start},48),fire=False,scroll=3)
g.camera.bounds("cloud",x=(16,64))
g.controls(b="rejected=!hr_limit_camera(208,0,220,0)")
g.test("ship","-:24 b:1",sync=True).expect(camera_x=${end},scroll_x=${end},scroll_end=1,rejected=1,overflow=0)
g.build()`,
    );
  });
}
