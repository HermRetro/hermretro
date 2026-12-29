import test from "node:test";
import { compose, skip } from "./fixture.mjs";
import { starter, modify, add, archive, compare, compareInputs, controller } from "./native-project.mjs";

for (const [mode, style] of [["grid", "TOPDOWN"], ["pointer", "POINTNCLICK"]]) {
  test(`Studio ${mode} keeps subpixels across opposing inputs`, { skip }, async (t) => {
    const project = await controller(t, style, {}, (scene) => {
      scene.collisions = "00168+";
      scene.script = mode === "grid" ? [{
        id: "slow", command: "EVENT_ACTOR_SET_MOVEMENT_SPEED", args: { actorId: "player", speed: 0.5 },
      }] : [];
    });
    await modify(project, "project/settings.gbsres", (row) => {
      row.startMoveSpeed = 1.03125;
    });
    const low = mode === "grid" ? ["0", "0"] : ["hr_controls.pointer_half_x", "hr_controls.pointer_half_y"];
    const { build } = await compose(
      t,
      `from hermretro import StudioProject
g=StudioProject("assets/source.zip").game()
g.state(samplex=0,sampley=0)
g.native("samplex=hero.x*32+hero.xs*2+${low[0]};sampley=hero.y*32+hero.ys*2+${low[1]};",phase="after_collision")
g.check("start","-:40",overflow=0)
g.build()`,
      await archive(project),
    );
    await compareInputs(project, build, mode);
  });
}

test("Studio diagonal script preserves odd subpixels, clamps each axis and changes rate", { skip }, async (t) => {
  const project = await controller(t, "TOPDOWN", {}, (scene) => {
    const by = (id, dx, dy) => ({
      id,
      command: "EVENT_ACTOR_MOVE_RELATIVE",
      args: {
        actorId: "player", units: "tiles", moveType: "diagonal", collideWith: [],
        x: { type: "number", value: dx }, y: { type: "number", value: dy },
      },
    });
    scene.collisions = "00168+";
    scene.script = [
      { id: "wait", command: "EVENT_AWAIT_INPUT", args: { input: ["a"] } },
      by("diagonal", 3, -2),
      { id: "slow", command: "EVENT_ACTOR_SET_MOVEMENT_SPEED", args: { actorId: "player", speed: 0.5 } },
      by("left", -1, 0),
    ];
  });
  await modify(project, "project/settings.gbsres", (row) => {
    row.startMoveSpeed = 0.78125;
  });
  const { build } = await compose(
    t,
    `from hermretro import StudioProject
g=StudioProject("assets/source.zip").game()
g.state(samplex=0,sampley=0)
g.native("""{
uint8_t owner=hr_actor_task[0];
uint8_t low=owner ? hr_tasks[owner-1].fraction : 0;
samplex=hero.x*32+hero.xs*2+(low&1);
sampley=hero.y*32+hero.ys*2+((low>>1)&1);
}""",phase="after_collision")
g.test("arrive","-:35 a:4 -:74",sync=True).expect(hero={"x":88,"y":48},overflow=0)
g.build()`,
    await archive(project),
  );
  await compareInputs(project, build, "path");
});

