import test from "node:test";
import { starter, modify, archive, compare } from "./native-project.mjs";
import { compose, skip } from "./fixture.mjs";

const number = (value) => ({ type: "number", value });
const variable = (value) => ({ type: "variable", value: String(value) });
const calc = (type, valueA, valueB) => ({ type, valueA, valueB });

test(
  "a Studio timer can reset its period, disable itself and stay disabled after a restart",
  { skip, timeout: 120000 },
  async (t) => {
    await script(t, { alarms: 1, fired: 1 }, (event) => [
      event(
        "SET_TIMER_SCRIPT",
        { timer: 4, units: "frames", frames: 16 },
        { script: [event("INC_VALUE", { variable: "0" }), event("TIMER_DISABLE", { timer: 4 })] },
      ),
      event("TIMER_RESTART", { timer: 4 }),
      event("WAIT", { units: "frames", frames: number(32) }),
      event("TIMER_RESTART", { timer: 4 }),
      event("SET_TRUE", { variable: "1" }),
    ]);
  },
);

test("a Studio input handler can replace and detach itself from a branch", { skip }, async (t) => {
  const project = await starter(t);
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    const event = (command, args, body) => ({
      command: "EVENT_" + command,
      args,
      children: body ? { true: body } : {},
    });
    const input = { input: ["right"], override: true };
    scene.script = [
      event("SET_TRUE", { variable: "0" }),
      event("IF_TRUE", { variable: "0" }, [
        event("SET_INPUT_SCRIPT", input, [
          event("INC_VALUE", { variable: "1" }),
          event("SET_INPUT_SCRIPT", input, [
            event("INC_VALUE", { variable: "2" }),
            event("REMOVE_INPUT_SCRIPT", input),
          ]),
        ]),
      ]),
    ];
  });
  await compose(
    t,
    `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
g=p.game()
one=p.name("variable","1")
two=p.name("variable","2")
g.test("replace","-:30 right:5 -:8").expect(hero={"x":72},**{one:1,two:0}).then(
  "right:5 -:8", hero={"x":72},**{one:1,two:1}
).then("right:5 -:24",hero={"x":80},**{one:1,two:1})
g.build()`,
    await archive(project),
  );
});

async function script(t, expected, make) {
  const project = await starter(t);
  const fields = Object.keys(expected);
  await modify(project, "project/variables.gbsres", (source) => {
    source.variables = fields.map((name, id) => ({ id: String(id), name, symbol: "var_" + name }));
  });
  let index = 0;
  const event = (name, args = {}, children) => ({ id: "e" + index++, command: "EVENT_" + name, args, children });
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    scene.script = make(event);
  });
  const { build } = await compose(
    t,
    `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
g=p.game()
values=${JSON.stringify(Object.values(expected))}
for start in range(0,len(values),8):
    expected={p.name("variable",str(i)):values[i] for i in range(start,min(start+8,len(values)))}
    g.check(f"check{start}","-:80",**expected)
g.build()`,
    await archive(project),
  );
  await compare(project, build, ...fields);
}

test(
  "for, while, case selection and script stop preserve Studio branch results",
  { skip, timeout: 120000 },
  async (t) => {
    await script(t, { counter: 4, total: 10, chosen: 9, afterstop: 0 }, (event) => [
      event(
        "LOOP_FOR",
        { variable: "0", from: number(1), to: number(3), comparison: "<=", operation: "+=", value: number(1) },
        {
          true: [event("VARIABLE_MATH", { vectorX: "1", operation: "add", other: "var", vectorY: "0" })],
        },
      ),
      event(
        "LOOP_WHILE",
        { condition: calc("lt", variable(1), number(10)) },
        {
          true: [event("INC_VALUE", { variable: "1" })],
        },
      ),
      event(
        "SWITCH",
        { variable: "1", choices: 2, value0: number(0), value1: number(10) },
        {
          true0: [event("INC_VALUE", { variable: "2" })],
          true1: [event("SET_VALUE", { variable: "2", value: number(9) })],
          false: [event("SET_VALUE", { variable: "2", value: number(3) })],
        },
      ),
      event("IDLE"),
      event("STOP"),
      event("SET_TRUE", { variable: "3" }),
    ]);
  },
);

test(
  "editor constants and runtime words follow distinct Studio math semantics",
  { skip, timeout: 120000 },
  async (t) => {
    await script(
      t,
      {
        base: -7,
        quotient: -3,
        folded: -4,
        bounded: 255,
        root: 17,
        absolute: 7,
        bearing: 32,
        shifted: 32764,
        remainder: -1,
        minimum: -7,
        maximum: 5,
        inverted: 6,
        negative: 7,
        roll: 42,
      },
      (event) => {
        const set = (id, value) => event("SET_VALUE", { variable: String(id), value });
        return [
          set(0, number(-7)),
          set(1, calc("div", variable(0), number(2))),
          set(2, calc("div", number(-7), number(2))),
          set(3, number(250)),
          event("VARIABLE_MATH", { vectorX: "3", operation: "add", other: "val", value: 20, clamp: true }),
          set(4, { type: "isqrt", value: calc("add", variable(3), number(34)) }),
          set(5, { type: "abs", value: variable(0) }),
          set(6, calc("atan2", variable(0), variable(5))),
          set(7, calc("shr", variable(0), number(1))),
          set(8, calc("mod", variable(0), number(3))),
          set(9, calc("min", variable(0), number(5))),
          set(10, calc("max", variable(0), number(5))),
          set(11, { type: "bNOT", value: variable(0) }),
          set(12, { type: "neg", value: variable(0) }),
          event("VARIABLE_MATH", { vectorX: "13", other: "rnd", minValue: 42, maxValue: 42, operation: "set" }),
        ];
      },
    );
  },
);
