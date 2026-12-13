// Manual qualification only. Use the same launcher and file checks for both builds.
import { execFileSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { EventEmitter, once } from "node:events";
import { mkdtemp, realpath, writeFile } from "node:fs/promises";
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

const here = fileURLToPath(new URL(".", import.meta.url));
const approvalEnv = { ...process.env };
const [player, mode, seconds, target = "both", retry] = process.argv.slice(2);
const durationMs = Number(seconds) * 1000;
const audio = mode === "paired";
if (
  process.argv.length > 7 ||
  !["shipped", "candidate", "both"].includes(target) ||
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

async function reconnect(helper, status) {
  const terminal = createInterface({ input: process.stdin, output: process.stdout });
  try {
    const answer = await terminal.question("Press Return after reconnecting the Chromatic, or type n to stop. ", {
      signal: AbortSignal.timeout(90000),
    });
    if (answer !== "") return "skipped";
    await connect(helper, status);
    await status("disconnect");
    return "released";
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
  approve({ action: "start_recording", durationMs });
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
  if (end?.connection === "connected") await status("disconnect");
  if (retry) report.reconnect = await reconnect(helper, status);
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
  const output = JSON.stringify(report, null, 2);
  await writeFile(path.join(root, name + ".json"), output + "\n", { mode: 0o600, flag: "wx" });
  console.log(output);
  if (
    report.error ||
    report.previewError ||
    report.statusError ||
    !report.decoded ||
    report.recording?.state !== "complete"
  )
    throw Error("Incomplete comparison. See the private report.");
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
if (target !== "candidate") {
  const helperManifest = path.resolve(here, "../../engine/native/capture/macos/manifest.json");
  await compare("Shipped", (onEvent) => launchNativeHelper({ helperManifest }, onEvent));
}
if (target !== "shipped") {
  const binary = await build(path.join(root, "candidate"), false, "hardware");
  await compare("Candidate", (onEvent) => NativeHelperProcess.launch({ ...binary, onEvent }));
}
