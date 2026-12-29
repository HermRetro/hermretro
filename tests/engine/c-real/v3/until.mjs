import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import test from "node:test";
import { cStudio } from "../../c-game-fixture.mjs";
import { compose, meta, paths, skip } from "./fixture.mjs";

test("bounded steps wait for both pages, stop mid-walk and record only the played frames", { skip }, async (t) => {
  const { build, attempt } = await compose(t, `from hermretro import Game
g=Game(letters=0)
g.player(at=(16,40))
mail=g.dialogue("letter",["MEET ME AT THE GATE AFTER DARK.","BRING A KEY."],speed=3)
g.controls(a="++letters;"+mail)
r=g.test("read","-:15 a:3 -:240",screen=[0,1])
r.until(dialogue="letter",dialogue_page=0,hr_ui_complete=1,letters=1).prove("a",field="letters")
r.then("-:4 a:3 -:180").until(dialogue="letter",dialogue_page=1,hr_ui_complete=1).prove("a",field="dialogue_page")
r.then("-:4 a:3 -:80").until(dialogue=0,hr_ui_complete=0).prove("a",field="dialogue")
r.then("-:8 right:100").until(hero={"x":44},letters=1,overflow=0).prove("right",field="actors[0].x")
g.build()`);
  const row = build.routeChecks.results[0];
  assert.deepEqual(row.reached.map(({step})=>step), [0,1,2,3]);
  assert.deepEqual(row.comparisons.map(({frame})=>frame),row.reached.map(({frame})=>frame));
  const [first, second, close, walk] = row.reached;
  assert.ok(first.frames > second.frames && first.frames < 258, JSON.stringify(row.reached));
  assert.ok(second.frames > 15 && second.frames < 187);
  assert.ok(close.frames > 4 && close.frames < 87);
  assert.ok(walk.frames > 8 && walk.frames < 108);
  assert.equal(walk.frame, row.frame);
  assert.equal(row.screens.length, 2);
  const recorded = await attempt("emulator_run", {romPath:build.rom.path}, {...meta, "hermretro/verify":"read"});
  assert.equal(recorded.structuredContent?.recording?.outcome,"passed",JSON.stringify(recorded.structuredContent||recorded.content));
  assert.deepEqual(recorded.structuredContent.verification.steps.map(({frame})=>frame), row.reached.map(({frame})=>frame));
});

test("waits reject stale and missing states, and an omitted key cannot benefit from extra time", { skip }, async (t) => {
  const { write, root, attempt } = await cStudio(t, "Clock", meta);
  await write("assets/art/make.py", `from hermretro import Game
g=Game(pulses=0,flag=0)
g.on("held & J_RIGHT","++pulses")
g.controls(a="flag=1",b="flag=0")
g.test("stale","-:6").expect(flag=0).then("-:10").until(flag=0)
g.test("again","-:6 a:4 -:8 b:4 -:20").until(flag=0)
g.test("miss","-:6 right:20",screen=True).until(pulses=4,flag=1)
g.test("control","right+a:80").until(pulses=5).prove("a",field="pulses")
g.test("late","right:40 a:3").until(pulses=5).prove("a")
g.test("prefix","right:60").until(pulses=5).then("-:8 a:4 -:6",pulses=5,flag=1).prove("a",field="flag")
g.build()`);
  await promisify(execFile)(paths.emulatorPython, ["-B","assets/art/make.py"], {cwd:root, timeout:30000});
  const response=await attempt("rom_build");
  const rows = response.structuredContent.routeChecks.results;
  const { stale, again, miss, control, late, prefix } = Object.fromEntries(rows.map(row => [row.name,row]));
  assert.equal(stale.status,"failed");
  assert.match(stale.problem,/already matched/);
  assert.equal(again.status,"passed",JSON.stringify(again));
  assert.ok(again.reached[0].frames > 18 && again.reached[0].frames < 42);
  assert.equal(miss.status,"failed");
  assert.match(miss.problem,/26 frames.*flag=1, observed 0/);
  assert.equal(miss.screens.length,1);
  assert.equal(control.status,"failed",JSON.stringify(control));
  assert.match(control.problem,/without a/);
  assert.match(late.problem,/stopped before pressing a/);
  assert.equal(prefix.status,"passed",JSON.stringify(prefix));
  const denied = await attempt("emulator_run", {romPath:response.structuredContent.rom.path}, {...meta,"hermretro/verify":"control"});
  assert.equal(denied.isError,true);
});
