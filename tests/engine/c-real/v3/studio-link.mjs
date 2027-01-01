import test from "node:test";
import { compose, skip } from "./fixture.mjs";
import { archive, modify, starter } from "./native-project.mjs";

// PyBoy models a disconnected port. SameBoy pairs real serial endpoints in v3_ports.py.
test("imported Studio link scripts wait for a peer and resume on failure or close", { skip }, async (t) => {
  const project = await starter(t);
  await modify(project, "project/variables.gbsres", (row) => {
    row.variables = ["send", "received", "resumed"].map((name, id) => ({ id: String(id), name, symbol: "var_" + name }));
  });
  let id = 0;
  const event = (command, args = {}, children) => ({ id: "wire" + id++, command, args, children });
  const bind = (key, ...steps) => event("EVENT_SET_INPUT_SCRIPT", { input: [key], override: true }, { true: steps });
  const set = (variable, value) => event("EVENT_SET_VALUE", { variable, value: { type: "number", value } });
  const exchange = () => [
    event("EVENT_LINK_TRANSFER", { sendVariable: "0", receiveVariable: "1", size: 1 }),
    event("EVENT_INC_VALUE", { variable: "2" }),
  ];
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    scene.script = [
      set("1", 123),
      bind("b", set("0", -385), event("EVENT_LINK_HOST"), ...exchange()),
      bind("a", set("0", 16952), event("EVENT_LINK_JOIN"), ...exchange()),
      bind("select", event("EVENT_LINK_CLOSE")),
      bind("up", ...exchange()),
    ];
  });
  await compose(
    t,
    `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
g=p.game()
send,received,resumed=[p.name("variable",str(i)) for i in range(3)]
# The host listens for an external clock. The joiner clocks a byte and reads 0xff.
g.test("host","-:48 b:4 -:12").expect(cable_role=2,cable_state=1,**{send:-385,received:123,resumed:0}).then(
    "-:200",cable_role=2,cable_state=3,**{received:123,resumed:1})
g.test("join","-:48 a:4 -:18").expect(cable_role=1,cable_state=4,**{send:16952,received:123,resumed:1}).then(
    "select:4 -:8",cable_role=0,cable_state=0,**{received:123,resumed:1})
# Close the host before timeout, then request a transfer without reopening it.
g.test("cancel","-:48 b:4 -:12 select:4 -:8").expect(cable_role=0,cable_state=0,**{received:123,resumed:1}).then(
    "up:4 -:10",cable_role=0,cable_state=0,**{received:123,resumed:2}).then(
    "-:200",cable_role=0,cable_state=0,overflow=0,**{received:123,resumed:2})
g.build()`,
    await archive(project),
  );
});
