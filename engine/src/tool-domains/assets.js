import { deleteAsset, importAsset, inspectAsset, updateAsset } from "../assets/assets.js";
import { composeMusic } from "../assets/music-compose.js";
import { previewSprite, spriteContactSheet } from "../graphics/sprite-preview.js";
import { inspectSprite, updateSprite } from "../graphics/sprites.js";
import { readOnly, updateExisting } from "./annotations.js";
import { assetSchemas } from "./asset-schemas.js";
import { makeDomainHelpers } from "./domain-helpers.js";

export function registerAssetTools(server, context) {
  const { inspect, mutate, transact, authoredOutput } = makeDomainHelpers(context);
  server.registerTool(
    "asset_import",
    {
      title: "Import an image or audio asset",
      description:
        "Import GB Studio PNGs, music or sounds from the project. Give assetPath and kind or up to 32 assets atomically. Audio (.uge, four-channel .mod, .wav up to ~3.6 s, Game Boy .vgm/.vgz) gets a stable ID, sidecar and playEvent. Use music_compose for notes. Generated sprites require 8x16 mode. Use static 16x16, directional 48x16, directional_animated 96x16, metasprite (row of frames using 8x16 tiles) or template. paletteIndex sets slot 0–7 for all tiles. Metasprite collision covers the frame. TOPDOWN on a 16 px grid gives 16-pixel profiles a 16x16 box. Check graphics analysis. replace:true with sourcePath overwrites a same-size image preserving ID and record. For other sizes use a new assetPath. native_metadata creates a new PNG/JSON pair only. Requires sourcePath, sprite.metadataPath, sourceSha256, metadataSha256 and fresh project expectedRevision. Supports dryRun and full detail ID map. Guard actor rebinding separately. Never replay an uncertain import.",
      inputSchema: assetSchemas.assetImport,
      annotations: updateExisting,
    },
    async (input) =>
      input.sprite?.profile === "native_metadata"
        ? transact((project, access) => importAsset(project.projectRoot, input, access))
        : mutate(
            (project, access) => importAsset(project.projectRoot, input, access),
            (result) => (result.imported ?? [result]).flatMap((asset) => [asset.assetPath, asset.metadataPath]),
          ),
  );
  server.registerTool(
    "asset_inspect",
    {
      title: "Inspect an asset",
      description:
        "Inspect a background, sprite, song or sound and its sidecar. Provide assetId or assetPath; if both are supplied, they must identify the same asset.",
      inputSchema: assetSchemas.assetInspect,
      annotations: readOnly,
    },
    async (input) => inspect((project, access) => inspectAsset(project.projectRoot, input, access)),
  );
  server.registerTool(
    "music_compose",
    {
      title: "Write a song",
      description:
        "Compose and register a hUGETracker .uge song from notes or a bundled track. Returns its stable ID, loop length and EVENT_MUSIC_PLAY playEvent. Give sections and an order, or bundled for a ready track. Channels: pulse1 (melody), pulse2 (harmony), wave (bass) and noise (drums). Each channel is a list of rows; a note rings until the next note or rest. Example section: {name:'A', pulse1:'C5:2 E5:2 G5:4 . -:3', wave:'C3:4 G2:4', noise:'kick:2 hat:2 snare:2 hat:2'}. Songs loop.",
      inputSchema: assetSchemas.musicCompose,
      annotations: updateExisting,
    },
    async (input) =>
      mutate(
        (project, access) => composeMusic(project.projectRoot, input, access),
        (result) => [result.assetPath, result.metadataPath],
      ),
  );
  server.registerTool(
    "asset_update",
    {
      title: "Update image asset",
      description:
        "Edit asset metadata or copy background palette assignments. For transfers use copyTileColorsFrom and expectedRevision. Palette transfer preserves existing UI cells, requires equal dimensions, and supports dryRun.",
      inputSchema: assetSchemas.assetUpdate,
      annotations: updateExisting,
    },
    async (input) =>
      input.copyTileColorsFrom !== undefined
        ? transact((project, access) => updateAsset(project.projectPath, input, access))
        : mutate(
            (project, access) => updateAsset(project.projectRoot, input, access),
            (result) => [result.metadataPath],
          ),
  );
  server.registerTool(
    "asset_delete",
    {
      title: "Delete image asset",
      description:
        "Delete an unreferenced image and its sidecar. Provide assetId or assetPath; if both are supplied, they must identify the same asset.",
      inputSchema: assetSchemas.assetDelete,
      annotations: updateExisting,
    },
    async (input) =>
      mutate(
        (project, access) => deleteAsset(project.projectRoot, input, access),
        (result) => [result.assetPath, result.metadataPath],
      ),
  );
  server.registerTool(
    "sprite_inspect",
    {
      title: "Inspect sprite animation",
      description: "Inspect sprite states, animation slots, frames and object bounds.",
      inputSchema: assetSchemas.spriteInspect,
      annotations: readOnly,
    },
    async (input) => inspect((project, access) => inspectSprite(project.projectRoot, input, access)),
  );
  server.registerTool(
    "sprite_edit",
    {
      title: "Update sprite metadata",
      description: "Edit animation speed, collision bounds, state settings or sprite name.",
      inputSchema: assetSchemas.spriteUpdate,
      annotations: updateExisting,
    },
    async (input) =>
      mutate(
        (project, access) => updateSprite(project.projectRoot, input, access),
        (result) => [result.metadataPath],
      ),
  );
  server.registerTool(
    "sprite_preview",
    {
      title: "Preview authored sprite",
      description:
        "Render one labeled sprite frame, optionally in palette colors. Static preview only. Omit outputPath for a unique capture, or supply a new PNG path.",
      inputSchema: assetSchemas.spritePreview,
      annotations: updateExisting,
    },
    async (input) => mutate((project, access) => previewSprite(project.projectRoot, input, access), authoredOutput),
  );
  server.registerTool(
    "sprite_contact_sheet",
    {
      title: "Preview sprite animation frames",
      description: "Render a labeled sprite animation sheet with optional palette colors. Static preview only.",
      inputSchema: assetSchemas.spriteContactSheet,
      annotations: updateExisting,
    },
    async (input) =>
      mutate((project, access) => spriteContactSheet(project.projectRoot, input, access), authoredOutput),
  );
}
