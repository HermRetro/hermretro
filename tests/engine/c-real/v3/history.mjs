import assert from "node:assert/strict";
import test from "node:test";
import { cStudio } from "../../c-game-fixture.mjs";
import { compose, meta, skip } from "./fixture.mjs";

test(
  "ordinary data above 4 KiB and words across the boundary use bank 1 even while the game shows bank 2",
  { skip },
  async (t) => {
    const { write, call, attempt } = await cStudio(t, "High", { ...meta, "hermretro/foundation": "bare" });
    await write(
      "src/main.c",
      `#include <gb/gb.h>
#include <gb/cgb.h>
__at(0xCFFF) volatile uint16_t seam;
__at(0xD010) volatile int16_t marker;
void main(void) {
  SVBK_REG = 2;
  seam = 0x4321;
  marker = 42;
  SVBK_REG = 1;
  seam = 0x1234;
  for (;;) {
    SVBK_REG=1;
    marker=(joypad() & J_A) ? -302 : -3;
    SVBK_REG=2;
    vsync();
  }
}`,
    );
    const route = {
      steps: [{ inputs: "a:5", expect: { variables: { marker: -302, seam: 4660 } } }],
      inspect: ["seam", "marker"],
    };
    await write("play-routes.json", JSON.stringify({ high: route }));
    const build = await call("rom_build");
    assert.equal(build.verification, "passed", JSON.stringify(build.routeChecks ?? build.diagnostics));
    assert.deepEqual(
      build.routeChecks.results[0].variables.map((p) => p.value),
      [4660, -302],
    );
    await call("emulator_run", { romPath: build.rom.path, restart: true, recording: false });
    assert.equal(
      (await call("emulator_input_test", { button: "a", variable: "marker", expected: -302, hold: 2, offsets: 4 }))
        .passed,
      true,
    );
    const result = await call("emulator_trials", { inputs: "a:6", expect: { marker: -302 } });
    assert.deepEqual(result.failed, {}, JSON.stringify(result));
    assert.equal(result.rows[0].at(-1), -302);
    const unsafe = await attempt("emulator_trials", { inputs: "-:5", start: { marker: 9 } });
    assert.equal(unsafe.isError, true);
  },
);

test("rewind restores a consumed pickup, movement, game state and RNG, then branches cleanly", { skip }, async (t) => {
  const { build } = await compose(
    t,
    `from hermretro import Game
g=Game(px=0,account=0,turns=0,rolled=0,same_roll=0,heard=0)
g.room("ice",["#@..*...............#"])
g.player(at="@")
g.pickup("gem",at="*",effect="inventory")
g.on("held & J_RIGHT","++turns; rolled=hr_random(200)")
g.on("gem","++heard",edge="rise")
g.native("px=hero.x; if(pressed & J_A) account=rolled; same_roll=(account && rolled==account);",phase="events")
g.rewind(steps=24,every=1,fields=["gem","px","rolled","turns"])
g.test("reverse","right:14 a:4").expect(gem=1,turns=14,same_roll=1,heard=1).then("select:38",turns=0,gem=0,px=8,history_count=0,rewinding=1,actors={"gem":{"alive":True}})
g.debug("reverse",read=["account","rolled","gem"])
g.check("replay","right:14 a:4 select:38 right:14 -:5",gem=1,turns=14,px=36,same_roll=1,heard=2,rewinding=0,late=0,overflow=0)
g.check("branch","right:14 a:4 select:38 left:5 -:5",gem=0,px=8,turns=0,heard=1)
g.build()`,
  );
  const { debug } = build.routeChecks.results.find((r) => r.name === "reverse");
  assert.equal(debug.variables.rolled, 0);
  assert.ok(debug.variables.account > 0);
  assert.equal(debug.performance.late, 0);
});

test("rewind keeps cartridge saves as barriers and refreshes changed terrain and its cache", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(wall=0, coins=0, history=0, next=0, skip=0)
g.room("blocks",[".#.."])
g.use("world",changes=4,stack=1)
g.rewind(steps=16,every=2,terrain=True)
g.save.enable(slots=1)
g.on("pressed & J_A","++coins; hr_put(8,0,0)")
g.on("pressed & J_B","hr_store(0)")
g.native("wall=hr_at(8,0);",phase="render")
g.route("restore",("-:5",{"wall":1}),("a:6 -:8",{"wall":0,"coins":1}),("select:74",{"wall":1,"coins":0,"history_count":0}))
g.check("persist","a:8 b:8 -:16 select:80",wall=0,coins=1)
g.build()`,
  );
});

test("rewind includes live shots, suspended path searches and controller counters", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
g.room("hall",["."*46]*18)
g.player(at=(16,48)).attack("shot",speed=2)
g.enemy("walker", at=(196,48),distance=240,behavior="seek",speed=1)
g.rewind(steps=10,every=2)
g.route("shot",("a:4 -:5",{"shots_active":1}),("select:24",{"shots_active":0,"history_count":0,"combo":0,"rewinding":1}),("a:4 -:6",{"shots_active":1,"combo":1,"overflow":0}))
g.build()`,
  );
});

test("ghost replays samples on the original cadence and only consumes a sprite when playing", { skip }, async (t) => {
  const { build } = await compose(
    t,
    `from hermretro import Game
g=Game(hits_ghost=0, crossed=0)
g.room("bridge", ["#@.................#"])
g.player(at="@")
g.sprite("shade",["22222222"]*8)
g.ghost("shade",samples=9,every=3)
g.on("ghost_playing && ghost_x==hero.x", "hits_ghost=1")
g.on("ghost_playing && ghost_x>=56", "crossed=1")
g.check("record","a+right:6 right:27 -:12",ghost_count=9,ghost_recording=0)
g.check("startPlay","a+right:6 right:27 -:12 b:6",ghost_count=9,ghost_playing=1,screen=True)
g.check("done","a+right:6 right:27 -:12 b:6 -:32",ghost_count=9,ghost_done=1,ghost_playing=0,hits_ghost=0,crossed=1)
g.check("again","a+right:6 right:27 -:12 b:5 a:5 -:6",ghost_playing=0,ghost_recording=1,actor_count=1)
g.check("empty","b:6",ghost_count=0,ghost_playing=0)
g.debug("startPlay", read=["ghost_x"])
g.debug("done")
g.build()
`,
  );
  const byName = Object.fromEntries(build.routeChecks.results.map((r) => [r.name, r]));
  assert.equal(byName.startPlay.debug.performance.visible, 2);
  assert.equal(byName.done.debug.performance.visible, 1);
  assert.equal(byName.startPlay.debug.variables.ghost_x, 16);
});

test("ghost loops without a player and can stop, restart or replace the recording", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(cursor=16)
g.sprite("kite","..11.... .1221... ..11....")
g.on("held & J_RIGHT","++cursor")
g.ghost("kite",at=("cursor",60),play="pressed & J_B",record="pressed & J_A",stop="pressed & J_START",samples=5,every=1,loop=True)
g.check("lap","a+right:6 right:10 b:24",ghost_count=5,ghost_playing=1,ghost_done=0,overflow=0)
g.check("hold","a+right:6 b:7 start:6",ghost_playing=0,ghost_recording=0,ghost_count=5)
g.build()`,
  );
});
