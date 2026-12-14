import assert from "node:assert/strict";
import test from "node:test";
import { durationTrial, replayCount } from "../../../tools/engine/replay_capture.mjs";

test("incomplete, dropped or unreleased media cannot start a replay", () => {
  const recording = { state: "complete", reason: "duration", requestedDurationMs: 1000,
    videoSamples: 60, audioSamples: 40, droppedVideoSamples: 0, droppedAudioSamples: 0 };
  const valid = { recording, released: true, manualDisconnect: "disconnected", file: "verified",
    decoded: { audio: { samples: 48000, startMs: 0, endMs: 1000 }, audioEndOffsetMs: 0,
      video: { samples: 60, startMs: 0, endMs: 1000 }, maxKeyframeGap: 60, rec709: true } };
  assert.equal(durationTrial(valid, 1000, true, true), true);
  assert.equal(durationTrial(valid, 1000, false), false);
  for (const change of [{ maxKeyframeGap: 61 }, { rec709: false }, { audioEndOffsetMs: 200 },
    { video: { ...valid.decoded.video, endMs: 800 } }, { audio: { ...valid.decoded.audio, startMs: 250 } }]) {
    assert.equal(durationTrial({ ...valid, decoded: { ...valid.decoded, ...change } }, 1000, true, true), false);
  }
  assert.equal(replayCount(valid, 1000), 60);
  for (const change of [{ released: false }, { manualDisconnect: null }, { decoded: {} }, { file: undefined },
    { recording: { ...recording, droppedAudioSamples: 1 } }, { recording: { ...recording, videoSamples: 59 } },
    { recording: { ...recording, reason: "limit" } }, { recording: { ...recording, state: "partial" } }]) {
    assert.throws(() => replayCount({ ...valid, ...change }, 1000));
  }
});
