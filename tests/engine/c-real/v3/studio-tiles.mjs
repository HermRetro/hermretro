import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { PNG } from "pngjs";
import { starter, modify, archive, nativeBuild, add } from "./native-project.mjs";
import { compose, skip, paths } from "./fixture.mjs";

function patterns(width, height, idAt) {
  const png = new PNG({ width, height });
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const offset = (y * width + x) * 4;
      const n = idAt(x >> 3, y >> 3);
      const shade = (y & 7) === 2 && n & (128 >> (x & 7)) ? 0 : 255;
      png.data.fill(shade, offset, offset + 3);
      png.data[offset + 3] = 255;
    }
  }
  return PNG.sync.write(png);
}

function coloredBackground(hint) {
  const colors = [
    [
      [236, 232, 200],
      [186, 137, 84],
      [91, 94, 137],
      [33, 30, 63],
    ],
    [
      [240, 243, 220],
      [164, 194, 171],
      [65, 85, 117],
      [18, 26, 43],
    ],
  ];
  const png = new PNG({ width: 160, height: 144 });
  for (let y = 0; y < 144; y++) {
    for (let x = 0; x < 160; x++) {
      const shade = (x + (y >> 1)) % 4;
      const grey = [85, 255, 0, 170][shade];
      const rgb = hint ? [grey, grey, grey] : colors[(x >> 3) % 2][shade];
      png.data.set([...rgb, 255], (160 * y + x) * 4);
    }
  }
  return PNG.sync.write(png);
}

for (const hint of [false, true]) {
  test(`automatic Studio colors across two banks (monochrome hint ${hint})`, { skip }, async (t) => {
    const project = await starter(t);
    await add(project, "assets/backgrounds/blank.png", coloredBackground(false));
    if (hint) await add(project, "assets/backgrounds/blank.mono.png", coloredBackground(true));
    await modify(project, "assets/backgrounds/blank.png.gbsres", (row) => {
      row.autoColor = true;
      if (hint) row.monoOverrideId = "hint";
    });
    await modify(project, "project/settings.gbsres", (row) => {
      row.colorCorrection = hint ? "none" : "default";
    });
    const { build } = await compose(
      t,
      `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
g=p.game()
g.check("colors","-:24",overflow=0)
g.build()`,
      await archive(project),
    );
    const { rom } = await nativeBuild(project);
    await promisify(execFile)(
      paths.emulatorPython,
      ["-B", fileURLToPath(new URL("./studio_colors.py", import.meta.url)), rom, build.rom.path],
      { timeout: 30000 },
    );
  });
}

for (const optimize of [false, true]) {
  test(
    `shared tiles retain their displayed orientation during swaps (automatic flips ${optimize})`,
    { skip },
    async (t) => {
      const project = await starter(t);
      await add(
        project,
        "assets/backgrounds/blank.png",
        patterns(160, 144, (x, y) => (y === 0 && x < 4 ? 128 : 0)),
      );
      await add(
        project,
        "assets/tilesets/ink.png",
        patterns(8, 8, () => 64),
      );
      await add(project, "assets/tilesets/ink.png.gbsres", {
        _resourceType: "tileset",
        id: "ink",
        name: "Ink",
        filename: "ink.png",
        symbol: "tileset_ink",
        width: 1,
        height: 1,
        imageWidth: 8,
        imageHeight: 8,
      });
      await modify(project, "assets/backgrounds/blank.png.gbsres", (row) => {
        row.autoTileFlipOverride = optimize;
        row.tileColors = "00!20!40!60!00164+";
      });
      await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
        scene.tilesetId = "ink";
        const zero = { type: "number", value: 0 };
        const args = { x: zero, y: zero, tilesetId: "ink", tileIndex: zero, tileSize: "8px" };
        scene.script = [
          {
            id: "input",
            command: "EVENT_SET_INPUT_SCRIPT",
            args: { input: ["a"], override: true },
            children: { true: [{ id: "ink", command: "EVENT_REPLACE_TILE_XY", args }] },
          },
        ];
      });
      const { build } = await compose(
        t,
        `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
assert any("shared tilesets" in note for note in p.report()["changes"])
g=p.game()
g.check("ink","-:24 a:4 -:12",overflow=0)
g.build()`,
        await archive(project),
      );
      const { rom } = await nativeBuild(project);
      await promisify(execFile)(
        paths.emulatorPython,
        ["-B", fileURLToPath(new URL("./studio_flips.py", import.meta.url)), rom, build.rom.path, String(optimize)],
        { timeout: 30000 },
      );
    },
  );
}

