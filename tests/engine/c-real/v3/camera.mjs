import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test("ten 16x16 actors fit a single-speed frame without dropping sprites", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(target="dmg",sprite_height=16)
g.room("stage",["."*20]*18)
g.sprite("walker",["1"*16]*16)
g.player(at=(16,8),sprite="walker")
for i in range(1,10):
    g.actor(f"extra{i}",at=(16+72*(i%2),8+24*(i//2)),sprite="walker")
g.test("crowd","-:128",sync=True).expect(peak=20,dropped=0,overflow=0,late=0)
g.build()`,
  );
});

test("camera edges freeze distant actors and preserve the player and always-awake actors", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(mask=0,waited=0)
g.room("ridge",["."*60]*48)
g.player(at=(8,8))
g.camera.bounds("ridge",x=128,y=128)
for i,x in enumerate([63,64,351,352]):
    g.actor(f"column{i}",at=(x,128))
for i,y in enumerate([63,64,335,336]):
    g.actor(f"row{i}",at=(128,y))
g.actor("clock",at=(24,8),always_awake=True)
g.controls(a=g.camera.limit(0,0,0,0))
g.native("""
mask=0;
for (uint8_t i=0;i<actor_count;++i) if (actors[i].awake) mask |= 1u << i;
if (pressed & J_B) actors[1].cooldown=12;
waited=actors[1].cooldown;
""",phase="after_collision")
def awake(*slots):
    return sum(1<<slot for slot in slots)
g.test("edge","-:4 b:1 -:2",sync=True).expect(
    camera_x=128,camera_y=128,mask=awake(0,2,3,6,7,9),waited=12
).then("a:1 -:16",camera_x=0,camera_y=0,mask=awake(0,1,2,5,6,9),waited=0,overflow=0)
g.build()`,
  );
});

test("live camera actions use field values and reset to the authored room bounds", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(stop_x=52)
g.room("tower",["."*40]*24)
g.player(at=(76,68))
g.camera.bounds("tower",x=(8,110))
g.controls(a=g.camera.limit("stop_x",20,"stop_x",20),b=g.camera.window(16,8,192,160),
           select=g.camera.reset_bounds())
g.test("arena","-:3",sync=True).expect(camera_x=8,camera_y=0).then(
    "a:3 -:3",camera_x=52,camera_y=20).then("b:3 -:3",camera_x=16,camera_y=8).then(
    "right:40 -:4",camera_x=48,hero={"x":156}
).then("select:2 -:3",camera_x=80,camera_y=0).then("left:50 -:2",camera_x=8,overflow=0)
g.build()`,
  );
});

test("a native task can restrict the camera without a dummy room declaration", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
g.room("pier",["."*32]*18)
g.player(at=(76,72))
g.task("lock",("require","hr_limit_camera(32,0,32,0)"),("wait",12),("do","hr_reset_camera_bounds()"))
g.test("scene","-:6",sync=True).expect(camera_x=32,tasks={"lock":"running"}).then(
    "-:24",camera_x=0,tasks={"lock":"done"},overflow=0)
g.build()`,
  );
});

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

test("a camera anchor survives hitbox changes and unconfigured rooms follow the body", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(accepted=0)
hall=g.room("hall",["."*36]*32)
g.room("steps",["."*36]*32)
p=g.player(room="hall",at=(144,112),width=8,height=16)
g.spawn(p,room="steps",at=(144,112))
g.camera.anchor(hall,10,-2)
g.controls(a="accepted="+g.resize(p,6,8,offset=(2,8),room="hall"),b="hr_push(ROOM_steps,144,112)")
g.test("duck","-:10",sync=True).expect(camera_x=74,camera_y=38).then(
    "a:2 -:6",accepted=1,camera_x=74,camera_y=38,hero={"x":146,"y":120}
).then("b:2 -:20",stage=1,camera_x=68,camera_y=48,overflow=0)
g.build()`,
  );
});
