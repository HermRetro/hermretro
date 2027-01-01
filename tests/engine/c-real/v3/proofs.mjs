import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import test from "node:test";
import { PNG } from "pngjs";
import { cStudio } from "../../c-game-fixture.mjs";
import { compose, meta, paths, skip } from "./fixture.mjs";

const lamp = `from hermretro import Game
g=Game(lit=0)
g.sprite("signal",["33333333"]*8,"000000 11aaee 0055dd ffea44")
g.draw("signal",32,56,when="lit")
click=g.sfx("switch_on","12>3 8 v8-1")
g.controls(a="lit=1;"+click, b="lit=0")
`;

test("inspect a typed scalar and watch sixteen globals without moving on invalid input", { skip }, async (t) => {
  const fields = Array.from({ length: 16 }, (_, i) => "lamp" + i);
  const { call, attempt, build } = await compose(
    t,
    `from hermretro import Game
g=Game(${fields.map((name) => name + "=300").join(",")})
g.controls(a="++lamp15")
g.test("last","-:6 a:6").expect(lamp15=301).prove("a")
g.build()`,
  );
  assert.equal(build.routeChecks.results[0].comparisons[0].without, "a");
  const quickCheck = { variable: "lamp15", button: "a", expected: 301, within: 120 };
  assert.equal((await attempt("rom_build", {quickCheck}, { ...meta, "hermretro/runtime": 2 })).isError, true);
  assert.equal((await call("rom_build", {quickCheck})).routeChecks.quickCheck.status, "passed");
  await call("emulator_run", { romPath: build.rom.path, restart: true, recording: false });
  const read = { view: "memory", symbol: "lamp15" };
  const initial = await call("emulator_inspect", read);
  const raw = { view: "vram", region: "vram", offset: 0, length: 20 };
  assert.equal((await attempt("emulator_inspect", { ...raw, limit: 15 })).isError, true);
  for (const mixed of [
    { ...raw, visibleOnly: true },
    { ...raw, includeScanlineSummary: true },
    { ...raw, view: "oam" },
    { view: "oam", region: "wram" },
    { view: "oam", offset: 40 },
    { view: "oam", length: 2 },
    { view: "oam", bank: 0 },
    { ...read, limit: 1 },
  ]) assert.equal((await attempt("emulator_inspect", mixed)).isError, true, JSON.stringify(mixed));
  const oam = { view: "oam", limit: 1 };
  assert.deepEqual(await call("emulator_inspect", { ...oam, region: "oam" }), await call("emulator_inspect", oam));
  const first = await call("emulator_inspect", { ...oam, offset: 36, includeScanlineSummary: true });
  const last = await call("emulator_inspect", { ...oam, offset: first.next, limit: 3, includeScanlineSummary: true });
  assert.equal(first.objects[0].index, 36);
  assert.deepEqual(last.objects.map((object) => object.index), [37, 38, 39]);
  assert.equal(last.next, undefined);
  assert.equal(last.truncated, false);
  assert.equal(last.frame, first.frame);
  assert.deepEqual(last.scanlineSummary, first.scanlineSummary);
  const io = await attempt("emulator_inspect", { view: "memory", region: "hram", offset: 0xff40, length: 16 });
  assert.match(io.structuredContent.error, /Hardware registers.*0xff80/);
  assert.equal((await call("emulator_inspect", raw)).hex.length, 40);
  assert.equal(initial.value, 300);
  assert.equal(initial.length, 2);
  assert.equal((await call("emulator_inspect", { ...read, length: 1 })).value, 44);
  const step = (variableNames) => ({
    inputs: "-:3 a:6", watch: { variableNames }, includeImages: false,
  });
  const before = await call("emulator_status");
  const lcd = await call("emulator_inspect", { view: "memory", symbol: "LCDC_REG", length: 1 });
  assert.equal(lcd.address, "0xff40");
  assert.equal(lcd.length, 1);
  assert.equal(lcd.value, Number.parseInt(lcd.hex, 16));
  const debug = { variableNames: ["lamp1", "banner_kind", "lamp10", "hud_dirty"] };
  const missing = await attempt("emulator_step", { frames: 1, debug });
  assert.equal(missing.structuredContent.code, "SYMBOL_NOT_FOUND");
  assert.match(missing.structuredContent.error, /banner_kind, hud_dirty.*view:symbols.*Nothing advanced/);
  assert.equal((await attempt("emulator_step", step([...fields, "lamp16"]))).isError, true);
  assert.equal((await attempt("emulator_inspect", { ...read, region: "wram" })).isError, true);
  assert.deepEqual(await call("emulator_status"), before);
  const result = await call("emulator_step", step(fields));
  assert.match(JSON.stringify(result), /lamp15/);
  assert.equal((await call("emulator_inspect", read)).value, 301);
});

