import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { PNG } from "pngjs";

import { runtimeExecutablePaths } from "../../../engine/src/platform.js";
import { cGame, builtFiles, cStudio } from "../c-game-fixture.mjs";

const toolchainRoot = process.env.GB_STUDIO_TOOLCHAIN_ROOT;
const skip = !toolchainRoot || !existsSync(runtimeExecutablePaths(toolchainRoot).gbdkCompiler)
  ? "Set GB_STUDIO_TOOLCHAIN_ROOT to exercise V2 with the installed compiler"
  : false;
const options = { toolchainRoot, runtimeVersion: 2 };
const descriptor = JSON.stringify({ name: "V2 probe", hermretro: 2, saveKiB: 8 });

test("V2 checks the real linker allocations without converting existing projects or replacing a good build", {skip}, async (t) => {
  const game = await cGame(t, {"gbdk.json":descriptor});
  const write = (source) => writeFile(path.join(game.root, "src/main.c"), source + "\nvoid main(void) { for (;;) {} }\n");
  const overlap = "unsigned char ordinary[1019];\nunsigned char __at(0xC100) collision[1019];";
  await write(overlap);
  assert.equal((await game.build({toolchainRoot})).result.success, true);
  const previous = await builtFiles(game.root);
  for (const [source, code] of [
    [overlap, "WORK_RAM_OVERLAP"],
    ["unsigned char __at(0xD500) first[32];\nunsigned char __at(0xD51F) second[8];", "WORK_RAM_OVERLAP"],
    ["unsigned char __at(0xDDFF) saved[2];", "WORK_RAM_OVERFLOW"],
    ["unsigned char ordinary[7600];", "WORK_RAM_OVERFLOW"],
    ["const unsigned char table[16384] = { 2 };", "ROM_BANK_OVERFLOW"],
  ]) {
    await write(source);
    const {result} = await game.build(options);
    assert.equal(result.success, false, source);
    assert.ok(result.diagnostics.some((entry) => entry.code === code), JSON.stringify(result.diagnostics));
    assert.deepEqual(await builtFiles(game.root), previous);
  }
  await write("unsigned char __at(0xDDFF) edge;");
  const {result} = await game.build(options);
  assert.equal(result.success, true, JSON.stringify(result.diagnostics));
  assert.equal(result.budget.ram.stackReserved, 512);
});

test("compiler warnings point at the faulty forms only and leave the ROM unchanged", {skip}, async (t) => {
  const source = await readFile(new URL("../fixtures/v2/compiler.c", import.meta.url), "utf8");
  const game = await cGame(t, {"gbdk.json":descriptor, "src/main.c":source});
  const {result: legacy} = await game.build({toolchainRoot});
  const {result} = await game.build(options);
  assert.equal(result.success, true);
  assert.equal(result.rom.sha256, legacy.rom.sha256);
  assert.deepEqual((legacy.diagnostics ?? []).filter((d) => d.code.startsWith("CHECK_")), []);
  const warnings = result.diagnostics.filter((d) => d.code.startsWith("CHECK_"));
  assert.deepEqual(warnings.map(({code, severity, resourcePath, line}) => [code, severity, resourcePath, source.split("\n")[line - 1].trim()]), [
    ["CHECK_WIDENING_SHIFT", "warning", "src/main.c", "void widen(void) { widened = (uint16_t)sample << 1; }"],
    ["CHECK_PARAMETER_REUSE", "warning", "src/main.c", "if (a > b) v = p;"],
    ["CHECK_SHIFTED_STORE", "warning", "src/main.c", "quotient = item->kind >> 2;"]
  ]);
  assert.deepEqual((await game.build(options)).result.diagnostics, result.diagnostics);
});

