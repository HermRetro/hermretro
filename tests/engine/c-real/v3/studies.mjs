import test from "node:test";
import assert from "node:assert/strict";
import { cStudio } from "../../c-game-fixture.mjs";
import { compose, meta, paths, skip } from "./fixture.mjs";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

test(
  "studies resolve named actors, inventory, timing alternatives and neutral input from a fresh ROM",
  { skip },
  async (t) => {
    const { build } = await compose(
      t,
      `
from hermretro import Game
g=Game(taken=0)
g.room("dock", ["#@..*.....D.......#"])
g.player(at="@",health=4)
g.pickup("charge", at="*", effect="inventory")
g.door("gate",at="D",requires={"charge":1})
g.on("pressed & J_A", "++taken")
g.test("take","right:32").expect(room="dock",hero={"health":4},inventory={"charge":1},actors={"charge":{"alive":False}}).then("right:75",won=True)
g.response("button","a","taken")
g.timing("reach","right:$run -:5",vary={"run":[2,8,32,64,90]},expect={"charge":1},minimum=3)
g.measure("traverse","right:100",observe={"event":"charge"},expect={"won":1},max_gap=95,max_damage=0,max_late=0)
g.build()
`,
    );
    const byName = Object.fromEntries(build.routeChecks.results.map((row) => [row.name, row]));
    assert.equal(build.diagnostics?.length ?? 0, 0);
    assert.equal(byName.idleWin.frames, 300);
    assert.deepEqual(byName.reach.passed, [32, 64, 90]);
    assert.equal(byName.reach.longestRun, 3);
    assert.equal(byName.reach.firstMiss.actual, 0);
    assert.equal(byName.button.responded, 8);
    assert.ok(byName.button.responseFrames.max <= 3);
    assert.equal(byName.traverse.metrics.event.count, 1);
    assert.equal(byName.traverse.metrics.late, 0);
  },
);

test("studies check cartridge retention and corruption on private cold boots", { skip }, async (t) => {
  const { build } = await compose(
    t,
    `
from hermretro import Game
g=Game(score=0)
g.save.enable(slots=1,autoload=True)
g.on("pressed & J_A","score=99; hr_store(0); score=1")
g.reboot("resume","a:30 -:40",expect={"score":99})
g.reboot("broken","a:30 -:40",corrupt=0,expect={"score":0})
g.check("clean","-:15",score=0)
g.build()`,
  );
  const byName = Object.fromEntries(build.routeChecks.results.map((row) => [row.name, row]));
  assert.equal(byName.resume.boot, "retained");
  assert.equal(byName.broken.boot, "corrupt");
});

test(
  "studies detect a transient idle victory, missed timings, health loss and excessive quiet stretches",
  { skip },
  async (t) => {
    const { root, call, write } = await cStudio(t, "Study", meta);
    await write(
      "assets/art/make.py",
      `
from hermretro import Game
g=Game(hp=4, pulse=0, awake=0)
g.native("pulse=(ticks==70); awake=(ticks>=65); if(ticks==75 || ticks==80) --hp;")
g.idle("pulse",frames=100)
g.idle("pulse",name="passive",frames=100,policy="require")
g.idle("pulse",name="optional",frames=100,policy="allow")
g.timing("window","-:$wait",vary={"wait":[2,5]},expect={"pulse":1})
g.measure("trap","-:100",observe={"health":"hp","event":"pulse","alert":"awake"},max_damage=1,max_gap=60)
g.build()
`,
    );
    await promisify(execFile)(paths.emulatorPython, ["-B", "assets/art/make.py"], { cwd: root, timeout: 30000 });
    const build = await call("rom_build");
    assert.equal(build.verification, "failed", JSON.stringify(build.routeChecks));
    const byName = Object.fromEntries(build.routeChecks.results.map((row) => [row.name, row]));
    assert.equal(byName.idle.status, "failed");
    assert.equal(byName.passive.status, "passed");
    assert.equal(byName.optional.status, "passed");
    assert.equal(byName.idle.reachedAt, byName.passive.reachedAt);
    assert.ok(byName.passive.reachedAt < 180);
    assert.equal(byName.window.status, "failed");
    assert.equal(byName.trap.status, "failed");
    assert.equal(byName.trap.metrics.damage.count, 2);
    assert.equal(byName.trap.metrics.worst60.hits, 2);
    assert.equal(byName.trap.metrics.reaction.frames, 10);
    assert.match(byName.trap.problem, /Event gap/);
  },
);

test("studies report the landing point and distance to the nearer edge in pixels", { skip }, async (t) => {
  const { build } = await compose(
    t,
    `
from hermretro import Game
g=Game()
g.room("steps",["."*20]*14+["..@................."]+["#"*20])
g.player(at="@",controller="platformer",jump_height=28,time_to_apex=14)
g.measure("jump","right+a:15 right:30",setup="-:20",landing=(20,120),max_late=0)
g.build()`,
  );
  const { tightestLanding, landings } = build.routeChecks.results[0].metrics;
  assert.equal(landings.count, 1);
  assert.equal(tightestLanding.margin, Math.min(tightestLanding.x - 20, 120 - tightestLanding.x));
  assert.ok(tightestLanding.margin > 0);
});
