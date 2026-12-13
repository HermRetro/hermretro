import { isInside, samePath, exists, resolveExistingAncestor } from "./web-build-paths.js";
import path from "node:path";
import os from "node:os";
import { assertSafePlatformPath } from "../platform.js";
import { lstat, realpath, stat, mkdtemp, rm, readdir } from "node:fs/promises";
import { MAX_ARTIFACT_BYTES } from "./web-build-artifacts.js";
import { makeHexDirectory } from "../shared/files.js";
const BUILD_LOCKS = new Map();
async function trustedCompilerTemporaryParent(projectRoot) {
  const uid = typeof process.getuid === "function" ? process.getuid() : undefined;
  const inspected = new Set();
  for (const candidate of [os.tmpdir(), "/tmp"]) {
    try {
      assertSafePlatformPath(candidate);
      const provided = path.resolve(candidate);
      const entry = await lstat(provided);
      // /tmp is macOS's alias for /private/tmp; any other environment-selected link is never trusted.
      if (entry.isSymbolicLink() && provided !== "/tmp") continue;
      const canonical = await realpath(provided);
      if (inspected.has(canonical) || isInside(projectRoot, canonical)) continue;
      // GB Studio's build puts each object file where the first `src` in its source's whole path is.
      if (canonical.includes("src")) continue;
      inspected.add(canonical);
      const metadata = await stat(canonical);
      if (!metadata.isDirectory()) continue;
      const privateOwned = uid !== undefined && metadata.uid === uid && (metadata.mode & 0o022) === 0;
      const stickySystem =
        (metadata.mode & 0o1000) !== 0 && (metadata.uid === 0 || (uid !== undefined && metadata.uid === uid));
      if (privateOwned || stickySystem) return canonical;
    } catch {
      // Reject hostile, missing, and inaccessible environment candidates.
    }
  }
  throw new Error("No trusted system temporary directory exists outside the selected native game project.");
}
export async function createIsolatedCompilerDirectory(projectRoot, runtime, resources) {
  const parent = await trustedCompilerTemporaryParent(projectRoot);
  const directory = await makeHexDirectory(parent, "gbs-web-");
  resources.allocations.push({ kind: "temporary", path: directory, returnedAt: new Date().toISOString() });
  resources.temporary = await resourceIdentity(directory);
  // On a throw the caller independently closes both allocations and preserves the error.
  const metadata = await lstat(directory);
  if (
    metadata.isSymbolicLink() ||
    !metadata.isDirectory() ||
    !samePath(await realpath(directory), directory) ||
    !samePath(path.dirname(directory), parent) ||
    isInside(projectRoot, directory)
  ) {
    throw new Error("The official game web compiler temporary directory is unsafe.");
  }
  return { directory, parent };
}
export async function removeIsolatedCompilerDirectory(directory, parent, runtime, expected) {
  if (!samePath(await realpath(parent), parent)) {
    throw new Error("Refusing to remove a game web compiler directory from an altered temporary parent.");
  }
  if (!samePath(path.dirname(directory), parent) || !/^gbs-web-[A-Za-z\d]{6}$/u.test(path.basename(directory))) {
    throw new Error("Refusing to remove an unexpected game web compiler temporary directory.");
  }
  const metadata = await lstat(directory);
  if (
    metadata.isSymbolicLink() ||
    !metadata.isDirectory() ||
    metadata.dev !== expected.identity.dev ||
    metadata.ino !== expected.identity.ino ||
    !samePath(await realpath(directory), directory)
  ) {
    throw new Error("Refusing to remove a relocated game web compiler temporary directory.");
  }
  await rm(directory, { recursive: true, force: true });
}
export async function resourceIdentity(directory) {
  const entry = await lstat(directory);
  if (!entry.isDirectory() || entry.isSymbolicLink() || (await realpath(directory)) !== directory) {
    throw new Error("Refusing an unsafe web-build resource directory.");
  }
  return {
    path: directory,
    identity: { dev: entry.dev, ino: entry.ino, uid: entry.uid, mode: entry.mode },
    cleanup: "pending",
  };
}
export async function verifyResource(resource) {
  const actual = await resourceIdentity(resource.path);
  if (JSON.stringify(actual.identity) !== JSON.stringify(resource.identity)) {
    throw new Error("Refusing to remove a replaced web-build resource directory.");
  }
}
export async function sampleResource(resource) {
  const sample = {
    at: new Date().toISOString(),
    entries: 0,
    logicalBytes: 0,
    allocatedBytes: 0,
    complete: false,
  };
  resource.snapshot = sample;
  try {
    await verifyResource(resource);
    const visit = async (candidate) => {
      const entry = await lstat(candidate);
      if (++sample.entries > 32_768) throw new Error("Resource sample entry limit reached.");
      sample.logicalBytes += entry.size;
      sample.allocatedBytes += entry.blocks * 512;
      if (sample.logicalBytes > MAX_ARTIFACT_BYTES) throw new Error("Resource sample byte limit reached.");
      if (entry.isDirectory() && !entry.isSymbolicLink()) {
        for (const name of await readdir(candidate)) await visit(path.join(candidate, name));
      }
    };
    await visit(resource.path);
    await verifyResource(resource);
    sample.complete = true;
  } catch (error) {
    sample.error = error instanceof Error ? error.message : String(error);
  }
}
async function publishRename(source, destination, runtime, expectedSource) {
  if (expectedSource) await verifyResource(expectedSource);
  await runtime.rename(source, destination);
}
export async function replaceOutput(root, staged, output, runtime, resources) {
  await resolveExistingAncestor(root, path.dirname(output), runtime);
  const staging = resources.staging;
  if (!staging || staging.path !== staged) throw new Error("Web publication has no matching staging allocation.");
  // Refuse before moving an existing export aside as well as at the rename.
  await verifyResource(staging);
  if (!(await exists(output))) {
    await publishRename(staged, output, runtime, staging);
    resources.staging.cleanup = "published";
    return;
  }
  const metadata = await lstat(output);
  if (metadata.isSymbolicLink() || !metadata.isDirectory() || !samePath(await realpath(output), output)) {
    throw new Error("Refusing to replace a relocated or symbolic-link game web output.");
  }
  const backup = await mkdtemp(path.join(path.dirname(output), ".web-previous-"));
  resources.allocations.push({ kind: "previous", path: backup, returnedAt: new Date().toISOString() });
  resources.previous = await resourceIdentity(backup);
  await verifyResource(resources.previous);
  await rm(backup, { recursive: true, force: true });
  resources.previous.cleanup = "removed";
  await publishRename(output, backup, runtime);
  resources.previous = await resourceIdentity(backup);
  resources.previous.cleanup = "retained";
  await sampleResource(resources.previous);
  try {
    await publishRename(staged, output, runtime, staging);
    resources.staging.cleanup = "published";
  } catch (error) {
    try {
      await verifyResource(resources.previous);
      await publishRename(backup, output, runtime);
      resources.previous.cleanup = "restored";
    } catch (rollbackError) {
      resources.previous.error = rollbackError instanceof Error ? rollbackError.message : String(rollbackError);
      resources.cleanupErrors.push(`Previous export rollback: ${resources.previous.error}`);
    }
    throw error;
  }
  await verifyResource(resources.previous);
  await rm(backup, { recursive: true, force: true });
  resources.previous.cleanup = "removed";
}
export async function withOutputLock(output, operation) {
  const previous = BUILD_LOCKS.get(output) ?? Promise.resolve();
  const current = previous.catch(() => {}).then(operation);
  const cleanup = current.then(
    () => {},
    () => {},
  );
  BUILD_LOCKS.set(output, cleanup);
  try {
    return await current;
  } finally {
    if (BUILD_LOCKS.get(output) === cleanup) BUILD_LOCKS.delete(output);
  }
}
