import { GameStudioProjectError } from "../project/project-error.js";
import {
  decodeSemanticCursor,
  encodeSemanticCursor,
  isSemanticCursorCurrent,
  PROJECT_RESPONSE_LIMITS,
} from "../project/project-access.js";
import { stableResourceId } from "../project/project-files.js";
import { isObject } from "../shared/values.js";
import { resolveNativeAssetIdentity, takenResourceSymbols, uniqueResourceSymbol } from "./resource-rules.js";
import { collectScriptEvents } from "./scene-batch-common.js";

const sharedFolders = [
  ["project/scripts/", "script"],
  ["project/prefabs/actors/", "actorPrefab"],
  ["project/prefabs/triggers/", "triggerPrefab"],
];
const legacyFolders = [
  ["project/customEvents/", "customEvent"],
  ["project/actorPrefabs/", "actorPrefab"],
  ["project/triggerPrefabs/", "triggerPrefab"],
];

export function sharedKind(resourcePath, existing = true) {
  const matches = ([folder]) => resourcePath.startsWith(folder);
  return sharedFolders.find(matches)?.[1] ?? (existing ? legacyFolders.find(matches)?.[1] : undefined);
}

export function sharedFolder(resourcePath) {
  return [...sharedFolders, ...legacyFolders].find(
    ([folder]) => resourcePath === folder || `${resourcePath}/` === folder,
  )?.[0];
}

// The ordinary inventory has no prefab collection. Offer only the identity needed for a focused follow-up read.
export async function listSharedResources(access, folder, cursor, nativePath) {
  const query = `shared:${folder}`;
  let offset = 0;
  if (cursor !== undefined) {
    const page = decodeSemanticCursor(cursor);
    if (!page) throw new GameStudioProjectError("INVALID_CURSOR", "Invalid shared resource cursor.");
    if (!isSemanticCursorCurrent(page, access, query))
      throw new GameStudioProjectError("STALE_CURSOR", "The project or folder changed. List this folder again.");
    offset = page.offset;
  }
  const kind = sharedKind(folder);
  const paths = [];
  for (const { resourcePath, resource } of access.authoredResources()) {
    if (
      resourcePath.startsWith(folder) &&
      resource._resourceType === kind &&
      Array.isArray(resource.script) &&
      typeof resource.id === "string" &&
      resource.id.length > 0 &&
      resource.id.length <= 256
    )
      paths.push(resourcePath);
  }
  paths.sort();
  if (offset > paths.length) throw new GameStudioProjectError("STALE_CURSOR", "List this folder again.");
  const resources = [];
  let remaining = PROJECT_RESPONSE_LIMITS.inventoryBytes - 2048;
  for (; offset < paths.length && resources.length < PROJECT_RESPONSE_LIMITS.defaultSemanticPageSize; offset++) {
    const resourcePath = paths[offset];
    try {
      await nativePath(access, resourcePath);
    } catch (error) {
      if (
        error instanceof GameStudioProjectError &&
        ["INVALID_RESOURCE_PATH", "RESOURCE_PATH_ALIAS"].includes(error.code)
      )
        continue;
      throw error;
    }
    const { id, name } = access.authoredFile(resourcePath).json;
    const row = { id, name: typeof name === "string" ? name.slice(0, 200) : "", type: kind, resourcePath };
    remaining -= Buffer.byteLength(JSON.stringify(row)) + 1;
    if (remaining < 0) break;
    resources.push(row);
  }
  const { revision, revisionAlgorithm, selectionGeneration, semanticGeneration } = access;
  const nextCursor =
    offset < paths.length
      ? encodeSemanticCursor({ revision, revisionAlgorithm, selectionGeneration, semanticGeneration, query, offset })
      : undefined;
  return { revision, resources, nextCursor };
}

function requireSprite(access, id) {
  if (!id || resolveNativeAssetIdentity(access, id)?.type !== "sprite") {
    throw new GameStudioProjectError("SPRITE_NOT_FOUND", "Choose a registered spriteSheetId for the actor prefab.");
  }
}

