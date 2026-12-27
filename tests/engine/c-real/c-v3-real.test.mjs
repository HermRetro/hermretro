import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import test from "node:test";
import { runtimeExecutablePaths } from "../../../engine/src/platform.js";
import { cStudio } from "../c-game-fixture.mjs";

const toolchain = process.env.GB_STUDIO_TOOLCHAIN_ROOT;
const paths = toolchain && runtimeExecutablePaths(toolchain);
const skip = !paths || !existsSync(paths.gbdkCompiler) || !existsSync(paths.emulatorPython)
  ? "Set GB_STUDIO_TOOLCHAIN_ROOT to test V3 with GBDK and PyBoy" : false;
const meta = { "hermretro/runtime": 3, "hermretro/playtests": true };

test("V3 bare C keeps typed checks, incremental builds and a recorded route", { skip }, async (t) => {
  const { call, write, attempt } = await cStudio(t, "Tides", { ...meta, "hermretro/foundation": "bare" });
  const main = `#include <gb/gb.h>
int16_t tide;
void main(void) {
  for (;;) { tide = joypad() & J_A ? -23 : 3; vsync(); }
}`;
  await write("src/main.c", main);
  await write("play-routes.json", JSON.stringify({crest: {moves:["a:5"], expect:{tide:-23}}}));
  const result = await call("rom_build");
  assert.ok(result.rom, JSON.stringify(result.diagnostics));
  assert.equal(result.routeChecks.results[0].status, "passed", JSON.stringify(result.routeChecks));
  assert.equal(result.verification,"passed");
  const run = await attempt("emulator_run", { romPath: result.rom.path }, { ...meta, "hermretro/verify":"crest" });
  assert.equal(run.structuredContent?.recording?.outcome, "passed", JSON.stringify(run.structuredContent));
  await write("src/main.c", main.replace("-23", "-24"));
  const next = await call("rom_build");
  assert.equal(next.incremental.compiled, 1);
  assert.notEqual(next.rom.sha256, result.rom.sha256);
  assert.equal(next.verification,"failed");
  assert.equal(next.success,true);
  assert.equal(next.routeChecks.results[0].status, "failed");
});

test("V3 runtime compiles and reuses the unchanged core", { skip }, async (t) => {
  const { call } = await cStudio(t, "Wind", meta);
  const result = await call("rom_build");
  assert.ok(result.rom, JSON.stringify(result.diagnostics));
  assert.equal(result.routeChecks.results[0].status, "passed", JSON.stringify(result.routeChecks));
  const next = await call("rom_build");
  assert.equal(next.rom.sha256, result.rom.sha256);
  assert.equal(next.incremental.compiled, 0);
  assert.ok(next.incremental.reused >= 2);
});

test("V3 rejects stale package inputs, compiles custom hooks and leaves a previous ROM usable", { skip }, async (t) => {
  const { execFile } = await import("node:child_process");
  const { promisify } = await import("node:util");
  const { readFile } = await import("node:fs/promises");
  const { root, call, write, attempt } = await cStudio(t, "Mist", meta);
  const script = "assets/art/make.py";
  const convert = (...args) => promisify(execFile)(paths.emulatorPython, ["-B", script, ...args], { cwd: root });
  const old = await call("rom_build");
  const bytes = await readFile(old.rom.path);
  const source = "assets/plugins/local.mist/src/plugin.c";
  await write("assets/plugins/local.mist/plugin.json", JSON.stringify({
    id:"local.mist", api:1, version:"1.0.0", requires:["drift@^1.0.0"], state:{fog:"u8"}, hooks:["update"],
  }));
  const hook = "void HR(update)(void) BANKED { if (pressed & J_B) HR(fog) += 2; }";
  await write(source, hook);
  await write(script, `from hermretro import Game
g = Game()
g.use("local.mist")
g.check("clear", "b:5 -:4", hrp_local__mist_fog=2)
g.build()
`);
  assert.equal((await attempt("rom_build")).isError, true);
  assert.deepEqual(await readFile(old.rom.path), bytes);
  await convert();
  const built = await call("rom_build");
  assert.equal(built.routeChecks.results[0].status, "passed", JSON.stringify(built.routeChecks));
  await write(source, hook.replace("+= 2", "+= 3"));
  await assert.rejects(convert(), /changed since/);
  assert.equal((await attempt("rom_build")).isError, true);
  await convert("accept", "local.mist");
  const next = await call("rom_build");
  assert.equal(next.routeChecks.results[0].status, "failed");
  assert.equal(next.incremental.compiled, 1);
  assert.ok(next.incremental.reused > 1);
});

async function compose(t, code) {
  const { execFile } = await import("node:child_process");
  const { promisify } = await import("node:util");
  const studio = await cStudio(t, "Workshop", meta);
  await studio.write("assets/art/make.py", code);
  await promisify(execFile)(paths.emulatorPython, ["-B", "assets/art/make.py"], { cwd: studio.root, timeout: 30000 });
  const build = await studio.call("rom_build");
  assert.ok(build.rom, JSON.stringify(build.diagnostics));
  assert.ok(build.routeChecks?.results?.length, JSON.stringify(build.routeChecks));
  for (const row of build.routeChecks.results) assert.equal(row.status,"passed",JSON.stringify(row));
  return { ...studio, build };
}

