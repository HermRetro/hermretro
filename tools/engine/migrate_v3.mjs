// Offline source migration. Never registers a game, opens a save, or runs project code.
import { lstat, mkdir, mkdtemp, realpath, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";

import { readRegularBytes } from "../../engine/src/build/build-paths.js";
import { checkArtwork } from "../../engine/src/build/c-art.js";
import { readCGameSettings } from "../../engine/src/build/c-game-settings.js";
import { cSourcePaths, C_SOURCE_LIMITS, sourcesDigest } from "../../engine/src/build/c-sources.js";
import { sha256Hex } from "../../engine/src/shared/bytes.js";

const inputs = ["gbdk.json", "src", "assets", "art", "play-routes.json"];
const index = "src/baked/index.json";

async function directory(folder) {
  if (!(await lstat(folder)).isDirectory()) throw new Error("Choose an ordinary folder: " + folder);
  return realpath(folder);
}

async function snapshot(root) {
  const entries = await cSourcePaths(root, inputs);
  const files = new Map();
  let remaining = C_SOURCE_LIMITS.totalBytes;
  for (const { name, relative } of entries) {
    const limit = Math.min(C_SOURCE_LIMITS.fileBytes, remaining);
    const bytes = await readRegularBytes(path.join(root, relative), limit, name, { singleLink: true });
    remaining -= bytes.length;
    files.set(name, bytes);
  }
  return files;
}

function inventory(files) {
  return Array.from(files, ([name, data]) => ({ path: name, sha256: sha256Hex(data) }));
}

async function publish(folder, files, records, settings) {
  // The descriptor makes a game discoverable. Write it after all other sources.
  for (const [name, bytes] of files) {
    if (name === "gbdk.json") continue;
    const file = path.join(folder, name);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, bytes, { flag: "wx" });
  }
  await checkArtwork(folder, records, settings);
  await writeFile(path.join(folder, "gbdk.json"), files.get("gbdk.json"), { flag: "wx" });
}

export async function copyV2Game(source, parent) {
  const root = await directory(source);
  const destination = parent ? await directory(parent) : path.dirname(root);
  if (destination === root || destination.startsWith(root + path.sep)) {
    throw new Error("Choose a destination outside the original game.");
  }

  const files = await snapshot(root);
  const bytes = files.get("gbdk.json");
  if (!bytes || readCGameSettings(bytes, 2).runtimeVersion !== 2) {
    throw new Error("Select a HermRetro V2 source game containing gbdk.json.");
  }
  if (![...files.keys()].some((name) => /^src\/.*\.c$/u.test(name))) {
    throw new Error("Restore the original C sources before making a copy.");
  }
  const original = sourcesDigest(inventory(files));
  const descriptor = JSON.parse(bytes.toString("utf8"));
  descriptor.hermretro = 3;
  if (files.has(index)) descriptor.converterVersion = 2;
  else delete descriptor.converterVersion;
  const updated = Buffer.from(JSON.stringify(descriptor, null, 2) + "\n");
  const settings = readCGameSettings(updated, 3);
  files.set("gbdk.json", updated);
  const records = inventory(files);

  // A fresh directory can never replace an existing game or another concurrent copy.
  const folder = await mkdtemp(path.join(destination, "hermretro-v3-"));
  try {
    if (sourcesDigest(inventory(await snapshot(root))) !== original) {
      throw new Error("The original game changed during migration. Try again after saving.");
    }
    await publish(folder, files, records, settings);
    const digest = sourcesDigest(records);
    if (sourcesDigest(inventory(await snapshot(folder))) !== digest) {
      throw new Error("The copy could not be verified.");
    }
    return { folder, files: files.size, original, digest, converter: settings.converterVersion ?? "native" };
  } catch (error) {
    await rm(folder, { recursive: true, force: true });
    throw error;
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  try {
    if (process.argv.length < 3 || process.argv.length > 4) {
      throw new Error(
        "Usage: node --import ./tests/engine/register.mjs tools/engine/migrate_v3.mjs V2_GAME [OUTPUT_PARENT]",
      );
    }
    console.log(JSON.stringify(await copyV2Game(process.argv[2], process.argv[3])));
  } catch (error) {
    console.error("Migration failed. " + error.message);
    process.exitCode = 1;
  }
}
