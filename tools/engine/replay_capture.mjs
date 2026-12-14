// Manual comparison only. An anonymous file shared by descriptor bounds RAM
// and disappears on last close, including when the driver is interrupted.
import { execFileSync, spawn } from "node:child_process";
import { open, unlink, mkdtemp, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { NativeHelperProcess, verifyExecutable } from "../../engine/src/device-capture/native-helper.js";
import { build } from "../../tests/engine/native-capture/build.mjs";

export async function withArchive(root, body) {
  const name = path.join(root, "replay.tmp");
  const file = await open(name, "wx+", 0o600);
  try {
    await unlink(name);
    return await body(file);
  } finally {
    await file.close();
  }
}

// A recoverable movie or a clean size stop is useful, but cannot prove endurance.
export function durationTrial(report, durationMs, paired, accelerated = false) {
  const clip = report.recording;
  const media = report.decoded;
  const covers = (track) => track?.samples > 0 && Math.abs(track.startMs) <= 75 &&
    Math.abs(track.endMs - durationMs) <= 75;
  return Boolean(
    Number.isSafeInteger(durationMs) && durationMs >= 1000 && durationMs <= 600000 &&
    report.released && report.manualDisconnect === "disconnected" && report.file &&
    !report.error && !report.lastError && !report.interrupted && !report.previewError && !report.statusError &&
    clip?.state === "complete" && clip.reason === "duration" && clip.requestedDurationMs === durationMs &&
    clip.droppedVideoSamples === 0 && clip.droppedAudioSamples === 0 &&
    covers(media?.video) && media.video.samples === clip.videoSamples &&
    (paired ? clip.audioSamples > 0 && covers(media.audio) && Math.abs(media.audioEndOffsetMs) <= 75
      : clip.audioSamples === 0 && !media.audio) &&
    (!accelerated || (media.rec709 === true && media.maxKeyframeGap > 0 && media.maxKeyframeGap <= 60))
  );
}

export function replayCount(report, durationMs) {
  const clip = report.recording;
  if (
    !durationTrial(report, durationMs, true) || durationMs > 60000 ||
    !Number.isSafeInteger(clip.videoSamples) || clip.videoSamples < 1 || clip.videoSamples > 3601
  ) throw Error("Replay requires a verified, complete paired recording and confirmed release.");
  return clip.videoSamples;
}

export async function replay(root, durationMs, compare, encoders = false) {
  const hardware = await build(path.join(root, "instrumented"), false, "recordReplay");
  const offline = await build(path.join(root, "offline"), false, "replay");
  await withArchive(root, async (file) => {
    const report = await compare("Accelerate", async (onEvent) => {
      await verifyExecutable(hardware.executable, hardware.sha256);
      const child = spawn(hardware.executable, ["--stdio"], {
        cwd: path.dirname(hardware.executable),
        env: { PATH: "/usr/bin:/bin", LANG: "en_US.UTF-8", TMPDIR: root },
        stdio: ["pipe", "pipe", "pipe", file.fd],
      });
      return NativeHelperProcess.attach(child, onEvent);
    });
    const count = replayCount(report, durationMs);
    const work = await mkdtemp(path.join(root, "movies-"));
    try {
      await verifyExecutable(offline.executable, offline.sha256);
      const args = [String(count), String(durationMs)];
      if (encoders) args.push("--encoders");
      const output = execFileSync(offline.executable, args, {
        env: { PATH: "/usr/bin:/bin", LANG: "en_US.UTF-8", TMPDIR: work },
        stdio: ["ignore", "pipe", "inherit", file.fd], timeout: encoders ? 1200000 : 600000, maxBuffer: 1024 * 1024,
      });
      const result = JSON.parse(output);
      const reportPath = path.join(root, encoders ? "Encoders.json" : "Replay.json");
      await writeFile(reportPath, JSON.stringify(result) + "\n", { mode: 0o600, flag: "wx" });
      if (encoders) {
        console.table(result.trials.map(({ codec, targetBitrate, videoBitrate, fileBytes, decoded }) => ({
          codec, targetBitrate, videoBitrate: Math.round(videoBitrate), fileBytes,
          rgbRMSE: decoded.rgbRMSE, edgeRMSE: decoded.edgeRMSE,
        })));
      } else console.log("Matched video bytes", { coreImage: result.coreImage.videoBytes, accelerate: result.accelerate.videoBytes });
    } finally {
      await rm(work, { recursive: true, force: true });
    }
  });
}