test("visible bounds leave one pixel inside and the default keeps the whole body inside", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
g.actor("skiff",at=(16,24),width=8,height=8)
g.task("sail",("move","skiff",-30,200,{"bounds":"visible","speed":12,"collide":[]}),
    ("press","a"),("move_by","skiff",400,200,{"speed":12,"collide":[]}),start=True)
g.test("edge","-:26",sync=True).expect(actors={"skiff":{"x":-7,"y":143}}).then(
    "a:2 -:26",actors={"skiff":{"x":152,"y":136}},overflow=0)
g.build()`,
  );
});

test("fast moves stop on a wall, slide on the open axis and honor independent contact masks", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(stops=0)
g.room("dock",["."*20]*4+["......#............."]+["."*20]*13)
g.actor("guard",at=(16,32),width=8,height=8)
g.actor("gate",at=(72,56),width=8,height=8)
g.task("patrol",
    ("move","guard",95,56,{"speed":12}),("do","++stops"),("press","a"),
    ("move_by","guard",42,0,{"speed":4,"collide":"actors"}),("do","++stops"),("press","b"),
    ("move_by","guard",28,-16,{"speed":1.5,"order":"diagonal","collide":""}),
    ("move_by","guard",-16,-8,{"order":"vertical","speed":2,"lock":"x y"}))
g.test("dock","-:15",sync=True).expect(actors={"guard":{"x":40,"y":56}},stops=1).then(
    "a:1 -:13",actors={"guard":{"x":64,"y":56}},stops=2
).then("b:1 -:6",actors={"guard":{"x":73,"y":47}}).then(
    "-:38",actors={"guard":{"x":76,"y":32,"dir":1}},tasks={"patrol":"done"},overflow=0)
g.build()`,
  );
});

