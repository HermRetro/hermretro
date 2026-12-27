import { execFile } from "node:child_process";
import { promisify } from "node:util";
import test from "node:test";
import { compose, paths, skip } from "./fixture.mjs";

// Isolated pulses and noise make timing and silence measurable.
const pulses = `from hermretro import Game
g=Game(marks=0, downbeats=0, seen=0, drifted=0, cue_done=0, wrong_edge=0, from_bar=0)
g.audio.score("""
song click bpm 300 step 1/4 bar 4
[c]
p1: a4 ...
n: h...
play: c*2
song cue bpm 300 step 1/4 bar 1
[t]
n: h
once: t
song other bpm 300 step 1/4 bar 4
[s]
p2: a4 ...
play: s
""")
g.audio.reserve("w")
g.audio.on_beat("++marks",track="click")
g.audio.on_beat("++downbeats",beat=0)
g.audio.on_beat("++seen; if (music_frame%12 || beat_track!=music_id) ++drifted")
g.audio.on_beat("++cue_done",track="cue")
g.native(g.audio.play("click")+";",phase="init")
g.on("pressed & J_A",g.audio.cue("cue"))
g.on("pressed & J_B",g.audio.play("other",sync="bar"))
g.on("pressed & J_START",g.audio.intensity("p1"))
g.on("pressed & J_SELECT",g.audio.sample("wave_test",bytes(range(256))*4,priority=10))
g.on("pressed & J_RIGHT",g.sfx("loud","a4 24 v8",priority=10))
g.on("pressed & J_LEFT",g.sfx("quiet","a3 30 v3",priority=2))
g.on("pressed & J_UP","paused=!paused",phase="input")
g.on("pressed & J_DOWN","music_pause(1)",phase="input")
g.on("music_id==SONG_click","from_bar=music_frame%48")
g.on("music_id==SONG_other && from_bar!=47","wrong_edge=1")
`;

test(
  "adaptive audio dispatches beats on time and restores interrupted streams before a bar transition",
  { skip },
  async (t) => {
    const { root } = await compose(
      t,
      pulses +
        `
g.route("cue",("-:12",{"music_mask":11,"music_id":1}),("a:5",{"music_id":2,"cue_done":1}),
        ("-:30",{"music_id":1,"cue_done":1}),("start:5 b:4 -:65",{"music_id":3,"music_mask":1,"music_pending":0,"beat_overruns":0,"late":0,"drifted":0,"wrong_edge":0}))
g.route("priority",("right:5 left:5",{"sound_drops":1,"sound_mask":2,"last_sound":4}),
        ("-:26 left:5 right:5",{"sound_cuts":1,"last_sound":4}),("-:25 select:6",{"sound_mask":4,"last_sound":6}),
        ("-:44",{"sound_mask":0,"late":0}))
g.build()
`,
    );
    await promisify(execFile)(
      paths.emulatorPython,
      [
        "-B",
        "-c",
        `
from pyboy import PyBoy
gb=PyBoy("build/game.gbc",window="null",sound_emulated=True)
gb.set_emulation_speed(0)
def signal(frames):
    values=[]
    for _ in range(frames):
        gb.tick(1,False,True)
        values.append(float(gb.sound.ndarray.std()))
    return max(values)
try:
    signal(120)
    assert signal(96)>2
    gb.button("start")
    signal(12)
    gb.button("b")
    signal(60)
    assert signal(80)==0
    gb.button("select")
    assert signal(30)>0.5
    signal(12)
    assert signal(48)==0
finally:
    gb.stop(save=False)
`,
      ],
      { cwd: root, timeout: 30000 },
    );
  },
);

test(
  "audio keeps eight pending beats through a game lock and reports overflow without executing gameplay in VBlank",
  { skip },
  async (t) => {
    await compose(
      t,
      pulses +
        `
g.state(delta=0,prior=0,errors=0)
g.on("pressed & J_UP && paused","prior=seen",phase="input")
g.native("delta=seen-prior; errors=beat_overruns>0;",phase="render")
g.route("queue",("up:4 -:140",{"paused":1,"delta":0,"errors":1}),("down:4 up:4 -:24",{"paused":0,"delta":8,"errors":1}))
g.build()
`,
    );
  },
);

test(
  "standalone effects, material steps, variation and low-priority ambience share the mixer without a score",
  { skip },
  async (t) => {
    await compose(
      t,
      `from hermretro import Game
g=Game()
g.terrain("i","11111111 "*8,"ice")
g.room("walk",["i"*20]*18)
g.player(at=(14,36))
g.sfx("foot","c4>c3 4 v4",priority=4)
g.audio.vary("foot","slide",pitch=2,volume=2)
g.sfx("water","13>7 6 v3-2",priority=0)
g.audio.ambience("water",when="held & J_A")
g.audio.footsteps({"ice":"slide","default":"foot"},interval=8)
g.route("ice",("right:22",{"last_sound":2,"sound_drops":0}),("-:30 a:15",{"sound_mask":8,"last_sound":3,"sound_cuts":0}),("-:28",{"sound_mask":0,"late":0}))
g.build()
`,
    );
  },
);
