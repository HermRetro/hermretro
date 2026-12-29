import test from "node:test";
import { compose, skip } from "./fixture.mjs";
import { add, archive, compareInputs, controller, modify, samplePosition } from "./native-project.mjs";

async function source(...args) {
  return archive(await controller(...args));
}

test("adventure defaults match Studio without allocating writable rate fields", { skip }, async (t) => {
  const project = await controller(t, "ADVENTURE", {});
  const { build } = await compose(
    t,
    `from hermretro import StudioProject
g=StudioProject("assets/source.zip").game()
assert set(g.motion.tuning.values)=={"gs_adv_vel_x","gs_adv_vel_y","gs_half_x","gs_half_y"}
${samplePosition}
g.test("pace","-:20 right:1",sync=True).expect(hero={"vx":4}).then(
    "right:7",hero={"vx":16}).then("-:1",hero={"vx":12}).then("-:3",hero={"vx":0})
g.build()`,
    await archive(project),
  );
  await compareInputs(project, build, "adventure");
});

test("adventure solid contacts stop the next push on all four sides and allow leaving", { skip }, async (t) => {
  const project = await controller(t, "ADVENTURE", {});
  let spriteSheetId;
  await modify(project, "assets/sprites/marker.png.gbsres", (row) => {
    spriteSheetId = row.id;
  });
  for (const [i, [x, y]] of [[9, 5], [9, 13], [5, 9], [13, 9]].entries()) {
    const id = "post" + i;
    await add(project, "project/scenes/start/actors/" + id + ".gbsres", {
      _resourceType: "actor",
      _index: i,
      id,
      name: id,
      symbol: "actor_" + id,
      spriteSheetId,
      x,
      y,
      direction: "down",
      moveSpeed: 1,
      animSpeed: 15,
      collisionGroup: "",
      collisionExtraFlags: ["solid"],
    });
  }
  const { build } = await compose(
    t,
    `from hermretro import StudioProject
g=StudioProject("assets/source.zip").game()
${samplePosition}
g.native("""
if (hr_controls.touch_slot) {
    hr_actor_t *post=actors+hr_controls.touch_slot;
    if (pressed & J_B) post->y++;
    if (pressed & J_SELECT) post->enabled=0;
}
""", phase="input")
g.test("push","-:20 up:18",sync=True).expect(hero={"y":48,"vy":-16}).then(
    "up:1",hero={"y":48,"vy":0}).then("up:1",hero={"y":48,"vy":-4})
g.test("moving","-:20 up:18 up+b:1",sync=True).expect(hero={"y":50,"vy":32})
g.test("removed","-:20 up:18 up+select:1",sync=True).expect(hero={"y":47,"vy":-16})
g.build()`,
    await archive(project),
  );
  await compareInputs(project, build, "adventure-contact");
});

test("adventure terrain clears the impact velocity immediately on each axis", { skip }, async (t) => {
  const project = await controller(t, "ADVENTURE", {}, (scene) => {
    scene.collisions = Array.from({ length: 360 }, (_, i) => {
      const row = Math.floor(i / 20), column = i % 20;
      return row === 5 || row === 12 || column === 6 || column === 13 ? "0f!" : "00!";
    }).join("");
  });
  const { build } = await compose(
    t,
    `from hermretro import StudioProject
g=StudioProject("assets/source.zip").game()
${samplePosition}
g.test("stop","-:20 up:18",sync=True).expect(hero={"y":48,"vy":0},gs_adv_vel_y=0)
g.build()`,
    await archive(project),
  );
  await compareInputs(project, build, "adventure-contact");
});

test("adventure running uses the remapped button and the previous update's run state", { skip }, async (t) => {
  const project = await controller(t, "ADVENTURE", { FEAT_ADVENTURE_RUN: 1, INPUT_ADVENTURE_RUN: "INPUT_A" });
  const { build } = await compose(
    t,
    `from hermretro import StudioProject
g=StudioProject("assets/source.zip").game()
${samplePosition}
g.test("pace","-:20 right+a:1",sync=True).expect(hero={"vx":4}).then(
    "right+a:10",hero={"vx":24}).then("right:1",hero={"vx":24}).then("right:1",hero={"vx":16})
g.build()`,
    await archive(project),
  );
  await compareInputs(project, build, "adventure-run");
});

test("adventure keeps fractional turn and brake rates across direction changes", { skip }, async (t) => {
  const project = await controller(t, "ADVENTURE", {
    adv_walk_vel: 5031,
    adv_walk_acc: 715,
    adv_dec: 519,
    adv_turn_acc: 1207,
  });
  const { build } = await compose(
    t,
    `from hermretro import StudioProject
g=StudioProject("assets/source.zip").game()
${samplePosition}
g.test("turn","-:20 right:4",sync=True).expect(hero={"vx":11})
g.build()`,
    await archive(project),
  );
  await compareInputs(project, build, "adventure-odd");
});

