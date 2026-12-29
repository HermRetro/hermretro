import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { cp, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import { promisify } from "node:util";
import { buildRom } from "../../../../engine/src/build/build.js";
import { parseNoiDefinitions } from "../../../../engine/src/debug/debug-symbols.js";
import { compose, paths, skip } from "./fixture.mjs";

const core = `; The same statements run in both engines.
VM_SET_CONST 0, 32767
VM_RPN
    .R_REF 0
    .R_INT8 2
    .R_OPERATOR .ADD
    .R_REF_SET 1
    .R_STOP
VM_PUSH_CONST 3
VM_SET_CONST 2, 0
1$:
    VM_RPN
        .R_REF .ARG0
        .R_REF 2
        .R_OPERATOR .ADD
        .R_REF_SET 2
        .R_STOP
    VM_LOOP .ARG0, 1$, 1
VM_SET_CONST 3, 88
VM_IF_CONST .LT, 1, 0, 2$, 0
    VM_SET_CONST 3, 99
2$:
VM_LOCK
VM_IDLE
VM_UNLOCK
VM_RPN
    .R_REF 1
    .R_INT8 4
    .R_OPERATOR .SHR
    .R_REF_SET 4
    .R_STOP
VM_PUSH_CONST -9
VM_RPN
    .R_REF .ARG0
    .R_INT8 2
    .R_OPERATOR .DIV
    .R_REF_SET 5
    .R_STOP
VM_POP 1
VM_SET_CONST 6, 1234`;

// Expected values are independent of either compiler. Also run the exact
// same event in the official VM to catch mistaken arithmetic assumptions.
const operations = [
  ["SUB", -32768, 2, 32766],
  ["MUL", -200, 200, 25536],
  ["MOD", -19, 4, -3],
  ["SHL", 123, 17, 246],
  ["B_OR", 4, 1, 5],
  ["B_AND", 15, 12, 12],
  ["B_XOR", 21, 3, 22],
  ["AND", 6, 0, 0],
  ["OR", 6, 8, 1],
  ["MIN", 2, -3, -3],
  ["MAX", 2, -3, 2],
  ["LT", -5, -4, 1],
  ["LTE", 7, 7, 1],
  ["GT", 7, 8, 0],
  ["GTE", 8, 8, 1],
  ["EQ", 3, 3, 1],
  ["NE", 42, 42, 0],
  ["NOT", 0, 1],
  ["B_NOT", 2, -3],
  ["NEG", 23, -23],
  ["ABS", -71, 71],
  ["ISQRT", 4096, 64],
  ["ATAN2", -8, 8, 32],
  ["ATAN2", 0, 0, 0],
  ["ATAN2", -32768, -32768, 222],
  ["RND", 1, 0],
];
// Slots 33–45 exercise word fills, both directions of a stack copy and
// references relative to the pointer at entry to a calculation.
const transfers = `VM_MEMSET 33, -12, 2
VM_MEMCPY 35, 33, 2
VM_PUSH_REFERENCE 33
VM_SET_INDIRECT .ARG0, 3
VM_GET_INDIRECT 37, .ARG0
VM_PUSH_VALUE_IND .ARG0
VM_SET 38, .ARG0
VM_POP 1
VM_RPN
    .R_INT16 3
    .R_REF_IND .ARG0
    .R_OPERATOR .ADD
    .R_REF_SET_IND .ARG0
    .R_STOP
VM_POP 1
VM_PUSH_CONST 50
VM_PUSH_CONST -2
VM_PUSH_VALUE_IND .ARG0
VM_SET 39, .ARG0
VM_POP 1
VM_RPN
    .R_REF_IND .ARG0
    .R_INT8 -1
    .R_OPERATOR .ADD
    .R_REF_SET_IND .ARG0
    .R_STOP
VM_SET 40, .ARG1
VM_MEMSET .ARG1, 8, 2
VM_MEMCPY 41, .ARG1, 2
VM_MEMCPY .ARG1, 33, 2
VM_MEMCPY 43, .ARG1, 2
VM_POP 2
VM_RAND 45, -77, 1`;
const arithmetic = [32767, -32767, 6, 88, 2048, -4, 1234, ...operations.map((row) => row.at(-1))];
const dispatch = `VM_PUSH_CONST -32768
VM_PUSH_CONST 115
VM_GET_TLOCAL 46, 0
VM_GET_TLOCAL 47, -1
VM_SWITCH .ARG1, 2, 2
    .dw 7, 3$
    .dw -32768, 4$
VM_SET_CONST 48, 1
VM_JUMP 5$
3$:
VM_SET_CONST 48, 2
VM_JUMP 5$
4$:
VM_SET_CONST 48, 3
5$:
VM_SWITCH 47, 1, 0
    .dw 9, 6$
VM_SET_CONST 49, 88
6$:
VM_PUSH_CONST -1
VM_RATE_LIMIT_CONST 20, .ARG0, 7$
VM_SET_CONST 50, 1
VM_RATE_LIMIT_CONST 20, .ARG0, 7$
VM_SET_CONST 50, 2
7$:
VM_POP 1`;
const expected = [...arithmetic, 91, -12, -12, -12, 88, 88, 50, 49, 8, 8, 91, -12, -77, -32768, 115, 3, 88, 1];

test(
  "all 1365 screen tile bearings, word boundaries and deterministic range limits run on cartridge",
  { skip },
  async (t) => {
    await compose(
      t,
      `from math import atan2,pi
from hermretro import Game
g=Game(sample=0,wrong=0,edge=0)
g.use("numbers")
angles=[round(64+128*atan2(y,x)/pi)%256 if x or y else 0 for y in range(-17,18) for x in range(-19,20)]
g.helper("static const uint8_t compass[]={"+",".join(map(str,angles))+"};")
g.on("sample<1365","""
   int16_t dy=sample/39-17, dx=sample%39-19;
   if (hr_heading(dy,dx)!=compass[sample]) ++wrong;
   if (hr_roll16(799)>798 || hr_roll16(0)!=0) ++wrong;
   ++sample;
""")
g.on("!updates","""
   edge=(hr_abs16(-32768)==(int16_t)0x8000 && hr_root16(65535u)==255 &&
      hr_mod16(-32768,-1)==0 && hr_mod16(8,0)==0 && hr_div16(9,0)==0 &&
      hr_div16(-32768,-1)==(int16_t)0x8000 && hr_byte(-1)==0 && hr_byte(256)==255);
""")
g.check("compass","-:1500",sample=1365,wrong=0,edge=1)
g.build()`,
    );
  },
);
const script = [
  core,
  ...operations.map(([op, ...args], i) =>
    [
      "VM_RPN",
      ...args.slice(0, -1).map((value) => ".R_INT16 " + value),
      ".R_OPERATOR ." + op,
      ".R_REF_SET " + (7 + i),
      ".R_STOP",
    ].join("\n"),
  ),
  transfers,
  dispatch,
].join("\n");

test(
  "GBVM stack, branches, arithmetic, tables, cooldowns and indirect operations agree in both compilers",
  { skip },
  async (t) => {
    assert.equal(arithmetic.length, 33);
    const { root, build } = await compose(
      t,
      `from hermretro import Game
expected=${JSON.stringify(expected)}
names = {i: f"out{i}" for i in range(len(expected))}
g=Game(**{name:0 for name in names.values()})
g.gbvm("count", ${JSON.stringify(script)}, variables=names)
for first in range(0,len(expected),7):
    group = {names[i]:expected[i] for i in range(first,min(first+7,len(expected)))}
    g.check(f"results{first}", "-:32", **group, tasks={"count":"done"})
g.build()`,
    );
    assert.deepEqual(build.diagnostics ?? [], []);
    // Execute the identical event through the installed GB Studio compiler,
    // then resolve its heap in that build's own linker output.
    const project = path.join(root, "native");
    await cp(new URL("../../../../engine/examples/starter/", import.meta.url), project, { recursive: true });
    const file = path.join(project, "project/scenes/start/scene.gbsres");
    const scene = JSON.parse(await readFile(file, "utf8"));
    scene.script.push({ id: "arith", command: "EVENT_GBVM_SCRIPT", args: { script, references: [] } });
    await writeFile(file, JSON.stringify(scene));
    const native = await buildRom({
      projectRoot: project,
      projectPath: "project.gbsproj",
      captureDebugArtifacts: true,
      toolchainRoot: process.env.GB_STUDIO_TOOLCHAIN_ROOT,
    });
    assert.equal(native.success, true, native.stderr?.slice(-800));
    const defs = parseNoiDefinitions(await readFile(native.debugArtifacts.noiPath, "utf8"));
    const address = defs.get("_script_memory");
    assert.ok(address >= 0xc000 && address + expected.length * 2 <= 0xe000);
    const { stdout } = await promisify(execFile)(
      paths.emulatorPython,
      [
        "-B",
        "-c",
        `import json,struct,sys
from pyboy import PyBoy
game=PyBoy(sys.argv[1],window="null",sound_emulated=False)
try:
    game.set_emulation_speed(0)
    game.tick(210,False)
    n=int(sys.argv[2])
    print(json.dumps(struct.unpack("<${expected.length}h",bytes(game.memory[n:n+${expected.length * 2}]))))
finally:
    game.stop(save=False)`,
        native.outputPath,
        String(address),
      ],
      { timeout: 30000 },
    );
    assert.deepEqual(JSON.parse(stdout), expected);
  },
);

test("GBVM test markers survive conversion and continue outside a debugger", { skip }, async (t) => {
  const { root } = await compose(
    t,
    `from hermretro import Game
g=Game(seen=0)
g.gbvm("marks","""
VM_TEST_TERMINATE 0
VM_SET_CONST seen, 1
VM_TEST_TERMINATE .TEST_WAIT_VBL
VM_SET_CONST seen, 2
VM_STOP""")
g.check("pass","-:30",seen=2,tasks={"marks":"done"})
g.build()`,
  );
  const code = await readFile(path.join(root, "src/baked/game_gbvm_marks.c"), "utf8");
  assert.equal(code.match(/EMU_BREAKPOINT/g)?.length, 2);
  assert.equal(code.match(/vsync\(\)/g)?.length, 1);
  assert.match(code, /vsync\(\);\s+EMU_BREAKPOINT/);
});

test("GBVM cooldowns reopen on the deadline across a 16-bit clock wrap", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(hits=0,due=-1)
g.gbvm("pulse","""
again:
VM_RATE_LIMIT_CONST 3, due, skip
VM_RPN
  .R_REF hits
  .R_INT8 1
  .R_OPERATOR .ADD
  .R_REF_SET hits
  .R_STOP
skip:
VM_IDLE
VM_JUMP again
""")
# The first frame runs at tick zero. A due value of -1 represents tick 65535.
g.test("boundary","-:2",sync=True).expect(ticks=2,hits=1,due=3).then(
    "-:1",ticks=3,hits=2,due=6).then("-:2",ticks=5,hits=2).then("-:4",ticks=9,hits=4,due=12)
g.build()`,
  );
});

test("GBVM locks nest across input waits, survive rewind and release on stop", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(phase=0,visitor=0)
g.player(at=(40,56),restart=False)
g.gbvm("cut","""
VM_UNLOCK
VM_LOCK
VM_LOCK
VM_SET_CONST phase, 1
VM_INPUT_WAIT 16
VM_UNLOCK
VM_SET_CONST phase, 2
VM_INPUT_WAIT 32
VM_STOP""")
g.task("guest",("do","visitor=1"))
g.rewind(steps=24,every=1)
g.test("cutscene","right:5",sync=True).expect(phase=1,visitor=0,hero={"x":40},
    hr_script_depth=2,tasks={"cut":"running"}).then(
    "a:2 -:4",phase=2,hr_script_depth=1,visitor=0).then(
    "select:9",phase=1,hr_script_depth=2,visitor=0).then(
    "-:4 a:2 -:4 b:2 -:5",phase=2,hr_script_depth=0,visitor=1,tasks={"cut":"done"}
).then("right:3",hero={"x":46},overflow=0)
g.build()`,
  );
});

