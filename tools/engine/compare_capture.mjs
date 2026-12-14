// Manual qualification only. Use the same launcher and file checks for both builds.
import { execFileSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { EventEmitter, once } from "node:events";
import { mkdtemp, realpath, watch, writeFile } from "node:fs/promises";
import os from "node:os";
import { createInterface } from "node:readline/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { NativeCaptureFiles } from "../../engine/src/device-capture/native-files.js";
import { NativeHelperProcess } from "../../engine/src/device-capture/native-helper.js";
import { nativeInventorySchema, nativeStatusSchema } from "../../engine/src/device-capture/native-protocol.js";
import { readImage } from "../../engine/src/device/native-capture-frames.js";
import { launchNativeHelper } from "../../engine/src/device/native-capture-launch.js";
import { build, inspector } from "../../tests/engine/native-capture/build.mjs";
import { durationTrial, replay } from "./replay_capture.mjs";

const here = fileURLToPath(new URL(".", import.meta.url));
const approvalEnv = { ...process.env };
const [player, mode, seconds, target = "both", retry] = process.argv.slice(2);
const durationMs = Number(seconds) * 1000;
const audio = mode === "paired";
if (
  process.argv.length > 7 ||
  !["shipped", "candidate", "both", "accelerated", "all", "replay"].includes(target) ||
  (target === "replay" && (!audio || retry || durationMs > 60000)) ||
  (retry !== undefined && retry !== "reconnect") ||
  !path.isAbsolute(process.env.HERMES_RUNTIME_PY ?? "") ||
  process.platform !== "darwin" ||
  process.env.CI ||
  !process.stdin.isTTY ||
  !process.stdout.isTTY ||
  !/^(0[1-9]|[1-9][0-9])$/.test(player) ||
  !["video", "paired"].includes(mode) ||
  !Number.isSafeInteger(durationMs) ||
  durationMs < 1000 ||
  durationMs > 600000
) {
  throw Error("Run interactively on macOS with a two-digit player, video or paired, and 1–600 seconds.");
}

function approve(request) {
  const args = ["-I", path.join(here, "capture_approval.py")];
  if (request) args.push(JSON.stringify(request));
  try {
    execFileSync(process.env.HERMES_RUNTIME_PY, args, { stdio: "inherit", timeout: 65000, env: approvalEnv });
  } catch {
    throw Error("The interactive Hermes hardware check did not authorize this action.");
  }
}

async function connect(helper, status) {
  const inventory = nativeInventorySchema.parse(await helper.request("list"));
  const videos = inventory.videoDevices.filter((device) => device.player === player);
  const sounds = inventory.audioDevices.filter((device) => device.player === player);
  if (videos.length !== 1 || (audio && sounds.length !== 1)) throw Error("Missing or ambiguous Player " + player);
  const [video] = videos;
  const [sound] = sounds;
  approve({ action: "connect", selection: { videoLabel: video.label, audioId: audio ? sound.deviceId : undefined } });
  const selection = { videoDeviceId: video.deviceId };
  if (audio) selection.audioDeviceId = sound.deviceId;
  const start = performance.now();
  const connected = await status("connect", { inventoryId: inventory.inventoryId, selection, previewFps: 60 });
  const connectReplyMs = performance.now() - start;
  if (
    connected.selection?.videoDeviceId !== selection.videoDeviceId ||
    connected.selection.audioDeviceId !== selection.audioDeviceId
  )
    throw Error("Selected inputs changed.");
  return connectReplyMs;
}

function windowStats(before, after) {
  if (!before || !after) return null;
  const counts = {};
  for (const field of ["encodedFrames", "replacedSamples", "nativeDroppedVideoSamples"]) {
    if (after[field] < before[field]) return null;
    counts[field] = after[field] - before[field];
  }
  return counts;
}

// A connection acknowledgement may precede the first usable frame. Wait for
// publication events in this helper's private directory, with a hard cutoff.
async function resumedMedia(frames, status, previous) {
  const timeoutMs = 8000;
  const deadline = performance.now() + timeoutMs;
  const signal = AbortSignal.timeout(timeoutMs);
  // Drain each request (including the frame lease) before disconnecting.
  function checkDeadline() {
    if (performance.now() >= deadline) throw Error("No fresh media within eight seconds of reconnect.");
  }
  const initial = await status("status");
  checkDeadline();
  const initialAudio = initial.source?.audioSamples ?? 0;
  for await (const change of watch(frames.files.directory, { signal })) {
    if (!change.filename?.endsWith(".jpg")) continue;
    const state = await status("status");
    checkDeadline();
    if (state.lastError) throw Error(state.lastError.message);
    const latest = state.latestFrame;
    const samples = state.source?.audioSamples ?? 0;
    if (
      state.connection !== "connected" ||
      !latest?.connectionId ||
      latest.connectionId === previous ||
      latest.frameId === initial.latestFrame?.frameId ||
      (audio && samples <= initialAudio)
    )
      continue;
    const { metadata } = await readImage(frames, "live_frame");
    checkDeadline();
    if (metadata.connectionId !== latest.connectionId) throw Error("Connection changed during frame verification.");
    return { connectionId: metadata.connectionId, frameId: metadata.frameId, audioSamples: samples - initialAudio };
  }
  throw Error("No fresh media after reconnect.");
}

async function reconnect(frames, status, report, previous) {
  const terminal = createInterface({ input: process.stdin, output: process.stdout });
  try {
    const answer = await terminal.question("Press Return after reconnecting the Chromatic, or type n to stop. ", {
      signal: AbortSignal.timeout(90000),
    });
    if (answer !== "") throw Error("Reconnect skipped.");
    const recovery = (report.reconnect = {});
    recovery.connectReplyMs = await connect(frames.helper, status);
    try {
      recovery.media = await resumedMedia(frames, status, previous);
    } finally {
      recovery.disconnect = (await status("disconnect")).connection;
    }
    if (recovery.disconnect !== "disconnected") throw Error("Release after reconnect was not confirmed.");
  } finally {
    terminal.close();
  }
}

async function measure(helper, bus, report) {
  const status = async (action, args) => nativeStatusSchema.parse(await helper.request(action, args));
  for (const media of audio ? ["video", "audio"] : ["video"]) {
    const permission = (await status("request_permission", { media })).permissions[media];
    report.permissions[media] = permission;
    if (permission !== "authorized") throw Error("Missing " + media + " access.");
  }
  report.connectReplyMs = await connect(helper, status);
  const files = await NativeCaptureFiles.create(helper.ready.sessionDir);
  const frames = { helper, files, frameWaiters: new Set() };
  approve({ action: "start_recording", durationMs, ...(target === "replay" ? { replay: true } : {}) });
  await readImage(frames, "screenshot");
  const captureId = randomUUID();
  const before = await status("status");
  const start = performance.now();
  const completion = once(bus, "recording_finished", { signal: AbortSignal.timeout(durationMs + 15000) });
  const [{ recording }, metrics] = await Promise.all([
    completion.then(([event]) => event),
    status("start_recording", { captureId, durationMs }).then(() =>
      samplePreview(frames, completion).catch((error) => ({ previewError: error.message })),
    ),
  ]);
  if (recording.captureId !== captureId) throw Error("Unexpected capture ID.");
  report.recording = recording;
  Object.assign(report, metrics);
  const end = await status("status").catch((error) => {
    report.statusError = error.message;
  });
  report.intervalMs = performance.now() - start;
  report.connection = end?.connection;
  report.lastError = end?.lastError;
  report.interrupted = end?.connection === "disconnected" && Boolean(end.lastError || recording.reason === "error");
  report.format = end?.videoFormat ?? before.videoFormat;
  report.preview = windowStats(before.previewStats, end?.previewStats);
  if (recording.basename) {
    try {
      const file = await files.verifiedFile(recording);
      await file.handle.close();
      report.file = file.path;
    } catch (error) {
      report.fileError = error.message;
    }
  }
  if (end?.connection === "connected") report.manualDisconnect = (await status("disconnect")).connection;
  if (retry) {
    if (!report.interrupted) throw Error("No interruption observed during recording.");
    const previous = before.latestFrame?.connectionId;
    if (!previous) throw Error("Cannot verify a new connection without the original frame identity.");
    await reconnect(frames, status, report, previous);
  }
}

async function compare(name, launch) {
  console.log(name);
  const bus = new EventEmitter();
  const report = { name, permissions: {}, released: false };
  try {
    const helper = await launch((event) => {
      if (event.event === "fatal" && bus.listenerCount("error")) bus.emit("error", Error(event.error.message));
      else bus.emit(event.event, event);
    });
    try {
      await measure(helper, bus, report);
    } finally {
      await helper.close();
      report.released = true;
    }
  } catch (error) {
    report.error = error.message;
  }
  if (report.file) {
    try {
      report.decoded = await inspect(report.file, mode);
    } catch (error) {
      report.decodeError = error.message;
    }
  }
  report.durationVerified = durationTrial(report, durationMs, audio, name === "Accelerated");
  const output = JSON.stringify(report, null, 2);
  await writeFile(path.join(root, name + ".json"), output + "\n", { mode: 0o600, flag: "wx" });
  console.log(output);
  if (!report.durationVerified) throw Error("Duration trial incomplete. See the private report.");
  return report;
}

async function samplePreview(frames, completion) {
  let last = -1;
  const timings = [],
    gaps = [];
  let pending, failure, time;
  const timer = setInterval(() => {
    if (pending || failure) return;
    pending = readImage(frames, "live_frame")
      .then(({ metadata }) => {
        if (metadata.frameId === last) return;
        last = metadata.frameId;
        const now = performance.now();
        if (time !== undefined) gaps.push(now - time);
        time = now;
        const t = metadata.timing;
        if (t) timings.push(t.publishedAtMs - t.callbackReceivedAtMs);
      })
      .catch((error) => {
        failure = error;
      })
      .finally(() => {
        pending = undefined;
      });
  }, 16);
  const p95 = (values) => values.sort((a, b) => a - b)[Math.ceil(values.length * 0.95) - 1] ?? null;
  try {
    await completion;
  } finally {
    clearInterval(timer);
    await pending;
  }
  if (failure) throw failure;
  if (gaps.length === 0) throw Error("No moving preview was measured.");
  return { frameGapP95Ms: p95(gaps), publicationP95Ms: p95(timings), frames: gaps.length + 1 };
}

approve();
const root = await realpath(await mkdtemp(path.join(os.tmpdir(), "hr-comparison-")));
process.env.TMPDIR = root;
console.log("Private comparison files", root);
const inspect = await inspector(root);
if (target === "replay") {
  await replay(root, durationMs, compare);
} else if (["shipped", "both", "all"].includes(target)) {
  const helperManifest = path.resolve(here, "../../engine/native/capture/macos/manifest.json");
  await compare("Shipped", (onEvent) => launchNativeHelper({ helperManifest }, onEvent));
}
if (["candidate", "both", "all"].includes(target)) {
  const binary = await build(path.join(root, "candidate"), false, "hardware");
  await compare("Candidate", (onEvent) => NativeHelperProcess.launch({ ...binary, onEvent }));
}

if (target === "accelerated" || target === "all") {
  const binary = await build(path.join(root, "accelerated"), false, "accelerated");
  await compare("Accelerated", (onEvent) => NativeHelperProcess.launch({ ...binary, onEvent }));
}
