import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { add, starter, modify, archive, nativeBuild } from "./native-project.mjs";
import { compose, skip, paths } from "./fixture.mjs";

test("a clipped window moves by pixels per tick, finishes on odd endpoints and rewinds", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(landed=0)
g.ui.overlay(x=1,y=7,cutoff=120).fill(2,rows=4)
g.hud("SHOP",row=1)
go=g.task("shop",("do","hr_overlay_move(17,12,0)"),("until","!HR_OVERLAY_MOVING"),("do","++landed"),start=False)
g.controls(start=go,phase="input",a="hr_overlay_move(20,9,2)",b="hr_overlay(80,135)")
g.rewind(steps=8,every=1)
g.test("panel","start:1 -:3",sync=True).expect(hr_window_left=9,hr_window_top=12,landed=0).then(
    "-:8",hr_window_left=17,hr_window_top=12,hr_window_bottom=44,landed=1
).then("a:1 -:2",hr_window_left=19,hr_window_top=10).then(
    "select:4",hr_window_left=17,hr_window_top=12
).then("b:1 -:8",hr_window_top=144,overflow=0)
g.build()`,
  );
});

test("scripted blackouts cover a room swap, then restore live palettes on DMG and CGB", { skip }, async (t) => {
  const { build } = await compose(
    t,
    `from hermretro import Game
g=Game(target="compatible",shade=0,waiting=0)
g.terrain("x",[[1]*8]*8)
g.terrain("o",[[2]*8]*8)
g.room("cove",["x"*20]*18)
g.room("cabin",["o"*20]*18)
g.transition(automatic=False)
g.task("door",("press","a"),("until","hr_screen_fade(HR_FADE_BLACK,1)"),("until","!HR_FADING"),
    ("do","hr_go(ROOM_cabin,-1,-1)"),room="cove")
g.task("lights",("press","b"),("until","hr_screen_fade(HR_FADE_CLEAR,1)"),("until","!HR_FADING"),
    ("do","waiting=1"),room="cabin")
g.native("shade=hr_fade.level;",phase="render")
g.test("black","-:8 a:4 -:32").expect(room="cabin",shade=5,waiting=0).then(
    "b:4 -:32",room="cabin",shade=0,waiting=1,overflow=0)
g.build()`,
  );
  const script = fileURLToPath(new URL("./screen_fades.py", import.meta.url));
  await promisify(execFile)(paths.emulatorPython, ["-B", script, build.rom.path], { timeout: 30000 });
});

test(
  "both Studio engines reach the same window, clipped area and fade endpoints",
  { skip, timeout: 120000 },
  async (t) => {
    const project = await starter(t);
    let serial = 0;
    const event = (name, args = {}) => ({ id: "view" + serial++, command: "EVENT_" + name, args });
    await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
      scene.script = [
        event("OVERLAY_SHOW", { x: 2, y: 3, color: "black" }),
        event("OVERLAY_SET_SCANLINE_CUTOFF", { units: "tiles", y: { type: "number", value: 7 } }),
        event("OVERLAY_MOVE_TO", { x: 5, y: 4, speed: 0 }),
        event("AWAIT_INPUT", { input: ["a"] }),
        event("OVERLAY_HIDE"),
        event("FADE_OUT", { speed: 1 }),
        event("AWAIT_INPUT", { input: ["b"] }),
        event("FADE_IN", { speed: 1 }),
        event("OVERLAY_SHOW", { x: 4, y: 3, color: "black" }),
      ];
    });
    const { build } = await compose(
      t,
      `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
g=p.game()
g.test("window","-:64").expect(hr_window_left=40,hr_window_top=32,hr_window_bottom=56).then(
    "a:4 -:35",hr_window_top=144
).then("b:4 -:36",hr_window_left=32,hr_window_top=24,hr_window_bottom=56,overflow=0)
g.build()`,
      await archive(project),
    );
    const { rom, defs } = await nativeBuild(project);
    const addresses = ["_win_pos_x", "_win_pos_y", "_overlay_cut_scanline", "_fade_timer"].map((key) => defs.get(key));
    assert.ok(
      addresses.every((value) => value >= 0xc000 && value < 0xe000),
      JSON.stringify(addresses),
    );
    await promisify(execFile)(
      paths.emulatorPython,
      [
        "-B",
        fileURLToPath(new URL("./studio_presentation.py", import.meta.url)),
        rom,
        build.rom.path,
        ...addresses.map(String),
      ],
      { timeout: 30000 },
    );
  },
);

for (const speed of [2, 0]) {
  test(`Studio room travel at speed ${speed} covers setup and restores the return position`, { skip }, async (t) => {
    const project = await starter(t);
    let serial = 0;
    const event = (command, args = {}) => ({ id: "edge" + serial++, command: "EVENT_" + command, args });
    const wait = (button) => event("AWAIT_INPUT", { input: [button] });
    const number = (value) => ({ type: "number", value });
    await modify(project, "project/variables.gbsres", (row) => {
      row.variables = [{ id: "0", name: "shift", symbol: "var_shift" }];
    });
    let dock;
    await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
      dock = {
        ...scene,
        id: "dock",
        name: "Dock",
        symbol: "scene_dock",
        _index: 1,
        collisions: Array.from({ length: 360 }, (_, i) => (i === 6 * 20 + 9 ? "0f!" : "00!")).join(""),
        autoFadeSpeed: 1,
        script: [wait("b"), event("SCENE_POP_ALL_STATE", { fadeSpeed: speed ? 1 : 0 })],
      };
      scene.script = [
        wait("a"),
        event("SCENE_PUSH_STATE"),
        event("SWITCH_SCENE", {
          sceneId: dock.id,
          x: { type: "add", valueA: number(5), valueB: { type: "variable", value: "0" } },
          y: number(7),
          direction: "up",
          fadeSpeed: String(speed),
        }),
      ];
    });
    await add(project, "project/scenes/dock/scene.gbsres", dock);
    const { build } = await compose(
      t,
      `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
g=p.game()
shift=p.name("variable","0")
g.state(shade=0,stored=0,anchor=0)
g.native(f"if (pressed & J_START) {shift} = (held & J_RIGHT) ? 8192 : 4;",phase="input")
g.native("shade=hr_fade.level; stored=hr_progress.depth; anchor=hero.x;",phase="render")
g.native("if (pressed & J_SELECT) hr_clear_returns();",phase="input")
g.test("intro","-:4",sync=True).expect(shade=3,stage=0).then("-:5",shade=0)
g.test("out","-:30 a:4 -:4",sync=True).expect(stage=${speed ? 0 : 1},stored=1).then(
    "-:52",stage=1,shade=0,hero={"x":40,"y":48},facing=4
).then("b:4 -:48",stage=0,hero={"x":72,"y":64},stored=0,shade=0,overflow=0)
g.test("empty","-:30 a:4 -:60 select:1 -:3 b:4 -:38",sync=True).expect(
    stage=1,shade=0,stored=0,overflow=8)
for case,keys in (("blocked","start"),("wrapped","start+right")):
    g.test(case,"-:30 "+keys+":2 -:3 a:4 -:42",sync=True).expect(
        stage=0,shade=0,hero={"x":72,"y":64},overflow=8)
g.build()`,
      await archive(project),
    );
    const { rom, defs } = await nativeBuild(project);
    const script = fileURLToPath(new URL("./studio_travel.py", import.meta.url));
    const timer = defs.get("_fade_timer"),
      x = defs.get("_actors") + 1;
    assert.ok([timer, x].every((n) => n >= 0xc000 && n < 0xe000));
    await promisify(execFile)(
      paths.emulatorPython,
      ["-B", script, rom, build.rom.path, String(timer), String(x), String(speed)],
      { timeout: 30000 },
    );
  });
}
