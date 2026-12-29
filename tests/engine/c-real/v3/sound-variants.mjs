import assert from "node:assert/strict";
import test from "node:test";
import { compose, skip } from "./fixture.mjs";

test("layered variants report blocked requests and displaced voices without changing priority", { skip }, async (t) => {
  const { build } = await compose(
    t,
    `from hermretro import Game
g=Game()
g.room("yard")
g.room("gate")
g.audio.diagnostics()
noise=g.sfx("noise","6 160 v9",priority=4)
pulse=g.sfx("pulse","C4 160 v6",priority=1)
hit=g.sfx("hit",{"p2":"C4 240 v10","n":"8 120 v8"},priority=6,scope="room")
tap=g.audio.vary("hit","tap",length=0.5,volume=-3,pitch=2,priority=2)
g.controls(a=tap,b=noise,up=pulse,down=hit,start="hr_go(ROOM_gate,-1,-1)",select=g.audio.stop())
g.test("blocked","up:4 b:4").expect(sound_mask=10,last_sound=1).then(
    "a:4",sound_mask=10,last_sound=1,sound_drops=1,sound_dropped=4,sound_blocker=1,
    sound_drop_mask=8,sound_cuts=0,sound_cut=0).then(
    "down:4",last_sound=3,sound_cuts=2,sound_cut=1,sound_replacement=3,sound_cut_mask=8,
    sound_dropped=4,sound_blocker=1)
g.debug("blocked",room="yard",read=["sound_dropped","sound_blocker","sound_drop_mask"])
g.test("displaced","-:8").expect(sound_mask=0).then("a:5",sound_mask=10,last_sound=4).prove("a",audio=True).then(
    "b:4",sound_mask=8,last_sound=1,sound_cuts=2,sound_cut=4,sound_replacement=1,sound_cut_mask=10).then(
    "select:4",sound_mask=0,sound_cuts=2,sound_cut=4,sound_replacement=1,sound_cut_mask=10)
g.test("leave","a:4 -:68").expect(sound_mask=2).then(
    "start:4 -:12",stage=1,sound_mask=0,sound_cuts=0,sound_cut=0,sound_drops=0)
g.check("finish","a:4 -:130",sound_mask=0,sound_drops=0,sound_cuts=0,late=0)
g.build()`,
  );
  const { debug } = build.routeChecks.results.find((row) => row.name === "blocked");
  assert.deepEqual(debug.variables, { sound_dropped: 4, sound_blocker: 1, sound_drop_mask: 8 });
  const proof = build.routeChecks.results.find((row) => row.name === "displaced").comparisons[0];
  assert.ok(proof.signalFrames > 0);
  assert.equal(proof.controlSignalFrames, 0);
});
