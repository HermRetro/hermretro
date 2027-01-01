import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { promisify } from "node:util";
import { PNG } from "pngjs";
import { compose, paths, skip } from "./fixture.mjs";

test(
  "the preview predicts every changed room and sprite pixel on two independently built ROMs",
  { skip },
  async (t) => {
    const base = `from hermretro import Game
g=Game(energy=0)
g.tile("sand", ["1"*8]*8)
g.tile("road", ["1"*8]*8)
g.terrain("s","sand")
g.terrain("r","road")
g.room("bay",["srsr"+"."*16]+["."*20]*17)
g.sprite("flame", ["12221111"]*8)
g.actor("lamp",at=(72,64),sprite="flame",health=2)
g.native("energy=actors[0].health;",phase="events")
changes={"tile:sand":{"pixels":["21111111"]*8},"sprite:flame":{"pixels":["22221111"]*8},"actor:lamp":{"health":4}}
view=g.revise(changes,preview=True)
assert view["rooms"]["bay"]["pixels"]=={"count":16,"bounds":[0,0,17,8]}
assert view["sprites"]["flame"]=={"count":8,"bounds":[0,0,1,8]}
assert "tile:road" not in view["affected"]
`;
    const screens = [];
    for (const edited of [false, true]) {
      const make =
        base +
        (edited
          ? `g=g.revise(changes,revision=view["revision"])
assert view["result"]==g.review()["revision"]
`
          : "") +
        `g.check("visible","-:28",energy=${edited ? 4 : 2},screen=True)
g.build()`;
      const { images, build } = await compose(t, make);
      assert.deepEqual(build.diagnostics ?? [], []);
      screens.push(PNG.sync.read(images[0]));
    }
    const changed = [];
    for (let y = 0; y < 144; y++)
      for (let x = 0; x < 160; x++) {
        const offset = (y * 160 + x) * 4;
        if (screens[0].data.readUInt32BE(offset) !== screens[1].data.readUInt32BE(offset)) changed.push([x, y]);
      }
    const expected = [];
    for (let y = 0; y < 8; y++) expected.push([0, y], [16, y]);
    for (let y = 64; y < 72; y++) expected.push([72, y]);
    assert.deepEqual(changed, expected);
  },
);

test(
  "a revision can be reused in another conversion, and an incompatible handoff preserves the last build",
  { skip },
  async (t) => {
    const base = `from hermretro import Game
g=Game()
g.room("island",[".@..D"+"."*15]+["."*20]*17)
g.player(at="@")
g.door("dock",at="D")
g.check("visit","right:18",won=1,screen=True)
`;
    const studio = await compose(t, base + "g.build()");
    const convert = () =>
      promisify(execFile)(paths.emulatorPython, ["-B", "assets/art/make.py"], { cwd: studio.root, timeout: 30000 });
    const read = (file) => readFile(studio.root + "/" + file);
    const index = async () => JSON.parse(await read("src/baked/index.json")).resources;
    const { revision } = await index();
    const edit = `g=g.revise({"room:island":{"cells":[(3,0,".D","D.")]}},revision="${revision}")
g.build()`;
    await studio.write("assets/art/make.py", base + edit);
    await convert();
    const game = await studio.call("rom_build");
    assert.equal(game.routeChecks.results[0].status, "passed");
    const updated = await index();
    assert.notEqual(updated.revision, revision);
    assert.deepEqual(updated.items["room:island"].exits, [["dock", "win", 24, 0]]);
    const rom = await read("build/game.gbc");
    await studio.write("assets/art/make.py", base.replace("g.player(", "g.player(speed=1,") + edit);
    await assert.rejects(convert(), /Stale resource revision/);
    assert.deepEqual(await index(), updated);
    assert.deepEqual(await read("build/game.gbc"), rom);
  },
);
