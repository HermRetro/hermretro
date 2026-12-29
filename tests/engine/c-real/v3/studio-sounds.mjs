import { execFile } from "node:child_process";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { archive, modify, nativeBuild, starter } from "./native-project.mjs";
import { compose, paths, skip } from "./fixture.mjs";

test("imported Studio effects play on the right sound channel and release it", { skip }, async (t) => {
  const project = await starter(t);
  const sounds = {
    a: { type: "beep", pitch: 1 },
    b: { type: "beep", pitch: 8 },
    select: { type: "crash" },
    start: { type: "tone", frequency: 512 },
  };
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    scene.script = Object.entries(sounds).map(([key, effect]) => ({
      id: "on_" + key,
      command: "EVENT_SET_INPUT_SCRIPT",
      args: { input: [key], override: true },
      children: {
        true: [{ id: key, command: "EVENT_SOUND_PLAY_EFFECT", args: { ...effect, duration: 0.25, wait: true } }],
      },
    }));
  });
  const { build } = await compose(
    t,
    `from hermretro import StudioProject
g=StudioProject("assets/source.zip").game()
for key in ("a","b","select","start"):
    g.test("sound_"+key,"-:55 "+key+":5").expect(sound_mask=1 if key=="start" else 8).then(
        "-:24",sound_mask=0,sound_drops=0,overflow=0)
g.build()`,
    await archive(project),
  );
  const { rom } = await nativeBuild(project);
  const probe = fileURLToPath(new URL("./studio_sounds.py", import.meta.url));
  await promisify(execFile)(paths.emulatorPython, ["-B", probe, rom, build.rom.path], { timeout: 30000 });
});
