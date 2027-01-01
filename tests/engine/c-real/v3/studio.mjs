import test from "node:test";
import { starter, modify, archive, add, compare } from "./native-project.mjs";
import { compose, skip } from "./fixture.mjs";

test("immediate GBVM writes, reads and test markers share the surrounding Studio task", { skip }, async (t) => {
  const project = await starter(t);
  const fields = ["score", "copy", "button"];
  await modify(project, "project/variables.gbsres", (source) => {
    source.variables = fields.map((name, id) => ({ id: String(id), name, symbol: "var_" + name }));
  });
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    scene.script = [
      { id: "reset", command: "EVENT_SET_FALSE", args: { variable: "0" } },
      {
        id: "award", command: "EVENT_GBVM_SCRIPT",
        args: { script: "VM_SET_CONST 0, 12\nVM_SET 1, 0\nVM_INPUT_GET 2, .JOY0\nVM_TEST_TERMINATE .TEST_WAIT_VBL" },
      },
      { id: "extra", command: "EVENT_INC_VALUE", args: { variable: "0" } },
    ];
  });
  const { build } = await compose(t, `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
g=p.game()
info=g.inspect()["game"]
assert len(info["tasks"])==1 and len(info["gbvm"])==1,info
g.check("award","-:12",**{p.name("variable",str(i)):n for i,n in enumerate([13,12,0])})
g.build()`, await archive(project));
  await compare(project, build, ...fields);
});

function story(scene) {
  scene.script = [
    { id: "initial", command: "EVENT_SET_VALUE", args: { variable: "0", value: { type: "number", value: 7 } } },
    {
      id: "check",
      command: "EVENT_IF",
      args: {
        condition: { type: "eq", valueA: { type: "variable", value: "0" }, valueB: { type: "number", value: 7 } },
      },
      children: {
        true: [
          { id: "increase", command: "EVENT_INC_VALUE", args: { variable: "0" } },
          { id: "wait", command: "EVENT_WAIT", args: { units: "frames", frames: { type: "number", value: 3 } } },
          {
            id: "triple",
            command: "EVENT_VARIABLE_MATH",
            args: { vectorX: "0", operation: "mul", other: "val", value: 3 },
          },
        ],
        false: [{ id: "lost", command: "EVENT_SET_FALSE", args: { variable: "0" } }],
      },
    },
  ];
}

test(
  "the same Studio project runs through both compilers with matching script, sprite and movement",
  { skip, timeout: 120000 },
  async (t) => {
    const project = await starter(t);
    await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
      story(scene);
      scene.collisions = "0f!0013+";
    });
    await modify(project, "assets/backgrounds/blank.png.gbsres", (bg) => {
      bg.tileColors = "00!";
    });
    await modify(project, "project/variables.gbsres", (source) => {
      source.variables = [{ id: "0", name: "Pears", symbol: "var_pears" }];
    });
    await modify(project, "assets/sprites/marker.png.gbsres", (sheet) => {
      Object.assign(sheet, { boundsX: 3, boundsY: 0, boundsWidth: 10, boundsHeight: 8 });
      sheet.states[0].animations[0].frames[0].tiles[0].flipX = true;
    });
    const { build } = await compose(
      t,
      `from hermretro import StudioProject
project=StudioProject("assets/source.zip")
assert project.report()["ready"],project.report()
assert any("340 trailing collisions" in msg for msg in project.report()["changes"])
g=project.game()
pears=project.name("variable","0")
g.check("story","-:35",hero={"x":75,"y":72},**{pears:24})
g.build()`,
      await archive(project),
    );
    await compare(project, build);
  },
);
test("Studio accepts split settings, a blank start ID and zero-size collision defaults", { skip, timeout: 120000 }, async (t) => {
  const project = await starter(t);
  await modify(project, "project/scenes/start/scene.gbsres", story);
  await modify(project, "project/settings.gbsres", (row) => { row.startSceneId = ""; });
  await add(project, "project/user_settings.gbsres", { _resourceType: "settings", zoom: 125 });
  await modify(project, "assets/sprites/marker.png.gbsres", (sheet) => {
    Object.assign(sheet, { boundsWidth: 0, boundsHeight: 0 });
  });
  await modify(project, "project/variables.gbsres", (source) => {
    source.variables = [{ id: "0", name: "Pears", symbol: "var_pears" }];
  });
  const { build } = await compose(t, `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
g=p.game()
assert g.actors.player_body(g.world.rooms[0])==(16,16)
g.check("start","-:40",hero={"x":72,"y":64},**{p.name("variable","0"):24})
g.build()`, await archive(project));
  await compare(project, build);
});

