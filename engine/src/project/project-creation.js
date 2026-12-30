import path from "node:path";
import { GameStudioProjectError } from "./project-error.js";
import { realpathSync, statSync } from "node:fs";
import { lstat, realpath, readdir, open, rmdir, unlink, mkdir, readFile } from "node:fs/promises";
import { sameFile } from "../shared/files.js";
import { modretro } from "../shared/offered.js";
import { inventoryProject } from "./project.js";
const EXCLUDED_TEMPLATE_DIRECTORIES = new Set([".git", ".local", "artifacts", "build", "dist", "node_modules"]);
export function isWithin(root, candidate) {
  const relative = path.relative(root, candidate);
  return relative === "" || (!relative.startsWith(`..${path.sep}`) && relative !== ".." && !path.isAbsolute(relative));
}
export function assertWithin(root, candidate) {
  if (!isWithin(root, candidate)) {
    throw new GameStudioProjectError(
      "PATH_OUTSIDE_PROJECT",
      `The project path must remain inside the authorized workspace: ${candidate}`,
      candidate,
    );
  }
}
export function nonEmptyPath(value, label) {
  if (typeof value !== "string" || value.trim().length === 0 || value.includes("\0")) {
    throw new GameStudioProjectError("INVALID_INPUT", `${label} must be a non-empty path`);
  }
  return value.trim();
}
export function canonicalDirectory(value, label) {
  const requested = path.resolve(nonEmptyPath(value, label));
  try {
    const canonical = realpathSync(requested);
    if (!statSync(canonical).isDirectory()) {
      throw new Error("not a directory");
    }
    return canonical;
  } catch (error) {
    throw new GameStudioProjectError(
      "PROJECT_NOT_FOUND",
      `${label} must identify an existing directory: ${requested}`,
      requested,
    );
  }
}
export function isMissing(error) {
  return typeof error === "object" && error !== null && "code" in error && error.code === "ENOENT";
}
function isExcludedTemplateEntry(name, directory) {
  if (directory) return EXCLUDED_TEMPLATE_DIRECTORIES.has(name);
  return (
    /\.(?:gb|gbc|tmp|temp|swp)$/iu.test(name) || name === ".DS_Store" || name.startsWith(".~") || name.endsWith("~")
  );
}
export async function rememberCreatedDirectory(destination, entries) {
  const identity = await lstat(destination);
  if (
    !identity.isDirectory() ||
    (await realpath(destination)) !== destination ||
    (await readdir(destination)).length !== 0
  ) {
    throw new GameStudioProjectError(
      "PROJECT_BUSY",
      "The new project directory changed before copying began; existing entries were preserved.",
      destination,
    );
  }
  entries.push({ path: destination, identity });
}
async function assertCreatedParents(entries, destination) {
  for (const entry of entries) {
    if (!entry.identity.isDirectory() || !isWithin(entry.path, destination)) continue;
    const current = await lstat(entry.path);
    if (!current.isDirectory() || !sameFile(current, entry.identity) || (await realpath(entry.path)) !== entry.path) {
      throw new GameStudioProjectError(
        "UNSAFE_SYMLINK",
        "A project creation directory changed during the operation.",
        entry.path,
      );
    }
  }
}
export async function writeCreatedFile(destination, bytes, entries) {
  await assertCreatedParents(entries, destination);
  // Exclusive creation never truncates a file introduced by another caller.
  const handle = await open(destination, "wx");
  try {
    const entry = { path: destination, identity: await handle.stat() };
    entries.push(entry);
    try {
      await handle.writeFile(bytes);
    } finally {
      entry.identity = await handle.stat();
    }
  } finally {
    await handle.close();
  }
}
/** Remove only entries this call created; leave concurrent additions or edits intact. */
export async function cleanupCreatedEntries(entries) {
  const errors = [];
  for (const entry of [...entries].reverse()) {
    try {
      await assertCreatedParents(entries, entry.path);
      const current = await lstat(entry.path);
      if (
        !sameFile(current, entry.identity) ||
        current.isSymbolicLink() ||
        (entry.identity.isFile() &&
          (current.size !== entry.identity.size || current.mtimeMs !== entry.identity.mtimeMs))
      ) {
        throw new Error("A created entry changed; it was preserved instead of removed.");
      }
      if (entry.identity.isDirectory()) await rmdir(entry.path);
      else await unlink(entry.path);
    } catch (error) {
      if (!isMissing(error)) errors.push(error);
    }
  }
  return errors;
}
export async function assertCompleteCreation(entries) {
  for (const entry of entries) {
    await assertCreatedParents(entries, entry.path);
    const current = await lstat(entry.path);
    if (
      !sameFile(current, entry.identity) ||
      current.isSymbolicLink() ||
      (entry.identity.isFile() && (current.size !== entry.identity.size || current.mtimeMs !== entry.identity.mtimeMs))
    ) {
      throw new GameStudioProjectError(
        "PROJECT_BUSY",
        "A newly created project entry changed during copying.",
        entry.path,
      );
    }
    if (entry.identity.isDirectory()) {
      const expected = entries
        .filter((child) => path.dirname(child.path) === entry.path)
        .map((child) => path.basename(child.path))
        .sort();
      const actual = (await readdir(entry.path)).sort();
      if (expected.length !== actual.length || expected.some((name, index) => name !== actual[index])) {
        throw new GameStudioProjectError(
          "PROJECT_BUSY",
          "Another writer added or removed project entries during creation.",
          entry.path,
        );
      }
    }
  }
}
export async function copyTrustedTemplate(source, destination, descriptorPath, createdEntries, overrides = new Map()) {
  const entries = await readdir(source, { withFileTypes: true });
  entries.sort((left, right) => left.name.localeCompare(right.name));
  for (const entry of entries) {
    if (isExcludedTemplateEntry(entry.name, entry.isDirectory())) continue;
    const sourcePath = path.join(source, entry.name);
    const replacement = overrides.get(sourcePath);
    const destinationPath = path.join(destination, replacement?.name ?? entry.name);
    const details = await lstat(sourcePath);
    if (details.isSymbolicLink()) {
      throw new GameStudioProjectError(
        "UNSAFE_SYMLINK",
        `The starter template must not contain symbolic links: ${sourcePath}`,
        sourcePath,
      );
    }
    if (details.isDirectory()) {
      await assertCreatedParents(createdEntries, destinationPath);
      await mkdir(destinationPath);
      await rememberCreatedDirectory(destinationPath, createdEntries);
      await copyTrustedTemplate(sourcePath, destinationPath, descriptorPath, createdEntries, overrides);
    } else if (details.isFile()) {
      // Publish the customized descriptor last, after all editable files exist.
      if (sourcePath !== descriptorPath) {
        await writeCreatedFile(destinationPath, replacement?.bytes ?? (await readFile(sourcePath)), createdEntries);
      }
    } else {
      throw new GameStudioProjectError(
        "INVALID_PROJECT",
        `The starter template contains an unsupported filesystem entry: ${sourcePath}`,
        sourcePath,
      );
    }
  }
}
// Chromatic's starter and blank games share a room, directional player and movement defaults.
// Overlay the garden before applying the requested scene type and color mode.
export const GARDEN_TEMPLATE = "garden";
const GARDEN_FILES = [
  ["README.md"],
  ["project/engine_field_values.gbsres"],
  ["project/scenes/start/scene.gbsres"],
  ["assets/backgrounds/blank.png", "garden.png"],
  ["assets/backgrounds/blank.png.gbsres", "garden.png.gbsres"],
  ["assets/sprites/marker.png", "sprout.png"],
  ["assets/sprites/marker.png.gbsres", "sprout.png.gbsres"],
];
async function starterOverrides(template, blank) {
  const overrides = new Map();
  if (modretro()) await addGarden(template, overrides);
  if (blank) await configureBlank(template, blank, overrides);
  return overrides;
}
async function addGarden(template, overrides) {
  for (const [relative, name = path.basename(relative)] of GARDEN_FILES) {
    const source = path.join(template, "..", GARDEN_TEMPLATE, path.dirname(relative), name);
    if ((await realpath(source)) !== source || !(await lstat(source)).isFile()) {
      throw new GameStudioProjectError("INVALID_PROJECT", "The starter must contain only regular files.", source);
    }
    overrides.set(path.join(template, relative), { name, bytes: await readFile(source) });
  }
}
async function configureBlank(template, configuration, overrides) {
  const inventory = await inventoryProject(template);
  const base = inventory.scenes[0];
  const replacement = base && overrides.get(path.join(template, base.resourcePath));
  const scene = replacement ? { ...base, ...JSON.parse(replacement.bytes.toString("utf8")) } : base;
  if (
    inventory.format !== "distributed" ||
    inventory.scenes.length !== 1 ||
    !scene ||
    inventory.settings.startSceneId !== scene.id ||
    scene.actors.length ||
    scene.triggers.length ||
    Object.entries(scene).some(
      ([key, value]) =>
        /^(?:script|[A-Za-z][A-Za-z0-9]*Script)$/.test(key) && (!Array.isArray(value) || value.length > 0),
    )
  ) {
    throw new GameStudioProjectError(
      "INVALID_BLANK_TEMPLATE",
      "The blank starter must contain one start scene with no actors, triggers or event scripts.",
    );
  }
  const playerSprites = inventory.settings.defaultPlayerSprites;
  const playerId =
    playerSprites && typeof playerSprites === "object" && !Array.isArray(playerSprites)
      ? playerSprites[configuration.gameType]
      : undefined;
  const hasAsset = (id, type) =>
    typeof id === "string" &&
    inventory.assets.filter((asset) => asset.id === id && asset.type === type && asset.hasMetadata).length === 1;
  if (
    inventory.diagnostics.some((diagnostic) => diagnostic.severity === "error") ||
    !hasAsset(scene.backgroundId, "background") ||
    !hasAsset(playerId, "sprite") ||
    !hasAsset(inventory.settings.defaultFontId, "font")
  ) {
    throw new GameStudioProjectError(
      "INVALID_BLANK_TEMPLATE",
      "The blank starter must provide valid background, player and font resources for the requested game type.",
    );
  }
  const settingsPath = path.join(template, "project", "settings.gbsres");
  const scenePath = path.join(template, scene.resourcePath);
  const { actors: _actors, triggers: _triggers, resourcePath: _resourcePath, ...sceneData } = scene;
  const json = (value) => ({ bytes: Buffer.from(`${JSON.stringify(value, null, 2)}\n`, "utf8") });
  overrides.set(
    settingsPath,
    json({ ...inventory.settings, defaultSceneTypeId: configuration.gameType, colorMode: configuration.colorMode }),
  );
  overrides.set(scenePath, json({ ...sceneData, type: configuration.gameType }));
}

