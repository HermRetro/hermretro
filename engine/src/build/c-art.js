import { readFile } from "node:fs/promises";
import path from "node:path";
import { GameStudioProjectError } from "../project/project-error.js";
import { isObject } from "../shared/values.js";
import { readRegularBytes } from "./build-paths.js";
import { C_SOURCE_LIMITS } from "./c-sources.js";

const INDEX = "src/baked/index.json";
const ART = "assets/art/";
const BAKED = "src/baked/";
const PREVIEW = "assets/preview.png";

// A conversion can replace a check without changing a single byte of the ROM.
export async function currentCheck(root, name) {
  try {
    const bytes = await readRegularBytes(path.join(root, INDEX), C_SOURCE_LIMITS.fileBytes, INDEX, {
      singleLink: true,
    });
    const checks = JSON.parse(bytes.toString("utf8"))?.checks;
    if (isObject(checks) && Object.hasOwn(checks, name)) return checks[name];
  } catch (cause) {
    throw new Error("Cannot read the latest game checks. Convert and build again.", { cause });
  }
}

function stale(file) {
  throw new GameStudioProjectError(
    "STALE_ARTWORK",
    file +
      " changed. Run chromatic_project_script on assets/art/make.py before building. Keep hand edits outside src/baked/.",
    file,
  );
}

// Compare the exact staged bytes. No project script runs implicitly at build time.
// Removing the generator and its outputs together leaves an ordinary hand-written game.
export async function checkArtwork(staging, files) {
  const hashes = new Map(files.map((file) => [file.path, file.sha256]));
  if (!hashes.has(INDEX)) {
    if (hashes.has(ART + "make.py") || files.some((file) => file.path.startsWith(BAKED))) stale(INDEX);
    return;
  }
  let index;
  try {
    index = JSON.parse(await readFile(path.join(staging, INDEX), "utf8"));
  } catch {
    stale(INDEX);
  }
  if (!isObject(index) || !isObject(index.inputs) || !isObject(index.outputs)) stale(INDEX);
  const expected = new Map();
  for (const [name, hash] of Object.entries(index.inputs)) {
    if (!name.startsWith(ART)) stale(INDEX);
    expected.set(name, hash);
  }
  for (const [name, hash] of Object.entries(index.outputs)) {
    if (!/^(?:art|music)(?:_\w+)?\.[ch]$/.test(name)) stale(INDEX);
    expected.set(BAKED + name, hash);
  }
  if (typeof index.preview !== "string") stale(INDEX);
  expected.set(PREVIEW, index.preview);
  for (const [name, hash] of expected) {
    if (typeof hash !== "string" || hashes.get(name) !== hash) stale(name);
  }
  for (const name of hashes.keys()) {
    if (name !== INDEX && (name.startsWith(ART) || name.startsWith(BAKED)) && !expected.has(name)) stale(name);
  }
  // Optional hints stay local to this build. Earlier games have no pose index.
  return { spritePoses: isObject(index.spritePoses) ? index.spritePoses : undefined, checks: index.checks };
}
