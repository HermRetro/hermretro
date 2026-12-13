import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { copyFile, mkdir, readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { promisify } from "node:util";
import { fileURLToPath } from "node:url";

const fixture = fileURLToPath(new URL(".", import.meta.url));
const src = fileURLToPath(new URL("../../../engine/native/capture/macos/src/", import.meta.url));
const run = promisify(execFile);

export async function build(folder, universal, target = "synthetic") {
  await mkdir(folder);
  const sources = (await readdir(src)).filter((file) => file.endsWith(".swift")).sort();
  for (const file of sources) await copyFile(path.join(src, file), path.join(folder, file));
  const flags = target === "synthetic" ? ["-D", "SYNTHETIC_CAPTURE"] : [];
  const hardware = path.resolve(src, "../hardware");
  const record = target === "recordReplay";
  const replay = target === "replay";
  if (record) flags.push("-D", "RECORD_REPLAY");
  if (replay) flags.push("-D", "OFFLINE_REPLAY");
  if (target === "hardware" || record) {
    await copyFile(path.join(hardware, "Info.plist"), path.join(folder, "Info.plist"));
    flags.push(...["-sectcreate", "__TEXT", "__info_plist", "Info.plist"].flatMap((arg) => ["-Xlinker", arg]));
  }
  const bench = path.join(fixture, "benchmark");
  const offline = path.join(fixture, "replay");
  const entry = { hardware, synthetic: fixture, benchmark: bench, recordReplay: hardware, replay: offline }[target];
  if (record || replay) {
    const shared = ["AccelerateRenderer.swift", "CaptureColor.swift", "RecordingScenes.swift"];
    if (replay) shared.push("PixelFidelity.swift", "TrackReader.swift", "Measurements.swift");
    for (const name of shared) {
      await copyFile(path.join(bench, name), path.join(folder, name));
      sources.push(name);
    }
    if (record) {
      await copyFile(path.join(offline, "Archive.swift"), path.join(folder, "Archive.swift"));
      sources.push("Archive.swift");
    }
  }
  if (target === "benchmark") {
    await copyFile(path.join(fixture, "Tone.swift"), path.join(folder, "Tone.swift"));
    sources.push("Tone.swift");
  }
  for (const file of (await readdir(entry)).sort()) {
    if (!file.endsWith(".swift") || file === "Decode.swift") continue;
    await copyFile(path.join(entry, file), path.join(folder, file));
    sources.push(file);
  }
  const host = process.arch === "arm64" ? "arm64" : "x86_64";
  const architectures = universal ? ["arm64", "x86_64"] : [host];
  const executable = path.join(folder, "capture");
  for (const arch of architectures) {
    await run("xcrun", [
      "swiftc", "-O", "-whole-module-optimization", "-module-name", "Capture",
      "-target", arch + "-apple-macosx13.0", ...sources, ...flags, "-o", universal ? arch : "capture",
    ], { cwd: folder, timeout: 90000 });
  }
  if (universal) {
    await run("xcrun", ["lipo", "-create", ...architectures, "-output", "capture"], { cwd: folder });
    const { stdout } = await run("xcrun", ["lipo", "-archs", executable]);
    assert.deepEqual(stdout.trim().split(/\s+/).sort(), architectures);
  }
  const sha256 = createHash("sha256").update(await readFile(executable)).digest("hex");
  return { executable, sha256 };
}

export async function inspector(folder) {
  const executable = path.join(folder, "inspect");
  const source = path.resolve(fixture, "../../../tools/engine/InspectCapture.swift");
  const sync = path.join(fixture, "replay/LabSync.swift");
  const arch = process.arch === "arm64" ? "arm64" : "x86_64";
  await run("xcrun", ["swiftc", "-target", arch + "-apple-macosx13.0", "-parse-as-library", "-O", source, sync, "-o", executable],
    { timeout: 90000 });
  return async (filename, mode) => {
    const { stdout } = await run(executable, [filename, mode], { timeout: 180000, maxBuffer: 65536 });
    return JSON.parse(stdout);
  };
}

export async function decoder(folder) {
  const executable = path.join(folder, "decode");
  await run("xcrun", ["swiftc", "-target", (process.arch === "arm64" ? "arm64" : "x86_64") + "-apple-macosx13.0", "-parse-as-library", path.join(fixture, "Decode.swift"), "-o", executable],
    { timeout: 90000 });
  return (filename, count, audio = false) =>
    run(executable, [filename, String(count), audio ? "audio" : "silent"], { timeout: 15000 });
}
