import test from "node:test";
import assert from "node:assert/strict";
import { cStudio } from "../../c-game-fixture.mjs";
import { compose, meta, paths, skip } from "./fixture.mjs";
import { execFile } from "node:child_process";
import { promisify } from "node:util";

test("a measurement uses the same room for observed and expected actors", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
g.room("inn")
g.room("pier")
g.enemy("watch",at=(64,56),behavior="still",room="pier")
g.on("pressed & J_A","hr_go(ROOM_pier,-1,-1)")
g.measure("enter","-:6",setup="a:4 -:30",enemy="watch",room="pier",
          expect={"actors":{"watch":{"x":64}}})
g.measure("remain","-:6",setup="a:4 -:30",enemy="watch",
          expect={"room":"pier","actors":{"watch":{"y":56}}})
g.build()`,
  );
});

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
g.reboot("resume","a:30 -:40",expect={"score":99},unchanged=True)
g.reboot("broken","a:30 -:40",corrupt=0,expect={"score":0},unchanged=True)
g.check("clean","-:15",score=0)
g.build()`,
  );
  const byName = Object.fromEntries(build.routeChecks.results.map((row) => [row.name, row]));
  assert.equal(byName.resume.boot, "retained");
  assert.deepEqual(byName.resume.cartridge, { bytes: 8192, changed: 0 });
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
g.test("edge","-:69",sync=True).expect(pulse=0).then("-:1",pulse=0)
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
    assert.equal(byName.edge.status, "failed");
    assert.equal(byName.edge.step, 1);
    assert.equal(byName.edge.ticks, 70);
    assert.match(byName.edge.problem, /pulse=0, observed 1/);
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

test("regression hints isolate movement changes but replay every check on the new ROM", { skip }, async (t) => {
  const code = (jump, end = "g.build()") => `
from hermretro import Game
g=Game(pressed_b=0)
g.room("roof", ["."*20]*14 + ["..@................."] + ["#"*20])
g.player(at="@", controller="platformer",jump_height=${jump},time_to_apex=14)
g.on("pressed & J_B","pressed_b=1")
g.check("leap","a:6 -:3",grounded=0).covers("leap","motion")
g.check("read","b:6",pressed_b=1).covers("read","interface")
${end}
`;
  const { root, write, call, build } = await compose(t, code(22));
  assert.equal(build.routeChecks.romSha256, build.rom.sha256);
  assert.equal(build.routeChecks.regression, undefined);
  const change = async (source) => {
    await write("assets/art/make.py", source);
    await promisify(execFile)(paths.emulatorPython, ["-B", "assets/art/make.py"], { cwd: root, timeout: 30000 });
    return call("rom_build");
  };
  const next = await change(code(28));
  assert.notEqual(build.rom.sha256, next.rom.sha256);
  assert.equal(next.routeChecks.romSha256, next.rom.sha256);
  assert.deepEqual(next.routeChecks.regression, { systems: ["motion"], focus: ["leap"] });
  assert.equal(next.verification, "passed");
  assert.deepEqual(next.routeChecks.results.map((row) => row.name).sort(), ["leap", "read"]);
  const repeat = await change(code(28).replace("pressed_b=1).covers", "pressed_b=0).covers"));
  assert.equal(next.rom.sha256, repeat.rom.sha256);
  assert.deepEqual(repeat.routeChecks.regression, { systems: [], focus: ["read"] });
  assert.equal(repeat.verification, "failed");
});

test(
  "synchronized assertions see the first playable tick and every button edge after a long init",
  { skip },
  async (t) => {
    const { build } = await compose(
      t,
      `from hermretro import Game
g=Game(taps=0,held_ticks=0,rests=0)
g.room("pier",["."*72]*64)
g.player(at=(20,60))
g.on("pressed & J_A","++taps")
g.on("held & J_A","++held_ticks")
g.on("released & J_A","++rests")
g.route("first", ("a+right:1", {"ticks":1,"updates":2,"hero":{"x":22},"taps":1,"held_ticks":1}),
  ("a+right:2",{"ticks":3,"hero":{"x":26},"held_ticks":3}),
  ("-:1",{"ticks":4,"rests":1}),("a:1",{"ticks":5,"taps":2,"rests":1,"held_ticks":4}),sync=True)
g.check("fresh","-:2",sync=True,ticks=2,held_ticks=0,taps=0)
g.build()`,
    );
    const [first, fresh] = build.routeChecks.results;
    assert.equal(first.source, "sync");
    assert.equal(first.ticks, 5);
    assert.ok(first.readyAt > 0 && first.readyAt < first.frame);
    assert.equal(fresh.readyAt, first.readyAt);
  },
);

test("synchronized steps count presentations through a stall, pause and tick 256", { skip }, async (t) => {
  const { build } = await compose(
    t,
    `from hermretro import Game
g=Game(moves=0,edges=0)
g.pause()
g.on("held & J_RIGHT", "++moves")
g.on("pressed & J_RIGHT", "++edges")
g.native("if(ticks==2) { vsync(); vsync(); }",phase="events")
g.test("stall","right:2",sync=True).expect(ticks=2,updates=3,moves=2,edges=1).then(
    "start:1 -:5",ticks=8,updates=3,paused=1).then(
    "start:1 right:247",ticks=256,moves=249,edges=2,paused=0).then(
    "left:1",ticks=257,moves=249,edges=2)
g.build()`,
  );
  const [row] = build.routeChecks.results;
  assert.equal(row.ticks, 257);
  assert.ok(row.frame > row.readyAt + 258, JSON.stringify(row));
});

test("32 short checks play independently and remain available on inspection", { skip }, async (t) => {
  const { build, call, write } = await compose(
    t,
    `from hermretro import Game
g=Game(count=0)
g.on("pressed & J_A", "++count")
for i in range(32):
    g.check("test%02d"%i, "a:2 -:4 "*(i+1), count=i+1)
g.build()`,
  );
  const names = build.routeChecks.results.map(({ name }) => name);
  assert.equal(names.length, 32);
  const { lastConversion } = await call("project_inspect", { summary: true });
  assert.deepEqual(lastConversion.checks, names);
  await write("play-routes.json", JSON.stringify({ another: [{ inputs: "a:3" }] }));
  const extra = await call("rom_build", {});
  assert.equal(extra.verification, "error");
  assert.match(extra.routeChecks.problem, /32 checks across/);
});
