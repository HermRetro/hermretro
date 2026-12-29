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

test("text cues consume one press, respect waits and clear on later pages", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(tempo=3,score=-304,finished=0)
g.dialogue("radio",["!S0!A{score:d}!W:20f!B!K:b!C!T:tempo!END","NEXT"],button="a",on_close="finished=1")
g.test("stops","a:4 -:4",sync=True).expect(dialogue="radio",hr_ui_shown=5,hr_text_step=1,hr_text_button=0).then(
    "a:5 -:20",hr_text_button=32,hr_ui_shown=6,hr_text_step=2
).then("a:6 -:8",hr_text_button=32,finished=0).then("b:4 -:5",hr_speed=8,hr_text_step=4,dialogue_page=0).then(
    "-:34 a:4 -:16",hr_text_step=0,dialogue_page=1,hr_ui_complete=1
).then("a:4 -:6",dialogue=0,finished=1,overflow=0)
g.build()`,
  );
});

test(
  "timed notices keep input live and instant dialogue distinguishes required and skippable stops",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(hits=0,done=0)
note=g.dialogue("note","!S0!HI!W:20f!GO",modal=False,duration=52)
g.dialogue("talk","!S0!AB!I:a!C!K:a+b!D",button="start",on_close="++done")
g.controls(right="++hits",a=note,phase="input")
g.test("live","a:2 -:3 right:1",sync=True).expect(dialogue="note",hr_locks=0,hits=1,hr_ui_shown=2,hr_text_step=1).then(
    "-:24",hr_ui_complete=1,hr_text_step=2,hr_text_wait=0,dialogue="note"
).then("-:36",dialogue=0,hr_text_step=0,hits=1,overflow=0)
g.test("hold","start:3 -:4",sync=True).expect(dialogue="talk",hr_ui_shown=3,hr_text_step=2,hr_text_button=48).then(
    "b:15",dialogue="talk",done=0,hr_text_button=0,hr_ui_complete=1
).then("-:5 a:3 -:5",dialogue=0,done=1,overflow=0)
g.build()`,
    );
  },
);

test("one Studio text event opens and closes once across three confirmed pages", { skip }, async (t) => {
  const project = await starter(t);
  await modify(project, "project/variables.gbsres", (row) => {
    row.variables = [{ id: "0", name: "ready", symbol: "var_ready" }];
  });
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    scene.script = [
      {
        id: "speed",
        command: "EVENT_TEXT_SET_ANIMATION_SPEED",
        args: { speedIn: 1, speedOut: 1, speed: 0, allowFastForward: true },
      },
      { id: "read", command: "EVENT_TEXT", args: { text: ["A", "AA", "AAA"], minHeight: 4, maxHeight: 4 } },
      { id: "done", command: "EVENT_SET_TRUE", args: { variable: "0" } },
    ];
  });
  const { build } = await compose(
    t,
    `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
g=p.game()
assert len(g.ui.messages)==1
ready=p.name("variable","0")
g.test("pages","-:62",sync=True).expect(hr_pages=3,dialogue_page=0,**{ready:0}).then(
    "a:4 -:6",dialogue_page=1,hr_ui_complete=1,**{ready:0}).then(
    "a:4 -:6",dialogue_page=2,hr_ui_complete=1,**{ready:0}).then(
    "a:4 -:46",dialogue=0,overflow=0,**{ready:1})
g.build()`,
    await archive(project),
  );
  const { rom, defs } = await nativeBuild(project);
  await promisify(execFile)(
    paths.emulatorPython,
    [
      "-B",
      fileURLToPath(new URL("./studio_pages.py", import.meta.url)),
      rom,
      String(defs.get("_script_memory")),
      build.rom.path,
    ],
    { timeout: 30000 },
  );
});

