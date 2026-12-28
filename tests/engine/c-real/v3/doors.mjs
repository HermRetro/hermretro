import assert from "node:assert/strict";
import test from "node:test";
import { PNG } from "pngjs";
import { compose, skip } from "./fixture.mjs";

test("a locked door blocks repeat contact, changes its own art and hides on delivery", { skip }, async (t) => {
  const { images, build } = await compose(t, `from hermretro import Game
g=Game(px=0, denials=0, exits=0, clear=0)
g.room("orchard")
g.sprite("lamp",["33333333"]*8,"000000 481542 FF7800 FFAF11")
g.player(at=(32,56))
g.door("garden",at=(56,56),requires={"keys":2},block=True,open_sprite="lamp").pose(None,when="won")
g.pickup("keys",at=(16,56),amount=2)
g.on("refused","++denials",edge="rise")
g.on("refused","++clear",edge="fall")
g.on("won","++exits",edge="rise")
g.native("px=hero.x;",phase="events")
g.check("closed","right:25",screen=True,px=48,denials=1,clear=0,won=0)
g.check("lit","left:12 -:5",screen=True,keys=2,won=0)
g.check("open","right:26 left:22 right:35 -:5",screen=True,won=1,denials=1,clear=1,exits=1,late=0)
g.route("again",("right:22 -:6 right:26",{"denials":2,"clear":1}),
              ("start:5 -:5 right:22",{"denials":1,"clear":0,"keys":0}))
g.build()`);
  assert.ok(!build.diagnostics?.some((d) => d.code === "COMPILER_WARNING"), JSON.stringify(build.diagnostics));
  const screen = (name) => PNG.sync.read(images[build.routeChecks.results.find((r) => r.name === name).screens[0].image - 1]);
  const pixel = (img, x, y) => img.data.readUInt32BE((x + 160 * y) * 4);
  const closed=screen("closed"), lit=screen("lit"), open=screen("open");
  assert.notEqual(pixel(closed, 63, 63), pixel(lit, 63, 63));
  assert.notEqual(pixel(lit, 63, 63), pixel(lit, 0, 0));
  assert.equal(pixel(open, 63, 63), pixel(open, 0, 0));
});

test("a blocked grid step stops on the correct side and releases immediately", { skip }, async (t) => {
  await compose(t, `from hermretro import Game
g=Game(py=0,bumps=0)
g.player(at=(24,48),controller="grid")
g.door("hatch",at=(24,64),requires={"key":1},block=True)
g.pickup("key",at=(24,32))
g.on("refused","++bumps",edge="rise")
g.native("py=hero.y;",phase="events")
g.route("enter",("down:22 -:8",{"bumps":1,"py":56,"won":0}),
        ("up:9 -:6",{"py":32,"key":1}),("down:36 -:5",{"won":1,"bumps":1,"overflow":0}))
g.build()`);
});

test("grid delay never pulses a closed door while holding against it", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(bumps=0)
g.player(at=(24,48),controller="grid",grid_delay=10,turn_buffer=3)
g.door("hatch",at=(24,56),requires={"key":1},block=True)
g.pickup("key",at=(24,32))
g.on("refused","++bumps",edge="rise")
g.test("hold","down:4",sync=True).expect(refused=1,bumps=1,hero={"y":48}).then(
    "down:20",refused=1,bumps=1,won=0).then("-:1",refused=0).then(
    "down:1",refused=1,bumps=2).then("up:1 -:6",refused=0,hero={"y":40})
g.build()`,
  );
});

test("distinct pickups share a signed counter and refuse overflow without consuming the item", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(fruit=0, took=0, maximum=32767, minimum=-32768)
g.room("garden",["@.A.B.C.D.E.F.G."])
g.player(at="@",controller="grid")
for mark in "ABC":
    g.pickup("berry"+mark,at=mark,field="fruit",effect="++took")
g.pickup("tip",at="D",field="fruit",amount=-4,effect="++took")
g.pickup("too_many",at="E",field="maximum",amount=1,effect="++took")
g.pickup("too_few",at="F",field="minimum",amount=-1,effect="++took")
g.door("exit",at="G",requires={"took":4})
g.route("limit",("right:8",{"fruit":1,"took":1}),("right:16",{"fruit":3,"took":3}),
    ("right:38 -:4",{"fruit":-1,"took":4,"maximum":32767,"minimum":-32768,"won":1,"overflow":0}))
g.build()`,
  );
});
