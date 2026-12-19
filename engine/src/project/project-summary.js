import { cSourcePaths, C_SOURCE_LIMITS } from "../build/c-sources.js";
import { readRegularBytes } from "../build/build-paths.js";
import { readCGameSettings } from "../build/c-game-settings.js";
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

export async function cSummary({ projectRoot, projectPath }) {
  const settings = readCGameSettings(await readRegularBytes(projectPath, C_SOURCE_LIMITS.fileBytes, "gbdk.json"));
  const files = await cSourcePaths(projectRoot, ["src", "assets"]);
  const sources = files.filter((file) => file.name.startsWith("src/"));
  return {
    projectRoot,
    projectPath,
    format: "c",
    settings,
    counts: { sources: sources.length, assets: files.length - sources.length },
    sources: sources.slice(0, limit).map((file) => utf16Prefix(file.name, 160)),
    truncated: { sources: sources.length > limit },
  };
}