test(
  "actor references, relative moves, facing and four predicates agree with the Studio VM",
  { skip, timeout: 120000 },
  async (t) => {
    const project = await starter(t);
    const fields = ["tilex", "tiley", "heading", "matches", "pixelx", "pixely", "selfx", "playerdir"];
    await modify(project, "project/variables.gbsres", (source) => {
      source.variables = fields.map((name, id) => ({ id: String(id), name, symbol: "var_" + name }));
    });
    let sheetId;
    await modify(project, "assets/sprites/marker.png.gbsres", (sheet) => {
      sheetId = sheet.id;
      Object.assign(sheet, { boundsX: 3, boundsY: 1, boundsWidth: 10, boundsHeight: 7 });
    });
    let serial = 0;
    const event = (command, args, children) => ({
      id: "event" + serial++,
      command: "EVENT_" + command,
      args,
      children,
    });
    const number = (value) => ({ type: "number", value });
    const direction = { type: "direction", value: "left" };
    const actorId = "guard";
    const check = (command, args) =>
      event(
        "IF_ACTOR_" + command,
        { actorId, ...args },
        {
          true: [event("INC_VALUE", { variable: "3" })],
          false: [event("SET_FALSE", { variable: "3" })],
        },
      );
    await add(project, "project/scenes/start/actors/guard.gbsres", {
      _resourceType: "actor",
      _index: 0,
      id: actorId,
      name: "Guard",
      symbol: "actor_guard",
      spriteSheetId: sheetId,
      x: 4,
      y: 5,
      direction: "down",
      moveSpeed: 1,
      animSpeed: 15,
      startScript: [
        event("SET_VALUE", { variable: "6", value: { type: "property", target: "$self$", property: "xpos" } }),
      ],
      script: [],
      updateScript: [],
      hit1Script: [],
      hit2Script: [],
      hit3Script: [],
    });
    await add(project, "project/scripts/face.gbsres", {
      _resourceType: "script",
      id: "rotate",
      name: "Rotate",
      symbol: "script_rotate",
      variables: {},
      actors: { 0: { id: "0", name: "Subject" } },
      script: [event("ACTOR_SET_DIRECTION", { actorId: "0", direction })],
    });
    await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
      scene.script = [
        event("WAIT", { units: "frames", frames: number(3) }),
        event("ACTOR_HIDE", { actorId }),
        event("ACTOR_SET_POSITION", { actorId, x: number(42), y: number(57), units: "pixels" }),
        event("ACTOR_SET_POSITION_RELATIVE", { actorId, x: number(1), y: number(2), units: "tiles" }),
        event("ACTOR_GET_POSITION", { actorId, vectorX: "0", vectorY: "1", units: "tiles" }),
        event("ACTOR_GET_POSITION", { actorId, vectorX: "4", vectorY: "5", units: "pixels" }),
        event("CALL_CUSTOM_EVENT", { customEventId: "rotate", "$actor[0]$": actorId }),
        event("ACTOR_GET_DIRECTION", { actorId, direction: "2" }),
        event("ACTOR_SHOW", { actorId }),
        event("ACTOR_SET_DIRECTION", { actorId: "player", direction: { type: "direction", value: "up" } }),
        event("ACTOR_GET_DIRECTION", { actorId: "player", direction: "7" }),
        check("AT_POSITION", { units: "tiles", x: number(6), y: number(9) }),
        check("DIRECTION", { direction }),
        check("RELATIVE_TO_ACTOR", { otherActorId: "player", operation: "left" }),
        check("DISTANCE_FROM_ACTOR", { otherActorId: "player", operator: "==", distance: number(3) }),
      ];
    });
    const { build } = await compose(
      t,
      `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
g=p.game()
expect={p.name("variable",str(i)):n for i,n in enumerate([6,9,3,4,48,72,4,2])}
g.check("inspect","-:60",**expect)
g.check("draw","-:60",actors={p.name("actor","guard"):{"x":51,"y":73,"hidden":0}})
g.build()`,
      await archive(project),
    );
    await compare(project, build, ...fields);
  },
);

test("an opening script hides a large banner before the first frame", { skip }, async (t) => {
  const project = await starter(t);
  let spriteSheetId;
  await modify(project, "assets/sprites/marker.png.gbsres", (sheet) => {
    spriteSheetId = sheet.id;
  });
  const script = [{ command: "EVENT_SET_TRUE", args: { variable: "0" } }];
  for (let i = 0; i < 24; i++) {
    const id = "sign" + i;
    await add(project, `project/scenes/start/actors/${id}.gbsres`, {
      _resourceType: "actor",
      id,
      spriteSheetId,
      x: 2 * (i % 8),
      y: 2 + 2 * Math.floor(i / 8),
    });
    script.push({ command: "EVENT_ACTOR_HIDE", args: { actorId: id } });
  }
  script.push(
    { command: "EVENT_WAIT", args: { units: "frames", frames: 5 } },
    { command: "EVENT_ACTOR_SHOW", args: { actorId: "sign0" } },
    { command: "EVENT_ACTOR_COLLISIONS_DISABLE", args: { actorId: "sign0" } },
    { command: "EVENT_ACTOR_DEACTIVATE", args: { actorId: "sign1" } },
  );
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    scene.script = script;
  });
  await compose(
    t,
    `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"], p.report()
g=p.game()
g.check("entrance","-:40",overflow=0,dropped=0,actors={
    p.name("actor","sign0"):{"hidden":0,"ignore":34},
    p.name("actor","sign1"):{"enabled":0},
    p.name("actor","sign2"):{"hidden":1}
})
g.build()`,
    await archive(project),
  );
});

