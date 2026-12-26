import path from "node:path";
import { z } from "zod";
import { descriptorsIn } from "../project/project-descriptor.js";
import { GameStudioProjectError } from "../project/project-error.js";
import { nativeImportPath, readNativeImportSnapshot } from "../project/native-import-files.js";
import { writeProjectBytesAtomic } from "../project/project-files.js";
import { withProjectResourceWriteLock } from "../project/project-locks.js";
import { sha256Hex } from "../shared/bytes.js";
import { isObject } from "../shared/values.js";
import { utf16Max } from "../zod-validation.js";

const MAX_RESOURCE_BYTES = 1024 * 1024;
const animSpeed = z.number().int().min(0).max(255);
const moveSpeed = z
  .number()
  .min(1 / 32)
  .max(255 / 32);
const shade = z.number().int().min(0).max(3);
const monoBGP = z.array(shade).length(4);
const monoOBP = z.array(shade).length(3);
const color = z.string().regex(/^[0-9a-f]{6}$/i);
const notes = utf16Max(z.string(), 4096).refine((text) => !text.includes("\0"));
const settings = {
  startMoveSpeed: moveSpeed,
  startAnimSpeed: animSpeed.nullable(),
  showCollisionExtraTiles: z.boolean(),
  showCollisionTileValues: z.boolean(),
  collisionLayerOpacity: z.number().int().min(0).max(100),
  autoTileFlipEnabled: z.boolean(),
  defaultMonoBGP: monoBGP,
  defaultMonoOBP0: monoOBP,
  defaultMonoOBP1: monoOBP,
  customColorsWhite: color,
  customColorsLight: color,
  customColorsDark: color,
  customColorsBlack: color,
  colorCorrection: z.enum(["default", "none"]),
};

// The path and on-disk kind must agree. Leave IDs, references, scripts and file names to their dedicated tools.
function editableFields(resourcePath, kind) {
  if (resourcePath.endsWith(".gbsproj") && kind === "project")
    return { author: utf16Max(z.string(), 200).regex(/^[^\x00-\x1f]*$/), notes };
  if (resourcePath === "project/settings.gbsres" && kind === "settings") return settings;
  if (resourcePath.startsWith("project/scenes/")) {
    if (kind === "scene" && resourcePath.endsWith("/scene.gbsres"))
      return {
        notes,
        autoFadeSpeed: z.number().int().min(1).max(6).nullable(),
        monoBGP,
        monoOBP0: monoOBP,
        monoOBP1: monoOBP,
      };
    if (kind === "actor" && resourcePath.includes("/actors/")) return { notes, animSpeed, moveSpeed };
    if (kind === "trigger" && resourcePath.includes("/triggers/")) return { notes };
  }
  if (resourcePath.startsWith("assets/sprites/") && kind === "sprite") return { animSpeed };
  return {};
}

function invalidPath(resourcePath) {
  return new GameStudioProjectError(
    "INVALID_RESOURCE_PATH",
    "Choose the selected .gbsproj or an existing .gbsres under project/ or assets/ without links or nested projects.",
    resourcePath,
  );
}

async function nativePath({ projectRoot, projectPath }, resourcePath) {
  const parts = resourcePath.split("/");
  const descriptor = resourcePath === path.basename(projectPath);
  if (
    resourcePath.includes("\\") ||
    parts.some((part) => !part || part.startsWith(".")) ||
    (!descriptor && (!["project", "assets"].includes(parts[0]) || !resourcePath.endsWith(".gbsres")))
  )
    throw invalidPath(resourcePath);
  const target = await nativeImportPath(projectRoot, resourcePath, true);
  let directory = projectRoot;
  for (const part of parts.slice(0, -1)) {
    directory = path.join(directory, part);
    if ((await descriptorsIn(directory)).length) throw invalidPath(resourcePath);
  }
  return target;
}

function parseResource(bytes, resourcePath) {
  let json;
  try {
    json = JSON.parse(new TextDecoder("utf-8", { fatal: true }).decode(bytes));
  } catch {
    throw new GameStudioProjectError("INVALID_RESOURCE", "Expected a native UTF-8 JSON resource.", resourcePath);
  }
  if (!isObject(json))
    throw new GameStudioProjectError("INVALID_RESOURCE", "Expected a native resource object.", resourcePath);
  return json;
}

function stale(resourcePath) {
  return new GameStudioProjectError(
    "STALE_RESOURCE",
    "The resource changed. Inspect it again before applying changes.",
    resourcePath,
  );
}

export async function projectResource(project, access, { resourcePath, changes, expectedRevision }) {
  const { projectRoot } = project;
  const target = await nativePath(project, resourcePath);
  async function inspectOrEdit() {
    const snapshot = await readNativeImportSnapshot(projectRoot, resourcePath, MAX_RESOURCE_BYTES);
    const revision = snapshot.identity.sha256;
    const json = parseResource(snapshot.bytes, resourcePath);
    const fields = editableFields(resourcePath, json._resourceType);
    const editable = Object.keys(fields);
    if (expectedRevision !== undefined && revision !== expectedRevision) throw stale(resourcePath);
    if (changes === undefined) return { resourcePath, revision, resource: json, editable };
    if (expectedRevision === undefined || !Object.keys(changes).length)
      throw new GameStudioProjectError(
        "INVALID_INPUT",
        "Provide the resource's expectedRevision and nonempty changes.",
      );
    const parsed = z.object(fields).partial().strict().safeParse(changes);
    if (!parsed.success) throw new GameStudioProjectError("INVALID_INPUT", parsed.error.message, resourcePath);
    const resource = { ...json, ...parsed.data };
    const bytes = Buffer.from(`${JSON.stringify(resource, null, 2)}\n`);
    if (bytes.length > MAX_RESOURCE_BYTES)
      throw new GameStudioProjectError("RESOURCE_TOO_LARGE", "The updated resource would exceed 1 MiB.", resourcePath);
    const current = await readNativeImportSnapshot(projectRoot, resourcePath, MAX_RESOURCE_BYTES);
    if (current.identity.sha256 !== revision) throw stale(resourcePath);
    await writeProjectBytesAtomic(projectRoot, target, bytes);
    await access.noteCommittedPaths([target]);
    return { resourcePath, revision: sha256Hex(bytes), resource, editable };
  }
  return changes === undefined ? inspectOrEdit() : withProjectResourceWriteLock(projectRoot, target, inspectOrEdit);
}
