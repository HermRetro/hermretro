/** Compare observable branches in Studio and translated cartridges, including save continuations. */
import { execFile } from "node:child_process";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { compareScript } from "./studio-script.mjs";
import { add, archive, compare, modify, starter } from "./native-project.mjs";
import { compose, paths, skip } from "./fixture.mjs";

const number = (value) => ({ type: "number", value });

test("a shared Studio checkpoint resumes the right caller after inputs move", { skip, timeout: 120000 }, async (t) => {
  const project = await starter(t);
  await modify(project, "project/variables.gbsres", (row) => {
    row.variables = ["path", "restored"].map((name, id) => ({ id: String(id), name, symbol: "var_" + name }));
  });
  await add(project, "project/scripts/camp.gbsres", {
    _resourceType: "script",
    id: "camp",
    name: "Rest",
    variables: {},
    actors: {},
    script: [
      {
        id: "checkpoint",
        command: "EVENT_SAVE_DATA",
        args: { saveSlot: 0 },
        children: { true: [], load: [{ id: "reloaded", command: "EVENT_INC_VALUE", args: { variable: "1" } }] },
      },
    ],
  });
  const listener = (key, value) => ({
    id: "on_" + key,
    command: "EVENT_SET_INPUT_SCRIPT",
    args: { input: [key], override: true },
    children: {
      true: [
        { id: "rest_" + key, command: "EVENT_CALL_CUSTOM_EVENT", args: { customEventId: "camp" } },
        { id: "path_" + key, command: "EVENT_SET_VALUE", args: { variable: "0", value: number(value) } },
      ],
    },
  });
  async function compile(revised) {
    await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
      const steps = [listener("a", 11), listener("b", 22)];
      scene.script = revised ? steps.reverse() : steps;
    });
    return compose(
      t,
      `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
g=p.game()
g.save.enable(slots=3,autoload=True)
for key,value in [("a",11),("b",22)]:
    g.check("rest_"+key,"-:55 "+key+":4 -:70",save_ok=1,**{p.name("variable","0"):value,p.name("variable","1"):0})
g.build()`,
      await archive(project),
    );
  }
  const old = await compile(false);
  const next = await compile(true);
  await promisify(execFile)(
    paths.emulatorPython,
    ["-B", fileURLToPath(new URL("./studio_resume.py", import.meta.url)), old.build.rom.path, next.build.rom.path],
    { timeout: 30000 },
  );
});

test("Studio flags, signed comparisons, groups and a stopped loop take the same branches", { skip }, async (t) => {
  await compareScript(t, { bits: -32764, limit: 3, passed: 6, missed: 0, count: 3 }, (event, scene) => {
    const inc = (variable) => event("INC_VALUE", { variable });
    const check = (name, args, want = true) =>
      event(name, args, { true: [inc(want ? "2" : "3")], false: [inc(want ? "3" : "2")] });
    return [
      event("COMMENT", { text: "Count both taken and untaken conditions." }),
      event(
        "GROUP",
        {},
        {
          true: [
            event("SET_FLAGS", { variable: "0", flag1: true, flag3: true, flag16: true }),
            event("CLEAR_FLAGS", { variable: "0", flag1: true }),
            event("SET_VALUE", { variable: "1", value: number(4) }),
            event("DEC_VALUE", { variable: "1" }),
          ],
        },
      ),
      check("IF_FLAGS_COMPARE", { variable: "0", flag: 15 }),
      check("IF_FLAGS_COMPARE", { variable: "0", flag: 0 }, false),
      check("IF_VALUE", { variable: "1", operator: "==", comparator: 3 }),
      check("IF_VALUE_COMPARE", { vectorX: "0", operator: "<", vectorY: "1" }),
      check("IF_INPUT", { input: ["a", "b"] }, false),
      event("SCENE_PUSH_STATE"),
      event("SCENE_RESET_STATE"),
      check("IF_CURRENT_SCENE_IS", { sceneId: scene.id }),
      event(
        "LOOP",
        {},
        {
          true: [
            inc("4"),
            event("IF_VALUE_COMPARE", { vectorX: "4", operator: ">=", vectorY: "1" }, { true: [event("STOP")] }),
          ],
        },
      ),
      inc("3"),
    ];
  });
});

