import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtemp, readdir, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { build } from "./native-capture/build.mjs";
import { replayCount, withArchive } from "../../tools/engine/replay_capture.mjs";

test("incomplete, dropped or unreleased media cannot start a replay", () => {
  const recording = { state: "complete", reason: "duration", requestedDurationMs: 1000,
    videoSamples: 60, droppedVideoSamples: 0, droppedAudioSamples: 0 };
  const valid = { recording, released: true, manualDisconnect: "disconnected", file: "verified",
    decoded: { audio: {}, video: { samples: 60 } } };
  assert.equal(replayCount(valid, 1000), 60);
  for (const change of [{ released: false }, { manualDisconnect: null }, { decoded: {} }, { file: undefined },
    { recording: { ...recording, droppedAudioSamples: 1 } }, { recording: { ...recording, videoSamples: 59 } },
    { recording: { ...recording, reason: "limit" } }, { recording: { ...recording, state: "partial" } }]) {
    assert.throws(() => replayCount({ ...valid, ...change }, 1000));
  }
});

test("the raw descriptor has no name even when replay fails", async (t) => {
  const root = await mkdtemp(path.join(os.tmpdir(), "hr-replay-"));
  t.after(() => rm(root, { recursive: true, force: true }));
  let handle;
  await assert.rejects(withArchive(root, async (file) => {
    handle = file;
    assert.equal((await file.stat()).nlink, 0);
    assert.deepEqual(await readdir(root), []);
    throw Error("fixture failure");
  }), /fixture failure/);
  assert.equal(handle.fd, -1);
});

test("offline comparison preserves irregular timestamps and rejects a short archive",
  { skip: process.platform !== "darwin" }, async (t) => {
    const root = await mkdtemp(path.join(os.tmpdir(), "hr-offline-"));
    t.after(() => rm(root, { recursive: true, force: true }));
    const { executable } = await build(path.join(root, "offline"), false, "replay");
    await withArchive(root, async (file) => {
      const run = (...args) => execFileSync(executable, args, {
        stdio: ["ignore", "pipe", "pipe", file.fd], env: { TMPDIR: root, PATH: "/usr/bin:/bin" }, timeout: 30000,
      });
      run("--fixture");
      const result = JSON.parse(run("12", "1000"));
      for (const trial of [result.accelerate, result.coreImage]) {
        assert.equal(trial.frameBytes.length, 12);
        assert.equal(trial.scenes.scroll.frames, 5);
        assert.equal(trial.scenes.game.frames, 7);
        assert.equal(trial.keyframes[0], 0);
        assert.ok(trial.keyframes.every((i) => i >= 0 && i < 12));
        const { scroll, game } = trial.scenes;
        const expected = (scroll.decoded.rgbRMSE ** 2 * scroll.sampled + game.decoded.rgbRMSE ** 2 * game.sampled);
        assert.ok(Math.abs(trial.decoded.rgbRMSE ** 2 * trial.sampled - expected) < 1e-6);
        assert.equal(trial.decoded.differentPixels, scroll.decoded.differentPixels + game.decoded.differentPixels);
        const peak = trial.decoded.peakLocation;
        assert.equal(Math.abs(peak.delta), trial.decoded.maxChannelError);
        assert.ok(peak.x >= 0 && peak.x < 2560 && peak.y >= 0 && peak.y < 2304);
        assert.ok(["R", "G", "B"].includes(peak.channel));
        assert.deepEqual(peak, (peak.frame < 5 ? scroll : game).decoded.peakLocation);
        assert.ok(trial.maxTimestampErrorMs < 0.01);
        assert.equal(trial.videoBytes, trial.frameBytes.reduce((a, b) => a + b));
      }
      assert.equal(result.accelerate.acceleratedFrames, 12);
      assert.equal(result.accelerate.fallbackFrames, 0);
      await file.truncate((await file.stat()).size - 1);
      assert.throws(() => run("12", "1000"), /Replay failed/);
    });
    assert.deepEqual(await readdir(root), ["offline"]);
  });
