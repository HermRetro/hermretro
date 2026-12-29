import { execFile } from "node:child_process";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import { PNG } from "pngjs";
import { add, archive, modify, nativeBuild, starter } from "./native-project.mjs";
import { compose, paths, skip } from "./fixture.mjs";

test(
  "map text freezes its value, survives a camera round trip and clears back to the original map",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(score=7,state_id=0)
g.terrain("X",["12212121"]*8,"solid")
g.room("hall",["X"*64]*18)
g.dialogue("hello","HELLO",button="select")
draw=g.ui.draw("F{score:1}",2,4)
g.controls(a=draw+";state_id=1", b="score=2",
    right="camera_x=288",left="camera_x=0",start=g.ui.erase()+";state_id=0")
g.test("ink","-:12").expect(state_id=0).then("a:6 -:12",state_id=1).prove(
    "a",field="state_id",region=(16,32,16,8),minimum=70).then("b:6 -:8",score=2).same_as(1).then(
    "select:5 -:12",dialogue=1).then("a:4 -:10",dialogue=0).same_as(1).then(
    "right:6 -:16",camera_x=288).then("left:6 -:16",camera_x=0).same_as(1).then(
    "start:5 -:14",state_id=0,overflow=0).same_as()
g.build()`,
    );
  },
);

test("custom dialogue glyphs leave a drawn overlay intact", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(code=65,stamped=0)
g.ui.font("signs",["33333333"]*8,first=65)
g.ui.charset("A")
g.ui.overlay(y=120).fill(2,rows=3)
g.dialogue("card","!F:signs!{code:c}",button="select",speed=0)
g.controls(a=g.ui.draw("AA",1,1,layer="overlay")+";stamped=1")
g.test("overlay","-:12").expect(stamped=0).then("a:5 -:10",stamped=1).prove(
    "a",field="stamped",region=(8,128,16,8),minimum=50).then(
    "select:5 -:10",dialogue=1,hr_glyph_override=0).then("a:5 -:10",dialogue=0,overflow=0).same_as(1)
g.build()`,
  );
});

test("overlay draws layer over a filled panel and erase without changing the label underneath", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(score=7,state_id=0)
g.ui.overlay(y=120).fill(2,rows=3)
g.hud("CART")
stamp=g.ui.draw("{score:1}",1,1,layer="overlay")
g.controls(a=stamp+";state_id=1",b=g.ui.erase("overlay")+";state_id=0")
g.test("ink","-:12").expect(state_id=0).then("a:4 -:12",state_id=1).prove(
    "a",field="state_id",region=(8,128,8,8),minimum=50).then("b:6 -:12",state_id=0,overflow=0).same_as()
g.build()`,
  );
});

test("rewind restores the drawn cells as well as the game field", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(inked=0)
g.room("entry")
g.controls(a=g.ui.draw("INK",1,1)+";inked=1")
g.rewind(steps=12,every=1)
g.test("rewind","-:16").expect(inked=0).then("a:2 -:4",inked=1).prove(
    "a",field="inked",region=(8,8,24,8),minimum=30).then("select:9",inked=0,overflow=0).same_as()
g.build()`,
  );
});