test("cancel releases a moving actor to its waiter and resumes the displaced task", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(resumed=0,landed=0)
g.actor("sailor",at=(12,28))
g.task("first",("move","sailor",132,28,{"speed":0.5}),("do","++resumed"))
g.task("waiting",("move_by","sailor",0,10,{"speed":2}))
stop=g.task("stop",("cancel_move","sailor"),("do","landed=actors[0].x"),start=False)
g.controls(a=stop,phase="input")
g.rewind(steps=24,every=1)
g.test("change","-:8",sync=True).expect(actors={"sailor":{"x":16,"y":28}},resumed=0).then(
    "a:1 -:12",actors={"sailor":{"x":17,"y":38}},resumed=1,landed=17,
    tasks={"first":"done","waiting":"done","stop":"done"}
).then("select:14",actors={"sailor":{"x":16,"y":28}},resumed=0,landed=0,tasks={"first":"running"}).then(
    "-:10",actors={"sailor":{"x":21,"y":28}},resumed=0,overflow=0)
g.build()`,
  );
});

test(
  "Studio absolute, relative and direction-locked moves agree in both ROMs",
  { skip, timeout: 120000 },
  async (t) => {
    const project = await starter(t);
    const fields = ["tilex", "tiley", "heading", "playerx", "playery", "playerdir", "firstdir"];
    await modify(project, "project/variables.gbsres", (source) => {
      source.variables = fields.map((name, id) => ({ id: String(id), name, symbol: "var_" + name }));
    });
    let spriteSheetId;
    await modify(project, "assets/sprites/marker.png.gbsres", (sheet) => {
      spriteSheetId = sheet.id;
      Object.assign(sheet, { boundsX: 3, boundsY: 1, boundsWidth: 10, boundsHeight: 7 });
    });
    await add(project, "project/scenes/start/actors/guard.gbsres", {
      _resourceType: "actor",
      _index: 0,
      id: "guard",
      name: "Guard",
      symbol: "actor_guard",
      spriteSheetId,
      x: 2,
      y: 4,
      direction: "down",
      moveSpeed: 2.5,
      animSpeed: 15,
      startScript: [],
      script: [],
      updateScript: [],
      hit1Script: [],
      hit2Script: [],
      hit3Script: [],
    });
    let serial = 0;
    const event = (command, args) => ({ id: "travel" + serial++, command: "EVENT_ACTOR_" + command, args });
    const number = (value) => ({ type: "number", value });
    const move = (actorId, x, y, moveType, lockDirection = []) => ({
      actorId,
      x: number(x),
      y: number(y),
      units: "tiles",
      collideWith: [],
      moveType,
      lockDirection,
    });
    const read = (actorId, id) => [
      event("GET_POSITION", { actorId, vectorX: String(id), vectorY: String(id + 1), units: "tiles" }),
      event("GET_DIRECTION", { actorId, direction: String(id + 2) }),
    ];
    await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
      scene.script = [
        event("MOVE_TO", move("guard", 8, 6, "horizontal")),
        event("GET_DIRECTION", { actorId: "guard", direction: "6" }),
        event("SET_MOVEMENT_SPEED", { actorId: "guard", speed: 1.25 }),
        event("MOVE_RELATIVE", move("guard", -2, 0, "diagonal")),
        ...read("guard", 0),
        event("MOVE_TO", move("player", 11, 7, "vertical", ["x"])),
        ...read("player", 3),
      ];
    });
    const { build } = await compose(
      t,
      `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
g=p.game()
expect={p.name("variable",str(i)):n for i,n in enumerate([6,6,3,11,7,2,0])}
g.check("walk","-:135",**expect)
g.check("body","-:135",actors={p.name("actor","guard"):{"x":51,"y":49}},overflow=0)
g.build()`,
      await archive(project),
    );
    await compare(project, build, ...fields);
  },
);

test("Studio stops diagonals on actor contact and clips relative trips before the body offset", { skip }, async (t) => {
  const project = await starter(t);
  const fields = ["touchx", "touchy", "turnx", "turny", "edgex", "edgey"];
  await modify(project, "project/variables.gbsres", (row) => {
    row.variables = fields.map((name, id) => ({ id: String(id), name, symbol: "var_" + name }));
  });
  let spriteSheetId;
  await modify(project, "assets/sprites/marker.png.gbsres", (sheet) => {
    spriteSheetId = sheet.id;
    Object.assign(sheet, { boundsX: 0, boundsY: -8, boundsWidth: 16, boundsHeight: 16 });
  });
  for (const [i, [id, x, y]] of [
    ["boat", 9, 14], ["reef", 9, 11], ["bird", 0, 4],
  ].entries()) {
    await add(project, `project/scenes/start/actors/${id}.gbsres`, {
      _resourceType: "actor", _index: i, id, name: id, symbol: "actor_" + id,
      spriteSheetId, x, y, direction: "down", moveSpeed: 1, animSpeed: 15,
      startScript: [], script: [], updateScript: [], hit1Script: [], hit2Script: [], hit3Script: [],
    });
  }
  const read = (actorId, n) => ({
    id: "read" + n, command: "EVENT_ACTOR_GET_POSITION",
    args: { actorId, vectorX: String(n), vectorY: String(n + 1), units: "pixels" },
  });
  const trip = (id, actorId, x, y, relative, collideWith) => ({
    id, command: relative ? "EVENT_ACTOR_MOVE_RELATIVE" : "EVENT_ACTOR_MOVE_TO",
    args: {
      actorId, units: "tiles", moveType: "diagonal", collideWith,
      x: { type: "number", value: x }, y: { type: "number", value: y },
    },
  });
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    scene.collisions = "00168+";
    scene.script = [
      trip("approach", "boat", 0, 5, false, ["actors"]), read("boat", 0),
      trip("bend", "boat", 8, -8, true, ["actors"]), read("boat", 2),
      trip("rise", "bird", 0, -30, true, []), read("bird", 4),
    ];
  });
  const { build } = await compose(
    t,
    `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
g=p.game()
expected={p.name("variable",str(i)):n for i,n in enumerate([63,104,64,104,0,0])}
g.test("touch","-:178",sync=True).expect(actors={p.name("actor","bird"):{"y":-8}},overflow=0,**expected)
g.build()`,
    await archive(project),
  );
  await compare(project, build, ...fields);
});

test("fractional arrivals on a 4095-tile map keep signed body edges in range", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(drift=0)
g.room("canal",["."*4095]*8)
for name,start,width in [("glint",32755,1),("boat",32732,16)]:
    g.actor(name,at=(start,24),width=width,always_awake=True)
    g.tasks.rates[name]=488
    g.task("send_"+name,("move_by",name,32767,0,{"bounds":"visible","collide":[]}),start=True)
g.on("actors[0].x==32759 && actors[0].xs","drift=1")
g.test("moored","-:8",sync=True).expect(drift=0,actors={"glint":{"x":32759},"boat":{"x":32751}},overflow=0)
g.build()`,
  );
});
