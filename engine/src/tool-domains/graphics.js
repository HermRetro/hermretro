import { z } from "zod";
import { analyzeGraphics } from "../graphics/graphics.js";
import { C_ANALYSIS } from "../graphics/c-limits.js";
import { pictureToC } from "../graphics/c-picture.js";
import { gridFile } from "../assets/picture-grid.js";
import { reduceCPictureFile, reducePictureFile } from "../assets/picture-reduce.js";
import { GameStudioProjectError } from "../project/project-error.js";
import { graphicsSchemas } from "./graphics-schemas.js";
import { boundedPath, dimension } from "./schemas.js";
import { createOnly, readOnly, updateExisting } from "./annotations.js";

function cGame(action) {
  return (project) => {
    if (project.format !== "c") {
      throw new GameStudioProjectError(
        "NOT_C_GAME",
        "The selected game is a GB Studio project, not one written in C: bring its pictures in with asset_import.",
        project.projectPath,
      );
    }
    return action(project);
  };
}

function analyzeCGraphics(projectRoot, assetPath, options) {
  if (options.colorMode !== undefined) {
    throw new GameStudioProjectError(
      "INVALID_INPUT",
      "A game written in C is always a colour game, so colorMode does not apply.",
    );
  }
  return analyzeGraphics(projectRoot, assetPath, { ...options, ...C_ANALYSIS });
}

export function registerGraphicsTools(server, context) {
  const { safely, configuredToolchain, selectedProject, runRead, runMutation, runProjectRead, runProjectMutation } =
    context;
  const isC = async () => (await selectedProject()).format === "c";
  server.registerTool(
    "graphics_analyze",
    {
      title: "Analyze Game Boy pixel art",
      description:
        "Check a PNG against tile, color, palette and hardware budgets. Reports dimensions, distinct/flipped tiles, 15-bit GBC colors, quantization, viewport usage and violations. In a game written in C the budget is the hardware's: 256 tiles, what one tile map names (sprites counted as 8 x 8 tiles), flips allowed, colours raw 15-bit, and colorMode does not apply.",
      inputSchema: z
        .object({
          assetPath: boundedPath,
          kind: z.enum(["background", "sprite", "tileset"]).optional(),
          colorMode: z.enum(["mono", "mixed", "color"]).optional(),
          allowFlipDeduplication: z.boolean().optional(),
          viewportWidth: dimension.optional(),
          viewportHeight: dimension.optional(),
        })
        .strict(),
      annotations: readOnly,
    },
    async ({ assetPath, ...options }) =>
      safely(async () =>
        (await isC())
          ? runProjectRead(cGame((project) => analyzeCGraphics(project.projectRoot, assetPath, options)))
          : runRead((project) => analyzeGraphics(project.projectRoot, assetPath, options)),
      ),
  );
  server.registerTool(
    "graphics_reduce",
    {
      title: "Fit a picture to the Game Boy Color",
      description:
        "Fit a picture to a new color background PNG within tile and palette limits. Crops and scales, maps each 8x8 tile to four colors and merges similar tiles. Returns import analysis. No overwrite, sprites or monochrome. For C use graphics_to_c on the result outside src/ and build/ (raw 15-bit colors, default 8 palettes, 256 tiles max).",
      inputSchema: graphicsSchemas.graphicsReduce,
      annotations: updateExisting,
    },
    async (input) =>
      safely(async () =>
        (await isC())
          ? runProjectMutation(cGame((project) => reduceCPictureFile(project.projectRoot, input)))
          : runMutation((project, access) => reducePictureFile(project.projectRoot, input, access)),
      ),
  );
  server.registerTool(
    "graphics_grid",
    {
      title: "Recover a sprite from a keyed grid",
      description:
        "Stage art or recover a sprite from a keyed grid. Measure every cell and save native candidates, zooms, an overlay and a JSON report. Check strict.status, flagged cells and the artwork before import. Never overwrites files.",
      inputSchema: graphicsSchemas.graphicsGrid,
      annotations: createOnly,
    },
    async (input) => safely(() => runProjectMutation((project) => gridFile(project.projectRoot, input))),
  );
  server.registerTool(
    "graphics_to_c",
    {
      title: "Make a picture into C for a game written in C",
      description:
        "Convert a background or sprite PNG to GBDK C with png2asset. Writes src/<name>.c and .h, replacing only its own earlier output. Up to 8 palettes, 256 tiles and 4 colors per tile (sprites use three plus alpha zero or #65ff00). Rejects empty sheets, maps over 255 tiles per side and frames over 40 objects. Try graphics_reduce for oversize backgrounds. Returns symbols and use instructions for tiles, palettes and map attributes or metasprites. The map example draws up to 32×32 tiles. For sprites, load_<name> takes first tile and palette, show_<name> draws a frame from a first OAM slot, hides unused slots and skips overflow. Allocate separate ranges per sheet.",
      inputSchema: graphicsSchemas.graphicsToC,
      annotations: updateExisting,
    },
    async (input, extra) =>
      safely(() =>
        runProjectMutation(
          cGame((project) =>
            pictureToC(project.projectRoot, input, { toolchainRoot: configuredToolchain, signal: extra.signal }),
          ),
        ),
      ),
  );
}
