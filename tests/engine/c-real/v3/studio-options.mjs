import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { compilerDirectories } from "../../../../engine/src/platform.js";
import { compose, paths, skip } from "./fixture.mjs";
import { add, archive, modify, nativeBuild, starter } from "./native-project.mjs";

test(
  "Studio field keys, register classes, defaults and choices agree with the installed compiler",
  { skip },
  async (t) => {
    const file = compilerDirectories(process.env.GB_STUDIO_TOOLCHAIN_ROOT)
      .map((root) => path.join(root, "appData/engine/engine.json"))
      .find(existsSync);
    assert.ok(file, "missing GB Studio engine settings");
    const { fields } = JSON.parse(await readFile(file, "utf8"));
    const schema = {};
    for (const row of fields) {
      if (!row.key) continue;
      const kind = row.runtimeOnly ? "register" : row.cType === "define" ? "option" : "setting";
      schema[row.key] = [kind, row.defaultValue, row.options?.map(([id]) => id) ?? []];
    }
    assert.equal(Object.keys(schema).length, 128);
    await compose(
      t,
      `import json
from pathlib import Path
from hermretro import Game
from hermretro.compat.studio.field_table import REGISTERS,SETTINGS,initial
from hermretro.compat.studio.project_options import CHOICES,DEFAULTS,option
fields=json.loads(Path("assets/art/fields.json").read_text())
assert fields.keys()==(REGISTERS | SETTINGS.keys() | DEFAULTS.keys())
for key,(kind,value,choices) in fields.items():
    if kind=="register":
        assert key in REGISTERS,key
    elif kind=="setting":
        assert SETTINGS[key]==initial(key,value),key
    else:
        assert DEFAULTS[key]==option(key,value),key
        if choices: assert set(choices)==set(CHOICES[key]),key
g=Game(okay=1)
g.check("defaults","-:3",okay=1)
g.build()`,
      { "assets/art/fields.json": JSON.stringify(schema) },
    );
  },
);

test("an imported actor listens for the chosen interaction button in both games", { skip }, async (t) => {
  const project = await starter(t);
  let sheet;
  await modify(project, "project/settings.gbsres", (row) => {
    row.startDirection = "right";
    sheet = row.defaultPlayerSprites.TOPDOWN;
  });
  await modify(project, "project/engine_field_values.gbsres", (row) => {
    row.engineFieldValues.push({ id: "INPUT_TOPDOWN_INTERACT", value: "INPUT_B" });
  });
  await modify(project, "project/variables.gbsres", (row) => {
    row.variables = [{ id: "0", name: "talk", symbol: "var_talk" }];
  });
  await add(project, "project/scenes/start/actors/keeper.gbsres", {
    _resourceType: "actor",
    _index: 0,
    id: "keeper",
    name: "Keeper",
    symbol: "actor_keeper",
    spriteSheetId: sheet,
    x: 11,
    y: 9,
    direction: "left",
    moveSpeed: 1,
    animSpeed: 15,
    script: [{ id: "talked", command: "EVENT_INC_VALUE", args: { variable: "0" } }],
  });
  await compose(
    t,
    `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
g=p.game()
key=p.name("variable","0")
g.test("speak","-:30 a:3 -:14",sync=True).expect(**{key:0}).then("b:4 -:18",**{key:1})
g.build()`,
    await archive(project),
  );
  const { rom, defs } = await nativeBuild(project);
  const address = defs.get("_script_memory");
  assert.ok(address >= 0xc000 && address < 0xdfff);
  const replay = `import sys
from pyboy import PyBoy
game=PyBoy(sys.argv[1],window="null",sound_emulated=False)
try:
    game.set_emulation_speed(0)
    game.tick(210,False)
    for button,count in (("a",0),("b",1)):
        game.button(button,3)
        game.tick(30,False)
        assert game.memory[int(sys.argv[2])]==count,(button,game.memory[int(sys.argv[2])])
finally:
    game.stop(save=False)`;
  await promisify(execFile)(paths.emulatorPython, ["-B", "-c", replay, rom, String(address)], { timeout: 30000 });
});

