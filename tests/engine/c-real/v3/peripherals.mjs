import test from "node:test";
import { compose, fixture, skip } from "./fixture.mjs";
import { archive, modify, starter } from "./native-project.mjs";

test("disconnected link requests time out, cancellation works and IR pulses stop", { skip }, async (t) => {
  await compose(t, await fixture("ports"));
});

test("a missing printer cannot hang a running cartridge", { skip }, async (t) => {
  await compose(t, await fixture("printer"));
});

test("live printing returns to play when no printer replies", { skip }, async (t) => {
  await compose(t, await fixture("print_view"));
});

test("a Studio print event takes its failure branch once and continues the script", { skip }, async (t) => {
  const project = await starter(t);
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    let id = 0;
    const increment = (variable) => ({ id: "c" + id++, command: "EVENT_INC_VALUE", args: { variable } });
    scene.script = [
      {
        id: "p",
        command: "EVENT_PRINT",
        args: { source: "background", margin: 2 },
        children: { true: [increment("0")], false: [increment("1")] },
      },
      increment("2"),
    ];
  });
  await compose(
    t,
    `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
g=p.game()
g.check("print","-:120",print_state=5,overflow=0,**{p.name("variable",str(i)):v for i,v in enumerate((0,1,1))})
g.build()`,
    await archive(project),
  );
});

test("Studio-compatible cable transfers handle a missing peer, cancellation and idle requests", { skip }, async (t) => {
  await compose(t, await fixture("cable"));
});
