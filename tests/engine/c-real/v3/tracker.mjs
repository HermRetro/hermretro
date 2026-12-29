import { execFile } from "node:child_process";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { parseNoiDefinitions } from "../../../../engine/src/debug/debug-symbols.js";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import test from "node:test";
import { compose, paths, skip } from "./fixture.mjs";
import { add, archive, compare, modify, nativeBuild, starter } from "./native-project.mjs";

async function timingFile(...types) {
  const file = fileURLToPath(new URL("../../v3/tracker_fixture.py", import.meta.url));
  return (await promisify(execFile)(paths.emulatorPython, ["-B", file, ...types], { encoding: "buffer" })).stdout;
}

test(
  "tracker timing survives bank switches, priority effects, pause and switching to a V3 score",
  { skip },
  async (t) => {
    const { root } = await compose(
      t,
      `from hermretro import Game
g=Game(signals=0,level=0,drift=0)
start=g.audio.tracker("clock","assets/art/clock.uge")
g.audio.on_routine(1,"++signals; level=song_value; if(song_channel) ++drift")
g.audio.score("""song meter bpm 300 step 1/4 bar 1
[t]
n: h
play: t
""")
g.native(start+";",phase="init")
g.on("pressed & J_START","music_pause(1)")
g.on("pressed & J_SELECT","music_pause(0)")
g.on("pressed & J_RIGHT",g.sfx("tap","a4 12 v6",channel="p1"))
g.on("pressed & J_LEFT",g.audio.intensity("w","n"))
g.on("pressed & J_UP",g.audio.play("meter"))
g.on("pressed & J_DOWN",g.audio.halt())
g.on("pressed & J_A",g.audio.play("clock"))
g.on("pressed & J_B",g.audio.intensity("p1"))
g.route("bank",("-:15",{"tracker_id":1,"music_id":0,"level":7,"drift":0}),
        ("right:4",{"sound_mask":1}),("-:20 left:4",{"sound_mask":0,"music_mask":12}),
        ("up:8",{"tracker_id":0,"music_id":1}),("a:8",{"tracker_id":1,"music_id":0}),
        ("down:8",{"tracker_id":0,"music_id":0,"routine_overruns":0}))
g.build()`,
      { "assets/art/clock.uge": await timingFile() },
    );
    const probe = fileURLToPath(new URL("./tracker_probe.py", import.meta.url));
    await promisify(execFile)(paths.emulatorPython, ["-B", probe], { cwd: root, timeout: 30000 });
  },
);

test("Studio and V3 replace a tracker routine and execute only its selected handler", { skip }, async (t) => {
  const project = await starter(t);
  const asset = "assets/music/timing.uge";
  await add(project, asset, await timingFile());
  await add(project, asset + ".gbsres", {
    _resourceType: "music",
    id: "clock",
    name: "Timing",
    symbol: "music_timing",
    settings: {},
    filename: "timing.uge",
    type: "uge",
  });
  await modify(project, "project/variables.gbsres", (source) => {
    source.variables = ["first", "second"].map((name, i) => ({ name, id: String(i), symbol: "var_" + name }));
  });
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    let id = 0;
    const event = (name, args = {}, children) => ({ id: "ev" + id++, command: "EVENT_" + name, args, children });
    const attach = (variable) =>
      event("SET_MUSIC_ROUTINE", { routine: 1 }, { true: [event("INC_VALUE", { variable }), event("MUSIC_STOP")] });
    scene.script = [
      attach("0"),
      attach("1"),
      event("MUSIC_PLAY", { musicId: "clock" }),
      event("MUTE_CHANNEL", { channels: [0, 2] }),
    ];
  });
  const { build } = await compose(
    t,
    `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
g=p.game()
g.check("done","-:90",tracker_id=0,music_mask=5,overflow=0,**{p.name("variable","0"):0,p.name("variable","1"):1})
g.build()`,
    await archive(project),
  );
  await compare(project, build, "first", "second");
});

// Follow pointers rather than comparing placements. Either linker may choose a different bank.
function dump(rom, defs, label, format) {
  const bank = defs.get("___bank_" + label);
  const descriptor = defs.get("_" + label);
  assert.ok(
    bank > 0 && descriptor !== undefined,
    label + ": " + [...defs.keys()].filter((k) => k.includes("track") || k.includes("timing")),
  );
  function offset(address) {
    assert.ok(address >= 0x4000 && address < 0x8000, label + " pointer " + address);
    return (bank - 1) * 0x4000 + address;
  }
  const at = offset(descriptor & 0xffff);
  const get = (base, index) => offset(rom.readUInt16LE(base + index));
  const count = rom[get(at, 1)] / 2;
  assert.equal(count, format === "mod" ? 2 : 1);
  const patterns = [];
  for (let lane = 0; lane < 4; lane++) {
    const order = get(at, 3 + lane * 2);
    for (let pos = 0; pos < count; pos++) {
      const row = get(order, pos * 2);
      patterns.push(rom.subarray(row, row + 192));
    }
  }
  const instruments = [];
  for (let kind = 0; kind < 3; kind++) {
    const start = get(at, 11 + kind * 2);
    for (let slot = 0; slot < 15; slot++) {
      const base = start + slot * 6;
      const table = kind === 2 ? 1 : 3;
      const automation = rom.readUInt16LE(base + table);
      const bytes = Array.from(rom.subarray(base, base + 6));
      bytes.splice(table, 2);
      instruments.push({ bytes, table: automation ? rom.subarray(offset(automation), offset(automation) + 96) : null });
    }
  }
  const samples = get(at, 19);
  const waves = rom.subarray(samples, samples + (format === "mod" ? 128 : 256));
  return { tempo: rom[at], patterns, instruments, waves };
}

test("V3 and Studio agree on reachable UGE and MOD tables and both MOD speed settings", { skip }, async (t) => {
  const project = await starter(t);
  const tracks = [
    ["pulse", "uge", false],
    ["scaled", "mod", false],
    ["plain", "mod", true],
  ];
  for (const [name, type, disableSpeedConversion] of tracks) {
    const filename = name + "." + type;
    await add(project, "assets/music/" + filename, await timingFile(type));
    await add(project, "assets/music/" + filename + ".gbsres", {
      _resourceType: "music",
      id: name,
      name,
      symbol: "music_timing_" + name,
      filename,
      type,
      settings: { disableSpeedConversion },
    });
  }
  await modify(project, "project/scenes/start/scene.gbsres", (scene) => {
    scene.script = tracks.map(([musicId]) => ({ id: musicId, command: "EVENT_MUSIC_PLAY", args: { musicId } }));
  });
  const { build } = await compose(
    t,
    `from hermretro import StudioProject
p=StudioProject("assets/source.zip")
assert p.report()["ready"],p.report()
g=p.game()
g.check("third","-:75",tracker_id=3,overflow=0)
g.build()`,
    await archive(project),
  );
  const native = await nativeBuild(project);
  const original = await readFile(native.rom);
  const port = await readFile(build.rom.path);
  const defs = parseNoiDefinitions(await readFile(build.rom.path + ".debug/game.noi", "utf8"));
  for (const [i, [name, type]] of tracks.entries()) {
    const a = dump(original, native.defs, "music_timing_" + name + "_Data", type);
    const b = dump(port, defs, "hr_track_" + (i + 1), type);
    assert.deepEqual(b, a, name);
  }
});
