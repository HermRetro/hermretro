import assert from "node:assert/strict";
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { PNG } from "pngjs";

import { importAsset } from "../../../engine/src/assets/assets.js";
import { updateEngineFields } from "../../../engine/src/authoring/engine-fields.js";
import { analyzeGraphics } from "../../../engine/src/graphics/graphics.js";
import { assignScenePalette, createPalette } from "../../../engine/src/graphics/palettes.js";
import { analyzeSceneGraphics } from "../../../engine/src/graphics/scene-graphics.js";
import { previewSprite, spriteContactSheet } from "../../../engine/src/graphics/sprite-preview.js";
import { inspectSprite } from "../../../engine/src/graphics/sprites.js";
import { withToolProfile } from "../../../engine/src/shared/offered.js";
import { ACTOR_A, START, actor, event, write } from "../crafted-project.mjs";
import { copyStarter } from "../support.mjs";

const chromatic = (action) => withToolProfile({ "hermretro/modretro": true }, action);

async function solidSprite(root, width) {
  const image = new PNG({ width, height: 16 });
  image.data.fill(Buffer.from([0xe0, 0xf8, 0xcf, 255]));
  const filename = `source-${width}.png`;
  await writeFile(path.join(root, filename), PNG.sync.write(image));
  return filename;
}

test("ModRetro imports fixed sprite profiles independently of grid size and repeated art", async (t) => {
  const project = await copyStarter(t);
  const root = path.dirname(project);
  await updateEngineFields(project, { updates: [{ id: "topdown_grid", value: 16 }] });
  for (const [profile, width, count] of [["static", 16, 2], ["directional", 48, 5], ["directional_animated", 96, 10]]) {
    const sourcePath = await solidSprite(root, width);
    const assetPath = `assets/sprites/${profile}.png`;
    const input = { kind: "sprite", sprite: { profile }, sourcePath, assetPath };
    const result = await chromatic(() => importAsset(root, input));
    assert.equal(result.profile, profile);
    assert.equal(Object.hasOwn(result, "analysis"), false);
    assert.equal(Object.hasOwn(result, "bounds"), false);
    const sprite = await inspectSprite(root, { assetId: result.id });
    assert.equal(sprite.numTiles, count);
    assert.deepEqual(sprite.bounds, { x: 0, y: width === 96 ? 0 : -8, width: 16, height: width === 96 ? 8 : 16 });
    if (width === 96) {
      const studio = await importAsset(root, { ...input, assetPath: "assets/sprites/studio.png" });
      assert.equal(studio.numTiles, 1);
      assert.deepEqual(studio.bounds, { x: 0, y: -8, width: 16, height: 16 });
      assert.equal(studio.analysis.status, "valid");
    }
  }
});

test("ModRetro counts repeated 8×8 tiles in a sprite independently of object size", async (t) => {
  const root = path.dirname(await copyStarter(t));
  const source = await solidSprite(root, 16);
  const analyze = () => analyzeGraphics(root, source, { kind: "sprite" });
  const native = await chromatic(analyze);
  assert.equal(native.tileBudget.used, 1);
  assert.equal(native.metrics.tileBudget.used, 1);
  assert.equal((await analyze()).tileBudget.used, 2);
});

test("ModRetro sprite previews default to native size and 2× sheets skip empty frames", async (t) => {
  const root = path.dirname(await copyStarter(t));
  const assetPath = "assets/sprites/workshop_player.png";
  const sidecar = path.join(root, `${assetPath}.gbsres`);
  const metadata = JSON.parse(await readFile(sidecar, "utf8"));
  metadata.states[0].animations[0].frames.push({ id: "empty", tiles: [] });
  await writeFile(sidecar, JSON.stringify(metadata));
  const preview = await chromatic(() => previewSprite(root, { assetPath }));
  assert.deepEqual([preview.width, preview.height], [16, 16]);
  assert.equal(Object.hasOwn(preview, "scale"), false);
  assert.equal(Object.hasOwn(preview, "colorCorrection"), false);
  const scaled = await chromatic(() => previewSprite(root, { assetPath, scale: 3 }));
  assert.equal(scaled.width, 48);
  const sheet = await chromatic(() => spriteContactSheet(root, { assetPath, outputPath: "sheet.png" }));
  assert.deepEqual([sheet.width, sheet.height, sheet.frameCount], [216, 67, 3]);
  const studio = await spriteContactSheet(root, { assetPath, outputPath: "studio.png" });
  assert.deepEqual([studio.scale, studio.frameCount], [4, 4]);
});

