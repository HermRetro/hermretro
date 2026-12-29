import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { PNG } from "pngjs";
import { starter, modify, archive, nativeBuild, add } from "./native-project.mjs";
import { compose, skip, paths } from "./fixture.mjs";

test("two speakers queue bubbles, cancellation clears their effect and rewind restores it", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game()
g.sprite("hint","111 121 111")
g.player(at=(40,50),restart=False)
g.actor("cat",at=(72,48))
g.task("one",("emote","player","hint",30))
g.task("two",("emote","cat","hint",8,(2,-6)))
g.task("entrance",("split","cat","in",24,2),("flicker","cat",10))
g.controls(b="hr_task_stop(TASK_one)",phase="input")
g.rewind(steps=16,every=1)
g.test("cancel","-:5",sync=True).expect(
    hr_bubble_slot=1,actors={"cat":{"x":72,"y":48}}
).then("b:2 -:2",hr_bubble_slot=2,hr_bubble_x=2,actors={"cat":{"x":72,"y":48}}).then(
    "select:6",hr_bubble_slot=1
).then("-:48",hr_bubble_slot=0,actors={"cat":{"x":72,"hidden":0}},overflow=0)
g.build()`,
  );
});

test("masking all sprites covers direct drawings and restores them with no stale slots", { skip }, async (t) => {
  const { images } = await compose(
    t,
    `from hermretro import Game
g=Game()
g.sprite("beam","11111111",colors="000000 ffffff")
g.draw("beam",16,24)
g.actor("blob",at=(64,72),sprite="beam")
g.task("veil",("press","a"),("sprites",False),("press","b"),("sprites",True))
g.test("cloak","a:4 -:12",screen=[0,1]).expect(hr_sprites_hidden=1).then(
    "b:5 -:14",hr_sprites_hidden=0,overflow=0)
g.build()`,
  );
  const positions = [(24 * 160 + 16) * 4, (72 * 160 + 64) * 4];
  const [gone, visible] = images.map((buffer) => PNG.sync.read(buffer).data);
  for (const pixel of positions) {
    assert.equal(gone[pixel], gone[0]);
    assert.ok(visible[pixel] > 200);
  }
});

test(
  "Studio emote, split and flicker have the same positions and endpoints on the LCD",
  { skip, timeout: 120000 },
  async (t) => {
    const project = await starter(t);
    const image = new PNG({ width: 16, height: 16 });
    image.data.fill(255);
    await add(project, "assets/emotes/idea.png", PNG.sync.write(image));
    await add(project, "assets/emotes/idea.png.gbsres", {
      _resourceType: "emote",
      id: "idea",
      name: "Idea",
      symbol: "emote_idea",
      filename: "idea.png",
    });
    const event = (command, args = {}) => ({ command: "EVENT_" + command, args });
    const wait = (key) => event("AWAIT_INPUT", { input: [key] });
    await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
      scene.script = [
        wait("a"),
        event("ACTOR_EMOTE", { actorId: "player", emoteId: "idea" }),
        wait("b"),
        event("ACTOR_EFFECTS", { actorId: "player", effect: "flicker", timeUnits: "frames", frames: 12 }),
        wait("select"),
        event("ACTOR_EFFECTS", { actorId: "player", effect: "splitIn", units: "pixels", distance: 16, speed: 2 }),
        wait("start"),
        event("HIDE_SPRITES"),
        wait("a"),
        event("SHOW_SPRITES"),
        wait("b"),
        event("ACTOR_EFFECTS", { actorId: "player", effect: "splitOut", units: "tiles", distance: 2, speed: 2 }),
      ];
    });
    const { build } = await compose(
      t,
      `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
g=p.game()
g.check("bubble","a:4 -:18",hr_bubble_slot=1,hero={"x":72,"y":64})
g.check("finished","a:4 -:94 b:4 -:33 select:4 -:40 start:5 -:20 a:5 -:10",hr_sprites_hidden=0,hero={"x":72,"y":64},overflow=0)
g.build()`,
      await archive(project),
    );
    const { rom } = await nativeBuild(project);
    await promisify(execFile)(
      paths.emulatorPython,
      ["-B", fileURLToPath(new URL("./studio_effects.py", import.meta.url)), rom, build.rom.path],
      { timeout: 30000 },
    );
  },
);