test(
  "retained pages overwrite explicit spaces and padding, ignore the HUD and expire on room change",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game(n=7)
g.room("hall")
g.room("field")
g.hud("SCORE {n}")
g.dialogue("first","ABCDEF",speed=0,button="b")
g.dialogue("patch","X Y",box=g.ui.box(retain=True,inset=(1,0)),speed=0,button="start")
g.dialogue("plain","AX YEF",speed=0,button="select")
patch=g.dialogue("number","{n:3}",speed=0,box=g.ui.box(retain=True,inset=(2,0)))
full=g.dialogue("full","AX{n:3}F",speed=0)
bare=g.dialogue("bare","X Y",box=g.ui.box(inset=(1,0)),speed=0)
g.controls(up=patch,down=full,left=bare,right="hr_go(ROOM_field,-1,-1)")
g.test("copy","b:3 -:10").expect(dialogue=1).then("a:3 -:10 start:3 -:12",hr_rows=1).then(
    "a:3 -:10 select:3 -:10",dialogue=3).same_as(1).then(
    "a:3 -:10 up:3 -:10",hr_rows=1).then("a:3 -:10 down:3 -:10",dialogue=5).same_as(3).then(
    "a:3 -:10 right:3 -:30 start:3 -:12",stage=1,hr_rows=1).then(
    "a:3 -:10 left:3 -:10",dialogue=6,overflow=0).same_as(5)
g.build()`,
    );
  },
);

test("an unfinished notice reveals only its own glyphs and rewinds with the panel underneath", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(mask=0)
base=g.dialogue("base","ABCDE",modal=False,speed=0)
patch=g.dialogue("patch","XY",modal=False,speed=5,box=g.ui.box(retain=True,inset=(1,0)))
clear=g.dialogue("other","ZZZZZ",modal=False,speed=0)
g.controls(a=base,b=patch,start=clear,phase="input")
g.on("dialogue==MSG_patch","mask=(hr_panel[0]==hr_previous_panel[0]) | ((hr_panel[1]!=hr_previous_panel[1])<<1) | ((hr_panel[2]!=hr_previous_panel[2])<<2) | ((hr_panel[3]==hr_previous_panel[3])<<3)")
g.rewind(steps=10,every=1)
g.test("page","a:3 -:10 b:2 -:2").expect(dialogue="patch",mask=11,hr_ui_complete=0).then(
    "-:12",dialogue="patch",mask=15,hr_ui_complete=1).then(
    "start:1 -:2",dialogue="other").then(
    "select:8",dialogue="patch",rewinding=1,overflow=0).same_as(1)
g.build()`,
  );
});

function font(row = 3) {
  const image = new PNG({ width: 128, height: 112 });
  for (let y = 0; y < image.height; y++)
    for (let x = 0; x < image.width; x++) {
      const i = 4 * (y * image.width + x);
      const code = 32 + (y >> 3) * 16 + (x >> 3);
      const shade = (y & 7) === row && code & (128 >> (x & 7)) ? 0 : 240;
      image.data.fill(shade, i, i + 3);
      image.data[i + 3] = 255;
    }
  return PNG.sync.write(image);
}

async function addSheet(project, id) {
  await add(project, "assets/fonts/bits.png", font());
  await add(project, "assets/fonts/bits.png.gbsres", {
    _resourceType: "font",
    id,
    name: "Bits",
    symbol: "font_bits",
    width: 128,
    height: 112,
    filename: "bits.png",
    mapping: {},
  });
}

test(
  "a Studio inline font covers digits and character fields and a variable restores the default sheet",
  { skip },
  async (t) => {
    const project = await starter(t);
    const id = "cff443de-fb31-4d80-95e3-06f2573da354";
    await add(project, "assets/fonts/mono.png", font(5));
    await addSheet(project, id);
    await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
      scene.script = [246, 77, 0, 1].map((value, i) => ({
        id: "v" + i,
        command: "EVENT_SET_VALUE",
        args: { variable: String(i), value: { type: "number", value } },
      }));
      scene.script.push(
        {
          id: "text",
          command: "EVENT_TEXT",
          args: { text: "A!F:" + id + "!B$00$%c$01$%f$02$C$00$" },
        },
        {
          id: "next",
          command: "EVENT_TEXT",
          args: { text: "D%f$03$E%D4$00$" },
        },
      );
    });
    const { build } = await compose(
      t,
      `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
g=p.game()
g.ui.charset("M")
g.test("inline","-:70",sync=True).expect(hr_font=0,hr_glyph_override=0,dialogue=1).then(
    "a:3 -:75",hr_font=0,hr_glyph_override=0,dialogue=2,overflow=0
)
g.build()`,
      await archive(project),
    );
    const { rom } = await nativeBuild(project);
    await promisify(execFile)(
      paths.emulatorPython,
      ["-B", fileURLToPath(new URL("./studio_draw.py", import.meta.url)), rom, build.rom.path, "inline"],
      { timeout: 30000 },
    );
  },
);

