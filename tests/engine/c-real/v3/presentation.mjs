import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { starter, modify, archive, nativeBuild } from "./native-project.mjs";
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
