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
