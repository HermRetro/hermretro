import path from "node:path";
import { gameCheckLimit } from "../emulator/emulator-limits.js";
import { lastConversion } from "./c-conversion.js";
import { cSourcePaths, C_SOURCE_LIMITS } from "../build/c-sources.js";
import { readRegularBytes } from "../build/build-paths.js";
import { readCGameSettings, settingsForTarget } from "../build/c-game-settings.js";
import { authoringWarnings, authoringScripts } from "../events/event-catalog.js";
import { spritePaletteWarnings } from "../graphics/sprite-analysis.js";
import { playerBoundsWarnings } from "../graphics/player-bounds.js";
import { compiledFont } from "../events/text-overflow.js";
import { utf16Prefix } from "../shared/values.js";

export async function projectWarnings(inventory) {
  const shared = await authoringScripts(inventory);
  const authored = authoringWarnings(inventory, {
    ...shared,
    font: await compiledFont(inventory).catch(() => undefined),
  });
  return [
    ...authored.warnings,
    ...(await spritePaletteWarnings(inventory, shared)),
    ...(await playerBoundsWarnings(inventory, authored.untouchedPlayerScenes)),
    ...authored.textOverflows,
  ];
}

const limit = 12;
const label = (value) => utf16Prefix(String(value ?? ""), 60);
const named = ({ id, name }) => ({ id, name: label(name) });

export async function projectSummary(access) {
  await access.strongRefresh();
  const snapshot = await access.snapshot();
  const { projectRoot, projectPath, inventory, counts, revision, revisionAlgorithm, settings } = snapshot;
  const scenes = inventory.scenes.slice(0, limit).map((scene) => ({
    ...named(scene),
    type: scene.type,
    actors: scene.actors.length,
    triggers: scene.triggers.length,
    ...(scene.playerSpriteSheetId && { playerSpriteSheetId: scene.playerSpriteSheetId }),
  }));
  const variables = Array.from(snapshot.variablesById.values()).slice(0, limit).map(named);
  const diagnostics = [...snapshot.diagnostics, ...(await projectWarnings(inventory))];
  return {
    projectRoot,
    projectPath,
    revision,
    revisionAlgorithm,
    format: inventory.format,
    name: label(inventory.name),
    counts,
    startSceneId: settings.startSceneId,
    scenes,
    variables,
    diagnostics: diagnostics.slice(0, 6).map(({ severity, code, message, suggestedAction }) => ({
      severity,
      code,
      message: utf16Prefix(message, 300),
      ...(suggestedAction && { suggestedAction: utf16Prefix(suggestedAction, 240) }),
    })),
    diagnosticCount: diagnostics.length,
    truncated: {
      scenes: inventory.scenes.length > limit,
      variables: snapshot.variablesById.size > limit,
      diagnostics: diagnostics.length > 6,
    },
  };
}

// Names help a returning author locate their tests. Only a build can
// validate the inputs and establish which ones passed.
async function routeNames(root, runtimeVersion) {
  const file = "play-routes.json";
  try {
    const bytes = await readRegularBytes(path.join(root, file), 32768, file, { singleLink: true });
    const data = JSON.parse(bytes.toString("utf8"));
    if (!data || typeof data !== "object" || Array.isArray(data)) return;
    const keys = Object.keys(data);
    if (
      keys.length &&
      keys.length <= gameCheckLimit(runtimeVersion) &&
      keys.every((name) => /^[A-Za-z][A-Za-z0-9_-]{0,31}$/.test(name))
    )
      return keys;
  } catch {
    // A missing, malformed or oversized route file does not hide the C sources.
  }
}

export async function cSummary({ projectRoot, projectPath }, runtimeVersion) {
  const settings = readCGameSettings(
    await readRegularBytes(projectPath, C_SOURCE_LIMITS.fileBytes, "gbdk.json"),
    runtimeVersion,
  );
  const files = await cSourcePaths(projectRoot, ["src", "assets"]);
  const sources = files.filter((file) => file.name.startsWith("src/"));
  const converted = settings.runtimeVersion
    ? await lastConversion(projectRoot, sources, settings.runtimeVersion)
    : undefined;
  const routes = settings.runtimeVersion ? await routeNames(projectRoot, settings.runtimeVersion) : undefined;
  const editable = new Set((converted?.editableUnits ?? []).map((name) => "src/baked/" + name));
  const shown = converted
    ? sources.filter((file) => !file.name.startsWith("src/baked/") || editable.has(file.name))
    : sources;
  return {
    projectRoot,
    projectPath,
    format: "c",
    settings: settingsForTarget(settings, converted?.target, converted?.sgb),
    counts: { sources: sources.length, assets: files.length - sources.length },
    ...(converted && {
      lastConversion: converted,
      bakedFiles: Math.max(0, sources.length - shown.length - (converted.editableUnitsOmitted ?? 0)),
    }),
    ...(routes && { routeNames: routes }),
    sources: shown.slice(0, limit).map((file) => utf16Prefix(file.name, 160)),
    truncated: { sources: shown.length > limit },
  };
}
