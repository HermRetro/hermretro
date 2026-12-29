import { execFile } from "node:child_process";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { compose, paths, skip } from "./fixture.mjs";
import { add, archive, modify, nativeBuild, starter } from "./native-project.mjs";

const states = {
  PLATFORM: ["FALL", "RUN", "JUMP", "WALL_SLIDE", "FLOAT", "LADDERS", "DASH", "KNOCKBACK", "BLANK"],
  ADVENTURE: ["RUN", "DASH", "PUSH", "KNOCKBACK", "BLANK"],
};

function addPose(sheet, name, offset) {
  const state = structuredClone(sheet.states[0]);
  state.id = "costume" + offset;
  state.name = name;
  for (const [i, animation] of state.animations.entries()) {
    animation.id = state.id + "a" + i;
    for (const [j, frame] of animation.frames.entries()) {
      frame.id = animation.id + "f" + j;
      frame.tiles = frame.tiles.slice(0, 1).map((tile) => ({ ...tile, id: frame.id + "t", x: offset }));
    }
  }
  sheet.states.push(state);
}

async function compareFrames(project, build, kind) {
  const { rom } = await nativeBuild(project);
  const probe = fileURLToPath(new URL("./studio_pose_frames.py", import.meta.url));
  await promisify(execFile)(paths.emulatorPython, ["-B", probe, rom, build.rom.path, kind], { timeout: 30000 });
}

async function markDirections(project, kind, mirror) {
  await modify(project, "assets/sprites/marker.png.gbsres", (sheet) => {
    const state = sheet.states[0];
    Object.assign(state, { animationType: kind, flipLeft: mirror });
    const piece = state.animations[0].frames[0].tiles[0];
    for (const [i, animation] of state.animations.entries()) {
      for (const frame of animation.frames) frame.tiles = [{ ...piece, id: frame.id + "tile", x: i }];
    }
  });
}

test("Studio adventure holds its walk pose against a blocked edge until the pad is released", { skip }, async (t) => {
  const project = await starter(t);
  await markDirections(project, "multi_movement", false);
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    Object.assign(scene, { type: "ADVENTURE", collisions: "00c8+0f14+008c+" });
  });
  const { build } = await compose(
    t,
    `from hermretro import StudioProject
g=StudioProject("assets/source.zip").game()
g.check("wall","-:40 down:36 -:6",facing=8,overflow=0)
g.build()`,
    await archive(project),
  );
  await compareFrames(project, build, "wall");
});

test("a directional sheet without walk frames follows scripted turns while controls are locked", { skip }, async (t) => {
  const project = await starter(t);
  await markDirections(project, "multi", false);
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    scene.collisions = "00168+";
    const move = (x, y) => ({
      command: "EVENT_ACTOR_MOVE_TO",
      args: { actorId: "player", x: { type: "number", value: x }, y: { type: "number", value: y }, units: "tiles" },
    });
    const wait = () => ({ command: "EVENT_AWAIT_INPUT", args: { input: ["a"] } });
    scene.script = [move(12, 9), wait(), move(12, 6), wait(), move(9, 6), wait()];
  });
  const { build } = await compose(
    t,
    `from hermretro import StudioProject
g=StudioProject("assets/source.zip").game()
g.test("turns","-:65").expect(facing=1).then("a:4 -:60",facing=4).then(
    "a:4 -:60",facing=2,overflow=0)
g.build()`,
    await archive(project),
  );
  await compareFrames(project, build, "path");
});

for (const [kind, mirror] of [["platform_player", true], ["multi", false]]) {
  test(`Studio ${kind} keeps the correct air frame through the apex and landing in both directions`, { skip }, async (t) => {
    const project = await starter(t);
    await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
      Object.assign(scene, { type: "PLATFORM", collisions: "00c8+0fa0+" });
    });
    await markDirections(project, kind, mirror);
    const { build } = await compose(
      t,
      `from hermretro import StudioProject
g=StudioProject("assets/source.zip").game()
g.test("jump","-:20 a:16 -:40",sync=True).expect(grounded=1,overflow=0)
g.build()`,
      await archive(project),
    );
    await compareFrames(project, build, kind);
  });
}

