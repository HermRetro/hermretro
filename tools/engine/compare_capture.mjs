// Manual qualification only. Use the same launcher and file checks for all builds.
import { spawn } from "node:child_process";
import { randomUUID } from "node:crypto";
import { EventEmitter, once } from "node:events";
import { mkdtemp, realpath, watch, writeFile } from "node:fs/promises";
import os from "node:os";
import { createInterface } from "node:readline/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { NativeCaptureFiles } from "../../engine/src/device-capture/native-files.js";
import { NativeHelperProcess } from "../../engine/src/device-capture/native-helper.js";
import { nativeInventorySchema, nativeStatusSchema } from "../../engine/src/device-capture/native-protocol.js";
import { readImage } from "../../engine/src/device/native-capture-frames.js";
import { launchNativeHelper } from "../../engine/src/device/native-capture-launch.js";
import { preflightBatch, runBatch, shippedPin } from "./compare_capture.batch.mjs";
import { durationTrial, replay } from "./replay_capture.mjs";

const here = fileURLToPath(new URL(".", import.meta.url));
const approvalEnv = { ...process.env };
const [player, mode, seconds, target = "both", retry] = process.argv.slice(2);
const matched = target === "replay" || target === "encoders";
const durationMs = Number(seconds) * 1000;
const requestPermissions = process.argv.length === 5 && seconds === "--request-permissions";
const batch = player === "01" && mode === "batch" && (process.argv.length === 4 || requestPermissions);
if (
  process.argv.length > 7 ||
  !["shipped", "candidate", "both", "accelerated", "all", "replay", "encoders"].includes(target) ||
  (matched && (mode !== "paired" || retry !== undefined || durationMs > 60000)) ||
  (retry !== undefined && retry !== "reconnect") ||
  !path.isAbsolute(process.env.HERMES_RUNTIME_PY ?? "") ||
  process.platform !== "darwin" ||
  process.env.CI ||
  !process.stdin.isTTY ||
  !process.stdout.isTTY ||
  !/^(0[1-9]|[1-9][0-9])$/.test(player) ||
  (!batch && (!["video", "paired"].includes(mode) || !Number.isSafeInteger(durationMs) ||
    durationMs < 1000 || durationMs > 600000))
) {
  throw Error("Run interactively on macOS with a two-digit player, video or paired, and 1–600 seconds.");
}

async function approve(request, signal) {
  const args = ["-I", path.join(here, "capture_approval.py")];
  if (request) args.push(JSON.stringify(request));
  try {
    const child = spawn(process.env.HERMES_RUNTIME_PY, args, {
      stdio: "inherit", timeout: 65000, env: approvalEnv, signal,
    });
    const [code] = await once(child, "close");
    if (code !== 0) throw Error();
  } catch {
    throw Error("The interactive Hermes hardware check did not authorize this action.");
  }
}

