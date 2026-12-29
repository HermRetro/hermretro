import assert from "node:assert/strict";
import test from "node:test";
import { gzipSync } from "node:zlib";
import { compose, skip } from "./fixture.mjs";

// A short synthetic noise hit and a bank entry. No external audio or song data.
function noise() {
  const data = Buffer.alloc(0x100);
  data.write("Vgm ");
  data.writeUInt32LE(0x161, 8);
  data.writeUInt32LE(0xcc, 0x34);
  data.writeUInt32LE(4194304, 0x80);
  const cue = Buffer.concat([
    data,
    Buffer.from([
      0xb3,
      0x15,
      0x80,
      0xb3,
      0x11,
      0xc1,
      0xb3,
      0x12,
      0x34,
      0xb3,
      0x13,
      0x80,
      ...new Array(12).fill(0x62),
      0xb3,
      0x15,
      0x08,
      ...new Array(12).fill(0x62),
      0x66,
    ]),
  ]);
  cue.writeUInt32LE(cue.length - 4, 4);
  return gzipSync(cue);
}

function bank() {
  const data = Buffer.alloc(32768);
  data.write("FX HAMMER", 9);
  data[0x300] = 0xff;
  data.set([30, 0x20, 0xa2, 0x80, 0x50, 8, 0xb2, 0x36], 0x400);
  return data;
}

test("FX Hammer owns both channels until release, atomic preemption or room exit", { skip }, async (t) => {
  const { build } = await compose(
    t,
    `from hermretro import Game
g=Game(route_bits=0,active_hit=0)
g.room("road")
g.room("cave")
hit=g.audio.load_effect("hit","assets/art/fx.sav",slot=0,priority=4,scope="room")
strong=g.sfx("strong","12>5 110 v12",priority=7)
weak=g.sfx("weak","11>4 120 v8",priority=1)
g.controls(a=hit,b=strong,left=weak,start="hr_go(ROOM_cave,-1,-1)",select=g.audio.stop("hit"),right=g.audio.stop())
g.native("route_bits=NR51_REG; active_hit="+g.audio.active("hit")+";",phase="audio")
g.test("release","-:12").expect(sound_mask=0,route_bits=255).then(
    "a:3 -:12",sound_mask=10,active_hit=10,route_bits=125).prove("a",audio=True).then(
    "left:3 -:6",sound_drops=1,sound_mask=10,active_hit=10).then(
    "select:3 -:8",sound_mask=0,active_hit=0,route_bits=255,sound_cuts=0)
g.test("cut","a:4 -:10").expect(active_hit=10).then(
    "b:4 -:6",sound_mask=8,active_hit=0,route_bits=255,sound_cuts=2).then(
    "select:4 -:7",sound_mask=8).then("right:4 -:7",sound_mask=0)
g.test("leave","a:4 -:10").expect(active_hit=10).then(
    "start:3 -:18",stage=1,sound_mask=0,route_bits=255)
g.test("refuse","b:4 -:4").expect(sound_mask=8).then(
    "a:4 -:5",sound_mask=8,sound_drops=1,route_bits=255,active_hit=0).then(
    "start:4 -:18",stage=1,sound_mask=8)
g.build()`,
    { "assets/art/fx.sav": bank() },
  );
  const proof = build.routeChecks.results.find((row) => row.name === "release").comparisons[0];
  assert.ok(proof.signalFrames > 0);
  assert.equal(proof.controlSignalFrames, 0);
});

test("compressed VGM pans only its own voice, then restores the mix", { skip }, async (t) => {
  const { build } = await compose(
    t,
    `from hermretro import Game
g=Game(route_bits=0)
g.controls(a=g.audio.load_effect("pop","assets/art/pop.vgz"),b=g.sfx("twin",{"n":"3 40","p2":"C4 40"}))
g.native("route_bits=NR51_REG;",phase="audio")
g.test("pan","-:12").expect(route_bits=255).then(
    "a:3 -:5",sound_mask=8,route_bits=247).prove("a",audio=True).then(
    "-:10",sound_mask=8,route_bits=127).then("-:16",sound_mask=0,route_bits=255).then(
    "b:4 -:5",sound_mask=10).then("-:52",sound_mask=0,late=0)
g.build()`,
    { "assets/art/pop.vgz": noise() },
  );
  assert.ok(build.routeChecks.results[0].comparisons[0].signalFrames > 0);
});
