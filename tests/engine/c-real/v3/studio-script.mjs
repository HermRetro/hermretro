/** Run one event list through both compilers and compare named result variables. */
import { PNG } from "pngjs";
import { add, starter, modify, archive, compare } from "./native-project.mjs";
import { compose } from "./fixture.mjs";

export async function compareScript(t, expected, make, settings) {
  const project = await starter(t);
  if (settings) await modify(project, "project/settings.gbsres", (row) => Object.assign(row, settings));
  if (settings?.sgbEnabled) {
    const frame = new PNG({ width: 256, height: 224 });
    frame.data.fill(255);
    for (let i = 0; i < frame.data.length; i += 32) frame.data[i + 1] = 0;
    await add(project, "assets/sgb/border.png", PNG.sync.write(frame));
  }
  const fields = Object.keys(expected);
  await modify(project, "project/variables.gbsres", (source) => {
    source.variables = fields.map((name, id) => ({ id: String(id), name, symbol: "var_" + name }));
  });
  let index = 0;
  const event = (name, args = {}, children) => ({ id: "e" + index++, command: "EVENT_" + name, args, children });
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    scene.script = make(event, scene);
  });
  const { build } = await compose(
    t,
    `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
g=p.game()
if ${settings?.sgbEnabled ? "True" : "False"}:
    assert g.sgb.enabled and g.sgb.frame
values=${JSON.stringify(Object.values(expected))}
for start in range(0,len(values),8):
    expected={p.name("variable",str(i)):values[i] for i in range(start,min(start+8,len(values)))}
    g.check(f"check{start}","-:80",**expected)
g.build()`,
    await archive(project),
  );
  await compare(project, build, ...fields);
}
