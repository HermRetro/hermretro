import { mkdir, realpath } from "node:fs/promises";
import path from "node:path";
import { PNG } from "pngjs";
import { evaluateGrid, studioSprite, zoom } from "../graphics/grid.js";
import { projectRelativePath, resolveProjectPath } from "../project/project-files.js";
import { assetError } from "./asset-common.js";
import { loadSource, writeNew } from "./picture-files.js";

async function destination(root, requested) {
  const parts = projectRelativePath(root, requested).split("/");
  if (
    parts[0] !== "art" ||
    parts.some((part) => part.startsWith(".")) ||
    path.extname(requested).toLowerCase() !== ".png"
  ) {
    assetError("INVALID_GRID_PATH", "Choose a new PNG under art/ for outputPath.");
  }
  const target = await resolveProjectPath(root, requested, { allowRoot: false });
  if (target !== path.resolve(root, requested)) {
    assetError("UNSAFE_SYMLINK", "Grid output paths must not use symbolic links.");
  }
  return target;
}

function summary({ source, guides, cells, strict }) {
  const axis = ({ strongLines, pitch }) => ({ strong: strongLines, pitch });
  const xy = ({ x, y }) => [x, y];
  return {
    source,
    guides: { both: guides.likelyDetectedBothAxes, columns: axis(guides.columns), rows: axis(guides.rows) },
    metrics: cells.summary,
    strict: {
      status: strict.status,
      acquiredCells: strict.acquiredCells,
      groups: strict.groups,
      rejected: strict.rejectedCoordinates.map(xy),
      review: strict.reviewCoordinates.map(xy),
    },
  };
}

function review(root, source, outputPath, options) {
  const stem = outputPath.slice(0, -4);
  const reportPath = stem + ".json";
  const sourcePath = source.assetPath ? path.join(root, source.assetPath) : stem + ".source.png";
  let result, sprite;
  try {
    result = evaluateGrid(source.image, sourcePath, options);
    if (options.spritePalette) sprite = studioSprite(result.analysis, options.spritePalette);
  } catch (error) {
    assetError("INVALID_GRID", error.message);
  }
  const { analysis, images } = result;
  const files = [];
  if (!source.assetPath) files.push([sourcePath, source.content]);
  files.push([reportPath, JSON.stringify(analysis, null, 2) + "\n"]);
  const response = { outputPath, reportPath, images: {}, ...summary(analysis) };
  for (const [name, image] of Object.entries(images)) {
    const target = name === "strict-majority" ? outputPath : `${stem}-${name}.png`;
    response.images[name] = target;
    files.push([target, PNG.sync.write(image)]);
    if (name !== "strict-overlay") {
      const preview = `${stem}-${name}-zoom.png`;
      response.images[`${name}-zoom`] = preview;
      files.push([preview, PNG.sync.write(zoom(image))]);
    }
  }
  if (sprite) {
    response.spritePath = stem + "-sprite.png";
    files.push([response.spritePath, PNG.sync.write(sprite)]);
  }
  return { files, response };
}

/** All outputs are new siblings under art/. A failed diagnostic still saves candidates and its raw flags. */
export async function gridFile(projectRoot, input) {
  const root = await realpath(projectRoot);
  const outputPath = await destination(root, input.outputPath);
  const { action = "evaluate", sourcePath, sourcePng, outputPath: requested, ...options } = input;
  if (action === "template" && !sourcePng) {
    assetError("INVALID_INPUT", "The template needs the bundled chart from the studio.");
  }
  if (action !== "evaluate" && Object.keys(options).length) {
    assetError("INVALID_INPUT", "Grid measurement options apply only to evaluate.");
  }
  const source = await loadSource(root, { sourcePath, sourcePng });
  const { width, height } = source.image;
  const { files, response } =
    action === "evaluate"
      ? review(root, source, outputPath, options)
      : { files: [[outputPath, source.content]], response: { outputPath, width, height } };
  await mkdir(path.dirname(outputPath), { recursive: true });
  await destination(root, requested);
  await writeNew(files);
  return response;
}
