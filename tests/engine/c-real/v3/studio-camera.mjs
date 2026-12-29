import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { PNG } from "pngjs";
import { starter, modify, add, archive, nativeBuild } from "./native-project.mjs";
import { compose, paths, skip } from "./fixture.mjs";

test("a fractional camera move captures its target once, clips and holds after completion", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(goal=112,complete=0,noise=0)
g.room("ridge",["."*40]*32)
p=g.player(at=(76,68),restart=False)
g.camera.follow(p,runtime=True)
g.camera.bounds("ridge",x=(0,27))
pan=g.task("survey",("focus","goal",88,0.5),("do","++complete"),start=False)
bad=g.task("guard",("require","hr_limit_camera(20,5,1,30)"),("do","complete=9"),start=False)
g.controls(a=pan,b="goal=80",left="hr_task_stop(TASK_survey)",right="hr_track_axes(HR_CAMERA_X,J_LEFT)",start=bad,phase="input")
g.on("pressed & J_UP","hr_shake_axes(10,4,HR_CAMERA_Y);noise=hr_random_state")
g.on("hr_lens.shake_time && camera_x!=27","complete=7",phase="render")
g.rewind(steps=3,every=4)
g.test("tour","a:1 -:7",sync=True).expect(camera_x=4,camera_y=4,camera_task=1).then(
    "b:1 -:58",camera_x=27,camera_y=16,camera_locked=1,camera_task=0,complete=1,tasks={"survey":"done"}
).then("up:1 -:12",camera_x=27,camera_y=16,complete=1,noise=1,hr_random_state=1).then(
    "right:1 -:6",camera_x=27,camera_y=16,camera_locked=0
).then("start:1 -:8",tasks={"guard":"failed"},complete=1)
g.test("interrupt","a:1 -:8",sync=True).expect(camera_task=1).then(
    "left:1 -:2",camera_task=0,camera_locked=0,complete=0,tasks={"survey":"stopped"}
).then("select:2",camera_task=1,tasks={"survey":"running"}).then(
    "-:56",camera_task=0,camera_locked=1,complete=1,overflow=0)
g.build()`,
  );
});

const number = (value) => ({ type: "number", value });
const point = (x, y) => ({ x: number(x), y: number(y), units: "tiles" });

async function wideProject(t, events = []) {
  const project = await starter(t);
  const blank = new PNG({ width: 320, height: 240 });
  blank.data.fill(255);
  await add(project, "assets/backgrounds/blank.png", PNG.sync.write(blank));
  await modify(project, "assets/backgrounds/blank.png.gbsres", (row) =>
    Object.assign(row, { width: 40, height: 30, imageWidth: 320, imageHeight: 240 }),
  );
  let spriteSheetId;
  await modify(project, "project/settings.gbsres", (settings) => {
    spriteSheetId = settings.defaultPlayerSprites.TOPDOWN;
    Object.assign(settings, { startX: 20, startY: 16 });
  });
  await add(project, "project/scenes/start/actors/badge.gbsres", {
    _resourceType: "actor",
    _index: 0,
    id: "badge",
    name: "Badge",
    symbol: "actor_badge",
    spriteSheetId,
    x: 2,
    y: 4,
    direction: "down",
    moveSpeed: 1,
    animSpeed: 15,
    isPinned: true,
    script: [],
    startScript: [],
    updateScript: [],
    hit1Script: [],
    hit2Script: [],
    hit3Script: [],
  });
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    const script = events.map(([key, args], i) => ({ id: "c" + i, command: "EVENT_" + key, args }));
    Object.assign(scene, { width: 40, height: 30, collisions: "004b0+", script });
  });
  return project;
}

async function compareViews(project, build) {
  const { rom, defs } = await nativeBuild(project);
  const addresses = ["_scroll_x", "_scroll_y"].map((key) => defs.get(key));
  assert.ok(addresses.every((value) => value >= 0xc000 && value < 0xdfff));
  const probe = fileURLToPath(new URL("./studio_camera.py", import.meta.url));
  await promisify(execFile)(paths.emulatorPython, ["-B", probe, rom, ...addresses.map(String), build.rom.path], {
    timeout: 30000,
  });
}

test("Studio follows the sprite origin with an asymmetric player box before the first camera event", { skip, timeout: 120000 }, async (t) => {
  const project = await wideProject(t);
  await modify(project, "assets/sprites/marker.png.gbsres", (row) => {
    Object.assign(row, { boundsX: 3, boundsY: -8, boundsWidth: 8, boundsHeight: 16 });
  });
  const { build } = await compose(
    t,
    `from hermretro import StudioProject
g=StudioProject("assets/source.zip").game()
g.test("origin","-:40").expect(camera_x=88,camera_y=64,hero={"x":163,"y":120},overflow=0)
g.build()`,
    await archive(project),
  );
  await compareViews(project, build);
});

test("Studio returns from a pan to the player and follows just the requested axis", { skip, timeout: 120000 }, async (t) => {
  const project = await wideProject(t, [
    ["CAMERA_SET_POSITION", point(5, 3)],
    ["CAMERA_LOCK", { speed: 2, axis: ["x"] }],
    ["AWAIT_INPUT", { input: ["a"] }],
    ["ACTOR_SET_POSITION", { actorId: "player", ...point(24, 10) }],
  ]);
  const { build } = await compose(
    t,
    `from hermretro import StudioProject
g=StudioProject("assets/source.zip").game()
g.test("follow","-:60").expect(camera_x=88,camera_y=64,camera_locked=0).then(
    "a:4 -:48",camera_x=120,camera_y=64,camera_locked=0,overflow=0)
g.build()`,
    await archive(project),
  );
  await compareViews(project, build);
});

test("Studio pans, holds, bounds and one-way follow agree at both stops", { skip, timeout: 120000 }, async (t) => {
  const project = await wideProject(t, [
    ["CAMERA_SET_BOUNDS", { ...point(2, 1), width: number(36), height: number(28) }],
    ["CAMERA_SET_POSITION", point(5, 3)],
    ["CAMERA_MOVE_TO", { ...point(10, 6), speed: 4 }],
    ["CAMERA_SHAKE", { shakeDirection: "vertical", magnitude: number(3), units: "frames", frames: 4 }],
    ["AWAIT_INPUT", { input: ["a"] }],
    ["CAMERA_PROPERTY_SET", { property: "camera_deadzone_x", value: number(2) }],
    ["CAMERA_PROPERTY_SET", { property: "camera_offset_x", value: number(8) }],
    ["CAMERA_SET_LOCK", { axis: ["x"], preventScroll: ["left"] }],
    ["ACTOR_SET_POSITION", { actorId: "player", ...point(25, 12) }],
    ["WAIT", { units: "frames", frames: number(6) }],
    ["ACTOR_SET_POSITION", { actorId: "player", ...point(19, 12) }],
  ]);
  const { build } = await compose(
    t,
    `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
g=p.game()
g.test("follow","-:58").expect(camera_x=80,camera_y=48,camera_locked=1).then(
    "a:4 -:48",camera_x=118,camera_y=64,camera_locked=0,overflow=0)
g.build()`,
    await archive(project),
  );
  await compareViews(project, build);
});
