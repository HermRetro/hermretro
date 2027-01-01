import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import test from "node:test";
import { promisify } from "node:util";
import { PNG } from "pngjs";
import { compose, paths, skip } from "./fixture.mjs";

const scene = `from hermretro import Game
g=Game()
g.room("dock", ["#@..*.....D.......#"])
g.player(at="@",health=4).hitboxes((1,1,6,6))
g.pickup("charge",at="*",effect="inventory")
g.door("gate",at="D",requires={"charge":1})
g.test("take","right:36 -:12",screen=True).expect(room="dock",inventory={"charge":1},actors={"charge":{"alive":False}})
`;

test("debug views explain paused RAM, hardware sprites and map cells without altering the ROM", { skip }, async (t) => {
  const extra = 'g.debug("take",actors=["player","charge","gate"],tiles=[(3,1),(32,4)],read=["charge"])\n';
  const { call, root, write, build, images } = await compose(t, scene + extra + "g.build()");
  const { debug, frame, screens } = build.routeChecks.results.find((r) => r.name === "take");
  assert.equal(debug.frame, frame);
  assert.deepEqual(debug.camera, { x: 0, y: 0, stage: 0, width: 152, height: 8 });
  assert.equal(debug.performance.visible, 2);
  assert.equal(debug.performance.linePeak, 2);
  assert.equal(debug.performance.overflow, 0);
  assert.deepEqual(
    debug.tiles.map(({ palette, material }) => [palette, material]),
    [
      [0, 1],
      [0, 0],
    ],
  );
  assert.deepEqual(debug.actors[1], { slot: 1, name: "charge", enabled: 0 });
  assert.deepEqual(debug.variables, { charge: 1 });
  assert.deepEqual(debug.actors[0].boxes, [[1, 1, 6, 6]]);
  assert.equal(images.length, 2);
  const overlay = PNG.sync.read(images[debug.image - 1]);
  const raw = PNG.sync.read(images[screens[0].image - 1]);
  const pixel = (img, x, y) => img.data.readUInt32BE(4 * (img.width * y + x));
  assert.equal(pixel(overlay, 0, 1), 0x709ef7ff);
  const x = debug.actors[0].x + 1;
  assert.equal(pixel(overlay, x, 1), 0x4bfff7ff);
  assert.notEqual(pixel(raw, x, 1), 0x4bfff7ff);

  const rebuild = async (code) => {
    await write("assets/art/make.py", code + "g.build()");
    await promisify(execFile)(paths.emulatorPython, ["-B", "assets/art/make.py"], { cwd: root, timeout: 30000 });
    return call("rom_build");
  };
  const clean = await rebuild(scene);
  assert.equal(clean.rom.sha256, build.rom.sha256);
  assert.equal(clean.incremental.compiled, 0);
  assert.equal(clean.routeChecks.results.find((r) => r.name === "take").debug, undefined);
  const failure = await rebuild(
    scene.replace('"charge":1},actors', '"charge":2},actors') +
      extra.replace('read=["charge"]', 'read=["nonexistent"]'),
  );
  const row = failure.routeChecks.results.find((r) => r.name === "take");
  assert.equal(row.status, "failed");
  assert.equal(row.expected.charge, 2);
  assert.equal(row.debug.status, "error");
  assert.match(row.debug.problem, /nonexistent/);
});

