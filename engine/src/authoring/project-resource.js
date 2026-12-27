import path from "node:path";
import { z } from "zod";
import { descriptorsIn } from "../project/project-descriptor.js";
import { GameStudioProjectError } from "../project/project-error.js";
import { nativeImportPath, readNativeImportSnapshot } from "../project/native-import-files.js";
import { writeProjectBytesAtomic } from "../project/project-files.js";
import { withProjectResourceWriteLock } from "../project/project-locks.js";
import { sha256Hex } from "../shared/bytes.js";
import { modretro } from "../shared/offered.js";
import { isObject } from "../shared/values.js";
import { utf16Max } from "../zod-validation.js";
import { applyScriptEdit } from "./game-scripts.js";
import { applyPreparedProjectTransaction } from "./scene-batch.js";
import {
  listSharedResources,
  newSharedResource,
  sharedFolder,
  sharedKind,
  sharedReferences,
} from "./shared-resources.js";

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

// A prefab's instances can override arguments by event ID. Never replace the entire
// script (or a branch) just to change one argument in its shared definition.
const identifier = utf16Max(z.string().trim().min(1), 256);
const branchPath = z
  .array(z.object({ eventId: identifier, branch: identifier }).strict())
  .max(64)
  .optional();
const placement = {
  index: z.number().int().min(0).max(10_000).optional(),
  beforeEventId: identifier.optional(),
  afterEventId: identifier.optional(),
};
const argumentPatch = z
  .object({ args: z.custom((value) => isObject(value) && Object.keys(value).length > 0) })
  .strict();
const eventEdit = z.discriminatedUnion("action", [
  z.object({ action: z.literal("insert"), branchPath, event: z.custom(isObject), ...placement }).strict(),
  z.object({ action: z.literal("update"), branchPath, eventId: identifier, patch: argumentPatch }).strict(),
  z.object({ action: z.literal("move"), branchPath, eventId: identifier, ...placement }).strict(),
  z.object({ action: z.literal("delete"), branchPath, eventId: identifier }).strict(),
]);

function sharedFields(resourcePath, resource) {
  if (!identifier.safeParse(resource.id).success || !Array.isArray(resource.script)) return {};
  const kind = resource._resourceType;
  if (kind !== sharedKind(resourcePath)) return {};
  if (kind === "script" || kind === "customEvent") return { description: notes, script: eventEdit };
  if (kind === "actorPrefab") {
    const fields = { notes, animSpeed, moveSpeed, script: eventEdit };
    for (const key of ["startScript", "updateScript", "hit1Script", "hit2Script", "hit3Script"]) {
      if (Array.isArray(resource[key])) fields[key] = eventEdit;
    }
    return fields;
  }
  if (kind === "triggerPrefab") {
    return { notes, script: eventEdit, ...(Array.isArray(resource.leaveScript) && { leaveScript: eventEdit }) };
  }
  return {};
}

// The path and on-disk kind must agree. Scene instances have dedicated script tools.
function editableFields(resourcePath, resource) {
  const kind = resource._resourceType;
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
    const prefab = modretro() ? { prefabId: z.union([identifier, z.literal("")]) } : {};
    if (kind === "actor" && resourcePath.includes("/actors/")) return { notes, animSpeed, moveSpeed, ...prefab };
    if (kind === "trigger" && resourcePath.includes("/triggers/")) return { notes, ...prefab };
  }
  if (resourcePath.startsWith("assets/sprites/") && kind === "sprite") return { animSpeed };
  return modretro() ? sharedFields(resourcePath, resource) : {};
}

async function applyChanges(resourcePath, resource, fields, changes, access) {
  const parsed = z.object(fields).partial().strict().safeParse(changes);
  if (!parsed.success) throw new GameStudioProjectError("INVALID_INPUT", parsed.error.message, resourcePath);
  const references = sharedReferences(access);
  let updated = { ...resource };
  for (const [key, value] of Object.entries(parsed.data)) {
    if (key === "prefabId") references.prefab(resource, value);
    if (fields[key] !== eventEdit) {
      updated[key] = value;
      continue;
    }
    const { branchPath, ...operation } = value;
    const target = { scriptKey: key, branchPath };
    const result = applyScriptEdit(
      updated,
      { ...operation, target },
      {
        projectRoot: access.projectRoot,
        sceneExists: (id) => access.scene(id) !== undefined,
      },
    );
    references.script(operation, resource, result.event);
    updated = result.resource;
  }
  for (const target of references.paths) await nativePath(access, target);
  return updated;
}

function invalidPath(resourcePath) {
  return new GameStudioProjectError(
    "INVALID_RESOURCE_PATH",
    "Choose the selected .gbsproj or an existing .gbsres under project/ or assets/ without links or nested projects.",
    resourcePath,
  );
}

