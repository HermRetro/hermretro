// Adapted from ModRetro Chromatic 1.0.35, evaluate-grid.mjs (MIT, see engine/LICENSE).
import { PNG } from "pngjs";
import { profiles, detectAxis, mean, rounded, mixtures, sampleCell, scanAlpha } from "./grid-sampling.js";
import { strictCell, strictOverlay, strictSummary } from "./grid-strict.js";
const defaults = ["transparent=#ffffff", "ink=#22303a", "light=#8ebe67", "mid=#4d8751"];
const hex = (rgb) =>
  "#" +
  rgb
    .slice(0, 3)
    .map((n) => n.toString(16).padStart(2, "0"))
    .join("");

function parseColor(specification, index) {
  const [possibleName, possibleColor] = specification.split("=");
  const name = possibleColor ? possibleName : `color${index}`;
  const color = possibleColor ?? possibleName;
  const match = color.match(/^#?([\da-f]{6})$/i);
  if (!match) throw new Error(`Not a six-digit color: ${specification}`);
  const rgb = match[1].match(/../g).map((part) => Number.parseInt(part, 16));
  return { name, hex: hex(rgb), rgb };
}
function cropImage(source, region) {
  const target = new PNG({ width: region.width, height: region.height });
  PNG.bitblt(source, target, region.x, region.y, region.width, region.height, 0, 0);
  return target;
}
function makeNative(cells, size, palette, field, transparentIndex) {
  const png = new PNG({ width: size, height: size });
  for (const cell of cells) {
    const rgba =
      field === "representativeRgba"
        ? cell.representativeRgba
        : [...palette[cell[field]].rgb, cell[field] === transparentIndex ? 0 : 255];
    const index = (cell.y * size + cell.x) * 4;
    rgba.forEach((value, channel) => {
      png.data[index + channel] = value;
    });
  }
  return png;
}

/** Apply the explicit shade map to recovered indices, preserving the diagnostic images as sampled. */
export function studioSprite(analysis, shades) {
  const { size, referencePalette, transparentTargetIndex } = analysis.protocol;
  const visible = referencePalette.length - (transparentTargetIndex === null ? 0 : 1);
  if (shades.length !== visible || shades.some((shade) => !/^#?(071821|86c06c|e0f8cf)$/i.test(shade))) {
    throw new Error(
      "Give one GB Studio shade (#071821, #86c06c or #e0f8cf) per visible palette entry, skipping the transparent slot.",
    );
  }
  if (analysis.strict.acquiredCells !== size * size) return undefined;
  const palette = shades.map(parseColor);
  if (transparentTargetIndex !== null) palette.splice(transparentTargetIndex, 0, { rgb: [0, 0, 0] });
  return makeNative(analysis.strict.rows.flat(), size, palette, "dominantIndex", transparentTargetIndex);
}

export function zoom(source, scale = 16) {
  const png = new PNG({ width: source.width * scale, height: source.height * scale });
  for (let y = 0; y < png.height; y++)
    for (let x = 0; x < png.width; x++) {
      const sourceIndex = (Math.floor(y / scale) * source.width + Math.floor(x / scale)) * 4;
      const targetIndex = (y * png.width + x) * 4;
      const a = source.data[sourceIndex + 3] / 255;
      const checker = (Math.floor(x / 8) + Math.floor(y / 8)) % 2 ? 227 : 247;
      for (let channel = 0; channel < 3; channel++)
        png.data[targetIndex + channel] = Math.round(a * source.data[sourceIndex + channel] + (1 - a) * checker);
      png.data[targetIndex + 3] = 255;
    }
  return png;
}

export function evaluateGrid(original, sourcePath, rawOptions = {}) {
  const { phaseSearch, pitchSearch } = rawOptions;
  const rawCrop = rawOptions.crop?.split(",").map(Number);
  if (
    rawCrop &&
    (rawCrop.length !== 4 ||
      rawCrop.some((value) => !Number.isInteger(value)) ||
      rawCrop[0] < 0 ||
      rawCrop[1] < 0 ||
      rawCrop[2] < 8 ||
      rawCrop[3] < 8 ||
      rawCrop[0] + rawCrop[2] > original.width ||
      rawCrop[1] + rawCrop[3] > original.height)
  )
    throw new Error("crop requires in-bounds integer x,y,width,height as original-image pixel values");
  const crop = rawCrop ? { x: rawCrop[0], y: rawCrop[1], width: rawCrop[2], height: rawCrop[3] } : null;
  const png = crop ? cropImage(original, crop) : original;
  for (const [name, value] of [
    ["phaseSearch", phaseSearch],
    ["pitchSearch", pitchSearch],
  ]) {
    if (value !== undefined && (!Number.isFinite(value) || value < 0 || value > Math.max(png.width, png.height))) {
      throw new Error(`${name} must be finite and between zero and the largest source-image dimension`);
    }
  }
  const size = Number(rawOptions.cells ?? 16);
  if (!Number.isInteger(size) || size < 2 || size > 64) throw new Error("cells must be an integer from 2 to 64");
  const guide = rawOptions.guide ?? "black";
  if (!["black", "magenta"].includes(guide)) throw new Error("guide must be black or magenta");
  const margin = Number(rawOptions.margin ?? 0.19);
  if (!(margin >= 0.1 && margin < 0.39)) throw new Error("margin must be from 0.10 to less than 0.39");
  const palette = (rawOptions.palette ? rawOptions.palette.split(",") : defaults).map(parseColor);
  if (palette.length < 2 || palette.length > 12) throw new Error("Use from two to twelve palette colors");
  const transparency = rawOptions.transparent ?? "transparent";
  const transparentIndex =
    transparency === "none"
      ? -1
      : /^\d+$/.test(transparency)
        ? Number(transparency)
        : palette.findIndex((color) => color.name === transparency);
  if (transparency !== "none" && (transparentIndex < 0 || transparentIndex >= palette.length))
    throw new Error("The transparent palette name or index does not exist; use none for an opaque target");
  const options = {
    guide,
    margin,
    mixtures: mixtures([...palette.map((color) => color.rgb), guide === "magenta" ? [255, 0, 255] : [0, 0, 0]]),
    tolerance: Number(rawOptions.tolerance ?? 42),
    transparentIndex,
    phaseSearch,
    pitchSearch,
  };
  const grid = rawOptions.grid?.split(",").map(Number);
  if (
    grid &&
    (grid.length !== 4 ||
      grid.some((value) => !Number.isFinite(value)) ||
      Math.abs(grid[0]) > png.width ||
      Math.abs(grid[1]) > png.height ||
      grid[2] < 2 ||
      grid[3] < 2 ||
      grid[2] > png.width ||
      grid[3] > png.height)
  )
    throw new Error("grid requires x,y,pitchX,pitchY as source-image pixel values");
  const expected = grid
    ? { x: grid[0], y: grid[1], pitchX: grid[2], pitchY: grid[3] }
    : {
        x: (31 * png.width) / 1024,
        y: (31 * png.height) / 1024,
        pitchX: (60 * png.width) / 1024,
        pitchY: (60 * png.height) / 1024,
      };
  const coverage = profiles(png, expected, guide, size);
  const horizontal = detectAxis(coverage.columns, expected.x, expected.pitchX, size, png.width / 1024, options);
  const vertical = detectAxis(coverage.rows, expected.y, expected.pitchY, size, png.height / 1024, options);
  const geometry = { x: horizontal.origin, y: vertical.origin, pitchX: horizontal.pitch, pitchY: vertical.pitch };
  const cells = [];
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) cells.push(sampleCell(png, x, y, geometry, palette, options));
  const fullCells = [];
  for (let y = 0; y < size; y++)
    for (let x = 0; x < size; x++) fullCells.push(strictCell(png, x, y, horizontal, vertical, palette, options));
  const strict = strictSummary(fullCells, size, palette, options, horizontal.likely && vertical.likely);
  const rollup = (property) => rounded(mean(cells.map((cell) => cell[property])));
  const disagreements = cells
    .filter((cell) => cell.majorityIndex !== cell.centerIndex)
    .map((cell) => ({ x: cell.x, y: cell.y, majority: cell.majority, center: cell.center }));
  const low = cells
    .filter((cell) => cell.dominantPalettePercent < 80)
    .map((cell) => ({
      x: cell.x,
      y: cell.y,
      majority: cell.majority,
      dominantPalettePercent: cell.dominantPalettePercent,
    }));
  const highTransitions = cells
    .filter((cell) => cell.likelyTransitionInteriorPercent > 10)
    .map((cell) => ({ x: cell.x, y: cell.y, percent: cell.likelyTransitionInteriorPercent }));
  const analysis = {
    source: {
      path: sourcePath,
      width: png.width,
      height: png.height,
      aspectRatio: rounded(png.width / png.height, 4),
      expectedSquare: png.width === png.height,
      originalDimensions: { width: original.width, height: original.height },
      crop,
      alphaAndColors: scanAlpha(png),
    },
    protocol: {
      size,
      guide,
      expectedGrid: expected,
      effectiveGrid: geometry,
      interiorFractionFromEachSide: margin,
      excludedSourceBorderBeforeBoundaryRingFraction: 0.08,
      referencePalette: palette.map(({ name, hex }) => ({ name, hex })),
      transparentTargetIndex: transparentIndex === -1 ? null : transparentIndex,
      offPaletteEuclideanRgbThreshold: options.tolerance,
      guideStrict:
        guide === "black"
          ? "alpha >= 200; max channel <= 26; channel spread <= 15"
          : "alpha >= 200; R >= 215; B >= 200; G <= 70",
      guideLoose:
        guide === "black"
          ? "alpha >= 200; max channel <= 52; channel spread <= 18"
          : "alpha >= 200; R >= 155; B >= 150; G <= 130; min(R,B)-G >= 55",
    },
    guides: {
      likelyDetectedBothAxes: horizontal.likely && vertical.likely,
      columns: horizontal,
      rows: vertical,
      coordinateStrategy:
        "globally periodic best-fit center lines independently per axis when detected, expected bounds otherwise; no perspective correction",
    },
    cells: {
      total: cells.length,
      summary: {
        meanDominantPalettePercent: rollup("dominantPalettePercent"),
        meanDominantExactRgbaPercent: rollup("dominantExactRgbaPercent"),
        meanPaletteResidual: rollup("meanPaletteResidual"),
        meanOffPalettePercent: rollup("offPalettePercent"),
        meanLikelyTransitionInteriorPercent: rollup("likelyTransitionInteriorPercent"),
        meanGuideLikeInteriorPercent: rollup("guideLikeInteriorPercent"),
        meanTransitionBoundaryRingPercent: rollup("transitionBoundaryRingPercent"),
        meanGuideLikeBoundaryRingPercent: rollup("guideLikeBoundaryRingPercent"),
        exactMajorityCenterDisagreements: disagreements.length,
        nonflatBelow80Percent: low.length,
        cellsWithTransitionSpillOver10Percent: highTransitions.length,
        paletteCountsFromMajority: Object.fromEntries(
          palette.map((color, index) => [color.name, cells.filter((cell) => cell.majorityIndex === index).length]),
        ),
      },
      centerMajorityDisagreements: disagreements,
      nonflatCellsBelow80Percent: low,
      highTransitionSpillCells: highTransitions,
      rows: Array.from({ length: size }, (_, y) => cells.filter((cell) => cell.y === y)),
    },
    strict,
    limits: [
      "Palette metrics depend on supplied reference colors; genuinely different flat fills can have large palette residuals without anti-aliasing. Multiple visually distinct source colors mapped into the same supplied palette class can conceal a split; source residual remains separate.",
      "The transition metric is a color-mixing heuristic and can mistake palette-adjacent intentional shades or compression; it is not an independent proof of anti-aliasing.",
      "Near-black pure art can contribute to guide-like interior metrics; full-length axis coverage is a stronger indicator of a guide.",
      "Perspective, nonlinear warp, or heavily hand-drawn grid distortion is not corrected. Both axes, per-line displacement, and native previews must be inspected. Strict classification refuses to score geometry when the guide is not acquired; partial acquisition never produces a pass.",
      "Source alpha is measured independently; white/pale target transparency exists only when explicitly assigned to a palette slot; majority/center images show that mapping.",
      "Artwork readability, silhouette, anchors, seams, and animation quality are qualitative and require looking at native samples.",
    ],
  };
  const strictNativeCells = fullCells.filter((cell) => cell.acquisition === "acquired");
  return {
    analysis,
    images: {
      majority: makeNative(cells, size, palette, "majorityIndex", transparentIndex),
      center: makeNative(cells, size, palette, "centerIndex", transparentIndex),
      "source-modal": makeNative(cells, size, palette, "representativeRgba", -1),
      "strict-majority": makeNative(strictNativeCells, size, palette, "dominantIndex", transparentIndex),
      "strict-overlay": strictOverlay(png, fullCells, horizontal, vertical),
    },
  };
}