test("failed and cancelled GBVM scripts return the scheduler to the next task", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(ran=0,sign=77,cleared=0)
g.gbvm("fault","VM_LOCK\\nVM_GET_INDIRECT sign, sign",variables={0:"sign"})
g.gbvm("cue","VM_LOCK\\nVM_INPUT_WAIT 16",cancel="++cleared")
g.task("idle", ("do","++ran"))
g.controls(b="hr_task_stop(TASK_cue)",phase="input")
g.test("abort","-:5",sync=True).expect(hr_script_depth=1,hr_script_owner=2,
    tasks={"fault":"failed","cue":"running"},ran=0).then(
    "b:3 -:4",cleared=1,hr_script_depth=0,hr_script_owner=0,tasks={"cue":"stopped"},ran=1,overflow=0)
g.build()`,
  );
});

test("unmapped global and expired local references fail only the offending tasks", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(unmapped=2,expired=-2,balance=41,other=0)
g.gbvm("gap","VM_SET_INDIRECT unmapped, expired",variables={1:"balance",3:"other"})
g.gbvm("past","VM_PUSH_CONST 4\\nVM_GET_INDIRECT balance, expired",variables={1:"balance"})
g.gbvm("begin","VM_SET_CONST other, 7")
g.check("preserved","-:12",balance=41,other=7,tasks={"gap":"failed","past":{"state":"failed","line":2},"begin":"done"})
g.build()`,
  );
});

