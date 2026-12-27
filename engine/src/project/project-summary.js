import path from "node:path";
import { z } from "zod";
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

// Descriptive hints from the last conversion only. No script evaluation and
// no inferred assertions. The build separately checks hashes and plays goals.
const gameName = z.string().regex(/^[a-zA-Z]\w{0,96}$/);
const nameList = z.array(gameName).max(2048);
const artwork = z.object({ scenes: nameList, poses: nameList }).strict();
const outline = z.object({
  rooms: z.array(gameName.nullable()).max(255),
  loop: z.enum(["input", "immediate", "custom"]).optional(),
  restart: z.enum(["button", "manual"]).optional(),
  fields: nameList,
  groups: z.record(gameName, z.number().int().min(1).max(128)),
  rules: z.number().int().min(0).max(65535),
  checks: z.array(gameName).max(4),
  poses: nameList,
  native: z.boolean(),
  detached: z.boolean(),
});
async function lastConversion(root, sources) {
  const index = sources.find(({ name }) => name === "src/baked/index.json");
  if (!index || index.size > 262144) return;
  try {
    const bytes = await readRegularBytes(path.join(root, index.relative), 262144, index.name, { singleLink: true });
    const game = outline.or(artwork).parse(JSON.parse(bytes.toString("utf8")).game);
    const answer = { source: "assets/art/make.py" };
    if (game.rooms) {
      Object.assign(answer, { rules: game.rules, checks: game.checks, rooms: game.rooms.length });
      if (game.loop) answer.loop = game.loop;
      if (game.restart) answer.restart = game.restart;
      for (const key of ["native", "detached"]) if (game[key]) answer[key] = true;
    }
    for (const [key, names] of [
      ["fields", game.fields ?? []],
      ["groups", Object.keys(game.groups ?? {})],
      ["poses", game.poses],
      ["scenes", game.scenes ?? [...new Set(game.rooms.filter(Boolean))]],
    ]) {
      if (!names.length) continue;
      answer[key] = names.slice(0, 16);
      if (names.length > 16) answer[key + "Omitted"] = names.length - 16;
    }
    return answer;
  } catch {
    return;
  }
}

// Names help a returning author locate their tests. Only a build can
// validate the inputs and establish which ones passed.
async function routeNames(root) {
  const file = "play-routes.json";
  try {
    const bytes = await readRegularBytes(path.join(root, file), 32768, file, { singleLink: true });
    const data = JSON.parse(bytes.toString("utf8"));
    if (!data || typeof data !== "object" || Array.isArray(data)) return;
    const keys = Object.keys(data);
    if (keys.length && keys.length <= 4 && keys.every((name) => /^[A-Za-z][A-Za-z0-9_-]{0,31}$/.test(name)))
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
  const converted = settings.runtimeVersion ? await lastConversion(projectRoot, sources) : undefined;
  const routes = settings.runtimeVersion ? await routeNames(projectRoot) : undefined;
  const shown = converted ? sources.filter((file) => !file.name.startsWith("src/baked/")) : sources;
  return {
    projectRoot,
    projectPath,
    format: "c",
    settings,
    counts: { sources: sources.length, assets: files.length - sources.length },
    ...(converted && { lastConversion: converted, bakedFiles: sources.length - shown.length }),
    ...(routes && { routeNames: routes }),
    sources: shown.slice(0, limit).map((file) => utf16Prefix(file.name, 160)),
    truncated: { sources: shown.length > limit },
  };
}