test("a reviewed V3 action replaces a Studio engine plugin without executing its source", { skip }, async (t) => {
  const project = await starter(t);
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    scene.script = [
      { id: "storm", command: "EVENT_STORM", args: { strength: 17, wet: true, output: "0" } },
      { id: "dry", command: "EVENT_STORM", args: { strength: 23, wet: false, output: "1" } },
    ];
  });
  await add(project, "plugins/weather/events/storm.js", "throw new Error('Unexpected source evaluation');");
  await add(project, "plugins/weather/engine/src/core/storm.c", "#error imported source compiled");
  await add(project, "plugins/weather/compile.js", "throw new Error('Unexpected compiler hook');");
  await compose(
    t,
    `from hermretro import StudioProject
path="assets/source.zip"
report=StudioProject(path).report(limit=2)
assert report["plugins"]["unmapped"]=={"EVENT_STORM":["output","strength","wet"]},report
params={"amount":"strength","active":"bool:wet","target":"field:output"}
p=StudioProject(path,ports={"weather":{"EVENT_STORM":("local.weather:rain",params)}})
assert p.report()["ready"],p.report()
g=p.game()
g.check("wet","-:24",overflow=0,**{p.name("variable","0"):17,p.name("variable","1"):-23})
g.build()`,
    {
      ...(await archive(project)),
      "assets/plugins/local.weather/plugin.json": JSON.stringify({
        id: "local.weather",
        api: 1,
        version: "1.0.0",
        events: { rain: ["amount:u8", "active:bool", "target:field"] },
      }),
      "assets/plugins/local.weather/src/plugin.c":
        "void HR(rain)(uint8_t amount, uint8_t active, int16_t *target) BANKED { *target=active ? amount : -(int16_t)amount; }\n",
    },
  );
});

test("prefab overrides, GBVM, by-reference calls and a bound plugin event share fields", { skip }, async (t) => {
  const project = await starter(t);
  await modify(project, "project/variables.gbsres", (source) => {
    source.variables = ["money", "badge", "copy"].map((name, id) => ({ id: String(id), name, symbol: "var_" + name }));
  });
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    scene.script = [
      { id: "init", command: "EVENT_GBVM_SCRIPT", args: { script: "VM_LOCK\nVM_SET_CONST 0, 12\nVM_IDLE\nVM_UNLOCK" } },
      {
        id: "award",
        command: "EVENT_CALL_CUSTOM_EVENT",
        args: {
          customEventId: "award",
          "$variable[V0]$": { type: "variable", value: "0" },
          "$variable[V1]$": "0",
        },
      },
    ];
  });
  await add(project, "project/scripts/award.gbsres", {
    _resourceType: "script",
    id: "award",
    variables: {
      V0: { id: "V0", passByReference: true },
      V1: { id: "V1", passByReference: false },
    },
    script: [
      { id: "double", command: "EVENT_INC_VALUE", args: { variable: "V0" } },
      { id: "remember", command: "EVENT_SET_VALUE", args: { variable: "2", value: { type: "variable", value: "V1" } } },
    ],
  });
  await add(project, "project/prefabs/checkout.gbsres", {
    _resourceType: "triggerPrefab",
    id: "checkout",
    script: [{ id: "buy", command: "EVENT_BUY", args: { wallet: "0", price: 9 } }],
    leaveScript: [{ id: "badge", command: "EVENT_ADD_FLAGS", args: { variable: "1", flag3: true } }],
  });
  await add(project, "project/scenes/start/triggers/store.gbsres", {
    _resourceType: "trigger",
    id: "store",
    name: "Store",
    x: 11,
    y: 9,
    width: 1,
    height: 1,
    prefabId: "checkout",
    prefabScriptOverrides: { buy: { args: { price: 4 } } },
  });
  await add(project, "plugins/store/events/buy.js", "throw new Error('Never execute source plugins');");
  await compose(
    t,
    `from hermretro import StudioProject
path="assets/source.zip"
unbound=StudioProject(path).report()
assert not unbound["ready"] and "EVENT_BUY" in unbound["unsupported"][0]["reason"],unbound
p=StudioProject(path,extensions={"EVENT_BUY":("local.store:trade",{"cost":"price","cash":"field:wallet"})})
assert p.report()["ready"],p.report()
money,badge,copy=[p.name("variable",str(i)) for i in range(3)]
g=p.game()
g.test("checkout","-:26",sync=True).expect(hr_script_owner=0,hr_waiting=0,**{money:13,badge:0,copy:12}).then(
    "right:3 -:20",**{money:9,badge:0}).then("left:3 -:20",**{money:9,badge:4},overflow=0)
g.build()`,
    {
      ...(await archive(project)),
      "assets/plugins/local.store/plugin.json": JSON.stringify({
        id: "local.store",
        api: 1,
        version: "1.0.0",
        events: { trade: ["cash:field", "cost:u8"] },
      }),
      "assets/plugins/local.store/src/plugin.c":
        "void HR(trade)(int16_t *cash, uint8_t cost) BANKED { *cash-=cost; }\n",
    },
  );
});
