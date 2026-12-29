import { execFile } from "node:child_process";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { compose, paths, skip } from "./fixture.mjs";

test("the HUD changes by game state and the menu consumes its own input", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(seeds=2, sound=1)
g.player(at=(12,64),health=3)
g.hud("SEEDS {seeds}/3")
g.ui.hearts(3,row=1)
g.menu("options",{"SOUND ON":"sound=1","SOUND OFF":"sound=0"},title="Settings",button="start")
g.route("mute",("-:12",{"hr_rows":2,"overflow":0}),("start:8 -:6",{"dialogue":"options","hr_rows":3}),
  ("down:4 right:10 -:6",{"hero":{"x":12},"dialogue":"options","choice":"SOUND OFF"}),("a:10",{"sound":0,"dialogue":0,"hr_rows":2,"hr_locks":0}))
g.check("open","start:4 -:8",dialogue="options",choice="SOUND ON")
g.check("cancel","start:6 -:8 down:6 b:8",sound=1,dialogue=0,overflow=0)
g.build()`,
  );
});

test("proportional dialogue wraps, reveals and dispatches a branch on the compiled game", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(reward=0)
g.ui.style(proportional=True,lines=1)
g.ui.translate({"Yes":"Si"})
g.sprite("raven","..222... .23332.. 2221222. ..222... ..222...")
talk=g.dialogue("riddle",["The old mill.","Trade a bell?"], speaker="Ivy",portrait="raven",speed=2,
    choices={"Yes":"reward=9", "No":"reward=1"})
g.on("pressed & J_B",talk)
g.route("offer",("b:2 -:36",{"dialogue":1,"dialogue_page":0}),
  ("a:5 -:48",{"dialogue":"riddle","dialogue_page":1,"choice":"Yes"}), ("a:8",{"dialogue":0,"reward":9,"hr_rows":0,"overflow":0}))
g.build()`,
  );
});

test("the hardware window covers sprites even in zero-color spaces between letters", { skip }, async (t) => {
  const { PNG } = await import("pngjs");
  const { default: assert } = await import("node:assert/strict");
  const { images } = await compose(
    t,
    `from hermretro import Game
g=Game()
g.player(at=(72,136))
g.hud("HUD")
g.check("clip","-:20",screen=True,hr_rows=1,overflow=0)
g.build()`,
  );
  const screen = PNG.sync.read(images[0]);
  const pixel = (x, y) => screen.data.readUInt32BE((screen.width * y + x) * 4);
  const scale = screen.width / 160;
  const bg = pixel(150 * scale, 136 * scale);
  let ink = 0;
  for (let y = 136; y < 144; ++y) {
    for (let x = 0; x < 24; ++x) if (pixel(x * scale, y * scale) !== bg) ++ink;
    for (let x = 72; x < 80; ++x) assert.equal(pixel(x * scale, y * scale), bg);
  }
  assert.ok(ink > 10, "HUD letters are visible");
});

test("changing digits keep their neighbors aligned and respect the end of the row", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(points=7, delta=-7, combo=4,good=0,extra=0)
g.hud("{points:d}{delta:04}{combo:d}",align="right")
g.hud("123456789012345678{points:d}",row=1,when="extra")
g.hud("{points:d}",row=2,align="center")
g.on("pressed & J_A","points=-32768; combo=85")
g.on("pressed & J_B","extra=1")
g.native("""
static const uint8_t small[]={7,10,0,0,7,4};
static const uint8_t large[]={10,3,2,7,6,8,10,0,0,7,8,5};
uint8_t length=points<0 ? 12 : 6;
const uint8_t *expected=points<0 ? large : small;
good=1;
for(uint8_t i=0;i<length;++i) {
    if(hr_panel[20-length+i]!=hr_digits[expected[i]]) good=0;
}
if(hr_panel[40+(points<0 ? 7 : 9)]!=hr_digits[expected[0]] || hr_panel[40]) good=0;
""",phase="render")
g.route("grow",("-:12",{"good":1,"overflow":0}),("a:5 -:6",{"good":1,"overflow":0}),
        ("b:5 -:6",{"good":1,"overflow":64}))
g.build()`,
  );
});

test("a small character table tracks new initials and reports codes outside its alphabet", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(first=65,last=66,good=0)
g.ui.charset("AB")
g.hud("AB")
g.hud("{first:c}{last:c}",row=1)
g.on("pressed & J_A","first=66;last=65")
g.on("pressed & J_B","first=67")
g.native("""
good=hr_panel[0]!=hr_panel[1] && hr_panel[20]==(first==67 ? 0 : hr_panel[first-65])
    && hr_panel[21]==hr_panel[last-65];
""",phase="render")
g.route("swap",("-:12",{"good":1,"overflow":0}),("a:5 -:6",{"good":1,"overflow":0}),
        ("b:5 -:6",{"good":1,"overflow":64}))
g.build()`,
  );
});