test(
  "camera smoothing, shake and locks respect small rooms and leave gameplay randomness alone",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(bad=0, anchor=0, pick=0)
g.room("pan",["."*45])
g.player(at=(8,0),restart=False)
g.camera.follow(smooth=4,dead_x=4)
g.native("hr_seed(17); pick=hr_random(255); hr_seed(17);",phase="enter")
g.on("pressed & J_A","hr_follow(180, 50)")
g.on("pressed & J_B","hr_shake(12, 12)")
g.on("pressed & J_SELECT","anchor = hr_random(255) == pick; hr_frame_camera(345,0)")
g.on("pressed & J_START","hr_track()")
g.on("camera_x < 0 || camera_x > 200 || camera_y != 0", "bad=1",phase="camera")
g.route("pan",("-:12",{"camera_x":0}),("a:4 -:40",{"camera_locked":1,"hr_display_x":96}),
 ("b:4 -:24",{"hr_display_x":96,"bad":0}),("select:6 -:12",{"hr_display_x":200,"anchor":1}),
 ("start:4 -:44",{"camera_locked":0,"hr_display_x":0,"hr_display_y":0,"bad":0,"anchor":1}))
g.build()`,
    );
  },
);

test("a fitted contact box matches the debug view and ignores invisible corners", { skip }, async (t) => {
  const { build } = await compose(
    t,
    `from hermretro import Game
g=Game()
g.sprite("kite",["........"]+[".333333."]*6+["........"])
g.sprite("roll",["..33333."]*8)
p=g.player(at=(24,32),sprite="kite",speed=1)
p.animation("idle","kite roll",speed=3)
p.fit_hitbox(inset=1)
g.enemy("stone",at=(32,32),behavior="still")
g.check("margin","right:3 -:6",lost=0)
g.debug("margin",actors=["player"])
g.check("hit","right:4 -:4",lost=1)
g.build()`,
  );
  const { debug } = build.routeChecks.results.find((r) => r.name === "margin");
  assert.deepEqual(debug.actors[0].boxes, [[3, 2, 2, 4]]);
});

test("two route frames match separate replays and a failure replaces an unreachable frame", { skip }, async (t) => {
  const source = `from hermretro import Game
g=Game()
g.player(at=(16,56))
g.test("walk","-:8",screen=[0,2]).expect(overflow=0).then("right:20",overflow=0).then("-:8",overflow=0)
g.check("before","-:8",overflow=0,screen=True)
g.check("after","-:8 right:20 -:8",overflow=0,screen=True)
g.build()`;
  const { root, build, write, call, images } = await compose(t, source);
  const results = Object.fromEntries(build.routeChecks.results.map((r) => [r.name, r]));
  const frames = results.walk.screens;
  const bytes = ({ image }) => images[image - 1];
  assert.equal(images.length, 4);
  assert.deepEqual(
    frames.map((f) => f.step),
    [0, 2],
  );
  assert.equal(frames[1].frame - frames[0].frame, 28);
  assert.notDeepEqual(bytes(frames[0]), bytes(frames[1]));
  assert.deepEqual(bytes(frames[0]), bytes(results.before.screens[0]));
  assert.deepEqual(bytes(frames[1]), bytes(results.after.screens[0]));

  await write("assets/art/make.py", source.replace('"right:20",overflow=0', '"right:20",overflow=1'));
  await promisify(execFile)(paths.emulatorPython, ["-B", "assets/art/make.py"], { cwd: root, timeout: 30000 });
  const changed = await call("rom_build");
  const failed = changed.routeChecks.results.find((r) => r.name === "walk");
  assert.equal(changed.rom.sha256, build.rom.sha256);
  assert.equal(failed.status, "failed");
  assert.deepEqual(
    failed.screens.map((f) => f.step),
    [0, 1],
  );
  assert.equal(failed.screens[1].frame, failed.frame);
  assert.deepEqual(failed.lastPassed, { step: 0, frame: failed.screens[0].frame, value: 0 });
  assert.equal(failed.input, "right:20");
  assert.match(failed.hint, /sprite pressure/);
});

test("tick checks capture two named stops and return the last good stop beside a failure", { skip }, async (t) => {
  const source = `from hermretro import Game
g=Game()
g.player(at=(16,56))
g.test("path","-:4",sync=True,screen=[0,3]).expect(hero={"x":16}).then(
    "right:7 -:6",hero={"x":30}).then("right:5 -:8",hero={"x":40}).then("-:12",overflow=0)
g.check("earlier","-:4 right:7 -:6",sync=True,screen=True,hero={"x":30})
g.check("later","-:4 right:7 -:6 right:5 -:8",sync=True,screen=True,hero={"x":40})
g.build()`;
  const { root, build, write, attempt, images } = await compose(t, source);
  const checks = Object.fromEntries(build.routeChecks.results.map((r) => [r.name, r]));
  assert.deepEqual(
    checks.path.screens.map((s) => [s.step, s.ticks]),
    [
      [0, 4],
      [3, 42],
    ],
  );
  const screen = (name) => images[checks[name].screens[0].image - 1];
  assert.notDeepEqual(screen("earlier"), screen("later"));
  await write("assets/art/make.py", source.replace('"right:5 -:8",hero={"x":40}', '"right:5 -:8",hero={"x":41}'));
  await promisify(execFile)(paths.emulatorPython, ["-B", "assets/art/make.py"], { cwd: root, timeout: 30000 });
  const changed = await attempt("rom_build");
  const second = changed.structuredContent;
  assert.equal(second.rom.sha256, build.rom.sha256);
  assert.equal(second.verification, "failed");
  const miss = second.routeChecks.results.find((r) => r.name === "path");
  assert.equal(miss.input, "right:5 -:8");
  assert.equal(miss.step, 2);
  assert.deepEqual(miss.lastPassed, { step: 1, ticks: 17, frame: checks.earlier.frame, value: 30 });
  assert.match(miss.hint, /collision box/);
  const shots = changed.content.filter(({ type }) => type === "image").map(({ data }) => Buffer.from(data, "base64"));
  assert.deepEqual(
    miss.screens.map((s) => s.ticks),
    [17, 30],
  );
  assert.deepEqual(
    miss.screens.map((s) => shots[s.image - 1]),
    [screen("earlier"), screen("later")],
  );
});

test("debug views distinguish identical artwork, later-room changes and edited collision", { skip }, async (t) => {
  const { build } = await compose(
    t,
    `from hermretro import Game
g=Game()
g.room("intro")
g.terrain("T",["1"*8]*8,"hurt")
c=g.canvas(160,144).rect(0,0,160,144,1)
g.background("tunnel",c,local=True,markers=["..#"+"."*17]*17+["."*19+"#"],materials={"#":"solid"})
g.on("pressed & J_A","hr_put(152,136,TERRAIN_u84); hr_go(ROOM_tunnel,-1,-1)")
g.on("pressed & J_B","hr_put(152,136,TERRAIN_u84)")
g.check("wall","a:8 -:35",screen=True,stage=1)
g.check("hazard","a:8 -:35 b:8 -:12",screen=True,stage=1)
for check in ("wall","hazard"):
    g.debug(check,room="tunnel",tiles=[(0,0),(16,0),(159,143)])
g.build()`,
  );
  for (const { name, debug } of build.routeChecks.results) {
    assert.ok(debug.tiles, JSON.stringify(debug));
    assert.deepEqual(
      debug.tiles.map(({ material }) => material),
      [0, 1, name === "wall" ? 1 : 4],
    );
    assert.equal(debug.tiles[0].tile, debug.tiles[1].tile);
    assert.equal(debug.tiles[1].tile, debug.tiles[2].tile);
    assert.equal(debug.ambiguous, undefined);
  }
});
