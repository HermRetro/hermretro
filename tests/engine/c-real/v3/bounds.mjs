import assert from "node:assert/strict";
import test from "node:test";
import { PNG } from "pngjs";
import { compose, skip } from "./fixture.mjs";

test("a crouch leaves the image anchored and cannot expand into a ceiling", { skip }, async (t) => {
  const { images } = await compose(
    t,
    `from hermretro import Game
g=Game(ok=0)
g.sprite("glow",["11111111"]*16,colors="000000 ffffff")
g.room("crawl",["."*20]*4+["......#............."]+["."*20]*13)
p=g.player(at=(32,32),sprite="glow",speed=2,restart=False)
g.controls(a="ok="+g.resize(p,8,8,offset=(0,8)),b="ok="+g.resize(p,8,16),phase="input")
g.test("clear","-:5",screen=[0,1]).expect(
   hero={"x":32,"y":32,"h":16}
).then("a:3 -:6 a:3 -:7",ok=1,hero={"x":32,"y":40,"h":8}).then(
   "right:8 -:8 b:3 -:6",ok=0,hero={"x":48,"y":40,"h":8}
).then("right:8 -:8 b:3 -:8",ok=1,hero={"x":64,"y":32,"h":16},overflow=0)
g.build()`,
  );
  const [standing, ducking] = images.map((b) => PNG.sync.read(b));
  assert.ok(standing.data[4 * (160 * 32 + 32)] > 200);
  assert.deepEqual(standing.data, ducking.data);
});

test("a resized player returns to the same anchor after a room visit or battery resume", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(ok=0)
g.room("dock")
g.room("loft")
p=g.player(at=(40,40),width=12,height=12,room="dock",restart=False)
g.spawn(p,room="loft",at=(8,8))
g.on("stage==0 && (pressed & J_A)","ok="+g.resize(p,6,8,offset=(3,4),room="dock"))
g.on("pressed & J_B","hr_push(ROOM_loft,-1,-1)")
g.on("pressed & J_SELECT","hr_pop()")
g.on("pressed & J_START","hr_store(0)")
g.save.enable(slots=1,autoload=True)
g.test("visit","a:5 -:8").expect(room="dock",hero={"x":43,"y":44,"h":8},ok=1).then(
    "b:3 -:36",room="loft",hero={"x":8,"y":8}
).then("select:5 -:40",room="dock",hero={"x":40,"y":40,"w":12},overflow=0)
g.reboot("dockSave","a:5 -:12 start:4 -:90",after="-:60",
    expect=dict(room="dock",hero={"x":40,"y":40,"w":12},save_ok=1,overflow=0))
g.build()`,
  );
});