test("a text stop before a backward jump holds later labels off screen", { skip }, async (t) => {
  await compose(
    t,
    `from hermretro import Game
g=Game(visible=0)
g.dialogue("tag","!P:4,2!AB!K:b!!P:1,0!CD!R:1,0!E",speed=0,button="start")
g.native("""
    if (dialogue) {
        visible=(hr_panel[44] && hr_panel[45]) | ((hr_panel[1] && hr_panel[2]) << 1) | ((hr_panel[4]!=0) << 2);
    }
""",phase="render")
g.test("stop","start:3 -:12").expect(hr_text_button=32,dialogue=1,visible=1).then(
    "b:4 -:14",hr_text_button=0,hr_ui_complete=1,dialogue=1,visible=7,overflow=0)
g.build()`,
  );
});

test("Studio cursor bytes land on the same tiles after absolute, relative and newline moves", { skip }, async (t) => {
  const project = await starter(t);
  await addSheet(project, "bits");
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    const text = String.raw`\003\010\003AB\004\372\377CD\012EF`;
    scene.script = [
      { id: "face", command: "EVENT_SET_FONT", args: { fontId: "bits" } },
      { id: "move", command: "EVENT_TEXT", args: { text } },
    ];
  });
  const { build } = await compose(
    t,
    `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
g=p.game()
g.check("cursor","-:75",dialogue=1,hr_rows=4,overflow=0)
g.build()`,
    await archive(project),
  );
  const { rom } = await nativeBuild(project);
  await promisify(execFile)(
    paths.emulatorPython,
    ["-B", fileURLToPath(new URL("./studio_draw.py", import.meta.url)), rom, build.rom.path, "cursor"],
    { timeout: 30000 },
  );
});

test("retained Studio dialogue preserves glyphs on both sides of a later inset", { skip }, async (t) => {
  const project = await starter(t);
  await addSheet(project, "bits");
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    scene.script = [
      { id: "face", command: "EVENT_SET_FONT", args: { fontId: "bits" } },
      { id: "first", command: "EVENT_TEXT", args: { text: "ABCDEF" } },
      { id: "patch", command: "EVENT_TEXT", args: { text: "XY", textX: 3, clearPrevious: false } },
    ];
  });
  const { build } = await compose(
    t,
    `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
g=p.game()
g.test("patch","-:65",sync=True).expect(dialogue=1).then(
    "a:4 -:65",dialogue=2,hr_rows=4,overflow=0)
g.build()`,
    await archive(project),
  );
  const { rom } = await nativeBuild(project);
  await promisify(execFile)(
    paths.emulatorPython,
    ["-B", fileURLToPath(new URL("./studio_draw.py", import.meta.url)), rom, build.rom.path, "retain"],
    { timeout: 30000 },
  );
});

test("GB Studio and V3 draw both bitplanes of the selected font on the background and window", { skip }, async (t) => {
  const project = await starter(t);
  await addSheet(project, "bits");
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    let id = 0;
    const event = (cmd, args) => ({ id: "d" + id++, command: "EVENT_" + cmd, args, children: {} });
    scene.script = [
      event("SET_FONT", { fontId: "bits" }),
      event("SET_VALUE", { variable: "0", value: { type: "number", value: 246 } }),
      event("SET_VALUE", { variable: "1", value: { type: "number", value: -7 } }),
      event("SET_VALUE", { variable: "2", value: { type: "number", value: 77 } }),
      event("TEXT_DRAW", { text: "ABC", x: 2, y: 3, location: "background" }),
      event("TEXT_DRAW", { text: "A$00$B%D4$01$C%c$02$", x: 2, y: 5, location: "background" }),
      event("OVERLAY_SHOW", { x: 0, y: 14, color: "white" }),
      event("TEXT_DRAW", { text: "XYZ", x: 1, y: 1, location: "overlay" }),
      event("TEXT_DRAW", { text: "%d$01$D%D2$00$E#02#", x: 1, y: 2, location: "overlay" }),
    ];
  });
  const { build } = await compose(
    t,
    `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
g=p.game()
g.check("draw","-:60",hr_font=1,overflow=0)
g.build()`,
    await archive(project),
  );
  const { rom } = await nativeBuild(project);
  await promisify(execFile)(
    paths.emulatorPython,
    ["-B", fileURLToPath(new URL("./studio_draw.py", import.meta.url)), rom, build.rom.path],
    { timeout: 30000 },
  );
});