test(
  "tick comparisons omit one key, compare displayed pixels and return only selected screenshots",
  { skip },
  async (t) => {
    const { build } = await compose(
      t,
      lamp +
        `
g.state(extra=0)
g.on("pressed & J_RIGHT","++extra")
g.test("lamp","-:6",sync=True,screen=[0,2]).expect(lit=0,extra=0).then(
    "right+a:2 -:8",lit=1,extra=1).prove("a",field="lit",region=(32,56,8,8),minimum=64).then(
    "b:2 -:6",lit=0,extra=1).same_as(0,fields=False).then(
    "-:7",lit=0).same_as(2)
g.build()`,
    );
    const row = build.routeChecks.results[0];
    assert.deepEqual(
      row.comparisons.map(({ ticks, pixels }) => [ticks, pixels]),
      [
        [16, 64],
        [24, 0],
        [31, 0],
      ],
    );
    assert.equal(row.comparisons[1].pixelsOnly, true);
    assert.deepEqual(
      row.screens.map(({ step }) => step),
      [0, 2],
    );
  },
);

test(
  "bare C proof recipes recheck the same ROM and reject a revised expectation before recording",
  { skip },
  async (t) => {
    const { call, write, attempt } = await cStudio(t, "Ticks", { ...meta, "hermretro/foundation": "bare" });
    await write(
      "src/main.c",
      `#include <gb/gb.h>
int16_t pick;
void main(void) {
  for (;;) { pick=!!(joypad()&J_A); vsync(); }
}`,
    );
    const route = [
      ["-:10", { pick: 0 }],
      ["a:8", { pick: 1 }, { without: "a" }],
      ["-:10", { pick: 0 }, { sameAs: 0 }],
    ];
    await write("play-routes.json", JSON.stringify({ press: route }));
    const build = await call("rom_build");
    assert.equal(build.verification, "passed", JSON.stringify(build.routeChecks));
    const verify = () => attempt("emulator_run", { romPath: build.rom.path }, { ...meta, "hermretro/verify": "press" });
    const first = await verify();
    assert.equal(first.structuredContent?.recording.outcome, "passed", JSON.stringify(first.content));
    route[2][2].tolerance = 1;
    await write("play-routes.json", JSON.stringify({ press: route }));
    const stale = await verify();
    assert.equal(stale.isError, true);
    assert.match(stale.content[0].text, /changed/i);
  },
);

test("a visible signal survives frame, tick, and file-based verification on the same cartridge", { skip }, async (t) => {
  const settings = { nonblank: true, region: [32, 56, 16, 8], minimum: 64, changedFrom: 0 };
  const raw = [["-:10", { lit: 0 }], ["a:4 -:16", { lit: 1 }, settings]];
  const { build, images, attempt } = await compose(t, lamp + `
for name, sync in (("paint", False), ("signal_tick", True)):
    g.test(name,"-:10",sync=sync).expect(lit=0).then("a:4 -:16",lit=1).nonblank(
        (32,56,16,8),minimum=64,changed_from=0)
g.test("visible","a:4 -:16").expect(lit=1).nonblank((32,56,16,8))
g.build()`, { "play-routes.json": JSON.stringify({ written: raw }) });
  assert.equal(images.length, 0);
  assert.equal(build.routeChecks.results.length, 4);
  for (const row of build.routeChecks.results) {
    const [panel] = row.comparisons;
    assert.equal(panel.nonblank, 64);
    if (row.name === "visible") {
      assert.equal(panel.changedFrom, undefined);
    } else {
      assert.equal(panel.pixels, 64);
      assert.equal(panel.changedFrom, 0);
    }
    if (row.name === "signal_tick") assert.equal(panel.ticks, 30);
  }
  for (const route of ["paint", "written"]) {
    const result = await attempt("emulator_run", { romPath: build.rom.path }, { ...meta, "hermretro/verify": route });
    assert.equal(result.structuredContent?.recording?.outcome, "passed", JSON.stringify(result.content));
  }
});