test("mixed message timing resets inline speed and leaves native page turns alone", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
instant=g.ui.box(studio_timing=True,slide=(-3,-3))
g.dialogue("normal",["A","ABC"],button="b")
g.dialogue("fast",["!S0!A","A A"],box=instant,button="start")
g.dialogue("slow",["A","AB"],box=instant,button="select",speed=4)
g.test("normal","b:1 -:4 a:1",sync=True).expect(
    dialogue_page=1,hr_ui_shown=1,hr_ui_complete=0,hr_slide_in=0,hr_slide_out=0
).then("-:2",hr_ui_shown=3,hr_ui_complete=1)
g.test("fast","start:1 -:4",sync=True).expect(hr_speed=0,hr_ui_complete=1).then(
    "a:1",dialogue_page=1,hr_ui_shown=2,hr_ui_complete=0,hr_speed=1
).then("-:1",hr_ui_shown=3,hr_ui_complete=1)
g.test("slow","select:1 -:4 a:1",sync=True).expect(dialogue_page=1,hr_ui_shown=0).then(
    "-:1",hr_ui_shown=1).then("-:3",hr_ui_shown=1).then("-:1",hr_ui_shown=2,hr_ui_complete=1,overflow=0)
g.build()`,
  );
});

test("Studio defaults slide two pixels per tick and a space takes a reveal step", { skip }, async (t) => {
  const project = await starter(t);
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    scene.script = [
      { id: "wait", command: "EVENT_AWAIT_INPUT", args: { input: ["select"] } },
      { id: "read", command: "EVENT_TEXT", args: { text: ["A", "AA AA"], minHeight: 4, maxHeight: 4 } },
    ];
  });
  const { build } = await compose(
    t,
    `from hermretro import StudioProject
g=StudioProject("assets/source.zip").game()
g.test("reveal","-:40 select:3 -:52",sync=True).expect(
    dialogue=1,hr_window_top=112,hr_slide_in=1,hr_slide_out=1,hr_ui_complete=1
).then("a:1",dialogue_page=1,hr_ui_shown=2).then("-:3",hr_ui_shown=5,hr_ui_complete=1).then(
    "a:2 -:25",dialogue=0,overflow=0)
g.build()`,
    await archive(project),
  );
  const { rom } = await nativeBuild(project);
  await promisify(execFile)(
    paths.emulatorPython,
    ["-B", fileURLToPath(new URL("./studio_reveal.py", import.meta.url)), rom, build.rom.path],
    { timeout: 30000 },
  );
});

test("a Studio dialogue stops on input, resumes at a new rate and pauses inside the line", { skip }, async (t) => {
  const project = await starter(t);
  await modify(project, "project/variables.gbsres", (row) => {
    row.variables = [{ id: "0", name: "ready", symbol: "var_ready" }];
  });
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    scene.script = [
      {
        id: "prompt",
        command: "EVENT_TEXT",
        args: { text: "!S2!AB\\006\\020!S3!C!W:24f!D", showFrame: false, textX: 1, textY: 1 },
      },
      { id: "finish", command: "EVENT_SET_TRUE", args: { variable: "0" } },
    ];
  });
  const { build } = await compose(
    t,
    `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
g=p.game()
ready=p.name("variable","0")
g.test("input","-:45",sync=True).expect(hr_text_button=16,**{ready:0}).then(
    "a:4 -:10",hr_ui_shown=3,hr_text_button=0
).then("-:50",hr_ui_complete=1,**{ready:0}).then("a:4 -:40",dialogue=0,overflow=0,**{ready:1})
g.build()`,
    await archive(project),
  );
  const { rom, defs } = await nativeBuild(project);
  await promisify(execFile)(
    paths.emulatorPython,
    [
      "-B",
      fileURLToPath(new URL("./studio_cues.py", import.meta.url)),
      rom,
      String(defs.get("_script_memory")),
      build.rom.path,
    ],
    { timeout: 30000 },
  );
});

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
).then("select:4 -:78",dialogue=0,overflow=0,**{done:1})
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
g.test("next","-:20",sync=True).expect(
    dialogue=1,dialogue_frame=0,hr_window_top=12,hr_slide_phase=1
).then("-:10",hr_window_top=0,hr_slide_phase=0).then(
    "-:52",dialogue=2,dialogue_page=0,hr_pages=2,dialogue_frame=1,hr_window_top=124,hr_slide_phase=1
).then("-:15",hr_window_top=112,hr_slide_phase=0,hr_ui_complete=1
).then("right:5 -:20",dialogue=2,dialogue_page=1,hr_window_top=112).then(
    "start:4 -:10",dialogue=2,hr_slide_phase=2).then("-:10",dialogue=0,overflow=0)
g.build()`,
    await archive(project),
  );
});