test("V2 reuses checked objects and tracks transitive changes, shadowing, bad edits and clean builds", {skip}, async (t) => {
  const files = {
    "gbdk.json":descriptor,
    "src/main.c":"int value(void); int score; void main(void) { score = value(); for (;;) {} }\n",
    "src/level/value.c":'#include "rules.h"\nint value(void) {return POINTS;}\n',
    "src/rules.h":'#include "level.h"\n',
    "src/level.h":"#define POINTS 1\n",
  };
  const game = await cGame(t, files);
  const edit = async (name, contents) => {
    files[name] = contents;
    await writeFile(path.join(game.root, name), contents);
  };
  async function checked(reused) {
    const {result} = await game.build(options);
    assert.equal(result.success, true, JSON.stringify(result.diagnostics));
    assert.deepEqual(result.incremental, {reused, compiled:2-reused});
    return result.rom.sha256;
  }
  const initial = await checked(0);
  const debug = await builtFiles(game.root);
  assert.equal(await checked(2), initial);
  assert.deepEqual(await builtFiles(game.root), debug);
  await edit("src/level.h","#define POINTS 17\n");
  const edited = await checked(1);
  assert.notEqual(initial, edited);
  const clean = await cGame(t, files);
  assert.equal((await clean.build(options)).result.rom.sha256, edited);
  await edit("src/level/rules.h","#define POINTS 3\n");
  const shadowed = await checked(0);
  assert.notEqual(shadowed, edited);
  const before = await builtFiles(game.root);
  const main = files["src/main.c"];
  await edit("src/main.c","int score; void main(void) { invalid; }\n");
  const {result:broken} = await game.build(options);
  assert.equal(broken.success,false);
  assert.ok(broken.diagnostics.some(d => d.resourcePath === "src/main.c" && d.line === 1));
  assert.deepEqual(await builtFiles(game.root),before);
  await edit("src/main.c",main);
  assert.equal(await checked(2),shadowed);
  await edit("gbdk.json", JSON.stringify({name:"New title",hermretro:2}));
  assert.notEqual(await checked(0),shadowed);
  assert.equal((await game.build({toolchainRoot})).result.incremental,undefined);
});

test("warm builds preserve checked compiler warnings until their dependency changes", {skip}, async (t) => {
  const game = await cGame(t, {
    "gbdk.json":descriptor,
    "src/flags.h":"#warning old level\n#define NUM 12\n",
    "src/level.c":'#include "flags.h"\nint level(void) {return NUM;}\n',
  });
  const {result:first} = await game.build(options);
  assert.equal(first.success,true,JSON.stringify(first.diagnostics));
  assert.match(first.stdout + first.stderr,/old level/);
  const {result:again} = await game.build(options);
  assert.equal(again.success,true);
  assert.deepEqual(again.incremental,{compiled:0,reused:2});
  assert.equal(again.stdout,first.stdout);
  assert.equal(again.stderr,first.stderr);
  assert.deepEqual(again.diagnostics,first.diagnostics);
  await writeFile(path.join(game.root,"src/flags.h"),"#define NUM 27\n");
  const {result:fixed} = await game.build(options);
  assert.equal(fixed.success,true);
  assert.deepEqual(fixed.incremental,{compiled:1,reused:1});
  assert.doesNotMatch(fixed.stdout + fixed.stderr,/old level/);
  assert.doesNotMatch(JSON.stringify(fixed.diagnostics),/old level/);
});

