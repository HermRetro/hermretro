import { randomBytes } from "node:crypto";
import { lstat, realpath, mkdir, open, link, unlink } from "node:fs/promises";
import { samePath, isInside, exists } from "./web-build-paths.js";
import path from "node:path";
import { isSystemError } from "../shared/files.js";
import { constants } from "node:fs";
// Project files cannot authenticate themselves: durable signing material lives only in a private toolchain folder.
export const PROCESS_WEB_BUILD_ATTESTATION_KEY = randomBytes(32);
const TRUSTED_WEB_BUILD_KEYS = new Map();
async function trustedOwnedDirectory(directory, uid, privateDirectory) {
  try {
    const metadata = await lstat(directory);
    return (
      !metadata.isSymbolicLink() &&
      metadata.isDirectory() &&
      metadata.uid === uid &&
      (metadata.mode & (privateDirectory ? 0o077 : 0o022)) === 0 &&
      (await realpath(directory)) === directory
    );
  } catch {
    return false;
  }
}
async function loadTrustedSigningKey(toolchainRoot) {
  const uid = typeof process.getuid === "function" ? process.getuid() : undefined;
  if (uid === undefined) return null;
  const localDirectory = path.join(toolchainRoot, ".local");
  if (!(await trustedOwnedDirectory(localDirectory, uid, false))) return null;
  const keyDirectory = path.join(localDirectory, ".codex-web-cache");
  const keyPath = path.join(keyDirectory, "attestation.key");
  try {
    try {
      await mkdir(keyDirectory, { mode: 0o700 });
    } catch (error) {
      if (!isSystemError(error, "EEXIST")) return null;
    }
    if (!(await trustedOwnedDirectory(keyDirectory, uid, true))) return null;
    if (!(await exists(keyPath))) {
      const temporaryPath = path.join(keyDirectory, `.attestation-${randomBytes(12).toString("hex")}`);
      let created;
      try {
        created = await open(
          temporaryPath,
          constants.O_WRONLY | constants.O_CREAT | constants.O_EXCL | (constants.O_NOFOLLOW ?? 0),
          0o600,
        );
        await created.writeFile(randomBytes(32));
        await created.sync();
      } finally {
        await created?.close();
      }
      try {
        // A hard link publishes a fully written key atomically, without overwriting another caller's key.
        await link(temporaryPath, keyPath);
      } catch (error) {
        if (!isSystemError(error, "EEXIST")) throw error;
      } finally {
        await unlink(temporaryPath).catch(() => {});
      }
    }
    const before = await lstat(keyPath);
    if (before.isSymbolicLink() || !before.isFile() || !samePath(await realpath(keyPath), keyPath)) return null;
    const descriptor = await open(keyPath, constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0));
    try {
      const metadata = await descriptor.stat();
      if (!metadata.isFile() || metadata.size !== 32 || metadata.uid !== uid || (metadata.mode & 0o777) !== 0o600)
        return null;
      const bytes = Buffer.alloc(33);
      const result = await descriptor.read(bytes, 0, bytes.length, 0);
      if (result.bytesRead !== 32) return null;
      const named = await lstat(keyPath);
      if (
        named.isSymbolicLink() ||
        named.dev !== metadata.dev ||
        named.ino !== metadata.ino ||
        !samePath(await realpath(keyPath), keyPath) ||
        !(await trustedOwnedDirectory(keyDirectory, uid, true)) ||
        !(await trustedOwnedDirectory(localDirectory, uid, false))
      )
        return null;
      return Buffer.from(bytes.subarray(0, 32));
    } finally {
      await descriptor.close();
    }
  } catch {
    return null;
  }
}
export async function signingKey(projectRoot, toolchainRoot) {
  // A project-owned or overlapping toolchain can change through ordinary authoring: it never holds a durable secret.
  if (isInside(projectRoot, toolchainRoot) || isInside(toolchainRoot, projectRoot)) {
    return PROCESS_WEB_BUILD_ATTESTATION_KEY;
  }
  let trusted = TRUSTED_WEB_BUILD_KEYS.get(toolchainRoot);
  if (!trusted) {
    trusted = loadTrustedSigningKey(toolchainRoot);
    TRUSTED_WEB_BUILD_KEYS.set(toolchainRoot, trusted);
  }
  return (await trusted) ?? PROCESS_WEB_BUILD_ATTESTATION_KEY;
}
