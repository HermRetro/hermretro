import {
  compileTilemap,
  createTilemap,
  createTilemapAtlas,
  editTilemap,
  inspectTilemap,
} from "../tilemaps/tilemaps.js";
import { tilemapSchemas } from "../tilemaps/tilemap-schema.js";
import { createOnly, readOnly, updateExisting } from "./annotations.js";
/** Fixed native authoring operations; no arbitrary file, script or raster-evaluation surface. */
export function registerTilemapTools(server, context) {
  server.registerTool(
    "tilemap_atlas_create",
    {
      title: "Register a reusable tile atlas",
      description:
        "Register opaque 8×8 tiles and named motifs in a project atlas. Source PNG and atlas paths stay under project/tilemaps; no native room is changed.",
      inputSchema: tilemapSchemas.atlasCreate,
      annotations: createOnly,
    },
    (input) =>
      context.safely(() =>
        context.runTransaction((project, access) => createTilemapAtlas(project.projectPath, input, access)),
      ),
  );
  server.registerTool(
    "tilemap_create",
    {
      title: "Create an additive native room recipe",
      description:
        "Bind a scene to an exact room capture or new fixed-size background. Retains the predecessor. No resizing or approximate matches.",
      inputSchema: tilemapSchemas.create,
      annotations: updateExisting,
    },
    (input) =>
      context.safely(() =>
        context.runTransaction((project, access) => createTilemap(project.projectPath, input, access)),
      ),
  );
  server.registerTool(
    "tilemap_inspect",
    {
      title: "Inspect tilemap source and native binding",
      description:
        "Verify a room recipe or atlas and read tile identities and hashes. Includes 8×8 row-major RGBA pixelsSha256, native hashes and project revision. Supply both recipePath and atlasPath to inspect that verified room's bound atlas, including an explicitly adopted legacy atlas. Atlas-only inspection retains path-derived identity checks. This is authored-source evidence.",
      inputSchema: tilemapSchemas.inspect,
      annotations: readOnly,
    },
    (input) =>
      context.safely(() => context.runRead((project, access) => inspectTilemap(project.projectPath, input, access))),
  );
  server.registerTool(
    "tilemap_edit",
    {
      title: "Apply bounded native room edits",
      description:
        "Edit a room recipe at a known revision. Place/fill/stamp operates outside protected cells. Exclusive replace_cells changes selected pixels/palettes and preserves collisions; exclusive set_collision_cells changes only selected collision bytes and synchronizes the scene. Both require exact pixel/palette/collision preimages and preserve protection lists and unselected cells, including when selecting protected cells. Replacement atlases must preserve existing meanings. Exclusive adopt_binding validates six file preimages and registers retained identities without changing native files or cells. Dependency guards and best-effort rollback apply; no generic override.",
      inputSchema: tilemapSchemas.edit,
      annotations: updateExisting,
    },
    (input) =>
      context.safely(() =>
        context.runTransaction((project, access) => editTilemap(project.projectPath, input, access)),
      ),
  );
  server.registerTool(
    "tilemap_compile",
    {
      title: "Verify deterministic native room regeneration",
      description:
        "Recompile an unchanged room recipe with identical IDs and bytes. Refuse drifted atlas/native outputs or shared background users; never overwrite a newer external edit.",
      inputSchema: tilemapSchemas.compile,
      annotations: updateExisting,
    },
    (input) =>
      context.safely(() =>
        context.runTransaction((project, access) => compileTilemap(project.projectPath, input, access)),
      ),
  );
}
