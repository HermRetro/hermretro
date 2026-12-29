/** Retired events in distributed 4.x projects, including replacements for removed compilers. */
import test from "node:test";
import { compareScript } from "./studio-script.mjs";
import { add, archive, compare, modify, starter } from "./native-project.mjs";
import { compose, skip } from "./fixture.mjs";

const number = (value) => ({ type: "number", value });
const variable = (value) => ({ type: "variable", value });
const actorId = "bell";

test("legacy labels, positive-only expressions and tile variables agree with Studio", { skip }, async (t) => {
  await compareScript(t, { col: 4, row: 6, visits: 3, wrong: 0, posx: 4, posy: 6 }, (event) => {
    const wrong = () => event("INC_VALUE", { variable: "3" });
    const go = (label) => event("GOTO_LABEL", { label });
    const mark = (label) => event("DEFINE_LABEL", { label });
    return [
      event("SET_VALUE", { variable: "0", value: number(4) }),
      event("SET_VALUE", { variable: "1", value: number(6) }),
      event("ACTOR_SET_POSITION_TO_VALUE", { actorId: "player", vectorX: "0", vectorY: "1" }),
      event("ACTOR_GET_POSITION", { actorId: "player", vectorX: "4", vectorY: "5" }),
      go("start"),
      wrong(),
      mark("start"),
      event("INC_VALUE", { variable: "2" }),
      event("IF_EXPRESSION", { expression: "3 - $02$" }, { true: [go("start")] }),
      event("IF_EXPRESSION", { expression: "-1" }, { true: [wrong()] }),
      event("IF_EXPRESSION", { expression: "" }, { true: [wrong()] }),
    ];
  });
});

async function bell(t, fields, placement, frames = 1) {
  const project = await starter(t);
  let spriteSheetId;
  await modify(project, "project/variables.gbsres", (row) => {
    row.variables = fields.map((name, i) => ({ id: String(i), name, symbol: "var_" + name }));
  });
  await modify(project, "assets/sprites/marker.png.gbsres", (sheet) => {
    spriteSheetId = sheet.id;
    if (frames > 1) {
      const idle = sheet.states[0].animations[0];
      const tile = idle.frames[0].tiles[0];
      idle.frames = Array.from({ length: frames }, (_, i) => ({
        id: "step" + i,
        tiles: [{ ...tile, id: "piece" + i, x: 2 * i }],
      }));
    }
  });
  await add(project, "project/scenes/start/actors/bell.gbsres", {
    _resourceType: "actor",
    _index: 0,
    name: "Bell",
    id: actorId,
    symbol: "actor_bell",
    spriteSheetId,
    x: 9,
    y: 10,
    direction: "down",
    animSpeed: 15,
    moveSpeed: 1,
    ...placement,
  });
  return { project, spriteSheetId };
}

test("legacy Invoke binds the actor, its local, and private labels on each call", { skip }, async (t) => {
  const { project } = await bell(
    t,
    ["seek", "visits", "miss"],
    {
      script: [
        { command: "EVENT_INC_VALUE", args: { variable: "L0" } },
        { command: "EVENT_GOTO_LABEL", args: { label: "ready" } },
        { command: "EVENT_INC_VALUE", args: { variable: "2" } },
        { command: "EVENT_DEFINE_LABEL", args: { label: "ready" } },
        { command: "EVENT_SET_VALUE", args: { variable: "1", value: variable("L0") } },
        { command: "EVENT_ACTOR_SET_ANIMATION_SPEED", args: { actorId: "$self$", speed: 255 } },
        { command: "EVENT_ACTOR_SET_FRAME_TO_VALUE", args: { actorId: "$self$", variable: "0" } },
        { command: "EVENT_ACTOR_SET_ANIMATE", args: { actorId: "$self$", animate: true } },
      ],
    },
    3,
  );
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    scene.script = [
      { command: "EVENT_SET_VALUE", args: { variable: "0", value: number(1) } },
      { command: "EVENT_ACTOR_INVOKE", args: { actorId } },
      { command: "EVENT_ACTOR_INVOKE", args: { actorId } },
    ];
  });
  await compose(
    t,
    `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
assert "animate-while-stationary" in str(p.report()["changes"])
g=p.game()
fields={p.name("variable",str(i)):v for i,v in enumerate([1,2,0])}
g.test("ring","-:80").expect(actors={p.name("actor","bell"):{"frame":2}},overflow=0,**fields)
g.build()`,
    await archive(project),
  );
});

test("the retired weapon event agrees with the stationary projectile in Studio's migration", { skip }, async (t) => {
  const { project, spriteSheetId } = await bell(t, ["hit"], {
    collisionGroup: "1",
    hit3Script: [{ command: "EVENT_INC_VALUE", args: { variable: "0" } }],
  });
  const args = { actorId: "player", spriteSheetId, offset: 16, collisionMask: ["1"], collisionGroup: "3" };
  await modify(project, "project/settings.gbsres", (row) => {
    row.startDirection = "down";
  });
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    scene.script = [{ command: "EVENT_WEAPON_ATTACK", args }];
  });
  const { build } = await compose(
    t,
    `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
g=p.game()
g.check("strike","-:85",flights=0,overflow=0,**{p.name("variable","0"):1})
g.build()`,
    await archive(project),
  );
  // Studio 2.0 r14 converted the attack. 3.1 r2 then added both hit flags.
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    scene.script = [
      {
        command: "EVENT_LAUNCH_PROJECTILE",
        args: {
          ...args,
          otherActorId: "player",
          directionType: "actor",
          initialOffset: args.offset,
          x: 0,
          y: 0,
          speed: 0,
          animSpeed: 15,
          lifeTime: 0.2,
          loopAnim: true,
          destroyOnHit: true,
        },
      },
    ];
  });
  await compare(project, build, "hit");
});