const EMPTY_GAME = `#pragma bank 255
#include "core.h"

#ifndef HR_STUDIO
void game(void) BANKED {
    fade(4);
    for (;;) frame();
}
#endif
`;

const BARE_COLOR_GAME = `#include <gb/gb.h>
#include <gb/cgb.h>

void main(void) {
    for (;;) vsync();
}
`;

export async function creationTemplate(root, name, { blank, version, foundation }) {
  // Bare projects share the starter files. V3 also includes the color API and coordinate types.
  const folder = version ? (foundation === "bare" ? "v2-bare" : `v${version}`) : name;
  const template = path.join(root, "examples", folder);
  let templateDetails;
  try {
    templateDetails = await lstat(template);
  } catch (error) {
    if (isMissing(error)) {
      throw new GameStudioProjectError(
        "PROJECT_NOT_FOUND",
        `The trusted ${name} template does not exist: ${template}`,
        template,
      );
    }
    throw error;
  }
  if (templateDetails.isSymbolicLink() || !templateDetails.isDirectory() || (await realpath(template)) !== template) {
    throw new GameStudioProjectError(
      "UNSAFE_SYMLINK",
      `The trusted ${name} template must be a real directory: ${template}`,
      template,
    );
  }
  const overrides = name === "starter" ? await starterOverrides(template, blank) : new Map();
  if (foundation === "runtime" && version === 2)
    overrides.set(path.join(template, "src", "main.c"), { bytes: Buffer.from(EMPTY_GAME) });
  if (foundation === "bare" && version === 3)
    overrides.set(path.join(template, "src", "main.c"), { bytes: Buffer.from(BARE_COLOR_GAME) });
  return { template, overrides };
}