test("decimal HUD columns cover signed limits, leading spaces and overflow", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(low=-32768,high=32767,digit=7,good=0)
g.hud("{low:6}{high:6}{digit:1}")
g.on("pressed & J_A","digit=10")
g.native("""
static const uint8_t digits[]={10,3,2,7,6,8,99,3,2,7,6,7,7};
good=1;
for(uint8_t i=0;i<13;++i) {
    if(hr_panel[i] != (digits[i]==99 ? 0 : hr_digits[digits[i]])) good=0;
}""",phase="render")
g.check("limits","-:12",good=1,overflow=0)
g.check("full","a:6 -:8",good=0,overflow=64)
g.build()`,
  );
});

test("a clock renders nominal ticks and hundredths, including rollover and unsigned limits", { skip }, async (t) => {
  const { PNG } = await import("pngjs");
  const { default: assert } = await import("node:assert/strict");
  const { images } = await compose(
    t,
    `from hermretro import Game
g=Game(seed=65535, tank=24, debt=-3, start_at=1, end_at=3599, minute=3600)
g.hud("{start_at:clock} {end_at:clock}")
g.hud("{minute:clock} {hr_random_state:clock}",row=1)
g.hud("{tank} {debt} {end_at:timer} {minute:timer}",row=2)
g.hud("00:00.01 00:59.98",row=3)
g.hud("01:00.00 18:12.25",row=4)
g.hud("24 -3 00:59 01:00",row=5)
g.check("show","-:36",screen=True,overflow=0,hr_rows=6)
g.build()`,
  );
  const { data, width, height } = PNG.sync.read(images[0]);
  const block = 4 * width * height / 6;
  assert.deepEqual(data.subarray(-2 * block, -block), data.subarray(-block));
});

test("a dialogue-only timer wraps at a complete field and closes normally", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(elapsed=4490)
g.dialogue("result","Time to finish {elapsed:clock}",button="a",speed=0)
g.test("open","a:4 -:8").expect(dialogue="result",hr_rows=2,overflow=0).then("a:4 -:8",dialogue=0,hr_rows=0)
g.build()`,
  );
});

test("one-row and full-screen panels stay intact across late updates", { skip }, async (t) => {
  const { root } = await compose(
    t,
    `from hermretro import Game
g=Game(target="compatible",stripe=0)
g.replace("input","",system="interface")
for row in range(18):
    active="held & J_SELECT" if row else "1"
    g.hud("H"*20,row=row,when=f"({active}) && !stripe")
    g.hud("X"*20,row=row,when=f"({active}) && stripe")
g.native("""
if (held & J_A) {
    uint8_t line = 100u + updates % 44u;
    while (LY_REG >= 144u || LY_REG < line) {}
    stripe ^= 1;
} else stripe = !!(held & J_B);
""")
g.check("toggle","b:8",stripe=1,hr_rows=1,overflow=0)
g.build()`,
  );
  const driver = fileURLToPath(new URL("hud-frames.py", import.meta.url));
  await promisify(execFile)(paths.emulatorPython, ["-B", driver], { cwd: root, timeout: 30000 });
});
