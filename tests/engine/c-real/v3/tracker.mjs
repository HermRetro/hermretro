import { execFile } from "node:child_process";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import test from "node:test";
import { compose, paths, skip } from "./fixture.mjs";
import { add, archive, compare, modify, starter } from "./native-project.mjs";

async function timingFile() {
  const file = fileURLToPath(new URL("../../v3/tracker_fixture.py", import.meta.url));
  return (await promisify(execFile)(paths.emulatorPython, ["-B", file], { encoding: "buffer" })).stdout;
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
