import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { PNG } from "pngjs";
import { starter, modify, archive, nativeBuild, add } from "./native-project.mjs";
import { compose, skip, paths } from "./fixture.mjs";

async function artwork(project, type, id, size, ink) {
  const tile = new PNG({ width: size, height: size });
  tile.data.fill(255);
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) {
      const offset = 4 * (y * size + x);
      if (ink(x, y)) tile.data.fill(0, offset, offset + 3);
    }
  const filename = id + ".png";
  const name = "assets/" + type + "s/" + filename;
  await add(project, name, PNG.sync.write(tile));
  await add(project, name + ".gbsres", {
    _resourceType: type,
    id,
    name: id,
    filename,
    symbol: type + "_" + id,
    width: size / 8,
    height: size / 8,
    imageWidth: size,
    imageHeight: size,
    numTiles: (size * size) / 64,
  });
}

test("V3 timed text ignores early input and narrow menus clamp their preferred row", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(picked=9,closed=0)
g.ui.frame("round")
g.dialogue("radio","Hold",button="b",box=g.ui.box(position="top",delay=15,fast=False),speed=4,on_close="closed=1")
g.menu("dock",["Buy","Exit"],button="start",box=g.ui.box(width=10,layout="list",initial="picked"),result="picked")
g.test("radio","b:2 -:1 a:2 -:3",sync=True).expect(closed=0,dialogue="radio").then(
    "-:12",closed=0
).then("-:16",closed=1,dialogue=0).then("start:4 -:5",dialogue="dock",choice="Exit",hr_window_left=80).then(
    "left:3 -:4 a:4 -:5",picked=1,dialogue=0,overflow=0)
g.build()`,
  );
});

test(
  "Studio portraits, top text, choice, list and column menus preserve pixels and input results",
  {
    skip,
    timeout: 120000,
  },
  async (t) => {
    const project = await starter(t);
    await artwork(project, "avatar", "keeper", 16, (x, y) => x === y || (x >= 3 && x < 6 && y < 10));
    await artwork(project, "tileset", "edge", 24, (x, y) => x === 3 || x === 20 || y === 3 || y === 20);
    const names = ["answer", "list", "grid", "dismiss", "done"];
    await modify(project, "project/variables.gbsres", (row) => {
      row.variables = names.map((name, i) => ({ id: String(i), name, symbol: "var_" + name }));
    });
    let id = 0;
    const event = (name, args = {}) => ({ id: "text" + id++, command: "EVENT_" + name, args });
    await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
      scene.script = [
        event("SET_DIALOGUE_FRAME", { tilesetId: "edge" }),
        event("TEXT", { text: "Dock", position: "top", avatarId: "keeper", closeButton: "b" }),
        event("SET_DIALOGUE_FRAME", { tilesetId: "" }),
        event("CHOICE", { variable: "0", trueText: "Pass", falseText: "Stay" }),
        event("SET_VALUE", { variable: "1", value: { type: "number", value: 2 } }),
        event("MENU", { variable: "1", layout: "menu", items: 3, option1: "Low", option2: "Mid", option3: "High" }),
        event("MENU", {
          variable: "2",
          layout: "dialogue",
          items: 6,
          option1: "N",
          option2: "S",
          option3: "E",
          option4: "W",
          option5: "NE",
          option6: "SE",
          cancelOnLastOption: true,
        }),
        event("SET_VALUE", { variable: "3", value: { type: "number", value: 2 } }),
        event("MENU", { variable: "3", layout: "menu", items: 2, option1: "Yes", option2: "No", cancelOnB: true }),
        event("TEXT", { text: "Open", closeWhen: "notModal" }),
        event("AWAIT_INPUT", { input: ["select"] }),
        event("DIALOGUE_CLOSE_NONMODAL"),
        event("TEXT", { text: "Ready", closeWhen: "text", closeDelayFrames: 12, closeDelayUnits: "frames" }),
        event("INC_VALUE", { variable: "4" }),
      ];
    });
    const { build } = await compose(
      t,
      `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
g=p.game()
answer,menu,grid,dismiss,done=[p.name("variable",str(i)) for i in range(5)]
g.test("keeper","-:32 a:4 -:12",sync=True).expect(dialogue=1,dialogue_frame=2,hr_window_top=0,hr_window_bottom=32).then("b:4 -:15",dialogue=2,choice=0,dialogue_frame=1).then(
    "a:4 -:16",dialogue=3,choice=1,hr_window_left=80,**{answer:1}
).then("right:4 -:6 a:4 -:18",dialogue=4,choice=0,**{menu:3}).then(
    "right:4 -:6 down:4 -:8",choice=5
).then("a:4 -:14",dialogue=5,choice=1,**{grid:0}).then(
    "b:4 -:24",dialogue=6,**{dismiss:0,done:0}
).then("select:4 -:57",dialogue=0,overflow=0,**{done:1})
g.check("decline","-:32 b:4 -:15 down:4 -:6 a:4 -:21",dialogue=3,**{answer:0})
g.build()`,
      await archive(project),
    );
    const { rom, defs } = await nativeBuild(project);
    const slots = ["_script_memory", "_win_pos_x", "_win_pos_y"].map((key) => defs.get(key));
    assert.ok(
      slots.every((x) => x >= 0xc000 && x < 0xe000),
      JSON.stringify(slots),
    );
    const probe = fileURLToPath(new URL("./studio_text.py", import.meta.url));
    await promisify(execFile)(
      paths.emulatorPython,
      ["-B", probe, rom, build.rom.path, ...slots.map(String), ...names],
      { timeout: 30000 },
    );
  },
);

test("an unclosed notice yields to modal Studio text and a close event may be a no-op", { skip }, async (t) => {
  const project = await starter(t);
  await modify(project, "project/scenes/start/scene.gbsres", (row) => {
    row.script = [
      { command: "EVENT_DIALOGUE_CLOSE_NONMODAL" },
      {
        command: "EVENT_TEXT",
        args: { text: "Hint", closeWhen: "notModal", position: "top", showFrame: false, textX: 0, textY: 0 },
      },
      { command: "EVENT_WAIT", args: { units: "frames", frames: 45 } },
      { command: "EVENT_TEXT", args: { text: ["Next", "Done"], closeButton: "any" } },
    ];
  });
  await compose(
    t,
    `from hermretro import StudioProject
g=StudioProject("assets/source.zip").game()
g.test("next","-:20",sync=True).expect(dialogue=1,dialogue_frame=0,hr_window_top=0).then(
    "-:62",dialogue=2,dialogue_frame=1,hr_window_top=112
).then("right:5 -:20",dialogue=3).then("start:4 -:10",dialogue=0,overflow=0)
g.build()`,
    await archive(project),
  );
});
