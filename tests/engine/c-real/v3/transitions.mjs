import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import test from "node:test";
import { compose, fixture, paths, skip } from "./fixture.mjs";

async function inspect(root, mode) {
  const script = fileURLToPath(new URL("palettes.py", import.meta.url));
  await promisify(execFile)(paths.emulatorPython, ["-B", script, mode], { cwd: root, timeout: 30000 });
}

test("all 16 palettes change together on each frame of a room transition", { skip }, async (t) => {
  const { root, build } = await compose(t, await fixture("fade"));
  assert.ok(!build.diagnostics?.some((d) => d.code === "COMPILER_WARNING"), JSON.stringify(build.diagnostics));
  await inspect(root, "color");
});

test("room fades consume held input and restore the original location on return", { skip }, async (t) => {
  const { root } = await compose(
    t,
    `from hermretro import Game
g=Game(target="compatible",actions=0,px=0,dark=0,hold=0,bright=0)
g.room("town")
g.room("pier")
hero=g.player(at=(28,32))
g.spawn(hero,room="pier",at=(64,40))
g.transition(fade=12,hold=18,reveal=8)
g.on("pressed & J_A","hr_push(ROOM_pier,80,64)")
g.on("pressed & J_B","hr_pop()")
g.on("pressed & J_SELECT","++actions")
g.native("px=hero.x;",phase="events")
g.native("if(transition_phase==1)++dark; if(transition_phase==2)++hold; if(transition_phase==3)++bright;",phase="render")
g.check("there","-:30 a:5 select+right:68 -:10",stage=1,px=80,actions=0,overflow=0)
g.check("back","-:30 a:5 -:68 b:5 -:90",stage=0,px=28,dark=24,hold=36,bright=16,overflow=0)
g.build()`,
  );
  await inspect(root, "mono");
});

test("loading a saved room restores its actor state without a pending fade", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(hp=0,px=0)
g.room("inn")
g.room("pass")
hero=g.player(at=(28,32),health=4,restart=False)
g.spawn(hero,room="pass",at=(64,40))
g.transition()
g.save.enable(slots=1)
g.on("pressed & J_A","hr_go(ROOM_pass,80,64)")
g.on("pressed & J_B","hr_go(ROOM_inn,20,32)")
g.on("pressed & J_SELECT","hero.health=2;hr_store(0)")
g.on("pressed & J_START","hr_restore(0)")
g.native("px=hero.x;hp=hero.health;",phase="events")
g.check("load","a:5 -:40 select:8 -:16 b:6 -:40 start:8 -:12",px=80,hp=2,stage=1,transition_phase=0,overflow=0)
g.build()`,
  );
});

const retryScene = `from hermretro import Game
g=Game(stars=0)
g.terrain("r", ["1"*8]*8, colors="000000 ff0000")
g.terrain("b", ["1"*8]*8, colors="000000 0000ff")
g.room("bank", ["r"*20 + "b"*20]*18)
hero=g.player(at=(8,72))
g.room("inn")
g.spawn(hero, at=(24,72), room="inn")
g.transition(fade=6, hold=2, reveal=6, retries=True)
g.on("pressed & J_B", "hero.x=288;stars=9")
g.on("pressed & J_A", "hr_retry()")
g.on("pressed & J_SELECT","hr_go(ROOM_inn,-1,-1)")
g.test("again","b:5 -:25").expect(stars=9,hero={"x":288}).then(
    "a:4 -:32",room="bank",retries=1,stars=9,hero={"x":8},transition_phase=0
).then("b:5 -:32 start:4 -:32",room="bank",retries=0,stars=0,hero={"x":8},transition_phase=0)
g.test("priority","b:1 -:2 start+select:1",sync=True).expect(
    room="bank",transition_phase=1,stars=9,hero={"x":288}
).then("-:6",room="bank",transition_phase=2,stars=0,hero={"x":8}).then(
    "-:16",room="bank",transition_phase=0,overflow=0)
g.build()`;

test("a retry keeps the old scene until black and takes precedence over a simultaneous door", { skip }, async (t) => {
  const { root } = await compose(t, retryScene);
  await inspect(root, "retries");
});

test("loading during a deferred restart cancels the reset only when the save was restored", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(gems=0,armed=0)
g.room("bank")
g.player(at=(8,72))
g.transition(fade=8,retries=True)
g.save.enable(slots=1)
g.on("pressed & J_B", "hero.x=96;gems=7;hr_store(0)")
g.on("pressed & J_A", "hero.x=40;gems=3;armed=1")
g.native("if(armed && transition_phase==1 && transition_light<=4){armed=0;hr_restore(0);}",phase="render")
g.check("missing","a:5 -:8 start:4 -:65",hero={"x":8},gems=0,transition_phase=0,save_ok=0)
g.check("saved","b:5 -:30 a:5 -:8 start:4 -:80",hero={"x":96},gems=7,transition_phase=0,save_ok=1)
g.build()`,
  );
});

test("the two monochrome sprite palettes retain distinct shades through every fade step", { skip }, async (t) => {
  const { root } = await compose(
    t,
    `from hermretro import Game
g=Game(target="dmg")
g.shades(sprites="0013",alternate="0023")
g.room("marsh")
g.room("canal")
g.sprite("moth","123")
g.sprite("bat","123",dmg=1)
p=g.player(at=(32,56),sprite="moth")
g.spawn(p,room="canal",at=(48,64))
g.actor("pip",room="canal",at=(72,64),sprite="bat")
g.transition(fade=8,hold=4,reveal=8)
g.controls(a="hr_push(ROOM_canal,48,64)")
g.check("cross","-:10 a:3 -:80",stage=1,overflow=0)
g.build()`,
  );
  await inspect(root, "shades");
});