test("the streamed world reloads evicted tiles, remembers changes and restores the parent scene", {skip}, async (t) => {
  await compose(t, `from hermretro import Game
g = Game(first=0, far=0, back=0, returned=0)
g.room("coast", ["#"+ "."*254+"#"]*48)
g.room("cave", ["="*20]*18)
g.on("pressed & J_A", "first = hr_at(0,0); hr_put(0,0,0); camera_x = 1888; far = hr_at(2040,0)")
g.on("pressed & J_B", "camera_x = 0; back = hr_at(0,0) + 5")
g.on("pressed & J_UP", "hr_push(ROOM_cave,0,0)")
g.on("pressed & J_DOWN", "hr_pop(); returned = hr_at(0,0)")
g.route("travel", ("a:30", {"first":1,"far":1}), ("b:30", {"back":5}), ("up:30", {"stage":1}),
        ("down:30", {"stage":0, "returned":2,"overflow":0}))
g.build()`);
});

test("a grid of markers builds an observable pickup, locked exit, retry and collision game", {skip}, async (t) => {
  await compose(t, `from hermretro import Game
g = Game(px=0)
g.room("hill", ["#@..D...*.#"])
g.player(at="@")
g.pickup("gem", at="*")
g.door("exit", at="D", requires={"gem":1})
g.native("px=hero.x;",phase="events")
g.route("there_and_back", ("right:13", {"won":0,"refused":1,"gem":0}),
    ("right:40", {"gem":1,"px":72}), ("left:24",{"won":1}), ("start:8",{"gem":0,"won":0,"px":8}))
g.check("wall","left:40",px=8,overflow=0)
g.build()`);
});

test("a platformer runs, jumps, lands, dashes and replays without manual physics", {skip}, async (t) => {
  await compose(t, `from hermretro import Game
g = Game(px=0,py=0,apex=120)
g.room("roof", ["."*20]*14 + ["..@................."] + ["#"*20])
p=g.player(at="@", controller="platformer",jump_height=28,time_to_apex=14)
p.ability("dash", frames=4, distance=24)
g.native("px=hero.x; py=hero.y; if(py<apex) apex=py;", phase="events")
g.route("jump", ("-:15",{"grounded":1,"py":112}), ("a:34 -:10", {"grounded":1,"py":112,"apex":84}),
    ("b:9 -:10",{"px":40,"overflow":0}))
g.build()`);
});

test("prefabs, moving patrols and contact retry run in a real ROM", {skip}, async (t) => {
  await compose(t, `from hermretro import Game
g = Game(px=0,saw_motion=0, animation_ticks=0)
g.room("cliff", ["#@......E.......#"])
p=g.player(at="@")
p.animation("idle","default_player default_player",speed=[3,4],events={0:"++animation_ticks"})
g.enemy("bee", at="E", distance=12)
g.native("px=hero.x; if(actors[1].x>66 && animation_ticks>1) saw_motion=1;", phase="events")
g.route("retry", ("-:20", {"saw_motion":1}), ("right:65", {"lost":1}),
        ("a:20", {"lost":0,"retries":1,"px":8,"overflow":0}))
g.build()`);
});

test("sight and a bounded local search navigate around walls without crossing them", {skip}, async (t) => {
  await compose(t, `from hermretro import Game
g = Game(blocked=0,crossed=0,noticed=0)
g.room("rooms", ["############","#..........#","#..#.......#","#@.#.E.....#","#..#.......#","#..........#","############"])
g.player(at="@")
g.enemy("warden",at="E",behavior="seek",distance=96,speed=2)
g.native("blocked = !hr_sees(&actors[1], hero.x, hero.y); hr_noise(hero.x, hero.y, 50); noticed = actors[1].alert;",phase="enter")
g.native("if (hr_at(actors[1].x, actors[1].y)&MAT_SOLID) crossed=1;",phase="events")
g.check("pursuit","-:320",blocked=1,crossed=0,noticed=90,lost=1,overflow=0)
g.build()`);
});

test("a packaged controller can split logic into private headers and separately banked sources", {skip}, async (t) => {
  const { promisify } = await import("node:util");
  const { execFile } = await import("node:child_process");
  const { root, write, call } = await cStudio(t, "Fog", meta);
  const convert = (...args) => promisify(execFile)(paths.emulatorPython, ["-B","assets/art/make.py",...args],{cwd:root});
  const folder = "assets/plugins/local.fog";
  await write(folder + "/plugin.json",JSON.stringify({id:"local.fog", api:1, version:"1.0.0",
    hooks:["update"], state:{amount:"u8"}}));
  await write(folder+"/src/step.h","void HR(change)(void) BANKED;");
  const helper = '#include "step.h"\nvoid HR(change)(void) BANKED { HR(amount) += 7; }';
  await write(folder+"/src/changes.c",helper);
  await write(folder+"/src/plugin.c",'#include "step.h"\nvoid HR(update)(void) BANKED { if (pressed & J_A) HR(change)(); }');
  await write("assets/art/make.py",`from hermretro import Game
g = Game().use("local.fog")
g.check("thick", "a:4 -:4", hrp_local__fog_amount=7)
g.build()
`);
  await convert();
  const first = await call("rom_build");
  assert.equal(first.verification,"passed",JSON.stringify(first.diagnostics ?? first.routeChecks));
  await write(folder+"/src/changes.c",helper.replace("+= 7", "+= 8"));
  await convert("accept", "local.fog");
  const changed = await call("rom_build");
  assert.equal(changed.incremental.compiled,1);
  assert.equal(changed.verification,"failed");
});
