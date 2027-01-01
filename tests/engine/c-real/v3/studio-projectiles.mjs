import { execFile } from "node:child_process";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { starter, modify, archive, add, bell, compare, nativeBuild } from "./native-project.mjs";
import { compose, paths, skip } from "./fixture.mjs";

test("projectile frames use the scene clock from launch through wrap", { skip, timeout: 120000 }, async (t) => {
  const project = await starter(t);
  const marker = "assets/sprites/marker.png";
  const sheet = JSON.parse(await readFile(project + "/" + marker + ".gbsres", "utf8"));
  Object.assign(sheet, { id: "signal", name: "Signal", symbol: "sprite_signal", filename: "signal.png" });
  const track = sheet.states[0].animations[0];
  const piece = track.frames[0].tiles[0];
  track.frames = [0, 2, 4].map((x, i) => ({ id: "pulse" + i, tiles: [{ ...piece, id: "bulb" + i, x }] }));
  await add(project, "assets/sprites/signal.png", await readFile(project + "/" + marker));
  await add(project, "assets/sprites/signal.png.gbsres", sheet);
  const shot = (x, animSpeed) => ({
    command: "EVENT_LAUNCH_PROJECTILE",
    args: {
      spriteSheetId: sheet.id,
      spriteStateId: "",
      actorId: "player",
      directionType: "direction",
      direction: "right",
      x,
      y: 16,
      speed: 0,
      animSpeed,
      loopAnim: true,
      initialOffset: 0,
      lifeTime: 4,
      destroyOnHit: false,
      collisionGroup: "3",
      collisionMask: [],
    },
  });
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    const once = shot(16, 5);
    delete once.args.loopAnim;
    scene.script = [{ command: "EVENT_AWAIT_INPUT", args: { input: ["a"] } }, shot(32, 5), shot(56, 255), once];
  });
  const { build } = await compose(
    t,
    `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
g=p.game()
g.test("launch","-:40 a:4 -:40").expect(flights=3).then("-:250",flights=0,overflow=0)
g.build()`,
    await archive(project),
  );
  const { rom, defs } = await nativeBuild(project);
  const probe = fileURLToPath(new URL("./studio_shot_clock.py", import.meta.url));
  await promisify(execFile)(paths.emulatorPython, ["-B", probe, rom, build.rom.path, String(defs.get("_game_time"))], {
    timeout: 30000,
  });
});

test("a stationary Studio shot can hit again once its handler finishes", { skip }, async (t) => {
  const { project, spriteSheetId } = await bell(t, ["pulses"], {
    x: 13,
    y: 9,
    collisionGroup: "1",
    hit3Script: [{ command: "EVENT_INC_VALUE", args: { variable: "0" } }],
  });
  await modify(project, "project/engine_field_values.gbsres", (row) => {
    row.engineFieldValues = [{ id: "PROJECTILES_COLLISION_SPREAD", value: "EVERY_FRAME" }];
  });
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    scene.script = [
      {
        command: "EVENT_LAUNCH_PROJECTILE",
        args: {
          spriteSheetId,
          spriteStateId: "",
          actorId: "player",
          directionType: "direction",
          direction: "right",
          x: 32,
          y: 0,
          speed: 0,
          animSpeed: 255,
          initialOffset: 0,
          lifeTime: 0.2,
          // Older files may omit destroyOnHit. Studio keeps this shot alive.
          collisionGroup: "3",
          collisionMask: ["1"],
        },
      },
    ];
  });
  const { build } = await compose(
    t,
    `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
g=p.game()
g.check("settled","-:90",flights=0,overflow=0,**{p.name("variable","0"):12})
g.build()`,
    await archive(project),
  );
  await compare(project, build, "pulses");
});

test(
  "Studio launches use resource slot order and dispatch the matching actor and player hit scripts",
  { skip, timeout: 120000 },
  async (t) => {
    const project = await starter(t);
    const fields = ["pulse", "returning", "arrow", "heading"];
    await modify(project, "project/variables.gbsres", (v) => {
      v.variables = fields.map((name, i) => ({ id: String(i), name, symbol: "var_" + name }));
    });
    const e = (command, args) => ({ command: "EVENT_" + command, args });
    const hit = (variable) => [e("SET_TRUE", { variable })];
    let sheet;
    await modify(project, "assets/sprites/marker.png.gbsres", (s) => {
      sheet = s.id;
    });
    const pulse = {
      spriteSheetId: sheet,
      spriteStateId: "",
      speed: 2,
      animSpeed: 15,
      loopAnim: true,
      lifeTime: 1,
      initialOffset: 1,
      destroyOnHit: true,
      collisionGroup: "3",
      collisionMask: ["1"],
    };
    const aim = { actorId: "player", x: 0, y: 0, directionType: "direction", direction: "right" };
    await add(project, "project/scenes/start/actors/bell.gbsres", {
      _resourceType: "actor",
      _index: 0,
      name: "Bell",
      id: "bell",
      symbol: "actor_bell",
      spriteSheetId: sheet,
      x: 13,
      y: 9,
      direction: "left",
      moveSpeed: 1,
      animSpeed: 15,
      collisionGroup: "1",
      script: [],
      updateScript: [],
      startScript: [
        e("LAUNCH_PROJECTILE", {
          ...pulse,
          actorId: "bell",
          x: 0,
          y: 0,
          directionType: "target",
          targetActorId: "player",
          collisionGroup: "2",
          collisionMask: ["player"],
        }),
      ],
      hit1Script: hit("2"),
      hit2Script: [],
      hit3Script: hit("0"),
    });
    await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
      scene.playerHit2Script = hit("1");
      scene.script = [
        e("LAUNCH_PROJECTILE", { ...pulse, ...aim }),
        e("SET_VALUE", { variable: "3", value: { type: "number", value: 64 } }),
        e("LOAD_PROJECTILE_SLOT", { ...pulse, slot: 0, collisionGroup: "1", speed: 1 }),
        e("LAUNCH_PROJECTILE_SLOT", { ...aim, slot: 0, directionType: "anglevar", angleVariable: "3" }),
      ];
    });
    const { build } = await compose(
      t,
      `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
for flag,policy in (("EVERY_FRAME","every"),("SPREAD_2","two"),("SPREAD_4","four")):
    settings={"engineFieldValues":[dict(id="PROJECTILES_COLLISION_SPREAD",value=flag)]}
    other=StudioProject("assets/source.zip",overrides={"engineFieldValues":settings}).game()
    assert other.requested["projectiles"]["spread"]==policy
g=p.game()
assert g.requested["projectiles"]["spread"]=="four"
g.check("shots","-:85",flights=0,overflow=0,**{p.name("variable",str(i)):v for i,v in enumerate([1,1,1,64])})
g.build()`,
      await archive(project),
    );
    await compare(project, build, ...fields);
  },
);
