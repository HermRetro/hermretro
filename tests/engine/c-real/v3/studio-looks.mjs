import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { readFile } from "node:fs/promises";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { PNG } from "pngjs";
import { starter, modify, archive, add, bell, nativeBuild } from "./native-project.mjs";
import { compose, skip, paths } from "./fixture.mjs";

test(
  "idle actors share Studio's animation clock, including pause, irregular speeds and live changes",
  { skip, timeout: 120000 },
  async (t) => {
    const { project } = await bell(t, [], { x: 4, y: 3, animSpeed: 5 }, 4);
    await modify(project, "assets/sprites/marker.png.gbsres", (sheet) => {
      // A blink takes one whole frame even though it uses no hardware pieces.
      sheet.states[0].animations[0].frames[1].tiles = [];
    });
    const folder = project + "/project/scenes/start/actors/";
    const first = JSON.parse(await readFile(folder + "bell.gbsres", "utf8"));
    for (const [i, id] of ["rest", "chime"].entries()) {
      await add(project, "project/scenes/start/actors/" + id + ".gbsres", {
        ...first,
        id,
        _index: i + 1,
        name: id,
        symbol: "actor_" + id,
        y: 5 + 3 * i,
        animSpeed: 255,
        animate: true,
      });
    }
    const wait = (key) => ({ command: "EVENT_AWAIT_INPUT", args: { input: [key] } });
    const speed = (speed) => ({ command: "EVENT_ACTOR_SET_ANIMATION_SPEED", args: { actorId: "chime", speed } });
    await modify(project, "project/scenes/start/scene.gbsres", (room) => {
      room.script = [
        wait("a"), speed(5), wait("b"), speed(255),
        { command: "EVENT_TEXT", args: { text: ["Listen"] } },
      ];
    });
    const { build } = await compose(
      t,
      `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
g=p.game()
g.check("rings","-:36 a:5 -:48 b:5 -:30 right:32",hero={"x":72},overflow=0)
g.build()`,
      await archive(project),
    );
    const { rom, defs } = await nativeBuild(project);
    const probe = fileURLToPath(new URL("./studio_clock.py", import.meta.url));
    await promisify(execFile)(
      paths.emulatorPython,
      ["-B", probe, rom, build.rom.path, String(defs.get("_game_time"))],
      { timeout: 30000 },
    );
  },
);

test("conditional origins move only the ink and beat room defaults in declaration order", { skip }, async (t) => {
  const { images, build } = await compose(
    t,
    `from hermretro import Game
g=Game(outfit=0)
dock=g.room("dock")
g.sprite("patch","333 333 333")
p=g.actor("lamp",sprite="patch",at=(48,56))
p.origin(1,1).origin(3,4,room=dock).origin(-2,0,when="outfit").origin(0,-2,room="dock",when="outfit>1")
g.controls(a="outfit=1",b="outfit=2")
for name,key,i in [("room","-",0),("lit","a",1),("last","b",2)]:
    g.check(name,key+":4 -:20",screen=True,outfit=i,actors={"lamp":{"x":48,"y":56}})
g.build()`,
  );
  const expected = { room: [51, 60], lit: [46, 56], last: [48, 54] };
  assert.equal(build.routeChecks.results.length, 3);
  for (const row of build.routeChecks.results) {
    const { width, data } = PNG.sync.read(images[row.screens[0].image - 1]);
    const pixel = (x, y) => data.readUInt32BE((y * width + x) * (width / 160) * 4);
    const ink = [];
    for (let y = 48; y < 68; ++y) for (let x = 40; x < 60; ++x) if (pixel(x, y) !== pixel(40, 48)) ink.push([x, y]);
    assert.deepEqual(ink[0], expected[row.name], row.name);
    assert.equal(ink.length, 9);
  }
});

test(
  "scene outfits and scripted sheet overrides preserve the original player anchor on a return trip",
  { skip },
  async (t) => {
    const project = await starter(t);
    const file = "assets/sprites/marker.png";
    const base = JSON.parse(await readFile(project + "/" + file + ".gbsres", "utf8"));
    const pilot = {
      ...structuredClone(base),
      id: "pilot",
      name: "Pilot",
      symbol: "sprite_pilot",
      filename: "pilot.png",
      canvasOriginX: 3,
      canvasOriginY: -2,
      boundsX: 3,
      boundsY: -6,
      boundsWidth: 10,
      boundsHeight: 12,
    };
    const tiles = pilot.states[0].animations[0].frames[0].tiles;
    tiles.pop();
    tiles[0].x = 4;
    await add(project, "assets/sprites/pilot.png", await readFile(project + "/" + file));
    await add(project, "assets/sprites/pilot.png.gbsres", pilot);
    const event = (id, cmd, args) => ({ id, command: "EVENT_" + cmd, args });
    const wait = (button) => event(button, "AWAIT_INPUT", { input: [button] });
    const number = (value) => ({ type: "number", value });
    const go = (sceneId, x, y) =>
      event("go" + sceneId, "SWITCH_SCENE", {
        sceneId,
        x: number(x),
        y: number(y),
        direction: "down",
        fadeSpeed: 1,
      });
    let boat;
    await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
      boat = {
        ...scene,
        id: "boat",
        name: "Boat",
        symbol: "scene_boat",
        _index: 1,
        playerSpriteSheetId: pilot.id,
        script: [
          wait("b"),
          event("change", "PLAYER_SET_SPRITE", { spriteSheetId: base.id }),
          wait("select"),
          go(scene.id, 9, 9),
        ],
      };
      scene.script = [wait("a"), go(boat.id, 5, 6)];
    });
    await add(project, "project/scenes/boat/scene.gbsres", boat);
    const { build } = await compose(
      t,
      `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
g=p.game()
g.test("boat","-:24",sync=True).expect(stage=0,hero={"x":72,"y":64,"w":16,"h":16}).then(
    "a:4 -:65",stage=1,hero={"x":43,"y":42,"w":10,"h":12}
).then("b:4 -:17",stage=1,hero={"x":40,"y":40,"w":16,"h":16}).then(
    "select:4 -:66",stage=0,hero={"x":72,"y":64,"w":16,"h":16},overflow=0
)
g.build()`,
      await archive(project),
    );
    const { rom } = await nativeBuild(project);
    await promisify(execFile)(
      paths.emulatorPython,
      ["-B", fileURLToPath(new URL("./studio_outfits.py", import.meta.url)), rom, build.rom.path],
      { timeout: 30000 },
    );
  },
);

