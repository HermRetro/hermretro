import { execFile } from "node:child_process";
import { readFile } from "node:fs/promises";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { starter, modify, archive, add, nativeBuild } from "./native-project.mjs";
import { compose, skip, paths } from "./fixture.mjs";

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
bell=p.name("actor","bell")
g.test("blink","a:4 -:30").expect(actors={bell:{"frame":2,"x":34}}).then(
   "b:5 -:38",actors={bell:{"frame":3,"x":34}}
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
