import test from "node:test";
import { starter, modify, archive, compare } from "./native-project.mjs";
import { compose, skip } from "./fixture.mjs";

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