async function nativePath({ projectRoot, projectPath }, resourcePath, mustExist = true) {
  const parts = resourcePath.split("/");
  const descriptor = resourcePath === path.basename(projectPath);
  if (
    resourcePath.includes("\\") ||
    parts.some((part) => !part || part.startsWith(".")) ||
    (!descriptor && (!["project", "assets"].includes(parts[0]) || !resourcePath.endsWith(".gbsres")))
  )
    throw invalidPath(resourcePath);
  const target = await nativeImportPath(projectRoot, resourcePath, mustExist);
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

function resourceBytes(resourcePath, resource) {
  const bytes = Buffer.from(`${JSON.stringify(resource, null, 2)}\n`);
  if (bytes.length > MAX_RESOURCE_BYTES)
    throw new GameStudioProjectError("RESOURCE_TOO_LARGE", "The updated resource would exceed 1 MiB.", resourcePath);
  return bytes;
}

async function createResource(project, access, input) {
  if (!modretro()) throw new GameStudioProjectError("INVALID_INPUT", "Shared resource creation requires ModRetro.");
  const { resourcePath, create, changes = {} } = input;
  const { value, dryRun, revision } = await applyPreparedProjectTransaction(
    project.projectPath,
    input,
    async (snapshot) => {
      await nativePath(project, resourcePath, false);
      const draft = newSharedResource(access, snapshot.inventory, resourcePath, create);
      const fields = sharedFields(resourcePath, draft);
      const resource = await applyChanges(resourcePath, draft, fields, changes, access);
      const bytes = resourceBytes(resourcePath, resource);
      return {
        files: [{ relativePath: resourcePath, before: null, after: bytes, createOnly: true }],
        value: { resource, editable: Object.keys(fields), digest: sha256Hex(bytes) },
      };
    },
    access,
  );
  // A preview has no file revision yet. The same project revision guards the subsequent create.
  return {
    resourcePath,
    resource: value.resource,
    editable: value.editable,
    dryRun,
    revision: dryRun ? revision : value.digest,
  };
}

export async function projectResource(project, access, input) {
  const { resourcePath, changes, expectedRevision, dryRun, cursor } = input;
  const folder = sharedFolder(resourcePath);
  if (folder) {
    if (!modretro() || changes || input.create || expectedRevision || dryRun)
      throw new GameStudioProjectError(
        "INVALID_INPUT",
        "List a shared folder in ModRetro with just resourcePath and optional cursor.",
      );
    return listSharedResources(access, folder, cursor, nativePath);
  }
  if (cursor !== undefined) throw new GameStudioProjectError("INVALID_INPUT", "A cursor requires a shared folder.");
  if (input.create) return createResource(project, access, input);
  const { projectRoot } = project;
  const target = await nativePath(project, resourcePath);
  async function inspectOrEdit() {
    if (changes && (Object.hasOwn(changes, "prefabId") || sharedKind(resourcePath))) await access.strongRefresh();
    const snapshot = await readNativeImportSnapshot(projectRoot, resourcePath, MAX_RESOURCE_BYTES);
    const revision = snapshot.identity.sha256;
    const json = parseResource(snapshot.bytes, resourcePath);
    const fields = editableFields(resourcePath, json);
    const editable = Object.keys(fields);
    if (expectedRevision !== undefined && revision !== expectedRevision) throw stale(resourcePath);
    if (changes === undefined) {
      if (dryRun) throw new GameStudioProjectError("INVALID_INPUT", "A dry run requires changes.", resourcePath);
      return { resourcePath, revision, resource: json, editable };
    }
    if (expectedRevision === undefined || !Object.keys(changes).length)
      throw new GameStudioProjectError(
        "INVALID_INPUT",
        "Provide the resource's expectedRevision and nonempty changes.",
      );
    const resource = await applyChanges(resourcePath, json, fields, changes, access);
    const bytes = resourceBytes(resourcePath, resource);
    const current = await readNativeImportSnapshot(projectRoot, resourcePath, MAX_RESOURCE_BYTES);
    if (current.identity.sha256 !== revision) throw stale(resourcePath);
    if (dryRun) return { resourcePath, revision, resource, editable, dryRun: true };
    await writeProjectBytesAtomic(projectRoot, target, bytes);
    await access.noteCommittedPaths([target]);
    return { resourcePath, revision: sha256Hex(bytes), resource, editable };
  }
  return changes === undefined || dryRun
    ? inspectOrEdit()
    : withProjectResourceWriteLock(projectRoot, target, inspectOrEdit);
}