test("separate sources with the same basename and a shared static function keep their own types", {skip}, async (t) => {
  const game = await cGame(t, {
    "gbdk.json":descriptor,
    "src/both.h":"#include <stdint.h>\nstatic uint16_t bump(uint16_t v) {return v+1;}\n",
    "src/a/move.c":'#include "both.h"\nint16_t speed=-10;\nvoid walk(void) {speed=bump(speed);}\n',
    "src/b/move.c":'#include "both.h"\nuint16_t pace=270;\nvoid jog(void) {pace=bump(pace);}\n',
    "src/main.c":"void walk(void); void jog(void); void main(void) {walk(); jog(); for (;;) {}}\n",
  });
  const {result:ordinary} = await game.build({toolchainRoot});
  const {result} = await game.build(options);
  assert.ok(ordinary.success,JSON.stringify(ordinary.diagnostics));
  assert.ok(result.success,JSON.stringify(result.diagnostics));
  assert.equal(result.rom.sha256,ordinary.rom.sha256);
  const {types} = JSON.parse(await readFile(result.rom.path + ".debug/build.json","utf8"));
  assert.equal(types.speed.type,"i16");
  assert.equal(types.speed.source,"src/a/move.c");
  assert.equal(types.pace.type,"u16");
  assert.equal(types.pace.source,"src/b/move.c");
  await writeFile(path.join(game.root,"src/both.h"),"#include <stdint.h>\nstatic uint16_t bump(uint16_t v) {return v+3;}\n");
  const {result:edited} = await game.build(options);
  assert.equal(edited.incremental.reused,1);
  assert.notEqual(edited.rom.sha256,result.rom.sha256);
});

test("raw assembly, binary imports and time macros are never reused", {skip}, async (t) => {
  const game = await cGame(t, {
    "gbdk.json":descriptor,
    "src/data.c":'#include <gbdk/incbin.h>\nINCBIN(blob, "assets/pixel.bin")\n',
    "assets/pixel.bin":"abc",
    "src/clock.c":'const char now[] = __TIME__;\n',
    "src/stamp.c":'#define JOIN(a,b) a##b\nconst char stamped[] = JOIN(__TI,ME__);\n',
    "src/pulse.s":"\t.module pulse\n\t.area _CODE\n_pulse::\n\t.db 42\n",
  });
  const first = await game.build(options);
  assert.equal(first.result.success, true, JSON.stringify(first.result.diagnostics));
  await writeFile(path.join(game.root,"assets/pixel.bin"),"def");
  const {result} = await game.build(options);
  assert.deepEqual(result.incremental,{compiled:4, reused:1});
  assert.notEqual(first.result.rom.sha256,result.rom.sha256);
});

test("V2 counts lost artwork across route steps and identifies it from the bytes on screen", {skip}, async (t) => {
  const meta = {"hermretro/runtime":2, "hermretro/playtests":true};
  const {root, write, call} = await cStudio(t, "Lights", meta);
  const main = await readFile(path.join(root,"src/main.c"),"utf8");
  await write("src/main.c", main.replace("        collect();",
    `        for (uint8_t i = 0; i < 12; ++i) spr(star_glow[0], 10 * i, 10, 0);
        spr(star_glow[0], 143 - sprite_width(star_glow[0]), 80, FLIP | FLIP_Y);`));
  await write("play-routes.json", JSON.stringify({crowd:[{inputs:"-:3"},{inputs:"-:5"}]}));
  const built = await call("rom_build",{quickCheck:{button:"right", variable:"x"}});
  const check = built.routeChecks.quickCheck;
  assert.equal(check.status,"passed");
  assert.equal(check.sprites.examples[0].pose,"star_glow");
  const [{sprites}] = built.routeChecks.results;
  assert.deepEqual([sprites.peak,sprites.observedFrames,sprites.overFrames,sprites.lostPieces],[12,8,8,16]);
  assert.deepEqual(sprites.examples,[{pose:"star_glow", count:16, frame:121, slot:12, x:100, y:10, tile:6, bank:0}]);
  assert.doesNotMatch(JSON.stringify(built),/spritePoses|byImage/);
  const index = JSON.parse(await readFile(path.join(root,"src/baked/index.json"),"utf8"));
  delete index.spritePoses;
  await write("src/baked/index.json",JSON.stringify(index));
  const legacy = await call("rom_build");
  const [example] = legacy.routeChecks.results[0].sprites.examples;
  assert.equal(example.pose,undefined);
  assert.equal(example.count,16);
  await call("emulator_run", {romPath:legacy.rom.path});
  const {objects} = await call("emulator_inspect", {view:"oam",visibleOnly:true,limit:40});
  const star = objects.find(o => o.index===14);
  // The artwork is seven pixels high. Nine transparent rows lead it after reflection.
  assert.deepEqual([star.x,star.y,star.tile,star.attributes],[135,71,6,0x61]);
});

