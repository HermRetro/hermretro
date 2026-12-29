import test from "node:test";
import { starter, modify, archive, compare } from "./native-project.mjs";
import { compose, skip } from "./fixture.mjs";

test("Studio 4.2 release 3 converts sprite bounds and collision edits around the same origin", { skip }, async (t) => {
  const project = await starter(t);
  await modify(project, "project.gbsproj", (header) => { header._release = "3"; });
  await modify(project, "assets/sprites/marker.png.gbsres", (row) => {
    Object.assign(row, { boundsY: 0, boundsHeight: 0, boundsWidth: 0 });
  });
  const fields = ["beforex", "beforey", "afterx", "aftery"];
  await modify(project, "project/variables.gbsres", (v) => {
    v.variables = fields.map((name, i) => ({ id: String(i), name, symbol: "var_" + name }));
  });
  const at = (i) => ({
    command: "EVENT_ACTOR_GET_POSITION",
    args: { actorId: "player", vectorX: String(i), vectorY: String(i + 1), units: "pixels" },
  });
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    scene.script = [
      at(0),
      { command: "EVENT_ACTOR_SET_COLLISION_BOX", args: { actorId: "player", x: 2, y: 3, width: 12, height: 7 } },
      at(2),
    ];
  });
  const { build } = await compose(t, `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
g=p.game()
g.check("anchor","-:36",hero={"x":74,"y":70,"w":12,"h":7},**{p.name("variable",str(i)):72 for i in range(4)})
g.build()`, await archive(project));
  await compare(project, build, ...fields);
});

test(
  "Studio box edits change the contact body without moving the script origin",
  { skip, timeout: 120000 },
  async (t) => {
    const project = await starter(t);
    const fields = ["px", "py", "ax", "ay"];
    await modify(project, "project/variables.gbsres", (v) => {
      v.variables = fields.map((name, i) => ({ id: String(i), name, symbol: "var_" + name }));
    });
    const e = (command, args) => ({ command: "EVENT_ACTOR_" + command, args: { actorId: "player", ...args } });
    const n = (value) => ({ type: "number", value });
    const get = (id) => e("GET_POSITION", { vectorX: String(id), vectorY: String(id + 1), units: "pixels" });
    await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
      scene.script = [
        e("SET_COLLISION_BOX", { x: n(3), y: n(-2), width: n(10), height: n(6) }),
        get(0),
        e("SET_POSITION_RELATIVE", { x: n(-8), y: n(4), units: "pixels" }),
        get(2),
      ];
    });
    const { build } = await compose(
      t,
      `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
g=p.game()
g.check("anchor","-:55",hero={"x":67,"y":74,"w":10,"h":6},**{p.name("variable",str(i)):v for i,v in enumerate([72,72,64,76])})
g.build()`,
      await archive(project),
    );
    await compare(project, build, ...fields);
  },
);
