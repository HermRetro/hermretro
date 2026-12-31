import { createHash } from "node:crypto";
import { nativeAudit } from "./c-native.js";
import { lstat, mkdir, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { GameStudioProjectError } from "../project/project-error.js";
import { isMissing } from "../project/project-creation.js";
import { readRegularBytes } from "./build-paths.js";
import { readCGameSettings } from "./c-game-settings.js";

export const C_SOURCE_LIMITS = Object.freeze({
  files: 5_000,
  fileBytes: 20 * 1024 * 1024,
  totalBytes: 50 * 1024 * 1024,
});
const DIGEST_PREFIX = "hermretro\0export-sources\0v1\0";

function invalidSources(message, resourcePath) {
  return new GameStudioProjectError("INVALID_C_SOURCES", message, resourcePath);
}
export const skippedFolder = (name) => name.startsWith(".") || name === "__pycache__";
const skippedFile = (name) => name.startsWith(".") || name.endsWith(".bak") || name.endsWith(".new");
const byUtf8 = (left, right) => Buffer.compare(Buffer.from(left), Buffer.from(right));
const slashed = (relative) => relative.split(path.sep).join("/");

/** The paths a C build reads under `inputs`, from the game's folder, as they stand. */
export async function cSourcePaths(root, inputs) {
  const found = [];
  const visit = async (relative) => {
    let details;
    try {
      details = await lstat(path.join(root, relative));
    } catch (error) {
      if (isMissing(error)) return;
      throw error;
    }
    const name = slashed(relative);
    if (details.isSymbolicLink()) throw invalidSources(`${name} is a link: a C build reads regular files only.`, name);
    if (details.isFile()) {
      found.push({ relative, name, size: details.size });
    } else if (details.isDirectory()) {
      const entries = (await readdir(path.join(root, relative), { withFileTypes: true })).sort((left, right) =>
        byUtf8(left.name, right.name),
      );
      for (const entry of entries) {
        if (!(entry.isDirectory() ? skippedFolder(entry.name) : skippedFile(entry.name))) {
          await visit(path.join(relative, entry.name));
        }
      }
    } else {
      throw invalidSources(`${name} is not a regular file or folder: a C build reads regular files only.`, name);
    }
    if (found.length > C_SOURCE_LIMITS.files) {
      throw invalidSources(`A C build reads at most ${C_SOURCE_LIMITS.files} files from gbdk.json, src/ and assets/.`);
    }
  };
  for (const input of inputs) await visit(input);
  return found;
}

// Cleanup may remove the staging tree as soon as we reject. Drain every in-flight
// operation first and stop assigning work as soon as any operation fails.
async function stageAll(items, operation) {
  let next = 0;
  let failure;
  async function worker() {
    while (!failure && next < items.length) {
      const index = next++;
      try {
        await operation(items[index], index);
      } catch (error) {
        failure ??= { error };
      }
    }
  }
  await Promise.all(Array.from({ length: Math.min(8, items.length) }, worker));
  if (failure) throw failure.error;
}

/** Copies what the build reads into `staging`, hashing each file as it is copied: their paths with / and SHA-256.
 * `descriptor` is the project file's name in the game's folder, which the copy keeps. */
export async function stageCSources(root, staging, descriptor, runtimeVersion, selected) {
  const listed = await cSourcePaths(root, [descriptor, "src", "assets"]);
  let estimatedTotal = 0;
  const directories = new Set();
  for (const { relative, name, size } of listed) {
    if (size > C_SOURCE_LIMITS.fileBytes) {
      throw invalidSources(
        `${name} is larger than ${C_SOURCE_LIMITS.fileBytes} bytes, a C build's limit for one file.`,
        name,
      );
    }
    estimatedTotal += size;
    if (estimatedTotal > C_SOURCE_LIMITS.totalBytes) {
      throw invalidSources(
        `gbdk.json, src/ and assets/ hold more than ${C_SOURCE_LIMITS.totalBytes} bytes, a C build's limit.`,
      );
    }
    directories.add(path.dirname(path.join(staging, relative)));
  }
  if (!listed.some((file) => file.name === descriptor)) {
    const projectPath = path.join(root, descriptor);
    throw new GameStudioProjectError(
      "PROJECT_NOT_FOUND",
      `The selected project does not exist: ${projectPath}`,
      projectPath,
    );
  }
  // Read the descriptor once. The same bytes choose the recipe, land in the staged copy and enter the digest.
  const project = await readRegularBytes(path.join(root, descriptor), C_SOURCE_LIMITS.fileBytes, descriptor);
  const settings = readCGameSettings(project, runtimeVersion);
  const audit = settings.runtimeVersion === 3 ? nativeAudit(listed, selected) : undefined;
  await stageAll([...directories], (dir) => mkdir(dir, { recursive: true }));
  const files = new Array(listed.length);
  let total = 0;
  await stageAll(listed, async ({ relative, name }, index) => {
    const bytes =
      name === descriptor
        ? project
        : await readRegularBytes(path.join(root, relative), C_SOURCE_LIMITS.fileBytes, name, {
            singleLink: Boolean(settings.standaloneSource),
          });
    total += bytes.length;
    if (total > C_SOURCE_LIMITS.totalBytes) {
      throw invalidSources(
        `gbdk.json, src/ and assets/ hold more than ${C_SOURCE_LIMITS.totalBytes} bytes, a C build's limit.`,
      );
    }
    await writeFile(path.join(staging, relative), bytes, { flag: "wx" });
    audit?.stage(name, bytes);
    files[index] = { path: name, sha256: createHash("sha256").update(bytes).digest("hex") };
  });
  return {
    files: files.sort((left, right) => byUtf8(left.path, right.path)),
    settings,
    advice: audit?.report() ?? [],
    atlasExports: audit?.atlasExports,
  };
}

/** The digest of a game's sources, as hermretro's library computes it (`freshness.digest_from`). */
export function sourcesDigest(files) {
  const digest = createHash("sha256").update(DIGEST_PREFIX);
  for (const file of [...files].sort((left, right) => byUtf8(left.path, right.path))) {
    digest.update(`${file.path}\0${file.sha256}\0`);
  }
  return digest.digest("hex");
}