test("long V2 replays preflight every step, capture the ending and keep one recording", {skip}, async (t) => {
  const meta = {"hermretro/runtime":2, "hermretro/playtests":true};
  const {write, attempt, call} = await cStudio(t, "Long", meta);
  const leg = {inputs:"right:1 -:1 ".repeat(32).trim()};
  const ending = {steps:[leg,leg,{inputs:"-:3500",expect:{variables:{x:88}}}],screens:[0,2]};
  const save = (route) => write("play-routes.json", JSON.stringify({ending:route}));
  await save(ending);
  const built = await call("rom_build");
  const [result] = built.routeChecks.results;
  assert.equal(result.status,"passed",JSON.stringify(result));
  assert.equal(result.frame,3748);
  assert.deepEqual(result.screens.map(s=>s.frame),[184,3748]);
  await call("emulator_run",{romPath:built.rom.path,recording:{}});
  const play = {savedRoute:"ending",includeImages:false,detail:"full"};
  const before = await call("emulator_status");
  assert.equal((await attempt("emulator_step",{route:ending.steps})).isError,true);
  for (const last of [
    {inputs:"-:3500 a:200"},
    {inputs:"a:1 ".repeat(65)},
    {inputs:"bogus:1"},
    {inputs:"a:2", expect:{variables:{missing:1}}},
  ]) {
    await save([leg,leg,last]);
    assert.equal((await attempt("emulator_step", play)).isError,true);
    const after = await call("emulator_status");
    assert.equal(after.frame,before.frame);
    assert.deepEqual(after.recording,before.recording);
  }
  await save(ending);
  const live = await call("emulator_step",play);
  assert.equal(live.route.status,"completed");
  assert.deepEqual(live.route.steps.map(s=>s.frame),[184,248,3748]);
  assert.equal(live.frame,result.frame);
  assert.equal(live.advancedFrames,3628);
  assert.ok(live.recordingSpan);
  assert.equal(live.recordingSpan.fromFrame,120);
  assert.equal(live.recordingSpan.toFrame,3748);
  await call("emulator_close");
});