async function costumes(t, style) {
  const project = await starter(t);
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    scene.type = style;
    if (style === "PLATFORM") scene.collisions = "00c8+0fa0+";
  });
  await modify(project, "assets/sprites/marker.png.gbsres", (sheet) => {
    states[style].forEach((name, i) => addPose(sheet, "Suit" + name, i));
  });
  await modify(project, "project/engine_field_values.gbsres", (row) => {
    const settings = states[style].map((name) => ({ id: style + "_" + name + "_ANIM", value: "Suit" + name }));
    for (const key of style === "PLATFORM" ? ["WALL_JUMP", "FLOAT", "DASH"] : ["RUN", "DASH", "PUSH"])
      settings.push({ id: "FEAT_" + style + "_" + key, value: 1 });
    row.engineFieldValues = settings;
  });
  return project;
}

for (const style of Object.keys(states)) {
  test(`all ${style} motion transitions display their own imported player pose`, { skip }, async (t) => {
    const project = await costumes(t, style);
    const bindings = states[style].map(
      (name) =>
        ({
          WALL_SLIDE: ["wall", "slide"],
          LADDERS: ["ladder", "climb"],
        })[name] ?? [name.toLowerCase(), name.toLowerCase()],
    );
    await compose(
      t,
      `from hermretro import StudioProject
g=StudioProject("assets/source.zip").game()
g.state(costume=0,seen=0)
player=g.actors.player
bindings=${JSON.stringify(bindings)}
def frame(clip):
    return list(g.art.poses).index(player.clips[clip+"_down"].frames[0])
assert len({frame(c) for _,c in bindings})==len(bindings)
cases="".join("case "+str(i)+":"+g.motion.set(state)+";break;" for i,(state,_) in enumerate(bindings,1))
g.controls(select="switch(++costume){"+cases+"}",phase="input")
g.native("seen=hero.pose;",phase="render")
tap=" -:1 select:1"
for start in range(0,len(bindings),7):
    route=g.test("poses"+str(start),"-:20"+tap*start,sync=True)
    route.expect(seen=frame(bindings[start-1][1] if start else "idle"))
    for i,(_,clip) in enumerate(bindings[start:start+7],start+1):
        route.then(tap.strip(),costume=i,seen=frame(clip))
g.build()`,
      await archive(project),
    );
  });
}

test("the controller finds the named state again after a player sheet change on both ROMs", { skip }, async (t) => {
  const project = await costumes(t, "ADVENTURE");
  const sprite = "assets/sprites/marker.png";
  const pilot = JSON.parse(await readFile(project + "/" + sprite + ".gbsres", "utf8"));
  Object.assign(pilot, { id: "pilot", name: "Pilot", symbol: "sprite_pilot", filename: "pilot.png" });
  pilot.states = pilot.states.slice(0, 1);
  addPose(pilot, "SuitBLANK", 7);
  await add(project, "assets/sprites/pilot.png", await readFile(project + "/" + sprite));
  await add(project, "assets/sprites/pilot.png.gbsres", pilot);
  await modify(project, "project/engine_field_values.gbsres", (row) => {
    row.engineFieldValues = [{ id: "ADVENTURE_BLANK_ANIM", value: "SuitBLANK" }];
  });
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    let index = 0;
    const event = (name, args = {}) => ({ id: "event" + index++, command: "EVENT_" + name, args });
    const input = (key) => event("AWAIT_INPUT", { input: [key] });
    const state = (state) => event("ADVENTURE_STATE_SET", { state });
    scene.script = [
      event("SCRIPT_UNLOCK"),
      input("a"),
      state("blank"),
      input("b"),
      state("ground"),
      event("PLAYER_SET_SPRITE", { spriteSheetId: pilot.id }),
      input("select"),
      state("blank"),
    ];
  });
  const { build } = await compose(
    t,
    `from hermretro import StudioProject
g=StudioProject("assets/source.zip").game()
g.test("change","-:20 a:3 -:20 b:3 -:20 select:3 -:20",sync=True).expect(overflow=0)
g.build()`,
    await archive(project),
  );
  const { rom } = await nativeBuild(project);
  await promisify(execFile)(
    paths.emulatorPython,
    ["-B", fileURLToPath(new URL("./studio_outfits.py", import.meta.url)), rom, build.rom.path, "poses"],
    { timeout: 30000 },
  );
});

test("walking and running clips are independent on native actors", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(seen=0)
for n in range(3):
    g.sprite("hat"+str(n),["."*n+"1"+"."*(7-n)]*8)
p=g.player(at=(32,32),speed=1).ability("run")
p.animation("idle","hat0").animation("walk","hat1").animation("run","hat2")
g.native("seen=hero.pose;",phase="render")
g.test("step","-:2",sync=True).expect(seen=0).then("right:4",seen=1).then(
    "right+b:2",seen=2).then("right:2",seen=1).then("-:4",seen=0)
g.build()`,
  );
});