test("ModRetro reads actor palettes and sprite fields directly from the authored scene", async (t) => {
  const project = await copyStarter(t);
  const root = path.dirname(project);
  const sprite = await chromatic(() => importAsset(root, {
    sourcePath: "assets/sprites/workshop_player.png",
    assetPath: "assets/sprites/spare.png",
    kind: "sprite",
    sprite: { profile: "directional" },
  }));
  const paletteId = "default-bg-1";
  const assignment = await chromatic(() =>
    assignScenePalette(project, { sceneId: START, target: "sprite", slot: 3, paletteId }),
  );
  assert.equal(Object.hasOwn(assignment, "spriteColors"), false);
  const script = [event("plugin", "PLUGIN_EVENT", { spriteId: sprite.id })];
  await write(root, "project/scenes/start/actors/example.gbsres", actor(ACTOR_A, "Example", script, { paletteId }));
  const analyze = () => analyzeSceneGraphics(project, { sceneId: START });
  const result = await chromatic(analyze);
  assert.deepEqual(result.palettes.objects.referencedSlots, [0, 3]);
  assert.equal(result.sprites.assets.find(({ id }) => id === sprite.id)?.scriptReferenced, true);
  const studio = await analyze();
  assert.deepEqual(studio.palettes.objects.referencedSlots, [0]);
  assert.equal(studio.sprites.assets.some(({ id }) => id === sprite.id), false);
});

test("ModRetro budgets the linked actor's sprite and the shared script its prefab calls", async (t) => {
  const project = await copyStarter(t);
  const root = path.dirname(project);
  const sourcePath = await solidSprite(root, 16);
  const sprite = (name) => chromatic(() => importAsset(root, {
    sourcePath, assetPath: `assets/sprites/${name}.png`, kind: "sprite", sprite: { profile: "static" },
  }));
  const local = await sprite("local");
  const disguise = await sprite("disguise");
  // Eleven objects across, all reusing the same pattern.
  const guard = await importAsset(root, {
    sourcePath: await solidSprite(root, 88), assetPath: "assets/sprites/guard.png", kind: "sprite",
    sprite: { profile: "metasprite", frameWidth: 88, frameHeight: 16 },
  });
  await write(root, "project/scenes/start/actors/guard.gbsres", actor(ACTOR_A, "Guard", [], {
    spriteSheetId: local.id,
    prefabId: "guard",
    prefabScriptOverrides: { show: { id: "show", args: { customEventId: "change" } } },
  }));
  await write(root, "project/prefabs/actors/guard.gbsres", {
    _resourceType: "actorPrefab", id: "guard", spriteSheetId: guard.id,
    script: [event("show", "EVENT_CALL_CUSTOM_EVENT", { customEventId: "original" })],
  });
  for (const [id, spriteSheetId] of [["original", local.id], ["change", disguise.id]]) {
    await write(root, `project/scripts/${id}.gbsres`, {
      _resourceType: "script", id, script: [event(id, "EVENT_ACTOR_SET_SPRITE", { actorId: "$self$", spriteSheetId })],
    });
  }
  const { sprites, budgets, diagnosticCounts } = await chromatic(() =>
    analyzeSceneGraphics(project, { sceneId: START, includeStaticOam: true }),
  );
  assert.equal(sprites.uniqueAssetCount, 3);
  assert.equal(sprites.assets.some(({ id }) => id === local.id), false);
  assert.equal(sprites.assets.find(({ id }) => id === guard.id)?.scriptReferenced, false);
  assert.equal(sprites.assets.find(({ id }) => id === disguise.id)?.scriptReferenced, true);
  assert.equal(budgets.engine.sprites.used, 5 + 1 + 2);
  assert.equal(budgets.hardware.oamObjects.estimate, 2 + 11);
  assert.equal(budgets.hardware.scanlines.maximumStaticEstimate, 11);
  assert.equal(diagnosticCounts.STATIC_OAM_SCANLINE_LIMIT_EXCEEDED, 1);
});

test("ModRetro rejects three-color palettes and preserves the native manual-shade error", async (t) => {
  const project = await copyStarter(t);
  const root = path.dirname(project);
  const palette = { name: "Three", colors: ["FFFF00", "777700", "000000"] };
  await assert.rejects(chromatic(() => createPalette(project, palette)), { code: "INVALID_PALETTE_COLORS" });
  const image = new PNG({ width: 160, height: 144 });
  image.data.fill(255);
  await writeFile(path.join(root, "white.png"), PNG.sync.write(image));
  const input = { kind: "background", sourcePath: "white.png", assetPath: "assets/backgrounds/white.png" };
  await assert.rejects(chromatic(() => importAsset(root, input)), {
    code: "INVALID_BACKGROUND_COLOR",
    message: "Manual-color backgrounds cannot contain #ffffff.",
  });
  const accepted = await chromatic(() => importAsset(root, { ...input, background: { autoColor: true } }));
  assert.equal(Object.hasOwn(accepted, "analysis"), false);
  await assert.rejects(chromatic(() => importAsset(root, input)), {
    code: "ASSET_ALREADY_EXISTS",
    message: "Refusing to overwrite existing PNG assets/backgrounds/white.png.",
  });
});