test("V2 builds, drives, samples and checks the actual starter in one operation without touching live play", {skip}, async (t) => {
  const meta = {"hermretro/runtime":2,"hermretro/playtests":true};
  const {root,write,attempt,call} = await cStudio(t,"Fly",meta);
  const starter = await readFile(path.join(root,"src/main.c"),"utf8");
  const quickCheck = {button:"right",variable:"x"};
  const build = await attempt("rom_build",{quickCheck});
  const first = build.structuredContent;
  assert.equal(first.success,true,JSON.stringify(first.diagnostics));
  assert.equal(first.routeChecks.quickCheck.status,"passed");
  assert.equal(first.rom.path,first.outputPath);
  assert.equal(first.args,undefined);
  assert.equal(first.command,undefined);
  const full = await call("rom_build",{detail:"full"});
  assert.ok(full.args.length && full.command);
  assert.equal(first.rom.sha256,full.rom.sha256);
  assert.equal(first.rom.sizeBytes,full.rom.sizeBytes);
  assert.equal(full.incremental.compiled,0);
  assert.ok(JSON.stringify(first).length < JSON.stringify(full).length);
  assert.deepEqual(first.routeChecks.quickCheck.values,{neutral:24,pressed:25});
  assert.equal(first.routeChecks.quickCheck.screen.image,1);
  assert.equal(build.content.filter(b => b.type === "image").length,1);
  await call("emulator_run",{romPath:first.rom.path,recording:{}});
  const live = await call("emulator_status");
  const overlay = await attempt("emulator_inspect", {view:"memory",symbol:"scene_map",length:1});
  assert.equal(overlay.structuredContent.code,"SYMBOL_NOT_READABLE",JSON.stringify(overlay.structuredContent));
  await write("src/main.c", starter.replace("int16_t x = 24", [
    "thing_t actors[3];",
    "typedef struct { int8_t tilt; uint16_t pool[2]; } meter_t;",
    "meter_t gauges[2][2];",
    "uint32_t wide;",
    "int16_t x = 24",
  ].join("\n")).replace("cam(x - 72, 0);", [
    "cam(x - 72, 0);",
    "    actors[2].x = x - 100;",
    "    gauges[1][0].tilt = -6;",
    "    gauges[1][0].pool[1] = 513;",
  ].join("\n    ")));
  const move = {
    steps:[
      {inputs:"right:64",until:{variable:"actors[2].x",equals:-64},expect:{variables:{x:36}}},
      {inputs:"right:60",until:{variable:"stars",equals:1}},
    ],
    inspect:["actors[2].x","gauges[1][0].tilt","gauges[1][0].pool[1]","stars"],
    screens:[0,1],
  };
  const miss = {steps:[{inputs:"-:6",expect:{variables:{x:42}}}, {inputs:"right:30"}],screens:[1]};
  const route = (name) => ({steps:[{inputs:"right:1"}],inspect:[name]});
  await write("play-routes.json",JSON.stringify({move,miss,bad:route("actors[3].x"),badWidth:route("x:u8")}));
  const played = await attempt("rom_build");
  const next = played.structuredContent;
  assert.ok(next.success, JSON.stringify(next.diagnostics));
  assert.equal(next.incremental.compiled,1);
  assert.notEqual(first.rom.sha256, next.rom.sha256);
  const rows = next.routeChecks.results;
  assert.deepEqual(rows.map(r => r.status),["passed","failed","error","error"],JSON.stringify(rows));
  assert.deepEqual(rows[0].variables.slice(1).map(v => v.value),[-6,513,1]);
  assert.ok(rows[0].variables[0].value < 0);
  assert.deepEqual(rows[0].screens.map(s => s.image),[1,2]);
  assert.equal(rows[1].screens[0].step,0);
  assert.equal(rows[1].screens[0].frame,rows[1].frame);
  assert.equal(rows[1].observed.variables[0].value,24);
  assert.equal(rows[1].references.resourcePath,"src/main.c");
  assert.ok(rows[1].references.lines.length);
  assert.match(rows[2].problem,/0 to 2/);
  assert.match(rows[3].problem,/compiled type is i16/);
  const images = played.content.filter(b => b.type === "image");
  assert.equal(images.length,3);
  assert.notEqual(images[0].data,images[1].data);
  for (const item of images) {
    const png = PNG.sync.read(Buffer.from(item.data, "base64"));
    assert.deepEqual([png.width,png.height],[160,144]);
  }
  const after = await call("emulator_status");
  assert.deepEqual(after.recording,live.recording);
  assert.equal(after.frame,live.frame);
  assert.equal((await attempt("emulator_step",{savedRoute:"move"})).structuredContent.code,"SYMBOLS_DO_NOT_MATCH");
  await call("emulator_run",{romPath:next.rom.path,restart:true,recording:false});
  assert.equal((await call("emulator_step",{savedRoute:"move",includeImages:false})).route.status,"completed");
  const read = await call("emulator_step",{buttons:[],frames:1,debug:{variableNames:["gauges[1][0].pool[1]"]}, includeImages:false});
  assert.equal(read.debug.variables[0].value,513);
  await write("play-routes.json", JSON.stringify({long:route("wide"), typo:route("actors[2].unknown")}));
  const types = (await call("rom_build")).routeChecks.results;
  assert.deepEqual(types.map(r => r.status),["error","error"]);
  await write("play-routes.json", JSON.stringify({bad: {...move, screens:[1,2]}}));
  const bad = await call("rom_build");
  assert.equal(bad.routeChecks.status,"error");
  assert.equal(bad.routeChecks.results,undefined);
  await call("emulator_close");
});