test("rendered HUD text survives an overlapping sprite and rejects a wrong digit on the same ROM", { skip }, async (t) => {
  const { write, root, attempt } = await cStudio(t, "Legible", meta);
  await write("assets/art/make.py", lamp + `
g.hud("LIGHT {lit}")
g.draw("signal",48,136)
for label, sync in (("frame",False),("tick",True)):
    g.test(label,"-:12",sync=sync).expect(lit=0).reads("LIGHT 0").then(
        "a:4 -:16",lit=1).reads("LIGHT 1")
    g.test(label+"_wrong","a:4 -:16",sync=sync).expect(lit=1).reads("LIGHT 2")
g.build()`);
  await promisify(execFile)(paths.emulatorPython, ["-B", "assets/art/make.py"], { cwd: root });
  const { structuredContent: build } = await attempt("rom_build");
  assert.equal(build.verification, "failed", JSON.stringify(build.diagnostics));
  assert.equal(build.routeChecks.results.length, 4);
  for (const row of build.routeChecks.results) {
    if (row.name.endsWith("_wrong")) {
      assert.equal(row.status, "failed");
      assert.match(row.problem, /Display mismatch at \((49|5[0-3]),13[6-9]\)/);
      assert.equal(row.screens.length, 1);
    } else {
      assert.equal(row.status, "passed", JSON.stringify(row));
      assert.deepEqual(row.comparisons.map((c) => c.matchedPixels), [448, 448]);
    }
  }
});

test("display failures return the panel alone or with its earlier reference", { skip }, async (t) => {
  const { write, root, attempt } = await cStudio(t, "StalePanel", meta);
  await write("assets/art/make.py", lamp + `
for label, sync in (("frame", False), ("tick", True)):
    g.test(label+"_flat","a:4 -:16",sync=sync).expect(lit=1).nonblank((32,56,8,8))
    g.test(label+"_old","a:4 -:16",sync=sync).expect(lit=1).then("-:8",lit=1).nonblank(
        (32,56,16,8),changed_from=0)
g.build()`);
  await promisify(execFile)(paths.emulatorPython, ["-B", "assets/art/make.py"], { cwd: root });
  const response = await attempt("rom_build");
  const build = response.structuredContent;
  assert.equal(build.verification, "failed", JSON.stringify(build.routeChecks));
  assert.equal(build.routeChecks.results.length, 4);
  for (const row of build.routeChecks.results) {
    assert.equal(row.status, "failed");
    if (row.name.endsWith("_flat")) {
      assert.match(row.problem, /0 pixels differ/);
      assert.equal(row.screens.length, 1);
    } else {
      assert.match(row.problem, /0 pixels changed/);
      assert.equal(row.screens.length, 2);
      assert.equal(row.screens[0].control, true);
    }
    assert.equal(row.screens.at(-1).frame, row.frame);
    assert.equal(row.screens.at(-1).ticks, row.ticks);
  }
});