test("GBVM waits, input and named game fields run inside a cancellable V3 task", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(buttons=0,value=0,done=0)
g.gbvm("waiter","""
VM_INPUT_WAIT 16
VM_INPUT_GET buttons, .JOY0
VM_PUSH_CONST 5
VM_INVOKE b_wait_frames, _wait_frames, 1, .ARG0
VM_RPN
    .R_INT16 LIMIT
    .R_OPERATOR .ISQRT
    .R_REF_SET RESULT
    .R_STOP
VM_STOP""",variables={"RESULT":"value"},constants={"LIMIT":225},finish="++done")
g.test("release","-:3",sync=True).expect(buttons=0).then("a:2",buttons=16,value=0).then("-:8",value=15,done=1,tasks={"waiter":"done"})
g.build()`,
  );
});

test("a broken script fails its task and an infinite loop yields to the next script", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(divisor=0,value=5,turns=0,caught=0)
g.gbvm("bad","""
VM_RPN
.R_REF value
.R_REF divisor
.R_OPERATOR .DIV
.R_REF_SET value
.R_STOP
""",cancel="caught=1")
g.gbvm("spin","1$:\\nVM_JUMP 1$")
g.task("other",("do","++turns"),loop=True)
g.controls(a="hr_task_stop(TASK_spin)")
g.test("finite","-:1",sync=True).expect(turns=2).then(
    "-:5",caught=1,value=5,turns=7,tasks={"bad":{"state":"failed","line":2},"spin":"running"}).then(
    "a:4",turns=11,tasks={"spin":"stopped"})
g.build()`,
  );
});
