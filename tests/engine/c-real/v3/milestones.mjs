import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import test from "node:test";
import { cStudio } from "../../c-game-fixture.mjs";
import { compose, meta, paths, skip } from "./fixture.mjs";

test("a repeated save changes the cartridge even when the loaded value looks identical", { skip }, async (t) => {
  const { write, root, attempt } = await cStudio(t, "Overwrite", meta);
  await write(
    "assets/art/make.py",
    `from hermretro import Game
g=Game(n=5)
g.save.enable(slots=2,autoload=True)
g.controls(a="hr_store(0)",b="hr_store(1)")
g.reboot("read","a:6 -:36",expect={"n":5},after="right:36",unchanged=True)
g.reboot("unexpected","a:6 -:36",expect={"n":5},after="b:8 -:40",unchanged=True)
g.build()`,
  );
  await promisify(execFile)(paths.emulatorPython, ["-B", "assets/art/make.py"], { cwd: root });
  const result = await attempt("rom_build");
  const [read, unexpected] = result.structuredContent.routeChecks.results;
  assert.equal(read.status, "passed", JSON.stringify(read));
  assert.equal(unexpected.status, "failed", JSON.stringify(unexpected));
  assert.match(unexpected.problem, /Cartridge RAM changed/);
  assert.equal(unexpected.failures, undefined);
  assert.ok(unexpected.cartridge.changed > 0 && unexpected.cartridge.first > 0);
});

const state = `from hermretro import Game
g=Game(lit=0,taps=0)
g.controls(a="lit^=1; ++taps", b="slow=4")
`;

test("menu presses never reach the simulation, even if held through close", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(choice_made=0,swings=0)
g.menu("board",["YES","NO"],result="choice_made",button="b")
g.controls(a="++swings")
g.milestones("menu","a:18 -:12 a:4 -:6", (1,12,{"choice_made":1}),
             (30,39,{"swings":1}), setup="b:6 -:12", presses={"a":1})
g.build()`,
  );
});

test("milestones detect each fresh edge, exclude setup and count buffered input once", { skip }, async (t) => {
  const { build } = await compose(
    t,
    state +
      `
g.milestones("toggle", "a:4 -:6 a:4 -:6 a:4 -:6",
             (1,6,{"lit":1}), (11,16,{"lit":0}), (21,26,{"lit":1}),
             setup="-:15", presses={"a":3,"left":0})
g.milestones("buffer", "-:2 a:2 -:18", (1,11,{"lit":1,"taps":1}), setup="b:6 -:10", presses={"a":1,"b":0})
g.milestones("hold", "a+left:24 -:8", presses={"left":1,"a":1})
g.build()`,
  );
  const { toggle, buffer } = Object.fromEntries(build.routeChecks.results.map((row) => [row.name, row]));
  assert.equal(toggle.reached.length, 3);
  assert.equal(toggle.reached[2] - toggle.reached[0], 20);
  assert.equal(buffer.presses.a, 1);
  assert.equal(toggle.frame - toggle.startFrame, 30);
});

test("report and photograph the first timing error, before a later endpoint masks it", { skip }, async (t) => {
  const { write, root, attempt } = await cStudio(t, "WatchLamp", meta);
  await write(
    "assets/art/make.py",
    state +
      `
g.milestones("early","a:6 -:10",(8,12,{"lit":1}),screen=True)
g.milestones("order","a:4 -:6 a:4 -:8",(1,20,{"taps":2}),(2,22,{"lit":1}))
g.milestones("together","a:6 -:10",(1,8,{"lit":1}),(2,12,{"taps":1}))
g.milestones("stale","-:14",(1,8,{"lit":1}),setup="a:6")
g.milestones("miss","a:8 -:10",(1,6,{"lit":1}),(6,10,{"lit":1}))
g.milestones("lost","a:8 -:12",presses={"a":2})
g.milestones("extra","a:8 -:12",presses={"a":0})
g.build()`,
  );
  await promisify(execFile)(paths.emulatorPython, ["-B", "assets/art/make.py"], { cwd: root });
  const response = await attempt("rom_build");
  const rows = response.structuredContent?.routeChecks?.results;
  assert.ok(rows, JSON.stringify(response.structuredContent?.routeChecks ?? response.content).slice(0, 500));
  for (const row of rows) assert.equal(row.status, "failed", JSON.stringify(row));
  const { early, order, together, stale, miss, lost, extra } = Object.fromEntries(rows.map((row) => [row.name, row]));
  assert.equal(early.reason, "early");
  assert.deepEqual(
    early.screens.map((s) => s.frame),
    [early.frame - 1, early.frame],
  );
  assert.equal(order.reason, "order");
  assert.equal(order.missed, 2);
  assert.equal(together.reason, "simultaneous");
  assert.equal(stale.reason, "missing");
  assert.equal(stale.offset, 8);
  assert.equal(miss.missed, 2);
  assert.equal(lost.presses.a, 1);
  assert.match(extra.problem, /received 1 A press/);
});