test("a platform trigger accepts entry and one repeat per fresh mapped press", { skip }, async (t) => {
  const project = await starter(t);
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    scene.type = "PLATFORM";
    scene.collisions = "00c8+0fa0+";
  });
  await modify(project, "project/variables.gbsres", (row) => {
    row.variables = [{ id: "0", name: "bells", symbol: "var_bells" }];
  });
  await modify(project, "project/engine_field_values.gbsres", (row) => {
    row.engineFieldValues.push({ id: "INPUT_PLATFORM_FORCE_TRIGGER", value: "INPUT_B_PRESSED" });
  });
  await add(project, "project/scenes/start/triggers/bell.gbsres", {
    _resourceType: "trigger",
    id: "bell",
    name: "Bell",
    x: 8,
    y: 8,
    width: 4,
    height: 2,
    script: [{ id: "sound", command: "EVENT_INC_VALUE", args: { variable: "0" } }],
  });
  await compose(
    t,
    `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
g=p.game()
key=p.name("variable","0")
g.test("ring","-:30 up:3 -:4",sync=True).expect(**{key:1}).then(
    "b:12 -:4",**{key:2}).then("b:2 -:10",**{key:3})
g.build()`,
    await archive(project),
  );
});

for (const style of ["ADVENTURE", "POINTNCLICK"]) {
  test(`Studio ${style} matches the first overlapping target without an actor per trigger`, { skip }, async (t) => {
    const project = await starter(t);
    const pointer = style === "POINTNCLICK";
    await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
      scene.type = style;
    });
    await modify(project, "project/variables.gbsres", (row) => {
      row.variables = ["first", "second", "depart"].map((name, i) => ({ id: String(i), name, symbol: "var_" + name }));
    });
    const event = (i) => ({ id: "t" + i, command: "EVENT_INC_VALUE", args: { variable: String(i) } });
    if (pointer) {
      let sheet;
      await modify(project, "assets/sprites/marker.png.gbsres", (row) => {
        sheet = row.id;
        const state = row.states[0];
        state.animationType = "cursor";
        const idle = state.animations[0].frames[0];
        idle.tiles = idle.tiles.slice(0, 1);
        state.animations[1].frames[0].tiles = [{ ...idle.tiles[0], id: "hover", x: 5 }];
      });
      await add(project, "project/scenes/start/actors/keeper.gbsres", {
        _resourceType: "actor",
        _index: 0,
        id: "keeper",
        name: "Keeper",
        symbol: "actor_keeper",
        spriteSheetId: sheet,
        x: 5,
        y: 8,
        direction: "down",
        moveSpeed: 1,
        animSpeed: 15,
        script: [{ ...event(2), id: "talked" }],
      });
    }
    for (const [i, name] of ["narrow", "wide"].entries()) {
      await add(project, "project/scenes/start/triggers/" + name + ".gbsres", {
        _resourceType: "trigger",
        _index: i,
        id: name,
        name,
        symbol: "trigger_" + name,
        x: i ? 0 : 10,
        y: 0,
        width: i ? 20 : 2,
        height: 18,
        script: [event(i)],
        leaveScript: i ? [] : [event(2)],
      });
    }
    const { build } = await compose(
      t,
      `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
g=p.game()
first=p.name("trigger","narrow")
kind="${pointer ? "hotspot" : "zone"}"
assert g.review(kind+":"+first)["studioId"]=="trigger:narrow"
assert g.review(kind+":"+p.name("trigger","wide"))["size"]==[160,144]
g.test("region","-:30",sync=True).expect(actor_count=${pointer ? 2 : 1},overflow=0,**{"${pointer ? "focus" : "zone"}":first})
g.build()`,
      await archive(project),
    );
    const { rom, defs } = await nativeBuild(project);
    const address = defs.get("_script_memory");
    assert.ok(address >= 0xc000 && address < 0xdfff);
    const probe = fileURLToPath(new URL("./studio_zones.py", import.meta.url));
    await promisify(execFile)(paths.emulatorPython, ["-B", probe, rom, String(address), build.rom.path, style], {
      timeout: 30000,
    });
  });
}

test("view edges follow the camera even when the hero never touches the region", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(arrivals=0,exits=0)
g.room("trail",["."*64]*18)
g.player(at=(16,16))
g.camera.bounds("trail",x=(0,352))
g.trigger("hello","++arrivals",edge="view_enter",at=(224,56))
g.trigger("bye","++exits",edge="view_leave",at=(224,56))
g.controls(a="hr_limit_camera(96,0,96,0)",b="hr_limit_camera(352,0,352,0)")
g.test("pan","-:8",sync=True).expect(arrivals=0,exits=0).then(
    "a:2 -:8",arrivals=1,exits=0).then("b:2 -:8",arrivals=1,exits=1).then(
    "a:2 -:8",arrivals=2,exits=1,hero={"x":16})
g.build()`,
  );
});
