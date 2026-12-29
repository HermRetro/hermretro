import test from "node:test";
import { compose, skip } from "./fixture.mjs";
import { archive, compare, modify, starter } from "./native-project.mjs";

test("GBVM near calls preserve caller arguments and resume the imported event in both compilers", { skip }, async (t) => {
  const project = await starter(t);
  const fields = ["first", "second", "finished"];
  await modify(project, "project/variables.gbsres", (source) => {
    source.variables = fields.map((name, id) => ({ id: String(id), name, symbol: "var_" + name }));
  });
  // The inner routine has two return words above the addend and running total.
  const script = `VM_PUSH_CONST 11
VM_PUSH_CONST 2
VM_CALL 1$
VM_SET 0, .ARG0
VM_PUSH_CONST 5
VM_CALL 1$
VM_SET 1, .ARG0
VM_POP 1
VM_JUMP 3$
1$:
VM_CALL 2$
VM_RET_N 1
2$:
VM_IDLE
VM_RPN
    .R_REF .ARG3
    .R_REF .ARG2
    .R_OPERATOR .ADD
    .R_REF_SET .ARG3
    .R_STOP
VM_RET
3$:
VM_SET_CONST 2, 77`;
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    scene.script = [
      // Studio allocates global slots in order of first use by named events.
      ...fields.map((id, i) => ({ id, command: "EVENT_SET_FALSE", args: { variable: String(i) } })),
      { id: "total", command: "EVENT_GBVM_SCRIPT", args: { script, references: [] } },
      { id: "done", command: "EVENT_INC_VALUE", args: { variable: "2" } },
    ];
  });
  const { build } = await compose(
    t,
    `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
g=p.game()
g.check("totals","-:40",**{p.name("variable",str(i)):n for i,n in enumerate([13,18,78])})
g.build()`,
    await archive(project),
  );
  await compare(project, build, ...fields);
});

test("GBVM return words survive rewind and reject indirect reads and writes", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(outer=-2,inner=-1,arg=-3,result=0,guard=42)
g.gbvm("read","""VM_CALL middle
VM_STOP
middle: VM_CALL last
VM_RET
last: VM_GET_INDIRECT guard, outer
VM_RET""")
g.gbvm("write","""VM_CALL last
VM_STOP
last: VM_RPN
    .R_INT16 99
    .R_REF_SET_IND inner
    .R_STOP
VM_RET""")
g.gbvm("good","""VM_PUSH_CONST 98
VM_CALL middle
VM_STOP
middle: VM_CALL last
VM_RET_N 1
last: VM_INPUT_WAIT 16
VM_GET_INDIRECT result, arg
VM_RET""")
g.rewind(steps=24,every=1)
g.test("resumes","-:6",sync=True).expect(guard=42,result=0,tasks={
    "read":{"state":"failed","line":5},"write":{"state":"failed","line":3},
    "good":{"state":"running","line":6}
}).then("a:2 -:3",result=98,tasks={"good":"done"}).then(
    "select:7",result=0,tasks={"good":{"state":"running","line":6}}
).then("-:2 a:2 -:2",result=98,guard=42,tasks={"good":"done"})
g.build()`,
  );
});