async function connect(helper, status, audio, trial) {
  const inventory = nativeInventorySchema.parse(await helper.request("list"));
  const videos = inventory.videoDevices.filter((device) => device.player === player);
  const sounds = inventory.audioDevices.filter((device) => device.player === player);
  if (videos.length !== 1 || (audio && sounds.length !== 1)) throw Error("Missing or ambiguous Player " + player);
  const [video] = videos;
  const [sound] = sounds;
  const selection = { videoDeviceId: video.deviceId };
  if (audio) selection.audioDeviceId = sound.deviceId;
  if (trial) await trial.authorize("connect", selection, inventory.permissions);
  else await approve({ action: "connect", selection: { videoLabel: video.label, audioId: selection.audioDeviceId } });
  const start = performance.now();
  const connected = await status("connect", { inventoryId: inventory.inventoryId, selection, previewFps: 60 });
  const connectReplyMs = performance.now() - start;
  if (
    connected.selection?.videoDeviceId !== selection.videoDeviceId ||
    connected.selection.audioDeviceId !== selection.audioDeviceId
  )
    throw Error("Selected inputs changed.");
  if (trial) await trial.verify(connected);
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
async function resumedMedia(frames, status, previous, audio) {
  const timeoutMs = 8000;
  const deadline = performance.now() + timeoutMs;
  const signal = AbortSignal.timeout(timeoutMs);
  // Drain each request (including the frame lease) before disconnecting.
  function checkDeadline() {
    if (performance.now() >= deadline) throw Error("No fresh media within eight seconds.");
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
      !latest ||
      (previous && (!latest.connectionId || latest.connectionId === previous)) ||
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

async function reconnect(frames, status, report, previous, audio) {
  const terminal = createInterface({ input: process.stdin, output: process.stdout });
  try {
    const answer = await terminal.question("Press Return after reconnecting the Chromatic, or type n to stop. ", {
      signal: AbortSignal.timeout(90000),
    });
    if (answer !== "") throw Error("Reconnect skipped.");
    const recovery = (report.reconnect = {});
    recovery.connectReplyMs = await connect(frames.helper, status, audio);
    try {
      recovery.media = await resumedMedia(frames, status, previous, audio);
    } finally {
      recovery.disconnect = (await status("disconnect")).connection;
    }
    if (recovery.disconnect !== "disconnected") throw Error("Release after reconnect was not confirmed.");
  } finally {
    terminal.close();
  }
}

async function measure(helper, bus, report, trial) {
  const audio = (trial?.mode ?? mode) === "paired";
  const requested = trial?.durationMs ?? durationMs;
  const status = async (action, args) => nativeStatusSchema.parse(await helper.request(action, args));
  for (const media of audio ? ["video", "audio"] : ["video"]) {
    const state = trial ? await status("permission_status") : await status("request_permission", { media });
    const permission = state.permissions[media];
    report.permissions[media] = permission;
    if (permission !== "authorized") throw Error("Missing " + media + " access.");
  }
  report.connectReplyMs = await connect(helper, status, audio, trial);
  const files = await NativeCaptureFiles.create(helper.ready.sessionDir);
  const frames = { helper, files, frameWaiters: new Set() };
  // The shipped helper can acknowledge a connection before the first frame.
  if (trial) await resumedMedia(frames, status, undefined, false);
  else {
    const options = matched ? { replay: true, encoders: target === "encoders" } : {};
    await approve({ action: "start_recording", durationMs, ...options });
  }
  await readImage(frames, "screenshot");
  const captureId = randomUUID();
  const before = await status("status");
  if (trial) {
    if (before.connection !== "connected" || before.lastError) throw Error("Lost the approved connection.");
    await trial.authorize("start_recording", before.selection, before.permissions);
  }
  const start = performance.now();
  const timeout = AbortSignal.timeout(requested + 15000);
  const completion = once(bus, "recording_finished", {
    signal: trial ? AbortSignal.any([timeout, trial.signal]) : timeout,
  });
  const [{ recording }, metrics] = await Promise.all([
    completion.then(([event]) => event),
    status("start_recording", { captureId, durationMs: requested }).then(() => {
      const preview = samplePreview(frames, completion, trial);
      return trial ? preview : preview.catch((error) => ({ previewError: error.message }));
    }),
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
  if (trial) await trial.verify(end);
  if (retry) {
    if (!report.interrupted) throw Error("No interruption observed during recording.");
    const previous = before.latestFrame?.connectionId;
    if (!previous) throw Error("Cannot verify a new connection without the original frame identity.");
    await reconnect(frames, status, report, previous, audio);
  }
}

async function compare(name, launch, trial) {
  const label = trial ? [name, trial.mode, trial.durationMs].join("-") : name;
  const media = trial?.mode ?? mode;
  console.log(label);
  const bus = new EventEmitter();
  const report = { name, permissions: {}, released: false };
  try {
    const helper = await launch((event) => {
      if (event.event === "fatal" && bus.listenerCount("error")) bus.emit("error", Error(event.error.message));
      else bus.emit(event.event, event);
    });
    const close = () => { void helper.close().catch(() => {}); };
    trial?.signal.addEventListener("abort", close);
    try {
      trial?.check();
      await measure(helper, bus, report, trial);
    } finally {
      trial?.signal.removeEventListener("abort", close);
      await helper.close();
      report.released = true;
    }
  } catch (error) {
    report.error = error.message;
  }
  if (report.file) {
    try {
      report.decoded = await inspect(report.file, media, trial?.signal);
    } catch (error) {
      report.decodeError = error.message;
    }
  }
  report.durationVerified = durationTrial(report, trial?.durationMs ?? durationMs, media === "paired", name === "Accelerated");
  const output = JSON.stringify(report, null, 2);
  await writeFile(path.join(root, label + ".json"), output + "\n", { mode: 0o600, flag: "wx" });
  console.log(output);
  if (!report.durationVerified) throw Error("Duration trial incomplete. See the private report.");
  return report;
}

async function samplePreview(frames, completion, trial) {
  let last = -1;
  const timings = [],
    gaps = [];
  let pending, failure, time;
  const failed = Promise.withResolvers();
  const timer = setInterval(() => {
    if (pending || failure) return;
    pending = readImage(frames, "live_frame")
      .then(({ metadata }) => {
        trial?.check();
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
        if (trial) failed.reject(error);
      })
      .finally(() => {
        pending = undefined;
      });
  }, 16);
  const p95 = (values) => values.sort((a, b) => a - b)[Math.ceil(values.length * 0.95) - 1] ?? null;
  try {
    await Promise.race([completion, failed.promise]);
  } finally {
    clearInterval(timer);
    await pending;
  }
  if (failure) throw failure;
  if (gaps.length === 0) throw Error("No moving preview was measured.");
  return { frameGapP95Ms: p95(gaps), publicationP95Ms: p95(timings), frames: gaps.length + 1 };
}

await approve();
// Only this interactive developer command loads a trusted recorder source checkout.
const source = process.env.HERMRETRO_RECORDER_SOURCE;
if (!source || !path.isAbsolute(source)) throw Error("Set HERMRETRO_RECORDER_SOURCE to your recorder checkout.");
const tool = (name) => import(pathToFileURL(path.join(source, "tools", name)));
const { build, inspector } = await tool("build.mjs");
const root = await realpath(await mkdtemp(path.join(os.tmpdir(), "hr-comparison-")));
process.env.TMPDIR = root;
console.log("Private comparison files", root);
const inspect = await inspector(root);
const helperManifest = path.resolve(here, "../../engine/native/capture/macos/manifest.json");
const shipped = (onEvent) => launchNativeHelper({ helperManifest }, onEvent);
function pinned(binary) {
  return (onEvent) => NativeHelperProcess.launch({ ...binary, onEvent });
}
async function prepare(buildTarget) {
  return pinned(await build(path.join(root, buildTarget), false, buildTarget));
}
if (batch) {
  const launch = {
    Shipped: pinned(await shippedPin(helperManifest)),
    Candidate: await prepare("hardware"),
    Accelerated: await prepare("accelerated"),
  };
  if (requestPermissions) await preflightBatch(launch, approve);
  await runBatch(approve, (name, trial) => compare(name, launch[name], trial));
} else if (matched) {
  await replay(root, durationMs, compare, target === "encoders", { build, ...await tool("movies.mjs") });
} else {
  if (["shipped", "both", "all"].includes(target)) await compare("Shipped", shipped);
  if (["candidate", "both", "all"].includes(target)) await compare("Candidate", await prepare("hardware"));
  if (["accelerated", "all"].includes(target)) await compare("Accelerated", await prepare("accelerated"));
}
