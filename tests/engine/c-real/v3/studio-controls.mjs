import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { compose, paths, skip } from "./fixture.mjs";
import { archive, modify, nativeBuild, starter } from "./native-project.mjs";

async function controller(t, style, values, setup) {
  const project = await starter(t);
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    scene.type = style;
    if (style === "PLATFORM") scene.collisions = "00c8+0fa0+";
    setup?.(scene);
  });
  await modify(project, "project/engine_field_values.gbsres", (row) => {
    row.engineFieldValues = Object.entries(values).map(([id, value]) => ({ id, value }));
  });
  return project;
}

async function source(...args) {
  return archive(await controller(...args));
}

async function compareInputs(project, build, mode) {
  const { rom, defs } = await nativeBuild(project);
  const fields = mode.startsWith("adventure") ? ["_adv_vel_x", "_adv_vel_y"] : ["_plat_vel_x", "_plat_run_stage"];
  const addresses = fields.map((field) => {
    const value = defs.get(field);
    assert.ok(value >= 0xc000 && value < 0xe000, field);
    return String(value);
  });
  const probe = fileURLToPath(new URL("./studio_steering.py", import.meta.url));
  const input = ["_input_update", "_frame_joy"].map((field) => String(defs.get(field)));
  await promisify(execFile)(paths.emulatorPython, ["-B", probe, mode, rom, build.rom.path, ...addresses, ...input], {
    timeout: 30000,
  });
}

test("adventure defaults match Studio without allocating writable rate fields", { skip }, async (t) => {
  const project = await controller(t, "ADVENTURE", {});
  const { build } = await compose(
    t,
    `from hermretro import StudioProject
g=StudioProject("assets/source.zip").game()
assert not g.motion.tuning.values
g.state(samplevx=0,samplevy=0)
g.native("samplevx=hero.vx;samplevy=hero.vy;",phase="after_collision")
g.test("pace","-:20 right:1",sync=True).expect(hero={"vx":8}).then(
    "right:7",hero={"vx":32}).then("-:1",hero={"vx":24}).then("-:3",hero={"vx":0})
g.build()`,
    await archive(project),
  );
  await compareInputs(project, build, "adventure");
});

test("adventure running uses the remapped button and the previous update's run state", { skip }, async (t) => {
  const project = await controller(t, "ADVENTURE", { FEAT_ADVENTURE_RUN: 1, INPUT_ADVENTURE_RUN: "INPUT_A" });
  const { build } = await compose(
    t,
    `from hermretro import StudioProject
g=StudioProject("assets/source.zip").game()
g.state(samplevx=0,samplevy=0)
g.native("samplevx=hero.vx;samplevy=hero.vy;",phase="after_collision")
g.test("pace","-:20 right+a:1",sync=True).expect(hero={"vx":8}).then(
    "right+a:10",hero={"vx":48}).then("right:1",hero={"vx":48}).then("right:1",hero={"vx":32})
g.build()`,
    await archive(project),
  );
  await compareInputs(project, build, "adventure-run");
});

for (const [movement, facing] of [
  [4, "4_WAY"],
  [8, "4_WAY"],
  [8, "HORIZONTAL"],
]) {
  test(`adventure ${movement}-way motion with ${facing} facing remembers the chosen axis`, { skip }, async (t) => {
    const files = await source(t, "ADVENTURE", {
      INPUT_ADVENTURE_MOVE_TYPE: `MOVE_TYPE_${movement}_WAY`,
      INPUT_ADVENTURE_DIRECTION_TYPE: `DIRECTION_TYPE_${facing}`,
      adv_walk_vel: 4096,
      adv_walk_acc: 4096,
      adv_turn_acc: 4096,
      adv_dec: 4096,
    });
    await compose(
      t,
      `from hermretro import StudioProject
g=StudioProject("assets/source.zip").game()
g.test("turn","-:20 right:2",sync=True).expect(hero={"vx":32,"vy":0},facing=1).then(
    "right+up:3",hero={"vx":${movement === 4 ? 0 : 24},"vy":${movement === 4 ? -32 : -24}},facing=${movement === 4 ? 4 : 1}).then(
    "up:3",hero={"vx":0,"vy":-32},facing=${facing === "HORIZONTAL" ? 1 : 4}).then(
    "right+up:3",hero={"vx":${movement === 4 ? 32 : 24},"vy":${movement === 4 ? 0 : -24}},facing=${movement === 4 || facing === "HORIZONTAL" ? 1 : 4})
g.build()`,
      files,
    );
  });
}