test("a refusal must show a dialogue and return control after the line closes", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(talks=0)
g.player(at=(16,40))
line=g.dialogue("refusal","NOT TODAY",speed=0)
g.controls(a="++talks;"+line)
g.test("speak","-:10").expect(talks=0,dialogue=0).then(
    "a:4 -:14",talks=1,dialogue="refusal").prove("a",field="dialogue",region=(0,80,160,64),minimum=40).then(
    "a:4 -:8 right:10 -:4",dialogue=0,hero={"x":36},talks=1,overflow=0)
g.build()`,
  );
});

test(
  "an action must change the requested variable, its own screen pixels and the audible mix on this ROM",
  { skip },
  async (t) => {
    const { build, attempt } = await compose(
      t,
      lamp +
        `
g.test("click","-:12").expect(lit=0).then("a:3 -:15",lit=1).prove(
    "a",field="lit",region=(32,56,8,8),minimum=64,audio=True).then(
    "b:4 -:8",lit=0).same_as(0)
g.build()`,
    );
    const row = build.routeChecks.results[0];
    const [lit, reset] = row.comparisons;
    assert.equal(lit.pixels, 64);
    assert.ok(lit.signalFrames > 0);
    assert.equal(lit.controlSignalFrames, 0);
    assert.equal(reset.pixels, 0);
    assert.equal(row.screens, undefined);
    const result = await attempt("emulator_run", { romPath: build.rom.path }, { ...meta, "hermretro/verify": "click" });
    assert.equal(
      result.structuredContent?.recording?.outcome,
      "passed",
      JSON.stringify(result.structuredContent || result.content),
    );
  },
);

test(
  "passing variables cannot hide an absent press, invisible reward, muted channel or incomplete reset",
  { skip },
  async (t) => {
    const { write, root, attempt } = await cStudio(t, "LostLamp", meta);
    await write(
      "assets/art/make.py",
      lamp +
        `
g.test("idle","b:6 -:10").expect(lit=0).prove("b")
g.test("hidden","a:5 -:8").expect(lit=1).prove("a",region=(24,56,8,8))
g.test("silent","a:6 -:6").expect(lit=1).then("b:3 -:24",lit=0).prove("b",audio=True)
g.test("dirty","-:8").expect(overflow=0).then("a:6 -:7",overflow=0).same_as()
g.test("mask","-:8").expect(overflow=0).then("a:6 -:7",overflow=0).same_as(ignore=[(32,56,8,8)])
g.test("stale","-:8",sync=True).expect(lit=0).then("a:5 -:7",lit=1).same_as(fields=False)
g.test("coincidence","a+b:2 -:10",sync=True).expect(lit=1).prove("b",field="lit")
g.test("wrong_area","a:3 -:10",sync=True).expect(lit=1).prove("a",region=(24,56,8,8))
g.build()`,
    );
    await promisify(execFile)(paths.emulatorPython, ["-B", "assets/art/make.py"], { cwd: root });
    const response = await attempt("rom_build");
    const build = response.structuredContent;
    assert.equal(build.verification, "failed", JSON.stringify(build.routeChecks));
    const { idle, hidden, silent, dirty, mask, stale, coincidence, wrong_area } = Object.fromEntries(
      build.routeChecks.results.map((row) => [row.name, row]),
    );
    assert.match(idle.problem, /without b/);
    assert.match(hidden.problem, /0 pixels/);
    assert.match(silent.problem, /audio samples/);
    assert.match(dirty.problem, /64 pixels/);
    assert.equal(mask.status, "passed");
    assert.match(stale.problem, /64 pixels/);
    assert.match(coincidence.problem, /without b/);
    assert.equal(coincidence.status, "failed");
    assert.match(wrong_area.problem, /0 pixels/);
    for (const row of [idle, hidden, silent, dirty, stale, wrong_area]) {
      assert.equal(row.status, "failed");
      assert.equal(row.screens.length, 2);
      assert.ok(row.screens[0].control);
      assert.equal(row.screens[1].frame, row.frame);
    }
    const result = await attempt(
      "emulator_run",
      { romPath: build.rom.path },
      { ...meta, "hermretro/verify": "hidden" },
    );
    assert.equal(result.isError, true);
  },
);

test("V3 plays a 65-input live route and refuses oversized requests before the first press", { skip }, async (t) => {
  const { call, attempt, build } = await compose(t, lamp + '\ng.check("light","a:4 -:10",lit=1)\ng.build()');
  const before = await call("emulator_run", { romPath: build.rom.path, recording: false, restart: true });
  const batch = { inputs: "-:11 ".repeat(64) };
  const tap = { inputs: "a:54", expect: { variables: { lit: 1 } } };
  for (const route of [[tap, batch, batch], [tap, { inputs: "-:1 ".repeat(65) }], [tap, { inputs: "-:3547" }]]) {
    assert.equal((await attempt("emulator_step", { route })).isError, true);
    assert.equal((await call("emulator_status")).frame, before.frame);
  }
  const result = await call("emulator_step", { route: [batch, tap], includeImages: false });
  assert.equal(result.advancedFrames, 758);
  assert.equal(result.route.status, "completed");
  assert.deepEqual(result.samples.map((sample) => sample.inputIndex), [63, 64]);
});

test("V3 scales a single boot frame and refuses conflicting options before a restart", { skip }, async (t) => {
  const { call, attempt, build } = await compose(t, lamp + '\ng.check("light","a:4 -:10",lit=1)\ng.build()');
  const romPath = build.rom.path;
  const boot = { romPath, restart: true, includeImages: true, scale: 4 };
  for (const scale of [4, 5, 6]) {
    const result = await attempt("emulator_run", { ...boot, scale });
    assert.notEqual(result.isError, true, result.content[0]?.text);
    const images = result.content.filter((item) => item.type === "image");
    assert.equal(images.length, 1);
    const png = PNG.sync.read(Buffer.from(images[0].data, "base64"));
    assert.deepEqual([png.width, png.height], [160 * scale, 144 * scale]);
    const { frame } = await call("emulator_status");
    assert.deepEqual(result.structuredContent.imageDelivery, { status: "available", frame, scale });
    const observed = await attempt("emulator_observe", { scale });
    assert.deepEqual(images, observed.content.filter((item) => item.type === "image"));
  }

  await call("emulator_step", { buttons: ["a"], frames: 4, includeImages: false });
  const before = await call("emulator_status");
  for (const [args, metadata] of [
    [{ ...boot, scale: 0 }],
    [{ ...boot, scale: 1.5 }],
    [{ ...boot, scale: 7 }],
    [{ romPath, restart: true, scale: 1 }],
    [{ ...boot, includeImages: false }],
    [{ testStart: { sceneId: "start", x: 0, y: 0 }, includeImages: true, scale: 2 }],
    [{ romPath, scale: 2 }, { ...meta, "hermretro/verify": "light" }],
    [boot, {}],
    [boot, { ...meta, "hermretro/runtime": 2 }],
  ]) {
    const denied = await attempt("emulator_run", args, metadata);
    assert.equal(denied.isError, true, JSON.stringify(args));
    assert.deepEqual(await call("emulator_status"), before);
  }
  const reused = await attempt("emulator_run", { romPath, includeImages: true, scale: 1 });
  assert.equal(reused.structuredContent.imageDelivery.frame, before.frame);
  assert.deepEqual(await call("emulator_status"), before);
});

test("V3 neutral waits, sequence samples and route feedback preserve the actual ROM input", { skip }, async (t) => {
  const { call, attempt, build } = await compose(t, lamp + '\ng.check("light","a:4 -:10",lit=1)\ng.build()');
  const boot = await attempt("emulator_run", {
    romPath: build.rom.path,
    restart: true,
    recording: false,
    includeImages: true,
    tryInput: { button: "a", variable: "lit", expected: 1, hold: 4, within: 240 },
  });
  assert.equal(boot.structuredContent.inputCheck.passed, true);
  assert.equal(boot.structuredContent.inputCheck.within, 240);
  for (const [runtime, within] of [[2, 61], [3, 241]]) {
    const tryInput = { button: "a", variable: "lit", within };
    const attemptBoot = await attempt("emulator_run", { romPath: build.rom.path, tryInput }, { ...meta, "hermretro/runtime": runtime });
    assert.equal(attemptBoot.isError, true);
  }
  assert.equal(boot.content.filter((item) => item.type === "image").length, 1);
  const before = await call("emulator_status");
  assert.deepEqual(boot.structuredContent.imageDelivery, { status: "available", frame: before.frame });
  const route = [
    { inputs: "-:10", expect: { variables: { lit: 0 } } },
    { inputs: "a:4 -:8", expect: { variables: { lit: 1 } } },
    { inputs: "b:4 -:8", expect: { variables: { lit: 0 } } },
  ];
  const debug = { variableNames: ["lit"] };
  for (const bad of [
    { inputs: "a:4", debug: { variableNames: ["lit", "no_such_field"] } },
    { frames: 4, debug: { variableNames: ["no_such_field"] } },
    { route: [{ inputs: "a:4", expect: { variables: { lit: 1, "lit ": 0 } } }] },
    { route, debug: { variableNames: ["no_such_field"] } },
    { route, watch: { variableNames: ["no_such_field"] } },
    { route, buttons: [] },
    { route, sampleCount: 0 },
    { frames: 10, inputs: "a:4" },
    { inputs: [{ buttons: ["a"], frames: 3, sample: true }], sampleCount: 2 },
    { feedback: true, frames: 0, debug },
    { frames: 3, sampleCount: 2, scale: 5 },
    { frames: 4, scale: 6, imageLayout: "contact-sheet" },
    { scale: 5, route },
    { scale: 5, inputs: [{ buttons: [], frames: 2, sample: true }, { buttons: ["a"], frames: 4 }] },
    { frames: 0, buttons: ["a"], debug },
    { inputs: [{ buttons: [], frames: 2, sample: true }, { buttons: ["b"], frames: 4 }], sampleCount: 1 },
  ])
    assert.equal((await attempt("emulator_step", bad)).isError, true, JSON.stringify(bad));
  const crop = { view: "screen", rect: [0, 0, 160, 24], includeScanlineSummary: true };
  for (const limit of [0, 1.5, 41])
    assert.equal((await attempt("emulator_inspect", { ...crop, limit })).isError, true);
  const strip = await call("emulator_inspect", { ...crop, limit: 1 });
  assert.equal(strip.rows.length, 24);
  assert.deepEqual(strip.topRGB, { [strip.key["."]]: strip.rows.join("").split(".").length - 1 });
  assert.equal(strip.scanlineSummary.hardwareLimit, 10);
  const read = await call("emulator_step", { frames: 0, debug, includeImages: false });
  assert.equal(read.advancedFrames, 0);
  assert.equal(read.debug.variables[0].value, 0);
  assert.equal((await call("emulator_status")).frame, before.frame);
  const result = await call("emulator_step", { route, feedback: true, debug, watch: debug, sampleCount: 2, includeImages: false });
  assert.deepEqual(result.events.map(({ value }) => value), [1, 0]);
  assert.equal(result.imageDelivery.sampleCount, 2);
  assert.equal(result.debug.variables[0].value, 0);
  assert.equal(result.route.status, "completed");
  assert.equal(result.route.steps.length, 3);
  assert.equal(result.route.steps[1].changed, true);
  assert.ok(result.route.steps[1].signalFrames > 0);
  const samples = await call("emulator_step", {
    inputs: "a:3 -:7 b:2",
    sampleCount: 4,
    detail: "full",
    includeImages: false,
  });
  assert.deepEqual(
    samples.samples.map((s) => [s.frame - result.frame, s.inputIndex]),
    [
      [3, 0],
      [6, 1],
      [9, 1],
      [12, 2],
    ],
  );
  const wait = await call("emulator_step", { frames: 4, debug, includeImages: false });
  assert.equal(wait.frame, samples.frame + 4);
  assert.equal(wait.debug.variables[0].value, 0);
  const miss = await call("emulator_step", {
    route: [{ inputs: "-:2", expect: { variables: { lit: 1 } } }, route[1]],
    debug,
    feedback: true,
    sampleCount: 2,
    includeImages: false,
  });
  assert.equal(miss.route.status, "stopped");
  assert.equal(miss.route.steps.length, 1);
  assert.match(miss.route.steps[0].problem, /Expected lit=1/);
  assert.equal(miss.debug.variables[0].value, 0);
  assert.equal(miss.imageDelivery.sampleCount, 1);
  assert.equal(miss.frame, wait.frame + 2);
  const tap = await call("emulator_step", {
    inputs: [{ buttons: ["a"], frames: 8, sample: true }],
    sampleCount: 1,
    feedback: true,
    watch: debug,
    includeImages: false,
  });
  assert.equal(tap.imageDelivery.sampleCount, 1);
  assert.equal(tap.changed, true);
  assert.ok(tap.signalFrames > 0);
  assert.equal(tap.measuredFrames, 8);
  assert.equal(tap.events[0].value, 1);
  for (const [name, args, scale] of [
    ["emulator_observe", {}, 6],
    ["emulator_step", { inputs: [{ buttons: [], frames: 2, sample: true }] }, 5],
  ]) {
    for (const [runtime, invalid] of [[2, 5], [3, 7]]) {
      assert.equal((await attempt(name, { ...args, scale: invalid }, { ...meta, "hermretro/runtime": runtime })).isError, true);
    }
    const zoom = await attempt(name, { ...args, scale });
    const png = PNG.sync.read(Buffer.from(zoom.content.find((item) => item.type === "image").data, "base64"));
    assert.deepEqual([png.width, png.height], [160 * scale, 144 * scale]);
  }
  assert.equal((await call("emulator_status")).frame, tap.frame + 2);
  const repeated = await call("emulator_step", {
    inputs: [{ buttons: ["b"], frames: 4 }, { buttons: [], frames: 8 }],
    route: [route[2]],
    debug,
    feedback: true,
    includeImages: false,
  });
  assert.equal(repeated.frame, tap.frame + 14);
  assert.equal(repeated.route.asserted, true);
  assert.equal(repeated.debug.variables[0].value, 0);
  assert.equal(repeated.route.steps[0].measuredFrames, 12);
});
