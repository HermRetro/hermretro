// Manual qualification only. Use the same launcher and file checks for both builds.
import { execFileSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { EventEmitter, once } from "node:events";
import { mkdtemp, realpath, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { NativeCaptureFiles } from "../../engine/src/device-capture/native-files.js";
import { NativeHelperProcess } from "../../engine/src/device-capture/native-helper.js";
import { nativeInventorySchema, nativeStatusSchema } from "../../engine/src/device-capture/native-protocol.js";
import { readImage } from "../../engine/src/device/native-capture-frames.js";
import { launchNativeHelper } from "../../engine/src/device/native-capture-launch.js";
import { build, inspector } from "../../tests/engine/native-capture/build.mjs";

const here = fileURLToPath(new URL(".", import.meta.url));
const [player, mode, seconds] = process.argv.slice(2);
const durationMs = Number(seconds) * 1000;
const audio = mode === "paired";
if (
  process.argv.length !== 5 ||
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
    execFileSync(process.env.HERMES_RUNTIME_PY, args, { stdio: "inherit", timeout: 65000 });
  } catch {
    throw Error("The interactive Hermes hardware check did not authorize this action.");
  }
}

async function compare(name, launch) {
  console.log(name);
  const bus = new EventEmitter();
  const helper = await launch((event) => {
    if (event.event === "fatal") {
      if (bus.listenerCount("error")) bus.emit("error", Error(event.error.message));
    } else bus.emit(event.event, event);
  });
  const status = async (action, args) => nativeStatusSchema.parse(await helper.request(action, args));
  try {
    for (const media of audio ? ["video", "audio"] : ["video"]) {
      if ((await status("request_permission", { media })).permissions[media] !== "authorized") {
        throw Error("Missing " + media + " access.");
      }
    }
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
    const files = await NativeCaptureFiles.create(helper.ready.sessionDir);
    approve({ action: "start_recording", durationMs });
    await readImage({ helper, files }, "screenshot");
    const captureId = randomUUID();
    const completion = once(bus, "recording_finished", { signal: AbortSignal.timeout(durationMs + 15000) });
    const [{ recording }, metrics] = await Promise.all([
      completion.then(([event]) => event),
      status("start_recording", { captureId, durationMs }).then(() => samplePreview(helper, files, completion)),
    ]);
    if (recording.captureId !== captureId || recording.state !== "complete") throw Error("Recording incomplete.");
    const file = await files.verifiedFile(recording);
    await file.handle.close();
    const end = await status("status");
    await status("disconnect");
    const decoded = await inspect(file.path, mode);
    const result = {
      name,
      connectReplyMs,
      ...metrics,
      decoded,
      format: end.videoFormat,
      preview: end.previewStats,
      recording,
      file: file.path,
    };
    const output = JSON.stringify(result, null, 2);
    await writeFile(path.join(root, name + ".json"), output + "\n", { mode: 0o600, flag: "wx" });
    console.log(output);
  } finally {
    await helper.close();
  }
}

async function samplePreview(helper, files, completion) {
  let last = -1;
  const timings = [],
    gaps = [];
  let pending, failure, time;
  const timer = setInterval(() => {
    if (pending || failure) return;
    pending = readImage({ helper, files }, "live_frame")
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
const binary = await build(path.join(root, "candidate"), false, "hardware");
const helperManifest = path.resolve(here, "../../engine/native/capture/macos/manifest.json");
await compare("Shipped", (onEvent) => launchNativeHelper({ helperManifest }, onEvent));
await compare("Candidate", (onEvent) => NativeHelperProcess.launch({ ...binary, onEvent }));