for (const [style, first, third] of [
  ["DEFAULT", 16, 48],
  ["SMOOTH", 8, 24],
  ["INSTANT", 64, 64],
]) {
  test(`platform running uses the ${style} acceleration curve`, { skip }, async (t) => {
    const project = await controller(
      t,
      "PLATFORM",
      {
        PLATFORM_RUN_STYLE: "RUN_STYLE_" + style,
        plat_walk_vel: 4096,
        plat_walk_acc: 1024,
        plat_min_vel: 128,
        plat_run_vel: 8192,
        plat_run_acc: 2048,
        plat_turn_acc: 8192,
        plat_dec: 256,
      },
      (scene) => {
        scene.script = [
          { id: "check", command: "EVENT_ENGINE_FIELD_STORE", args: { engineFieldKey: "plat_run_stage", value: "0" } },
        ];
      },
    );
    await modify(project, "project/variables.gbsres", (row) => {
      row.variables = [{ id: "0", name: "current", symbol: "var_current" }];
    });
    const { build } = await compose(
      t,
      `from hermretro import StudioProject
g=StudioProject("assets/source.zip").game()
g.state(samplevx=0)
g.native("samplevx=hero.vx;",phase="after_collision")
g.test("sprint","-:20 right+b:1",sync=True).expect(grounded=1,hero={"vx":0}).then(
    "right+b:1",hero={"vx":${first}}).then(
    "right+b:2",hero={"vx":${third}}).then("right+b:5",hero={"vx":64}).then(
    "left+b:1",hero={"vx":0}).then("left+b:1",hero={"vx":-${first}}).then("left+b:7",hero={"vx":-64})
g.build()`,
      await archive(project),
    );
    await compareInputs(project, build, style);
  });
}

for (const style of ["DOWN_HOLD", "DOWN_TAP", "DOWN_JUMP_HOLD", "DOWN_JUMP_TAP"]) {
  test(`platform drop ${style} distinguishes held and fresh inputs in both chord orders`, { skip }, async (t) => {
    const files = await source(t, "PLATFORM", {
      INPUT_PLATFORM_DROP_THROUGH: "DROP_THRU_INPUT_" + style,
      INPUT_PLATFORM_JUMP: "INPUT_B",
      FEAT_PLATFORM_COYOTE_TIME: 0,
      plat_coyote_frames: 18,
    });
    const chord = Number(style.includes("JUMP"));
    const held = Number(style.endsWith("HOLD"));
    await compose(
      t,
      `from hermretro import StudioProject
g=StudioProject("assets/source.zip").game()
g.state(dropedge=0,grace=0)
g.native("dropedge=hr_controls.dropping; grace=hr_controls.grace;",phase="after_collision")
g.test("down","-:20 down:1",sync=True).expect(dropedge=${1 - chord},grace=0).then(
    "down:2",dropedge=${(1 - chord) * held}).then("down+b:1",dropedge=${chord || held}).then("down+b:2",dropedge=${held})
g.test("jump","-:20 b:2",sync=True).expect(dropedge=0).then(
    "b+down:1",dropedge=1).then("b+down:3",dropedge=${held})
g.build()`,
      files,
    );
  });
}

