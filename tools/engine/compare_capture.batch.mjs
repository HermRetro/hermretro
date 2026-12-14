// One manual Player 01 comparison. Nothing here can authorize another process or a retry.
import { execFile } from "node:child_process";
import { promisify } from "node:util";

const run = promisify(execFile);
const limitMs = 45 * 60_000;
const trials = [["paired", 45_000], ["video", 45_000], ["paired", 600_000]];
const helpers = ["Shipped", "Candidate", "Accelerated"];

export function playerDevice(registry) {
  const entries = [...registry.matchAll(/Chromatic - Player 01@([\da-f]+)\s+<class IOUSBHostDevice, id (0x[\da-f]+),/gi)];
  const location = Number.parseInt(entries[0]?.[1], 16);
  if (entries.length !== 1 || !location || location > 0xffffffff ||
      !/^\s*"idVendor" = 14158$/m.test(registry) || !/^\s*"idProduct" = 257$/m.test(registry)) {
    throw Error("Expected one USB Chromatic Player 01.");
  }
  // Same AVFoundation identity as DeviceIdentity.swift. Keep the registry ID lossless.
  return { instance: entries[0][2], videoId: "0x" + location.toString(16) + "374e0101" };
}

async function readPlayer(signal) {
  const { stdout } = await run("/usr/sbin/ioreg", ["-p", "IOUSB", "-r", "-d", "1", "-l", "-w0",
    "-n", "Chromatic - Player 01"], { timeout: 3000, signal });
  return playerDevice(stdout);
}

export async function runBatch(approve, compare, read = readPlayer, now = Date.now) {
  const player = await read();
  await approve({ action: "comparison_batch" });
  const start = now(), tick = performance.now();
  const signal = AbortSignal.timeout(limitMs);
  let audioId;

  function check(duration = 0) {
    signal.throwIfAborted();
    const elapsed = Math.max(now() - start, performance.now() - tick);
    if (elapsed + duration + 10_000 >= limitMs) throw Error("Comparison approval expired or insufficient time left.");
  }

  async function verify(selection, paired, permissions) {
    if (permissions?.video !== "authorized" || (paired && permissions.audio !== "authorized")) {
      throw Error("Missing required capture permission.");
    }
    const current = await read(signal);
    check();
    if (current.instance !== player.instance || current.videoId !== player.videoId ||
        selection?.videoDeviceId?.toLowerCase() !== player.videoId ||
        (paired ? !selection.audioDeviceId || (audioId && selection.audioDeviceId !== audioId)
          : selection.audioDeviceId !== undefined)) {
      throw Error("Approved Chromatic or paired audio changed.");
    }
    if (paired) audioId = selection.audioDeviceId;
  }

  for (const [mode, durationMs] of trials) {
    for (const name of helpers) {
      check(durationMs);
      const paired = mode === "paired";
      let next = "connect";
      async function authorize(action, selection, permissions) {
        if (next !== action || !next) throw Error("Unexpected batch operation.");
        next = action === "connect" ? "start_recording" : null;
        await approve(undefined, signal); // Recheck the temporary profile and hardware setting.
        await verify(selection, paired, permissions);
        check(durationMs);
      }
      const report = await compare(name, { mode, durationMs, signal, authorize, check,
        verify: (state) => verify(state?.selection, paired, state?.permissions) });
      check();
      if (next || !report.durationVerified) throw Error("Comparison batch stopped.");
    }
  }
}
