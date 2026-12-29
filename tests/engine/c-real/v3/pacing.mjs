import { execFile } from "node:child_process";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { archive, modify, nativeBuild, starter } from "./native-project.mjs";
import { compose, paths, skip } from "./fixture.mjs";

test("voice only sounds on a new reveal step, and quick reveal can be disabled", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
g.sfx("blip","12>6 3 v7-1")
g.dialogue("log","HARBOR")
pace=g.ui.pacing(8,fast=False)
g.controls(a=pace+";"+g.ui.voice("blip")+";hr_show(MSG_log)")
g.test("hear","-:8").expect(hr_voice=0).then("a:4 -:10",hr_voice=1).prove("a",field="hr_voice",audio=True)
g.test("slow","a:1 -:1 b:2 -:3",sync=True).expect(hr_heard=1,dialogue=1,hr_ui_complete=0,sound_mask=0).then(
    "-:4",hr_heard=2,hr_ui_complete=0).then("-:40",hr_heard=6,hr_ui_complete=1).then(
    "a:4 -:6",dialogue=0,overflow=0)
g.build()`,
  );
});

test("a short top notice slides inside its cutoff and releases a waiting task exactly once", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(calls=0,done=0)
g.dialogue("note","HI",box=g.ui.box(position="top",rows=2,slide=(0,1)),
           modal=False,duration=10,on_close="++calls")
g.task("notice",("say","note"),("do","++done"),start=True)
g.test("top","-:4",sync=True).expect(hr_slide_phase=1,hr_window_top=6,hr_window_bottom=16,done=0).then(
    "-:8",hr_window_top=0,hr_slide_phase=0,dialogue=1,hr_locks=0).then(
    "-:12",hr_slide_phase=2,calls=0,done=0).then("-:30",calls=1,done=1,dialogue=0,overflow=0)
g.build()`,
  );
});

test(
  "two compilers open a paced dialogue, use an effect, close it and silence the next message",
  { skip },
  async (t) => {
    const project = await starter(t);
    await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
      let id = 0;
      const event = (command, args) => ({ id: "p" + id++, command: "EVENT_" + command, args, children: {} });
      scene.script = [
        event("AWAIT_INPUT", { input: ["select"] }),
        event("TEXT_SET_ANIMATION_SPEED", { speedIn: 0, speedOut: 1, speed: 3, allowFastForward: false }),
        event("TEXT_SET_SOUND_EFFECT", { type: "tone", frequency: 260, duration: 0.05 }),
        event("TEXT", { text: "HARBOR", minHeight: 4, maxHeight: 4, closeButton: "a" }),
        event("TEXT_SET_SOUND_EFFECT", { type: "none" }),
        event("AWAIT_INPUT", { input: ["start"] }),
        event("TEXT", { text: "GARDEN", minHeight: 4, maxHeight: 4, speedIn: -3, speedOut: -3 }),
      ];
    });
    const { build } = await compose(
      t,
      `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
g=p.game()
g.test("pace","-:48 select:4 -:65",sync=True).expect(
    hr_text_interval=4,hr_text_fast=0,hr_voice=1,hr_slide_phase=0,hr_window_top=112,hr_heard=6).then(
    "a:4 -:10",hr_slide_phase=2,dialogue=1).then("-:36",dialogue=0,hr_voice=0).then(
    "start:4 -:6",hr_slide_phase=0,dialogue=2,hr_window_top=112,overflow=0)
g.build()`,
      await archive(project),
    );
    const { rom } = await nativeBuild(project);
    await promisify(execFile)(
      paths.emulatorPython,
      ["-B", fileURLToPath(new URL("./studio_pacing.py", import.meta.url)), rom, build.rom.path],
      { timeout: 30000 },
    );
  },
);