test(
  "Studio saves resume the load branch with the original fields, then peek and clear one slot",
  { skip },
  async (t) => {
    await compareScript(t, { points: 0, loaded: 1, previous: -312, erased: 1, empty: 0, wrong: 0 }, (event) => {
      const slot = { saveSlot: 1 };
      const set = (variable, value) => event("SET_VALUE", { variable, value: number(value) });
      const inc = (variable) => event("INC_VALUE", { variable });
      const peek = (variableDest) => event("PEEK_DATA", { ...slot, variableSource: "0", variableDest });
      return [
        set("0", -312),
        set("4", 99),
        event("SAVE_DATA", slot, {
          true: [set("0", 45), event("LOAD_DATA", slot), inc("5")],
          load: [event("IF_VALUE", { variable: "0", operator: "==", comparator: -312 }, { true: [inc("1")] })],
        }),
        set("0", 0),
        event("IF_SAVED_DATA", slot, { true: [peek("2")], false: [inc("5")] }),
        event("CLEAR_DATA", slot),
        event("IF_SAVED_DATA", slot, { true: [inc("5")], false: [inc("3")] }),
        peek("4"),
      ];
    });
  },
);

test(
  "Studio actor predicates read the final position after movement from variable coordinates",
  { skip },
  async (t) => {
    const project = await starter(t);
    const fields = ["targetx", "targety", "place", "direction", "offset", "range", "wrong"];
    await modify(project, "project/variables.gbsres", (row) => {
      row.variables = fields.map((name, id) => ({ id: String(id), name, symbol: "var_" + name }));
    });
    let spriteSheetId;
    await modify(project, "assets/sprites/marker.png.gbsres", (sheet) => {
      spriteSheetId = sheet.id;
    });
    const actorId = "runner";
    await add(project, "project/scenes/start/actors/runner.gbsres", {
      _resourceType: "actor",
      _index: 0,
      name: "Runner",
      id: actorId,
      symbol: "actor_runner",
      spriteSheetId,
      x: 11,
      y: 13,
      direction: "down",
      moveSpeed: 1,
      animSpeed: 15,
    });
    let id = 0;
    const event = (command, args, children) => ({ id: "r" + id++, command: "EVENT_" + command, args, children });
    const inc = (variable) => event("INC_VALUE", { variable });
    const check = (name, args, variable) =>
      event(name, { actorId, ...args }, { true: [inc(variable)], false: [inc("6")] });
    await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
      scene.script = [
        event("ACTOR_DEACTIVATE", { actorId }),
        event("ACTOR_ACTIVATE", { actorId }),
        event("ACTOR_COLLISIONS_DISABLE", { actorId }),
        event("ACTOR_COLLISIONS_ENABLE", { actorId }),
        event("SET_VALUE", { variable: "0", value: number(12) }),
        event("SET_VALUE", { variable: "1", value: number(13) }),
        event("ACTOR_MOVE_TO_VALUE", { actorId, vectorX: "0", vectorY: "1" }),
        event("ACTOR_MOVE_CANCEL", { actorId }),
        check("IF_ACTOR_AT_POSITION", { x: number(12), y: number(13) }, "2"),
        check("IF_ACTOR_DIRECTION", { direction: { type: "direction", value: "right" } }, "3"),
        check("IF_ACTOR_RELATIVE_TO_ACTOR", { otherActorId: "player", operation: "right" }, "4"),
        check("IF_ACTOR_DISTANCE_FROM_ACTOR", { otherActorId: "player", operator: "==", distance: number(5) }, "5"),
      ];
    });
    const { build } = await compose(
      t,
      `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
g=p.game()
g.check("runner","-:80",**{p.name("variable",str(i)):v for i,v in enumerate([12,13,1,1,1,1,0])})
g.build()`,
      await archive(project),
    );
    await compare(project, build, ...fields);
  },
);
