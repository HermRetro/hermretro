import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { add, archive, modify, nativeBuild, starter } from "./native-project.mjs";
import { compose, paths, skip } from "./fixture.mjs";

test(
  "two palettes that start alike can change independently during play and return to their original colors",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(state_id=0)
for mark,name in (("R","river"),("S","spring")):
    g.palette(name,"000000 0000ff 111111 ffffff",independent=True)
    g.terrain(mark,["1"*8]*8,colors=name)
g.room("riverbed",["R"*10+"S"*10]*18)
g.controls(a=g.recolor("river","000000 ff0000 111111 ffffff")+";state_id=1",
           b=g.recolor("river")+";state_id=0")
g.test("colors","-:12").expect(state_id=0).then("a:5 -:10",state_id=1).prove(
    without="a",field="state_id",region=(0,0,80,144),minimum=10000
).then("b:5 -:10",state_id=0,overflow=0).same_as()
g.build()`,
    );
  },
);

const paletteIds = ["hot", "green", "blue", "yellow", "pink"];
const swatches = ["f80808", "08f808", "0808f8", "f8f808", "f808f8"];
async function prepare(t) {
  const project = await starter(t);
  for (const [i, id] of paletteIds.entries()) {
    await add(project, "project/palettes/" + id + ".gbsres", {
      _resourceType: "palette",
      id,
      name: id,
      colors: Array(4).fill(swatches[i]),
    });
  }
  await modify(project, "assets/backgrounds/blank.png.gbsres", (row) => {
    row.tileColors = "00!01!07!00165+";
  });
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    scene.paletteIds = Array(8).fill("hot");
    scene.spritePaletteIds = Array(8).fill("hot");
    let id = 0;
    const event = (cmd, args, list) => ({
      id: "p" + id++,
      command: "EVENT_" + cmd,
      args,
      children: list ? { true: list } : {},
    });
    const keep = Object.fromEntries(Array.from({ length: 8 }, (_, k) => ["palette" + k, "keep"]));
    scene.script = [
      event("SET_INPUT_SCRIPT", { input: ["a"], override: true }, [
        event("PALETTE_SET_BACKGROUND", { ...keep, palette0: "green" }),
        event("PALETTE_SET_UI", { palette: "blue" }),
        event("PALETTE_SET_SPRITE", { ...keep, palette0: "yellow" }),
        event("PALETTE_SET_EMOTE", { palette: "pink" }),
      ]),
      event("SET_INPUT_SCRIPT", { input: ["b"], override: true }, [
        event("PALETTE_SET_BACKGROUND", { ...keep, palette0: "restore", palette7: "restore" }),
        event("PALETTE_SET_SPRITE", { ...keep, palette0: "restore", palette7: "restore" }),
      ]),
    ];
  });
  return project;
}

test(
  "the two engines change the selected BG, UI, actor and emote palettes and restore the scene defaults",
  { skip },
  async (t) => {
    const project = await prepare(t);
    const { build } = await compose(
      t,
      `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
g=p.game()
g.check("palettes","-:32 a:4 -:32 b:4 -:32",overflow=0)
g.build()`,
      await archive(project),
    );
    const { rom } = await nativeBuild(project);
    await promisify(execFile)(
      paths.emulatorPython,
      ["-B", fileURLToPath(new URL("./studio_palettes.py", import.meta.url)), rom, build.rom.path],
      { timeout: 30000 },
    );
  },
);