test("tile swaps preserve terrain and a rejected frame leaves the cursor and VRAM unchanged", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game,encode_tiles
g=Game(frame=0,changed=0,solid=0)
g.terrain("W",["1"*8]*8,"solid")
g.room("reef",[".W"+"."*18]*18)
g.data("surf",encode_tiles(["2"*8+"3"*8]*8))
swap=g.replace_tile("surf",1,2,frames=2,cursor="frame")
invalid=g.replace_tile("surf","world_width",2,frames=2,cursor="frame")
g.controls(a="changed="+swap,b="changed+="+invalid)
g.native("solid=!!(hr_at(8,16) & MAT_SOLID);",phase="after_collision")
g.test("swap","a:5 -:6",screen=True).expect(frame=1,changed=1,solid=1).then(
    "b:5 -:6",frame=1,changed=1,solid=1).same_as().then("a:5 -:6",frame=0,changed=1,solid=1,overflow=0)
g.build()`,
  );
});

test(
  "an indexed Studio source swaps shared 8px patterns and advances and wraps a 2x2 animation",
  { skip },
  async (t) => {
    const project = await starter(t);
    await add(
      project,
      "assets/backgrounds/blank.png",
      patterns(160, 144, (x, y) => {
        if ((x === 2 || x === 3 || x === 12 || x === 13) && (y === 2 || y === 3)) return 31 + (x % 2) + 2 * (y - 2);
        if (x === 7 && y === 4) return 36;
        return 0;
      }),
    );
    await add(
      project,
      "assets/tilesets/pond.png",
      patterns(32, 16, (x, y) => 65 + x + y * 4),
    );
    await add(project, "assets/tilesets/pond.png.gbsres", {
      _resourceType: "tileset",
      id: "pond",
      name: "Pond",
      filename: "pond.png",
      symbol: "tileset_pond",
      width: 4,
      height: 2,
      imageWidth: 32,
      imageHeight: 16,
    });
    await modify(project, "project/settings.gbsres", (row) => {
      row.colorMode = "mono";
    });
    await modify(project, "project/variables.gbsres", (row) => {
      row.variables = [{ id: "0", name: "ripple", symbol: "var_ripple" }];
    });
    await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
      const num = (value) => ({ type: "number", value });
      const change = (x, y, n, tileSize) => ({ x: num(x), y: num(y), tilesetId: "pond", tileIndex: num(n), tileSize });
      scene.script = [
        { id: "single", command: "EVENT_REPLACE_TILE_XY", args: change(7, 4, 4, "8px") },
        {
          id: "listener",
          command: "EVENT_SET_INPUT_SCRIPT",
          args: { input: ["a"], override: true },
          children: {
            true: [
              {
                id: "pair",
                command: "EVENT_REPLACE_TILE_XY_SEQUENCE",
                args: { ...change(2, 2, 0, "16px"), variable: "0", frames: num(2) },
              },
            ],
          },
        },
      ];
    });
    const { build } = await compose(
      t,
      `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
g=p.game()
field=p.name("variable","0")
g.test("ripple","-:40 a:4 -:24").expect(**{field:2}).then("a:4 -:24",**{field:0},overflow=0)
g.build()`,
      await archive(project),
    );
    const { rom } = await nativeBuild(project);
    await promisify(execFile)(
      paths.emulatorPython,
      ["-B", fileURLToPath(new URL("./studio_tiles.py", import.meta.url)), rom, build.rom.path],
      { timeout: 30000 },
    );
  },
);

test("swapping one pattern in VRAM bank 1 leaves bank 0 and its neighboring cells alone", { skip }, async (t) => {
  const { images, build } = await compose(
    t,
    `from hermretro import Game
g=Game(success=0)
c=g.canvas(160,144,"000000 ff0000 0000ff ffffff").rect(0,0,160,144,1)
for n in range(360):
    x,y=n%20*8,n//20*8
    c.pixel(x,y,3)
    for k in range(9):
        if n&(1<<k):
            c.pixel(x+1+k%3,y+1+k//3,3)
g.background("bays",c,local=True)
g.data("newbank",bytes([0,255])*8)
g.controls(a="success="+g.replace_tile("newbank",19,17))
g.check("swap","a:4 -:12",success=1,screen=True,overflow=0)
g.build()`,
  );
  const image = build.routeChecks.results[0].screens[0].image;
  const { width, data } = PNG.sync.read(images[image - 1]);
  const scale = width / 160;
  for (let y = 0; y < 18; y++)
    for (let x = 0; x < 20; x++) {
      const offset = 4 * scale * ((8 * y + 6) * width + 8 * x + 6);
      assert.equal(data[offset + 2] > data[offset], x === 19 && y === 17, "bank or slot changed at " + x + "," + y);
    }
});
