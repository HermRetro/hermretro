import test from "node:test";
import { PNG } from "pngjs";
import { compose, skip } from "./fixture.mjs";
import { add, archive, compare, compareInputs, modify, starter } from "./native-project.mjs";

const hit = (variable) => [{ id: "hit" + variable, command: "EVENT_INC_VALUE", args: { variable } }];

async function shooter(t, direction, values) {
  const project = await starter(t);
  await modify(project, "project/settings.gbsres", (row) => {
    row.startDirection = direction;
  });
  await modify(project, "project/engine_field_values.gbsres", (row) => {
    row.engineFieldValues = Object.entries(values).map(([id, value]) => ({ id, value }));
  });
  await modify(project, "project/variables.gbsres", (row) => {
    row.variables = ["beacons", "bumps"].map((name, i) => ({ id: String(i), name, symbol: "var_" + name }));
  });
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    scene.type = "SHMUP";
    scene.playerHit1Script = hit("0");
    scene.playerHit2Script = hit("1");
    scene.collisions = Array.from({ length: 360 }, (_, i) => (i % 20 === 12 ? 15 : 0));
  });
  return project;
}

test("Studio shooter diagonals, turns and fractional input match in 32nds", { skip }, async (t) => {
  const project = await shooter(t, "right", { shooter_scroll_speed: 0 });
  await modify(project, "project/settings.gbsres", (row) => {
    row.startMoveSpeed = 0.5;
  });
  await modify(project, "project/scenes/start/scene.gbsres", (row) => {
    row.collisions = "00168+";
    row.script = [{ id: "boost", command: "EVENT_ACTOR_SET_MOVEMENT_SPEED", args: { actorId: "player", speed: 1.5 } }];
  });
  const { build } = await compose(
    t,
    `from hermretro import StudioProject
g=StudioProject("assets/source.zip").game()
g.state(samplex=0,sampley=0)
g.native("samplex=hero.x*32+hero.xs*2+scroll_half_x;sampley=(hero.y+8)*32+hero.ys*2+scroll_half_y;",phase="after_collision")
g.test("angles","-:24 left+up:7",sync=True).expect(facing=4,samplex=2066,sampley=2073).then(
    "right:5",facing=1,samplex=2301,sampley=2073)
g.build()`,
    await archive(project),
  );
  await compareInputs(project, build, "shooter");
});

for (const rail of [false, true]) {
  test(
    `Studio shooter ${rail ? "rail" : "free"} movement and wall contact share the player cooldown`,
    { skip },
    async (t) => {
      const project = await shooter(t, "right", {
        SHOOTER_MOVEMENT_TYPE: rail ? "MOVEMENT_TYPE_LOCK_PERPENDICULAR" : "MOVEMENT_TYPE_FREE",
        SHOOTER_WALL_COLLISION_GROUP: "COLLISION_GROUP_2",
      });
      await compose(
        t,
        `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
g=p.game()
first=p.name("variable","0")
second=p.name("variable","1")
g.test("wall","-:22 right:16",sync=True).expect(facing=1,hero={"x":${rail ? 72 : 80},"y":64},
    **{first:0,second:${rail ? 0 : 1}}).then("right:22",**{first:0,second:${rail ? 0 : 2}}).then(
    "up:5",hero={"y":59},facing=4,overflow=0).then("-:1",facing=1)
g.build()`,
        await archive(project),
      );
    },
  );
}

async function wideShooter(t, values) {
  const project = await shooter(t, "right", values);
  const map = new PNG({ width: 320, height: 144 });
  map.data.fill(255);
  await add(project, "assets/backgrounds/blank.png", PNG.sync.write(map));
  await modify(project, "assets/backgrounds/blank.png.gbsres", (row) =>
    Object.assign(row, { width: 40, imageWidth: 320 }),
  );
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    Object.assign(scene, { width: 40, collisions: "002d0+", playerHit1Script: [], playerHit2Script: [] });
  });
  return project;
}

test("a live Studio scroll speed carries the remainder through a change of pace", { skip }, async (t) => {
  const project = await wideShooter(t, { shooter_scroll_speed: 16 });
  await compose(
    t,
    `from hermretro import StudioProject
g=StudioProject("assets/source.zip").game()
g.controls(a="gs_shooter_scroll_speed=48",phase="input")
g.test("speed","-:8",sync=True).expect(scroll_x=0,scroll_wait=0).then(
    "-:5",scroll_x=2,scroll_wait=16).then(
    "a:1",scroll_x=4,scroll_wait=0).then("-:3",scroll_x=8,scroll_wait=16)
g.build()`,
    await archive(project),
  );
});

test("a scrolling Studio shooter triggers an off-axis beacon once when the camera reaches it", { skip }, async (t) => {
  const project = await wideShooter(t, { SHOOTER_TRIGGER_ACTIVATION: "ON_SCREEN_ENTER" });
  await add(project, "project/scenes/start/triggers/beacon.gbsres", {
    _resourceType: "trigger",
    _index: 0,
    id: "tower",
    name: "Tower",
    symbol: "trigger_tower",
    x: 22,
    y: 2,
    width: 1,
    height: 1,
    script: hit("0"),
    leaveScript: [],
  });
  const { build } = await compose(
    t,
    `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
g=p.game()
key=p.name("variable","0")
g.test("scroll","-:8",sync=True).expect(scroll_x=0,**{key:0}).then(
    "-:6",scroll_x=6,**{key:0}).then(
    "-:190",scroll_x=160,camera_x=160,hero={"x":232,"y":64},**{key:1})
g.build()`,
    await archive(project),
  );
  await compare(project, build, "beacons");
});

test("an incoming direction changes the rail and aim can turn without redirecting scroll", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
g.room("pad",["."*20]*18)
g.room("sky",["."*20]*24)
p=g.shooter(at=(32,72),room="pad",movement="rail",direction="left",follow_arrival=True,aim="move",fire=False)
g.spawn(p,room="sky",at=(32,72),controller="shooter")
g.controls(a="hr_go(ROOM_sky,32,72);hr_arrival_face=J_DOWN")
g.test("turn","-:8",sync=True).expect(facing=2).then("a:1 -:4",stage=1,scroll_heading=8).then(
    "right:40 -:20",camera_y=48,hero={"x":112,"y":120},scroll_heading=8,facing=1,scroll_end=1)
g.build()`,
  );
});