test(
  "swapping sheets, freezing a state, seeking and holding the last frame agree on both cartridges",
  { skip, timeout: 120000 },
  async (t) => {
    const project = await starter(t);
    let primary, other;
    await modify(project, "assets/sprites/marker.png.gbsres", (sheet) => {
      primary = sheet.id;
      other = structuredClone(sheet);
    });
    Object.assign(other, {
      id: "second",
      name: "Second",
      canvasOriginX: -3,
      boundsX: 2,
      boundsWidth: 12,
      filename: "second.png",
      symbol: "sprite_second",
    });
    const blank = structuredClone(other.states[0]);
    blank.id = "base";
    blank.animations[0].frames[0].tiles.pop();
    const alt = structuredClone(blank);
    alt.id = "alt";
    alt.name = "Signal";
    const animation = alt.animations[0];
    animation.frames = [0, 4, 8].map((x, i) => ({
      id: "signal" + i,
      tiles: [{ ...animation.frames[0].tiles[0], id: "flash" + i, x }],
    }));
    other.states = [blank, alt];
    await add(project, "assets/sprites/second.png", await readFile(project + "/assets/sprites/marker.png"));
    await add(project, "assets/sprites/second.png.gbsres", other);
    await add(project, "project/scenes/start/actors/watch.gbsres", {
      _resourceType: "actor",
      _index: 0,
      name: "Bell",
      id: "bell",
      symbol: "actor_bell",
      spriteSheetId: primary,
      x: 4,
      y: 7,
      direction: "down",
      moveSpeed: 1,
      animSpeed: 15,
      script: [],
      startScript: [],
      updateScript: [],
      hit1Script: [],
      hit2Script: [],
      hit3Script: [],
    });
    const e = (command, args) => ({ command: "EVENT_" + command, args });
    const change = (cmd, args) => e("ACTOR_SET_" + cmd, { actorId: "bell", ...args });
    await modify(project, "project/scenes/start/scene.gbsres", (room) => {
      room.script = [
        e("AWAIT_INPUT", { input: ["a"] }),
        change("SPRITE", { spriteSheetId: "second" }),
        change("STATE", { spriteStateId: "Signal", loopAnim: false }),
        change("ANIMATION_SPEED", { speed: 255 }),
        change("FRAME", { frame: { type: "number", value: 4 } }),
        e("AWAIT_INPUT", { input: ["b"] }),
        change("ANIMATION_SPEED", { speed: 3 }),
        e("AWAIT_INPUT", { input: ["start"] }),
        change("ANIMATION_SPEED", { speed: 255 }),
        e("SET_VALUE", { variable: "0", value: { type: "number", value: 1 } }),
        change("FRAME_TO_VALUE", { variable: "0" }),
        e("COMMENT", { text: "Keep the frame selected by the variable." }),
        change("FRAME", { __comment: true, frame: { type: "number", value: 0 } }),
        e("AWAIT_INPUT", { input: ["select"] }),
        change("SPRITE", { spriteSheetId: primary }),
      ];
    });
    const { build } = await compose(
      t,
      `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
g=p.game()
commands=p.report()["commands"]
assert commands["EVENT_ACTOR_SET_FRAME"]==commands["EVENT_ACTOR_SET_FRAME_TO_VALUE"]==1,commands
assert len(p.events("COMMENT"))==1 and "EVENT_COMMENT" not in commands
assert len(p.events("ACTOR_SET_FRAME"))==2
bell=p.name("actor","bell")
g.test("blink","a:4 -:30").expect(actors={bell:{"frame":2,"x":34}}).then(
   "b:5 -:38",actors={bell:{"frame":3,"x":34}}
).then(
   "start:4 -:30",actors={bell:{"frame":2,"x":34}}
).then("select:4 -:26",actors={bell:{"frame":1,"x":32}},overflow=0)
g.build()`,
      await archive(project),
    );
    const { rom } = await nativeBuild(project);
    await promisify(execFile)(
      paths.emulatorPython,
      ["-B", fileURLToPath(new URL("./studio_looks.py", import.meta.url)), rom, build.rom.path],
      { timeout: 30000 },
    );
  },
);