// Generate native identities and fields here. Callers only choose a label, any parameters and a sprite.
export function newSharedResource(access, inventory, resourcePath, create) {
  const kind = sharedKind(resourcePath, false);
  if (!kind || !resourcePath.endsWith(".gbsres")) {
    throw new GameStudioProjectError(
      "INVALID_RESOURCE_PATH",
      "Create a .gbsres under project/scripts/, project/prefabs/actors/ or project/prefabs/triggers/.",
      resourcePath,
    );
  }
  if (access.authoredFile(resourcePath))
    throw new GameStudioProjectError("RESOURCE_EXISTS", "Choose an unused resource path.", resourcePath);
  const { name, spriteSheetId, actorParameters, variableParameters } = create;
  if (/[\\\x00-\x1f]/.test(name) || name.split("/").some((part) => !part.trim() || part.trim().startsWith("."))) {
    throw new GameStudioProjectError("INVALID_INPUT", "Use a display name with optional folder names separated by /.");
  }
  if (kind !== "actorPrefab" && spriteSheetId !== undefined)
    throw new GameStudioProjectError("INVALID_INPUT", "Only an actor prefab takes a spriteSheetId.");
  if (kind !== "script" && (actorParameters !== undefined || variableParameters !== undefined))
    throw new GameStudioProjectError("INVALID_INPUT", "Only a custom script takes parameters.");
  const id = stableResourceId(kind, resourcePath);
  const taken = takenResourceSymbols(inventory);
  for (const { resource } of access.authoredResources()) {
    if (resource.id === id) throw new GameStudioProjectError("DUPLICATE_RESOURCE_ID", `Resource ${id} already exists.`);
    if (resource.symbol) taken.add(resource.symbol);
  }
  const base = { _resourceType: kind, id, name, script: [] };
  if (kind === "script") {
    const actors = {};
    const variables = {};
    for (const [index, label] of (actorParameters ?? []).entries()) {
      actors[index] = { id: String(index), name: label };
    }
    for (const [index, parameter] of (variableParameters ?? []).entries()) {
      const key = `V${index}`;
      variables[key] = { id: key, ...parameter };
    }
    return { ...base, symbol: uniqueResourceSymbol("script", name, taken), description: "", actors, variables };
  }
  if (kind === "triggerPrefab") return { ...base, leaveScript: [] };
  requireSprite(access, spriteSheetId);
  return {
    ...base,
    frame: 0,
    animate: false,
    spriteSheetId,
    paletteId: "",
    moveSpeed: 1,
    animSpeed: 15,
    persistent: false,
    collisionGroup: "",
    collisionExtraFlags: [],
    startScript: [],
    updateScript: [],
    hit1Script: [],
    hit2Script: [],
    hit3Script: [],
  };
}

// An ID that appears twice is unsafe even if the compiler happens to pick the intended resource today.
export function sharedReferences(access) {
  const paths = new Set();
  let candidates;
  function resolve(id, kind) {
    if (!candidates) {
      candidates = new Map();
      for (const entry of access.authoredResources()) {
        const key = entry.resource.id;
        if (key) candidates.set(key, candidates.has(key) ? null : entry);
      }
    }
    const target = candidates.get(id);
    if (target === null) throw new GameStudioProjectError("DUPLICATE_RESOURCE_ID", `Resource ${id} is ambiguous.`);
    const rawKind = target?.resource._resourceType;
    const canonical = rawKind === "customEvent" ? "script" : rawKind;
    if (canonical !== kind || sharedKind(target.resourcePath) !== rawKind || !Array.isArray(target.resource.script))
      throw new GameStudioProjectError("INVALID_REFERENCE", `Choose an existing ${kind} ID.`);
    paths.add(target.resourcePath);
    return target.resource;
  }
  return {
    paths,
    prefab(instance, prefabId) {
      const overrides = instance.prefabScriptOverrides;
      if (
        prefabId !== instance.prefabId &&
        overrides !== undefined &&
        (!isObject(overrides) || Object.keys(overrides).length)
      ) {
        throw new GameStudioProjectError(
          "RESOURCE_IN_USE",
          "Changing this prefab would invalidate instance overrides.",
        );
      }
      if (prefabId === "") return;
      const prefab = resolve(prefabId, `${instance._resourceType}Prefab`);
      if (instance._resourceType === "actor") requireSprite(access, prefab.spriteSheetId);
    },
    script(operation, resource, event) {
      if (operation.action === "delete" && ["actorPrefab", "triggerPrefab"].includes(resource._resourceType)) {
        const deleted = new Set();
        collectScriptEvents(event, ({ id }) => deleted.add(id));
        for (const { resource: instance } of access.authoredResources()) {
          if (instance.prefabId !== resource.id) continue;
          if (Object.keys(instance.prefabScriptOverrides ?? {}).some((id) => deleted.has(id)))
            throw new GameStudioProjectError("RESOURCE_IN_USE", "An instance overrides an event in this branch.");
        }
      }
      if (operation.action !== "insert" && operation.action !== "update") return;
      function checkCall({ command, args }) {
        if (command !== "EVENT_CALL_CUSTOM_EVENT") return;
        const script = resolve(args?.customEventId, "script");
        for (const [key, parameters] of [
          ["actor", script.actors],
          ["variable", script.variables],
        ]) {
          for (const [parameter, definition] of Object.entries(isObject(parameters) ? parameters : {})) {
            if (key === "variable" && !isObject(definition)) continue;
            const formal = typeof definition?.id === "string" && definition.id ? definition.id : parameter;
            const field = `$${key}[${formal}]$`;
            const argument = args[field] ?? (key === "variable" ? args.$variable : undefined);
            if (argument == null || argument === "") {
              throw new GameStudioProjectError(
                "INVALID_REFERENCE",
                `Call to ${script.name} requires argument ${field}.`,
              );
            }
          }
        }
      }
      if (operation.action === "insert") collectScriptEvents(event, checkCall);
      else checkCall(event);
    },
  };
}