for (const [movement, facing] of [
  [4, "4_WAY"],
  [8, "4_WAY"],
  [8, "HORIZONTAL"],
]) {
  test(`adventure ${movement}-way motion with ${facing} facing remembers the chosen axis`, { skip }, async (t) => {
    const project = await controller(t, "ADVENTURE", {
      INPUT_ADVENTURE_MOVE_TYPE: `MOVE_TYPE_${movement}_WAY`,
      INPUT_ADVENTURE_DIRECTION_TYPE: `DIRECTION_TYPE_${facing}`,
      adv_walk_vel: 4096,
      adv_walk_acc: 4096,
      adv_turn_acc: 4096,
      adv_dec: 4096,
    });
    const { build } = await compose(
      t,
      `from hermretro import StudioProject
g=StudioProject("assets/source.zip").game()
${samplePosition}
g.test("turn","-:20 right:2",sync=True).expect(hero={"vx":16,"vy":0},facing=1).then(
    "right+up:3",hero={"vx":0,"vy":-16},facing=${movement === 4 ? 4 : 1}).then(
    "up:3",hero={"vx":0,"vy":-16},facing=${facing === "HORIZONTAL" ? 1 : 4}).then(
    "right+up:3",hero={"vx":16,"vy":0},facing=${movement === 4 || facing === "HORIZONTAL" ? 1 : 4})
g.build()`,
      await archive(project),
    );
    if (movement === 8 && facing === "4_WAY") await compareInputs(project, build, "adventure-fast");
  });
}

test(
  "platform defaults preserve acceleration below one velocity step and travel after release",
  { skip },
  async (t) => {
    const project = await controller(t, "PLATFORM", {}, (scene) => {
      scene.script = [
        { id: "stage", command: "EVENT_ENGINE_FIELD_STORE", args: { engineFieldKey: "plat_run_stage", value: "0" } },
      ];
    });
    await modify(project, "project/variables.gbsres", (row) => {
      row.variables = [{ id: "0", name: "current", symbol: "var_current" }];
    });
    const { build } = await compose(
      t,
      `from hermretro import StudioProject
g=StudioProject("assets/source.zip").game()
${samplePosition}
g.test("coast","-:24 right:16 -:8",sync=True).expect(hero={"x":80})
g.build()`,
      await archive(project),
    );
    await compareInputs(project, build, "platform-default");
  },
);

for (const [style, prefix] of [
  ["ADVENTURE", "adv"],
  ["PLATFORM", "plat"],
]) {
  test(`a fractional ${style} dash preserves travel in both directions and respects cooldown`, { skip }, async (t) => {
    const project = await controller(t, style, {
      ["FEAT_" + style + "_DASH"]: 1,
      ["INPUT_" + style + "_DASH"]: "DASH_INPUT_B",
      ["FEAT_" + style + "_RUN"]: 0,
      [prefix + "_dash_frames"]: 5,
      [prefix + "_dash_dist"]: 585,
    });
    await modify(project, "project/settings.gbsres", (row) => {
      row.startDirection = "right";
    });
    const { build } = await compose(
      t,
      `from hermretro import StudioProject
g=StudioProject("assets/source.zip").game()
${samplePosition}
g.test("step","-:20 b:1 -:10",sync=True).expect(overflow=0,hero={"x":90})
g.build()`,
      await archive(project),
    );
    await compareInputs(project, build, style.toLowerCase() + "-dash");
  });
}

for (const [style, first, third] of [
  ["DEFAULT", 8, 24],
  ["SMOOTH", 4, 12],
  ["INSTANT", 32, 32],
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
${samplePosition}
g.test("sprint","-:20 right+b:1",sync=True).expect(grounded=1,hero={"vx":0}).then(
    "right+b:1",hero={"vx":${first}}).then(
    "right+b:2",hero={"vx":${third}}).then("right+b:5",hero={"vx":32}).then(
    "left+b:1",hero={"vx":0}).then("left+b:1",hero={"vx":-${first}}).then("left+b:7",hero={"vx":-32})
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
    "right+b:3",climb=0,starts=1,dashing=2,hero={"vy":2,"vx":32})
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
g.test("blank","-:28",sync=True).expect(grounded=1,ramp=${bit}).then(
    "-:1",grounded=1,ramp=${bit}).then("-:1",grounded=1,ramp=${bit}).then("select:2 -:2",blanks=${bit})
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
g.test("detach","-:20 up:4",sync=True).expect(on_ladder=1,hero={"vy":-8}).then(
    "right:1",on_ladder=1,hero={"vx":${jump ? 1 : 0}}).then(
    "b:1",on_ladder=${Number(!jump)},hero={"vy":${jump ? -18 : 0}})
g.test("down","-:20 up:4 down+b:1",sync=True).expect(on_ladder=0,hero={"vy":${jump ? -18 : 16}})
g.test("top","-:20 select:1 up:1",sync=True).expect(on_ladder=0,hero={"vy":${jump ? -18 : 2}})
g.build()`,
        files,
      );
    },
  );
}
