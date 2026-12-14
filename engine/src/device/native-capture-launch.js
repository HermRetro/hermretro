import { readFileSync, statSync } from "node:fs";
import path from "node:path";
import { z } from "zod";
import { NativeHelperProcess } from "../device-capture/native-helper.js";
import { LinuxNativeHelper } from "../device-capture/linux-helper.js";
import { readBoundedCaptureAsset } from "../device-capture/native-files.js";
// Only the broker leases the sibling copy. A receipt or ambient path cannot authorize a helper.
export function installedRecorder(runtime, digest) {
  if (!digest || !/^[a-f0-9]{64}$/.test(digest)) return;
  try {
    const file = path.join(runtime, "native/capture/macos/recorder.json");
    const { releases } = JSON.parse(readFileSync(file, "utf8"));
    if (!releases.some((pin) => pin.protocolVersion === 1 && pin.executableSHA256 === digest)) return;
    return { executable: path.resolve(runtime, "../engine-recorder/hermretro-recorder"), sha256: digest };
  } catch {
    return undefined;
  }
}

// Its manifest ships without the Linux helpers.
export function linuxHelperPresent(manifest) {
  if (!manifest || !["arm64", "x64"].includes(process.arch)) return false;
  const helper = statSync(path.join(path.dirname(manifest), process.arch, "ffmpeg"), { throwIfNoEntry: false });
  return !!helper?.isFile() && (helper.mode & 0o111) !== 0;
}
export function macHelperSupported(options) {
  return (options.platform ?? process.platform) === "darwin" && (options.arch ?? process.arch) === "arm64";
}
export async function launchNativeHelper(options, onEvent) {
  if (options.helperFactory) return options.helperFactory(onEvent);
  if ((options.platform ?? process.platform) === "linux") {
    if (!options.linuxHelperManifest || !["arm64", "x64"].includes(process.arch))
      throw new Error("This build does not contain a capture backend for this Linux architecture.");
    const pin = (file) => z.object({ file: z.literal(file), sha256: z.string().regex(/^[a-f0-9]{64}$/) }).strict();
    const bytes = await readBoundedCaptureAsset(options.linuxHelperManifest, 4096);
    const manifest = z
      .object({
        protocolVersion: z.literal(1),
        architectures: z.object({ arm64: pin("arm64/ffmpeg"), x64: pin("x64/ffmpeg") }).strict(),
      })
      .strict()
      .parse(JSON.parse(bytes.toString("utf8")));
    const selected = manifest.architectures[process.arch];
    return LinuxNativeHelper.launch({
      executable: path.join(path.dirname(options.linuxHelperManifest), selected.file),
      sha256: selected.sha256,
      onEvent,
    });
  }
  if ((options.platform ?? process.platform) !== "darwin")
    throw new Error("Native device capture is available on macOS and Linux only. Emulator capture remains available.");
  if (!macHelperSupported(options)) throw new Error("Native device capture on macOS requires Apple Silicon.");
  if (!options.recorder) throw new Error("Tool unavailable.");
  return NativeHelperProcess.launch({ ...options.recorder, onEvent });
}
