import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { existsSync } from "node:fs";
import { copyFile, readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { promisify } from "node:util";

import { runtimeExecutablePaths } from "../../../engine/src/platform.js";
import { cGame, cStudio } from "../c-game-fixture.mjs";

const toolchainRoot = process.env.GB_STUDIO_TOOLCHAIN_ROOT;
const paths = toolchainRoot && runtimeExecutablePaths(toolchainRoot);
const skip =
  !paths || !existsSync(paths.gbdkCompiler) || !existsSync(paths.emulatorPython)
    ? "Set GB_STUDIO_TOOLCHAIN_ROOT to test HermRetro games with GBDK and PyBoy"
    : false;
const meta = { "hermretro/runtime": 2, "hermretro/playtests": true };
const options = { toolchainRoot, runtimeVersion: 2 };
const script = "assets/art/make.py";
const switches = `from studio import Game, Paint, scene, sprite_flat, motif
p=Paint(160,144,"191427 7ca090 ff9937")
p.box(0,85,159,120,1)
scene("balcony",p.image)
sprite_flat("fox",up=motif("..1 .11 111 121 121 111 111","ff9937 340031",mirror=True))
g=Game(x=10,y=80,score=0,count=0,z=-24)
g.pool("guards",2,"x y")
g.room("balcony")
g.room("balcony",x=50,lights=[(58,80)])
g.keep("score")
g.walk(2)
g.triggers("lights",[(18,80),(26,80)],"fox_up",radius=2,hit="score+=1;spawn(guards,it.x,it.y+18)")
g.on(1,"it.x-=1;count+=1",each="guards")
g.on("tapB","lose()")
g.on("not lights_left and A","next()")
g.draw("fox_up")
g.draw("fox_up","it.x","it.y",each="guards")
g.hud("L {lights_left} COUNT {count:3}")
g.hud("WON",when="won")
g.route("finish",("right:4 -:2",dict(x=18,score=1)),("right+a:4 -:8",dict(stage=1,score=2)),("right+a:7 -:3",dict(won=1,score=3)),screen=True)
g.goal("first",["left:1","right:2"],dict(score=1))
g.route("bad",("right:4",dict(x=18)),("left:1",dict(x=35)),("right:3",dict(z=-25)))
g.native("z = -553;")
g.goal("blocked",["a:2","right:3"],dict(x=13),depth=3)

g.write()`;

async function convert({ root, write }, source) {
  await write(script, source);
  await promisify(execFile)(paths.emulatorPython, ["-B", script], { cwd: root, timeout: 30000 });
}

test(
  "generated game searches on ROM, reuses inputs after an edit, and records only verified fresh play",
  { skip },
  async (t) => {
    const studio = await cStudio(t, "Echo", meta);
    const { root, write, attempt, call } = studio;
    await convert(studio, switches);
    const info = await call("project_inspect", { summary: true });
    assert.deepEqual(info.lastConversion.groups, ["guards", "lights"]);
    assert.equal(info.lastConversion.rooms, 2);
    const legacy = await attempt("project_inspect", { summary: true }, {});
    assert.equal(legacy.structuredContent.lastConversion, undefined);
    const made = await attempt("rom_build", { detail: "full" });
    const { rom, routeChecks } = made.structuredContent;
    assert.ok(rom, JSON.stringify(made.structuredContent.diagnostics));
    const check = (name) => routeChecks.results.find((row) => row.name === name);
    assert.equal(check("first").source, "search");
    assert.equal(check("first").status, "passed");
    assert.equal(check("blocked").status, "failed");
    assert.equal(check("blocked").source, "search");
    assert.equal(check("bad").step, 1);
    assert.deepEqual(check("bad").expected, { x: 35 });
    assert.equal(check("bad").observed.variables[0].value, 16);
    assert.equal(check("bad").screens[0].frame, 125);
    assert.equal(check("finish").status, "passed");
    assert.equal(made.content.filter((i) => i.type === "image").length, 3);

    const romPath = rom.path;
    const boot = await call("emulator_run", { romPath, restart: true });
    const replay = await call("emulator_step", { savedRoute: "finish", includeImages: false });
    assert.equal(replay.route.status, "completed");
    assert.equal(replay.startFrame, boot.frame);
    const verify = (name, args = {}) =>
      attempt("emulator_run", { romPath, ...args }, { ...meta, "hermretro/verify": name });
    for (const denied of [await verify("bad"), await verify("finish", { initialFrames: 10 })])
      assert.equal(denied.isError, true);
    assert.equal((await call("emulator_status")).frame, replay.frame);

    // Re-converting just the checks leaves the old ROM on disk. Neither a
    // live step nor delivery may replay an assertion the author replaced.
    for (const changed of [
      switches.replace("won=1,score=3", "won=0,score=3"),
      switches.replace('g.route("finish"', 'g.route("renamed"'),
    ]) {
      await convert(studio, changed);
      const live = await attempt("emulator_step", { savedRoute: "finish" });
      for (const refused of [live, await verify("finish")]) {
        assert.equal(refused.isError, true);
        assert.match(refused.content[0].text, /Route changed/);
      }
      assert.equal((await call("emulator_status")).frame, replay.frame);
    }

    // One room value changes. New bytes must pass the same inputs before the
    // recipe is available on the new cartridge. The live old ROM stays put.
    await convert(studio, switches.replace("z=-24", "z=-26"));
    const edited = await call("rom_build");
    assert.notEqual(edited.rom.sha256, rom.sha256);
    assert.equal(edited.incremental.compiled, 1);
    assert.equal(edited.routeChecks.results.find((r) => r.name === "first").source, "replay");
    assert.equal((await attempt("emulator_step", { savedRoute: "first" })).isError, true);
    assert.equal((await call("emulator_status")).frame, replay.frame);

    const run = (await verify("finish")).structuredContent;
    assert.equal(run.romSha256, edited.rom.sha256);
    assert.ok(run.finishRun, JSON.stringify(run));
    assert.equal(run.finishRun, run.recording.sessionId);
    assert.equal(run.recording.status, "stopped");
    assert.equal(run.recording.outcome, "passed");
    assert.deepEqual(
      run.verification.steps.map((s) => s.frame),
      [126, 138, 148],
    );
    assert.equal(run.verification.steps.at(-1).values.won, 1);
    assert.ok(run.verification.steps.every((s) => s.toActionIndex > 0));
    const manifest = JSON.parse(await readFile(path.join(run.recording.recordingPath, "recording.json"), "utf8"));
    assert.equal(manifest.sessionId, run.finishRun);

    await write("src/oops.c", "invalid syntax\n");
    assert.equal((await call("rom_build")).success, false);
    assert.equal((await verify("finish")).isError, true);
    assert.equal((await readFile(path.join(root, "build/game.gbc"))).length, rom.sizeBytes);
  },
);

test("hand-written C records only the unchanged passing file route with a final assertion", { skip }, async (t) => {
  const { write, call, attempt } = await cStudio(t, "Lights", meta);
  const steps = [
    { inputs: "-:2" },
    { inputs: "right:60", until: { variable: "x", above: 35 } },
    { inputs: "right:60", until: { variable: "stars", equals: 1 }, expect: { variables: { stars: 1 } } },
  ];
  const routes = {
    "first-star": { steps, screens: [] },
    unchecked: steps.slice(0, 1),
    waiting: steps.slice(0, 2),
    impossible: [{ inputs: "left+right:2", expect: { variables: { stars: 0 } } }],
  };
  const save = () => write("play-routes.json", JSON.stringify(routes));
  await save();
  const built = await call("rom_build");
  const romPath = built.rom.path;
  const invalid = built.routeChecks.results.find(({ name }) => name === "impossible");
  assert.equal(invalid.status, "error");
  assert.match(invalid.problem, /opposite directions/);
  const verify = (name) => attempt("emulator_run", { romPath }, { ...meta, "hermretro/verify": name });
  const result = await verify("first-star");
  assert.notEqual(result.isError, true, JSON.stringify(result.content[0]));
  const { recording, finishRun, verification } = result.structuredContent;
  assert.ok(finishRun);
  assert.equal(finishRun, recording.sessionId);
  assert.equal(verification.steps.at(-1).values.stars, 1);
  assert.equal(verification.steps.at(-1).frame, built.routeChecks.results[0].frame);
  assert.ok(verification.steps[0].toActionIndex < verification.steps[2].toActionIndex);
  assert.equal(verification.steps[1].values, undefined);
  for (const name of ["unchecked", "waiting", "impossible"]) assert.equal((await verify(name)).isError, true);
  const live = await call("emulator_run", { romPath, restart: true });
  const opposite = await attempt("emulator_step", { savedRoute: "impossible" });
  assert.equal(opposite.isError, true);
  assert.match(opposite.content[0].text, /opposite directions/);
  assert.equal((await call("emulator_status")).frame, live.frame);
  steps[0].inputs = "-:7";
  await save();
  const stale = await verify("first-star");
  assert.equal(stale.isError, true);
  assert.match(stale.content[0].text, /Route changed/);
  assert.equal((await call("emulator_status")).frame, live.frame);
  const edited = await call("emulator_step", { savedRoute: "first-star", includeImages: false });
  assert.equal(edited.route.steps[0].frame, live.frame + 7);
});

test(
  "direct C can search for a goal, replay it after an edit and verify only the current inputs",
  { skip },
  async (t) => {
    const { write, call, attempt } = await cStudio(t, "Crossing", meta);
    await write(
      "src/main.c",
      `#pragma bank 255
#include "core.h"
typedef struct { int8_t x; uint16_t score; } actor_t;
actor_t actors[2];
void game(void) BANKED {
    scene(&coast);
    actors[1].x = -20;
    while (!(pressed & J_START)) frame();
    actors[1].score = 65535;
    for (;;) {
        frame();
        if (held & J_RIGHT) ++actors[1].x;
        if (held & J_LEFT) --actors[1].x;
    }
}
`,
    );
    const expect = { "actors[1].x": -10, "actors[1].score": 65535 };
    const goal = { moves: ["left:2", "right:2"], setup: "start:4 right:6", expect, depth: 4 };
    const save = () =>
      write(
        "play-routes.json",
        JSON.stringify({
          target: goal,
          broken: [{ inputs: "left:4", expect: { variables: { "actors[1].x": -19 } } }],
          tooLarge: { ...goal, expect: { "actors[1].x": 129 } },
        }),
      );
    await save();
    const built = await call("rom_build");
    const [found, missed, tooLarge] = built.routeChecks.results;
    assert.equal(found.status, "passed");
    assert.equal(found.source, "search");
    assert.equal(missed.status, "failed");
    assert.deepEqual(missed.expected, { "actors[1].x": -19 });
    assert.equal(missed.observed.variables[0].value, -20);
    assert.equal(tooLarge.status, "error");
    assert.match(tooLarge.problem, /does not fit/);
    assert.ok(missed.screens.length);
    await write("src/extra.c", "#pragma bank 255\nconst unsigned char marker[] = { 7, 19, 240 };\n");
    const next = await call("rom_build");
    assert.notEqual(next.rom.sha256, built.rom.sha256);
    assert.equal(next.routeChecks.results[0].source, "replay");
    const romPath = next.rom.path;
    const verify = () => attempt("emulator_run", { romPath }, { ...meta, "hermretro/verify": "target" });
    const run = (await verify()).structuredContent;
    assert.ok(run.finishRun);
    assert.equal(run.verification.steps[0].frame, 130);
    assert.deepEqual(run.verification.steps[1].values, expect);
    const boot = () => call("emulator_run", { romPath, restart: true });
    const useGoal = () => attempt("emulator_step", { savedRoute: "target", includeImages: false });
    await boot();
    assert.equal((await useGoal()).structuredContent.route.status, "completed");
    const fresh = await boot();
    goal.setup = "-:10";
    await save();
    for (const stale of [await verify(), await useGoal()]) {
      assert.equal(stale.isError, true);
      assert.match(stale.content[0].text, /Route changed/);
    }
    assert.equal((await call("emulator_status")).frame, fresh.frame);
    const unchanged = await call("rom_build");
    assert.equal(unchanged.rom.sha256, next.rom.sha256);
    assert.equal(unchanged.routeChecks.results[0].status, "failed");
    assert.equal((await verify()).isError, true);
  },
);

test("V2 starts without input or artwork and hands off only the loop to C", { skip }, async (t) => {
  const studio = await cStudio(t, "Cycle", { ...meta, "hermretro/foundation": "runtime" });
  const { call, root, write } = studio;
  assert.doesNotMatch(await readFile(path.join(root, "src/main.c"), "utf8"), /ship|stars|collect/);
  const source = `from studio import Game
g=Game(daylight=0, chord=0)
g.loop(start="immediate", restart="manual")
g.on("age==4", "daylight=1;win()")
g.on("released(B) and A", "chord+=1")
g.on("tapStart", "daylight+=1")
g.route("cycle",("-:40",dict(daylight=1, won=1)),("a+b:6 a:5 start:5 -:3",dict(chord=1,daylight=2)))
g.write()
`;
  await convert(studio, source);
  const first = (await call("project_inspect", { summary: true })).lastConversion;
  assert.equal(first.rooms, 0);
  assert.equal(first.loop, "immediate");
  assert.equal(first.restart, "manual");
  const check = async () => {
    const build = await call("rom_build");
    assert.equal(build.success, true, JSON.stringify(build.diagnostics));
    assert.equal(build.routeChecks.results[0].status, "passed", JSON.stringify(build.routeChecks));
    return build.rom.sha256;
  };
  const original = await check();
  await convert(studio, source.replace("g.write()", "g.write(own_loop=True)"));
  await write("src/main.c", `#pragma bank 255
#include "baked/art_hr.h"

void game(void) BANKED {
    hr_enter(0, 1);
    fade(4);
    for (;;) {
        frame();
        hr_step();
        if (tick & 1) hr_paint();
    }
}
`);
  assert.equal((await call("project_inspect", { summary: true })).lastConversion.loop, "custom");
  assert.notEqual(await check(), original);
});

test("bare V2 boots, compiles arbitrary GBDK and records a passive observation", { skip }, async (t) => {
  const { call, write, root, attempt } = await cStudio(t, "Tide", { ...meta, "hermretro/foundation": "bare" });
  assert.deepEqual((await readdir(root)).sort(), ["gbdk.json", "src"]);
  assert.deepEqual(await readdir(path.join(root, "src")), ["main.c"]);
  assert.deepEqual((await call("project_inspect", {summary:true})).settings.wramBanks, {});
  await write("src/main.c", `#include <gb/gb.h>
uint16_t current;
void main(void) {
    for (;;) {
        vsync();
        if (current < 7) ++current;
    }
}
`);
  await write("play-routes.json", JSON.stringify({ observe: [{inputs:"-:30",expect:{variables:{ current:7 }}}] }));
  const build = await call("rom_build");
  assert.equal(build.success, true, JSON.stringify(build.diagnostics));
  assert.equal(build.routeChecks.results[0].status, "passed", JSON.stringify(build.routeChecks));
  const replay = await attempt("emulator_run", {romPath:build.rom.path}, {...meta,"hermretro/verify":"observe"});
  assert.ok(replay.structuredContent.finishRun, JSON.stringify(replay.content[0]));
  assert.equal(replay.structuredContent.verification.steps[0].values.current, 7);
});

test("bare V2 can use both ends of all sixteen cartridge RAM banks without a journal", { skip }, async (t) => {
  const { call, write, root } = await cStudio(t, "Archive", { ...meta, "hermretro/foundation": "bare" });
  const settings = JSON.parse(await readFile(path.join(root, "gbdk.json"), "utf8"));
  await write("gbdk.json", JSON.stringify({ ...settings, saveKiB: 128 }));
  await write("src/main.c", `#include <gb/gb.h>
uint8_t verified;
void main(void) {
    volatile uint8_t *ram = (volatile uint8_t *)0xA000;
    uint8_t bank;
    ENABLE_RAM;
    for (bank = 0; bank < 16; ++bank) {
        SWITCH_RAM(bank);
        ram[0] = bank + 1;
        ram[8191] = bank + 17;
    }
    for (bank = 0; bank < 16; ++bank) {
        SWITCH_RAM(bank);
        if (ram[0] == bank + 1 && ram[8191] == bank + 17) ++verified;
    }
    DISABLE_RAM;
    for (;;) vsync();
}
`);
  const banks = [{ inputs: "-:30", expect: { variables: { verified: 16 } } }];
  await write("play-routes.json", JSON.stringify({ banks }));
  const build = await call("rom_build");
  assert.equal(build.success, true, JSON.stringify(build.diagnostics));
  const rom = await readFile(build.rom.path);
  assert.equal(rom[0x147], 0x1b);
  assert.equal(rom[0x149], 0x04);
  assert.equal(build.routeChecks.results[0].status, "passed", JSON.stringify(build.routeChecks));
});

test("Python preview is tentative, data banks stay independent, copied C is editable", { skip }, async (t) => {
  const studio = await cStudio(t, "Harbor", meta);
  const { root, write, call } = studio;
  const source = switches.slice(0, switches.indexOf('g.route("bad"')) + `
from studio import songs
songs("assets/art/music.song")
g.on("tapA", "sound(blip)")
g.write()
`;
  await convert(studio, source);
  const built = await call("rom_build");
  const step = built.routeChecks.results.find((r) => r.name === "first");
  assert.equal(step.source, "preview");
  assert.equal(step.status, "passed");
  assert.equal(step.screens, undefined);
  const baked = path.join(root, "src/baked");
  for (const file of await readdir(baked)) {
    if (file.startsWith("art_hr")) await copyFile(path.join(baked, file), path.join(root, "src", file));
  }
  await convert(studio, source.replace("g.write()", "g.write(detached=True)"));
  assert.ok(!(await readdir(baked)).some((p) => p.startsWith("art_hr")));
  const edited = await readFile(path.join(root, "src/art_hr_rules.c"), "utf8");
  await write("src/art_hr_rules.c", edited.replace("hr_step();", "hr_step(); z = -41;"));
  const next = await call("rom_build");
  assert.equal(next.success, true, JSON.stringify(next.diagnostics));
  assert.equal(next.routeChecks.results.find((r) => r.name === "finish").status, "passed");
  assert.notEqual(built.rom.sha256, next.rom.sha256);
});

test("a later room bank restores actors and signed arithmetic agrees with preview", { skip }, async (t) => {
  const studio = await cStudio(t, "Signal", meta);
  await convert(
    studio,
    `from studio import Game, Paint, scene
scene("bay", Paint(160,144,"123455").image)
g=Game(x=32767,y=-32768,rem=0,quotient=0,hit=0,z=0,light=0)
g.pool("boats",96,"x y dx dy")
for n in range(16):
    g.room("bay",boats=[(n,3,-1,-2)])
g.on("tapStart","go(15)")
g.on("tapA","x+=1;y-=1;rem=(-7)%3;quotient=(-7)//3;hit=near(x,0,y,0,4)")
g.on("tapA","it.x+=it.dx;z=it.x*it.dy",each="boats")
g.on("tapB","light=1")
g.goal("switchOn",["b:6"],{"light":1})
expected=dict(x=-32768,y=32767,rem=2,quotient=-3,hit=0,z=-28)
path="start:2 -:18 a:4 -:2"
preview=g.play(path)
assert all(preview[k]==v for k,v in expected.items())
g.check("endpoints",path,**expected)
g.write()\n`,
  );
  const files = await readdir(path.join(studio.root, "src/baked"));
  assert.equal(files.filter((name) => /^art_hr_map\d+\.c$/.test(name)).length, 2);
  const built = await studio.call("rom_build");
  assert.equal(built.success, true, JSON.stringify(built.diagnostics));
  const { results } = built.routeChecks;
  assert.deepEqual(
    results.map(({ status, source }) => [status, source]),
    [
      ["passed", "fixed"],
      ["passed", "preview"],
    ],
    JSON.stringify(results),
  );
});

test("adding a generated bank leaves ordinary objects warm but cannot shadow a C dependency", { skip }, async (t) => {
  const files = {
    "gbdk.json": JSON.stringify({ name: "Banks", hermretro: 2 }),
    "src/main.c": "int key; int value(void); void main(void) { key = value(); for (;;) {} }\n",
    "src/art_day.c": "#define DAY 2\n",
    "src/baked/art_rules.c": '#include "art_day.c"\nint value(void) { return DAY; }\n',
  };
  // Use an ordinary C project without artwork conversion to exercise a
  // legitimately included .c even when a generated name can shadow it.
  const digest = (await import("node:crypto")).createHash;
  const seal = () => {
    const hash = (data) => digest("sha256").update(data).digest("hex");
    files["assets/preview.png"] = "fixture";
    const outputs = Object.fromEntries(
      Object.entries(files)
        .filter(([key]) => key.startsWith("src/baked/art_"))
        .map(([key, val]) => [path.basename(key), hash(val)]),
    );
    files["src/baked/index.json"] = JSON.stringify({ inputs: {}, outputs, preview: hash("fixture") });
  };
  seal();
  const game = await cGame(t, files);
  const first = (await game.build(options)).result;
  assert.equal(first.success, true, JSON.stringify(first.diagnostics));
  files["src/baked/art_day.c"] = "#define DAY 4\n";
  seal();
  for (const key of ["src/baked/index.json", "src/baked/art_day.c"])
    await writeFile(path.join(game.root, key), files[key]);
  const edited = (await game.build(options)).result;
  assert.equal(edited.success, true, JSON.stringify(edited.diagnostics));
  assert.ok(edited.incremental.reused >= 1);
  assert.notEqual(edited.rom.sha256, first.rom.sha256);
  const clean = await cGame(t, files);
  const cold = (await clean.build(options)).result;
  assert.equal(cold.incremental.reused, 0);
  assert.equal(cold.rom.sha256, edited.rom.sha256);
});
