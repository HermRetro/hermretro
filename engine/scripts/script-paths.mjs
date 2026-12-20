/** Shared path confinement, lstat, error, and default setup-root helpers for engine scripts. */
import { lstat } from "node:fs/promises";
import os from "node:os";
import path from "node:path";

export const SETUP_IO_LIMITS = Object.freeze({
  archiveBytes: 512 * 1024 * 1024,
  entries: 32768,
  extractedBytes: 2 * 1024 * 1024 * 1024,
  fileBytes: 512 * 1024 * 1024,
});

export class SetupIoError extends Error {
  constructor(code, message, details = {}, cause) {
    super(message, cause ? { cause } : undefined);
    this.name = "SetupIoError";
    this.code = code;
    this.details = details;
  }
}

export function checkSetupAbort(signal) {
  if (signal?.aborted)
    throw new SetupIoError(
      "ABORT_ERR",
      "Setup was cancelled; completed components and owned partial files are preserved.",
      {},
      signal.reason,
    );
}

export function isPathWithin(root, candidate) {
  const relative = path.relative(path.resolve(root), path.resolve(candidate));
  return relative === "" || (relative !== ".." && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative));
}

export function isMissingError(error) {
  return error?.code === "ENOENT" || error?.code === "ENOTDIR";
}

export async function lstatIfPresent(filename) {
  try {
    return await lstat(filename);
  } catch (error) {
    if (error?.code === "ENOENT") return undefined;
    throw error;
  }
}

export function defaultDataRoot(environment = process.env, platform = process.platform) {
  const home = environment.HOME || os.homedir();
  return platform === "darwin"
    ? path.join(home, "Library", "Application Support")
    : environment.XDG_DATA_HOME || path.join(home, ".local", "share");
}
