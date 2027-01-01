/** Compare script-visible positions and update lifetimes with the Studio cartridge. */
import test from "node:test";
import { archive, bell, compare, modify } from "./native-project.mjs";
import { compose, skip } from "./fixture.mjs";

async function verify(t, project, expected) {
  const { build } = await compose(
    t,
    `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
g=p.game()
values=${JSON.stringify(Object.values(expected))}
g.check("result","-:92",overflow=0,**{p.name("variable",str(i)):n for i,n in enumerate(values)})
g.build()`,
    await archive(project),
  );
  await compare(project, build, ...Object.keys(expected));
}

test("Studio pushes an actor two tiles, then slides it to the first wall", { skip }, async (t) => {
  const expected = { shortx: 13, shorty: 9, wallx: 14, wally: 9 };
  const position = (i) => ({
    command: "EVENT_ACTOR_GET_POSITION",
    args: { actorId: "$self$", vectorX: String(i), vectorY: String(i + 1), units: "tiles" },
  });
  const { project } = await bell(t, Object.keys(expected), {
    x: 11,
    y: 9,
    startScript: [
      { command: "EVENT_ACTOR_PUSH", args: { continue: false } },
      position(0),
      { command: "EVENT_ACTOR_PUSH", args: { continue: true } },
      position(2),
    ],
  });
  await modify(project, "project/settings.gbsres", (settings) => {
    settings.startDirection = "right";
  });
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    scene.collisions = Array.from({ length: 360 }, (_, i) => (i % 20 === 16 ? "0f!" : "00!")).join("");
  });
  await verify(t, project, expected);
});

test("a Studio wall prevents a turn until the actor can take the first step", { skip }, async (t) => {
  const expected = { blocked: 0, moved: 3 };
  const { project } = await bell(t, Object.keys(expected), { x: 11, y: 9, direction: "down", moveSpeed: 0.25 });
  const move = (x) => ({
    command: "EVENT_ACTOR_MOVE_TO",
    args: {
      actorId: "bell",
      x: { type: "number", value: x },
      y: { type: "number", value: 9 },
      moveType: "horizontal",
      units: "tiles",
      collideWith: ["walls"],
    },
  });
  const read = (direction) => ({ command: "EVENT_ACTOR_GET_DIRECTION", args: { actorId: "bell", direction } });
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    scene.collisions = Array.from({ length: 360 }, (_, i) => (i % 20 === 13 ? "0f!" : "00!")).join("");
    scene.script = [move(14), read("0"), move(10), read("1")];
  });
  await verify(t, project, expected);
});

test("Studio stops a suspended update script and restarts it from the first event", { skip }, async (t) => {
  const expected = { visits: 2, missed: 0, done: 1 };
  const wait = (value) => ({ command: "EVENT_WAIT", args: { units: "frames", frames: { type: "number", value } } });
  const increment = (variable) => ({ command: "EVENT_INC_VALUE", args: { variable } });
  const start = () => ({ command: "EVENT_ACTOR_START_UPDATE", args: { actorId: "bell" } });
  const stop = () => ({ command: "EVENT_ACTOR_STOP_UPDATE", args: { actorId: "bell" } });
  const visit = () => [start(), wait(6), stop(), wait(16)];
  const { project } = await bell(t, Object.keys(expected), {
    updateScript: [increment("0"), wait(12), increment("1")],
  });
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    scene.script = [
      stop(),
      { command: "EVENT_SCRIPT_UNLOCK" },
      wait(3),
      { command: "EVENT_SET_VALUE", args: { variable: "0", value: { type: "number", value: 0 } } },
      ...visit(),
      ...visit(),
      increment("2"),
    ];
  });
  await verify(t, project, expected);
});

test("an interrupted Studio walk stays stopped through a timer and yields to a new move", { skip }, async (t) => {
  const expected = { stopped: 10, later: 10, alarm: 1, arrived: 0, finalx: 8, finaly: 10 };
  const number = (value) => ({ type: "number", value });
  const wait = (frames) => ({ command: "EVENT_WAIT", args: { units: "frames", frames: number(frames) } });
  const update = (action) => ({ command: "EVENT_ACTOR_" + action + "_UPDATE", args: { actorId: "bell" } });
  const walk = (x) => ({
    command: "EVENT_ACTOR_MOVE_TO",
    args: { actorId: "bell", x: number(x), y: number(10), units: "tiles", moveType: "horizontal" },
  });
  const read = (vectorX) => ({
    command: "EVENT_ACTOR_GET_POSITION",
    args: { actorId: "bell", vectorX, vectorY: "5", units: "tiles" },
  });
  const { project } = await bell(t, Object.keys(expected), {
    updateScript: [walk(15), { command: "EVENT_SET_TRUE", args: { variable: "3" } }],
  });
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    scene.script = [
      update("STOP"),
      { command: "EVENT_SCRIPT_UNLOCK" },
      wait(3),
      update("START"),
      wait(12),
      update("STOP"),
      read("0"),
      {
        command: "EVENT_SET_TIMER_SCRIPT",
        args: { timer: 1, units: "frames", frames: 16 },
        children: { script: [
          read("1"),
          { command: "EVENT_INC_VALUE", args: { variable: "2" } },
          { command: "EVENT_TIMER_DISABLE", args: { timer: 1 } },
        ] },
      },
      wait(28),
      walk(8),
      read("4"),
    ];
  });
  await verify(t, project, expected);
});
