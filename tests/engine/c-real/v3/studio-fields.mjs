import test from "node:test";
import { compareScript } from "./studio-script.mjs";
import { compose, skip } from "./fixture.mjs";
import { add, starter, modify, archive } from "./native-project.mjs";

test("embedded math and engine field operands preserve Studio's byte and word rules", { skip }, async (t) => {
  await compareScript(
    t,
    { mask: 239, stored: -17, zone: -13, inertia: -757, total: 235, folded: -3, live: -2, absent: 0 },
    (event, scene) => {
      scene.type = "ADVENTURE";
      const field = (value) => ({ type: "engineField", value });
      const math = (value) => ({ type: "expression", value });
      const set = (id, value) => event("SET_VALUE", { variable: String(id), value });
      const put = (engineFieldKey, value) =>
        event("ENGINE_FIELD_SET", { engineFieldKey, value: { type: "number", value } });
      return [
        put("adv_dash_mask", 239),
        set(0, field("adv_dash_mask")),
        event("ENGINE_FIELD_STORE", { engineFieldKey: "adv_dash_mask", value: "1" }),
        put("adv_dash_deadzone", -13),
        set(2, field("adv_dash_deadzone")),
        put("adv_vel_x", -757),
        set(3, field("adv_vel_x")),
        set(4, { type: "add", valueA: field("adv_dash_mask"), valueB: math("$1$ + 13") }),
        set(5, math("(0 - 7) / 3")),
        event("VARIABLE_MATH_EVALUATE", { variable: "6", expression: "(0 - 7) / 3" }),
        set(7, math("7")),
        set(7, field("missing_field")),
      ];
    },
  );
});

test("Studio and V3 keep full velocity words, byte masks, variables and reset defaults", { skip }, async (t) => {
  await compareScript(
    t,
    { raw: 5031, copyword: 5031, maskbyte: -17, initial: 4096, inertia: -757, styleflag: 1 },
    (event, scene) => {
      scene.type = "ADVENTURE";
      const put = (engineFieldKey, n) =>
        event("ENGINE_FIELD_SET", { engineFieldKey, value: typeof n === "number" ? { type: "number", value: n } : n });
      const read = (engineFieldKey, value) => event("ENGINE_FIELD_STORE", { engineFieldKey, value });
      return [
        put("adv_walk_vel", 5031),
        read("adv_walk_vel", "0"),
        put("adv_run_vel", { type: "variable", value: "0" }),
        read("adv_run_vel", "1"),
        put("adv_dash_mask", 239),
        read("adv_dash_mask", "2"),
        put("adv_walk_vel"),
        read("adv_walk_vel", "3"),
        put("adv_vel_x", -757),
        read("adv_vel_x", "4"),
        put("fade_style", 1),
        read("fade_style", "5"),
      ];
    },
  );
});

test(
  "all 74 writable Studio fields compile together and the imported movement rate drives the hero",
  { skip },
  async (t) => {
    const project = await starter(t);
    let start;
    await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
      start = scene.id;
      scene.type = "ADVENTURE";
    });
    await modify(project, "project/variables.gbsres", (row) => {
      row.variables = ["tempword", "distance"].map((name, i) => ({ id: String(i), name, symbol: "var_" + name }));
    });
    await modify(project, "project/engine_field_values.gbsres", (row) => {
      row.engineFieldValues.push(
        { id: "FEAT_ADVENTURE_DASH", value: 1 },
        { id: "adv_walk_vel", value: 6144 },
        { id: "adv_walk_acc", value: 6144 },
      );
    });
    await compose(
      t,
      `from hermretro import StudioProject
from hermretro.compat.studio.field_table import REGISTERS,SETTINGS
keys=sorted(REGISTERS | SETTINGS.keys())
script=[dict(id=f"store{i}",command="EVENT_ENGINE_FIELD_STORE",args=dict(engineFieldKey=k,value="0")) for i,k in enumerate(keys)]
p=StudioProject("assets/source.zip",overrides={"scene:${start}":{"script":script}})
assert p.report()["ready"],p.report()
g=p.game()
assert len(keys)==74
g.native("if(held & J_RIGHT) "+p.name("variable","1")+"+=hero.x-hero.old_x;",phase="after_collision")
g.test("pace","-:96 right:4",sync=True).expect(**{p.name("variable","1"):6})
g.build()`,
      await archive(project),
    );
  },
);

test("Studio and V3 store signed wall contact, controller state and fractional jump settings", { skip }, async (t) => {
  await compareScript(
    t,
    { sidevalue: -1, fallvel: 1767, walllimit: 3, blankstate: 7, jumpword: 12545 },
    (event, scene) => {
      scene.type = "PLATFORM";
      scene.collisions = "00140+0f28+";
      return [
        ["plat_wall_col", -1],
        ["plat_grav", 1767],
        ["plat_wall_jump_max", 3],
        ["plat_next_state", 7],
        ["plat_jump_vel", 12545],
      ].flatMap(([engineFieldKey, n], i) => [
        event("ENGINE_FIELD_SET", { engineFieldKey, value: { type: "number", value: n } }),
        event("ENGINE_FIELD_STORE", { engineFieldKey, value: String(i) }),
      ]);
    },
  );
});

test(
  "an imported one-step dash can cross walls and ignore actors while still touching triggers",
  { skip },
  async (t) => {
    const project = await starter(t);
    await modify(project, "project/settings.gbsres", (row) => {
      row.startDirection = "right";
    });
    await modify(project, "project/variables.gbsres", (row) => {
      row.variables = [{ id: "0", name: "entered", symbol: "var_entered" }];
    });
    await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
      scene.type = "ADVENTURE";
      scene.collisions = Array.from({ length: 360 }, (_, i) => (i % 20 === 11 ? 15 : 0));
    });
    await add(project, "project/scenes/start/triggers/plate.gbsres", {
      _resourceType: "trigger",
      id: "plate",
      name: "plate",
      x: 12,
      y: 9,
      width: 1,
      height: 1,
      script: [{ id: "step", command: "EVENT_INC_VALUE", args: { variable: "0" } }],
    });
    await modify(project, "project/engine_field_values.gbsres", (row) => {
      const settings = {
        FEAT_ADVENTURE_DASH: 1,
        INPUT_ADVENTURE_DASH: "DASH_INPUT_B",
        adv_dash_mask: 8,
        adv_dash_dist: 768,
        adv_dash_frames: 1,
      };
      for (const [id, value] of Object.entries(settings)) row.engineFieldValues.push({ id, value });
    });
    await compose(
      t,
      `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
g=p.game()
g.state(touches=0)
g.trigger("npc","++touches",at=(96,72))
g.test("pass","-:30 b:1",sync=True).expect(hero={"x":72}).then("-:1",hero={"x":96},touches=0,dashing=0).then(
    "-:12",**{p.name("variable","0"):1,"touches":12})
g.native("if (pressed & J_SELECT) gs_adv_dash_dist=384; ",phase="input")
g.test("blocked","-:30 select:1 b:1 -:5",sync=True).expect(hero={"x":72},touches=0,dashing=0)
g.build()`,
      await archive(project),
    );
  },
);