test(
  "a gravity dash falls while the disabled ladder and blank state leave control with the player",
  { skip },
  async (t) => {
    const files = await source(t, "PLATFORM", {
      FEAT_PLATFORM_DASH: 1,
      INPUT_PLATFORM_DASH: "DASH_INPUT_B",
      FEAT_PLATFORM_DASH_USE_GRAVITY: 1,
      FEAT_PLATFORM_BLANK: 0,
      FEAT_PLATFORM_KNOCKBACK: 0,
      FEAT_PLATFORM_LADDERS: 0,
      FEAT_PLATFORM_SLOPES: 0,
      plat_dash_frames: 4,
      plat_dash_dist: 256,
      plat_dash_from: 3,
      plat_grav: 512,
    });
    await compose(
      t,
      `from hermretro import StudioProject
g=StudioProject("assets/source.zip").game()
g.state(climb=0,starts=0)
g.native("climb=!!(abilities & ABILITY_CLIMB);",phase="after_collision")
g.controls(select="hero.y=32;hero.vy=0;grounded=0;hr_motion_next=HR_MOTION_BLANK")
g.motion.on("dashStart","++starts")
g.test("gravity","-:20 select:1",sync=True).expect(climb=0).then(
    "right+b:2",climb=0,starts=1,dashing=2,hero={"vy":8,"vx":64})
g.build()`,
      files,
    );
  },
);

for (const enabled of [false, true]) {
  test(`slope support and scripted stun states are ${enabled ? "active" : "disabled"}`, { skip }, async (t) => {
    const bit = Number(enabled);
    const files = await source(
      t,
      "PLATFORM",
      {
        FEAT_PLATFORM_SLOPES: bit,
        FEAT_PLATFORM_BLANK: bit,
        FEAT_PLATFORM_KNOCKBACK: bit,
      },
      (scene) => {
        scene.collisions = Array.from({ length: 360 }, (_, i) => (i >= 220 ? 15 : i >= 200 ? 32 : 0));
      },
    );
    await compose(
      t,
      `from hermretro import StudioProject
g=StudioProject("assets/source.zip").game()
g.state(ramp=0,stuns=0,blanks=0)
g.native("ramp=hero.y+hero.h<88;",phase="after_collision")
g.controls(select=g.motion.set("blank"),start=g.motion.set("knockback"))
g.motion.on("blankStart","++blanks")
g.motion.on("knockbackStart","++stuns")
g.test("blank","-:28",sync=True).expect(grounded=1,ramp=${bit}).then("select:2 -:2",blanks=${bit})
g.test("stun","-:28 start:2 -:2",sync=True).expect(stuns=${bit})
g.build()`,
      files,
    );
  });
}

for (const jump of [false, true]) {
  test(
    `climb, ${jump ? "jump" : "drop"}, sideways movement and ladder top follow the switches`,
    { skip },
    async (t) => {
      const files = await source(
        t,
        "PLATFORM",
        {
          FEAT_PLATFORM_LADDERS_JUMP: Number(jump),
          FEAT_PLATFORM_LADDERS_WALK_OFF: Number(jump),
          FEAT_PLATFORM_LADDERS_HOP: Number(jump),
          FEAT_PLATFORM_LADDERS_DROP: Number(!jump),
          INPUT_PLATFORM_JUMP: "INPUT_B",
          plat_climb_vel: 2048,
          plat_jump_vel: 4608,
          plat_grav: 512,
        },
        (scene) => {
          scene.collisions = Array.from({ length: 360 }, (_, i) => (i >= 200 ? 15 : i >= 120 ? 16 : 0));
        },
      );
      await compose(
        t,
        `from hermretro import StudioProject
g=StudioProject("assets/source.zip").game()
g.controls(select="hero.y=36;hero.vy=0;on_ladder=1;grounded=0")
g.test("detach","-:20 up:4",sync=True).expect(on_ladder=1,hero={"vy":-16}).then(
    "right:1",on_ladder=1,hero={"vx":${jump ? 2 : 0}}).then(
    "b:1",on_ladder=${Number(!jump)},hero={"vy":${jump ? -36 : 0}})
g.test("down","-:20 up:4 down+b:1",sync=True).expect(on_ladder=0,hero={"vy":${jump ? -36 : 16}})
g.test("top","-:20 select:1 up:1",sync=True).expect(on_ladder=0,hero={"vy":${jump ? -36 : 4}})
g.build()`,
        files,
      );
    },
  );
}
