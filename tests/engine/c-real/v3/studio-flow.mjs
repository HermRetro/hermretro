import test from "node:test";
import { PNG } from "pngjs";
import { add, starter, modify, archive, compare } from "./native-project.mjs";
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

test(
  "Studio resets, data-table rows and string math give the same signed words on both engines",
  {
    skip,
    timeout: 120000,
  },
  async (t) => {
    await script(
      t,
      { row: 1, amount: -43, days: 9, price: 16, flags: 42, rounded: -2, cleared: 0, trial: 1 },
      (event) => {
        const set = (variable, value) => event("SET_VALUE", { variable: String(variable), value: number(value) });
        const calculate = (variable, expression) =>
          event("VARIABLE_MATH_EVALUATE", { variable: String(variable), expression });
        const rows = [
          [12, 4, 3],
          [-43, 9, 16],
        ].map((row, i) => ({ id: "row" + i, label: "Row" + i, values: row.map(number) }));
        return [
          set(6, 99),
          event("RESET_VARIABLES"),
          event("RNG_SEED"),
          set(0, 1),
          event("DATA_TABLE", { indexVariable: "0", data: { label: "items", variables: ["1", "2", "3"], rows } }),
          calculate(4, "max(abs($1$),2) - ($2$ >> 3)"),
          calculate(5, "-7 / 3"),
          calculate(7, "(isqrt($3$) * 3 + 1 == 13) && !($2$ < 1)"),
        ];
      },
    );
  },
);

test(
  "signed lookup rows across an 8 KiB boundary snapshot their own index and reject missing rows",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(index=1365,cost=0,heat=0,ok=0)
rows=[[0,0,0]]*10924
rows[1365]=[10923,-32768,32767]
rows[10923]=[-1,29,-400]
read=g.lookup("stock","index",["index","cost","heat"],rows)
g.controls(a="ok="+read,b="index=10924; ok="+read)
g.test("cross","a:4 -:8").expect(index=10923,cost=-32768,heat=32767,ok=1).then(
   "a:4 -:8",index=-1,cost=29,heat=-400,ok=1
).then("a:4 -:8",index=-1,cost=29,heat=-400,ok=0).then(
   "b:4 -:8",index=10924,cost=29,heat=-400,ok=0,overflow=0
)
g.build()`,
    );
  },
);

test(
  "imported device branches read the running hardware even with SGB enabled",
  { skip, timeout: 120000 },
  async (t) => {
    await script(
      t,
      { color: 1, advance: 2, adapter: 2 },
      (event) =>
        ["IF_COLOR_SUPPORTED", "IF_DEVICE_GBA", "IF_DEVICE_SGB"].map((command, i) => {
          const set = (value) => event("SET_VALUE", { variable: String(i), value: number(value) });
          return event(command, {}, { true: [set(1)], false: [set(2)] });
        }),
      { colorMode: "mixed", sgbEnabled: true },
    );
  },
);

test(
  "Studio script locks, cancellable threads and a shared rate-limit field agree in both builds",
  {
    skip,
    timeout: 120000,
  },
  async (t) => {
    await script(t, { visits: 2, stageflag: 9, nexttime: 0, worker: 0, done: 1 }, (event) => {
      const wait = (frames) => event("WAIT", { units: "frames", frames: number(frames) });
      const set = (id, value) => event("SET_VALUE", { variable: String(id), value: number(value) });
      const limited = () =>
        event(
          "RATE_LIMIT",
          { variable: "2", units: "frames", frames: number(12) },
          {
            true: [event("INC_VALUE", { variable: "0" })],
          },
        );
      return [
        event("SCRIPT_LOCK"),
        event("SCRIPT_UNLOCK"),
        event("SCENE_UPDATE_PAUSE"),
        event("THREAD_START", { variable: "3" }, { true: [set(1, 9), wait(32), set(1, 7)] }),
        limited(),
        limited(),
        wait(15),
        limited(),
        event("THREAD_STOP", { variable: "3" }),
        event("SCENE_UPDATE_RESUME"),
        set(2, 0),
        set(3, 0),
        wait(32),
        set(4, 1),
      ];
    });
  },
);

async function script(t, expected, make, settings) {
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
    scene.script = make(event);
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
