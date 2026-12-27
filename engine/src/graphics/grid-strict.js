// Adapted from ModRetro Chromatic 1.0.35, evaluate-grid.mjs (MIT, see engine/LICENSE).
import { PNG } from "pngjs";
import { clamp, countTop, mean, nearestColor, percent, rounded } from "./grid-sampling.js";
const strictThresholds = Object.freeze({
  edgeFraction: 0.22,
  rejectionDominantMinimum: 92,
  rejectionClusterMinimum: 6,
  rejectionEdgeCoreDelta: 12,
  rejectionDeltaClusterMinimum: 3,
  reviewDominantMinimum: 96,
  reviewClusterMinimum: 3,
  reviewEdgeCoreDelta: 8,
  reviewDeltaClusterMinimum: 1.5,
  possibleSubjectClusterMinimum: 2,
  minimumClusterPixels: 6,
});
function strictLineBand(axis, index) {
  const line = axis.lines[index];
  if (!axis.likely || line.visibleStart === null || line.looseCoveragePercent < 55) return null;
  // A single source pixel beyond the measured loose guide excludes the remaining guide antialias fringe.
  return { start: line.visibleStart - 1, end: line.visibleEnd + 1 };
}

function componentsFor(labels, width, height, color, total) {
  const visited = new Uint8Array(labels.length);
  const components = [];
  for (let offset = 0; offset < labels.length; offset++) {
    if (visited[offset] || labels[offset] !== color) continue;
    const stack = [offset];
    visited[offset] = 1;
    let count = 0;
    let minimumX = width;
    let minimumY = height;
    let maximumX = -1;
    let maximumY = -1;
    while (stack.length) {
      const current = stack.pop();
      const x = current % width;
      const y = Math.floor(current / width);
      count++;
      minimumX = Math.min(minimumX, x);
      minimumY = Math.min(minimumY, y);
      maximumX = Math.max(maximumX, x);
      maximumY = Math.max(maximumY, y);
      for (const adjacent of [
        x > 0 ? current - 1 : -1,
        x < width - 1 ? current + 1 : -1,
        y > 0 ? current - width : -1,
        y < height - 1 ? current + width : -1,
      ]) {
        if (adjacent < 0 || visited[adjacent] || labels[adjacent] !== color) continue;
        visited[adjacent] = 1;
        stack.push(adjacent);
      }
    }
    if (count < strictThresholds.minimumClusterPixels) continue;
    components.push({
      pixels: count,
      areaPercent: percent(count, total),
      localBounds: { x: minimumX, y: minimumY, width: maximumX - minimumX + 1, height: maximumY - minimumY + 1 },
      touchesUsableEdge: minimumX === 0 || minimumY === 0 || maximumX === width - 1 || maximumY === height - 1,
    });
  }
  return components.sort((a, b) => b.pixels - a.pixels);
}

export function strictCell(png, x, y, horizontal, vertical, palette, options) {
  const left = strictLineBand(horizontal, x);
  const right = strictLineBand(horizontal, x + 1);
  const top = strictLineBand(vertical, y);
  const bottom = strictLineBand(vertical, y + 1);
  if (!left || !right || !top || !bottom)
    return {
      x,
      y,
      acquisition: "unavailable",
      reason: "One or more enclosing guide bands were not acquired with at least 55% line coverage.",
    };
  const startX = clamp(left.end + 1, 0, png.width - 1);
  const endX = clamp(right.start - 1, 0, png.width - 1);
  const startY = clamp(top.end + 1, 0, png.height - 1);
  const endY = clamp(bottom.start - 1, 0, png.height - 1);
  const width = endX - startX + 1;
  const height = endY - startY + 1;
  if (width < 4 || height < 4)
    return {
      x,
      y,
      acquisition: "unavailable",
      reason: "The enclosing measured guide bands leave fewer than four usable source pixels.",
    };
  const total = width * height;
  const edgeX = Math.max(1, Math.round(width * strictThresholds.edgeFraction));
  const edgeY = Math.max(1, Math.round(height * strictThresholds.edgeFraction));
  const full = palette.map(() => 0);
  const core = full.slice();
  const edge = full.slice();
  const labels = new Uint8Array(total);
  let corePixels = 0;
  let edgePixels = 0;
  let offPalette = 0;
  let distanceTotal = 0;
  let alphaEmpty = 0;
  let alphaPartial = 0;
  for (let ry = 0; ry < height; ry++)
    for (let rx = 0; rx < width; rx++) {
      const source = ((ry + startY) * png.width + rx + startX) * 4;
      const rgba = [png.data[source], png.data[source + 1], png.data[source + 2], png.data[source + 3]];
      if (rgba[3] === 0) alphaEmpty++;
      else if (rgba[3] < 255) alphaPartial++;
      const mapped =
        rgba[3] < 32 && options.transparentIndex !== -1
          ? { index: options.transparentIndex, distance: 0 }
          : nearestColor(rgba, palette);
      labels[ry * width + rx] = mapped.index;
      full[mapped.index]++;
      distanceTotal += mapped.distance;
      if (mapped.distance > options.tolerance) offPalette++;
      if (rx < edgeX || rx >= width - edgeX || ry < edgeY || ry >= height - edgeY) {
        edge[mapped.index]++;
        edgePixels++;
      } else {
        core[mapped.index]++;
        corePixels++;
      }
    }
  const dominant = countTop(full);
  const coreDominant = countTop(core);
  const edgeDominant = countTop(edge);
  const shares = full
    .map((count, color) => ({
      index: color,
      name: palette[color].name,
      fullPercent: percent(count, total),
      corePercent: percent(core[color], corePixels),
      edgePercent: percent(edge[color], edgePixels),
    }))
    .sort((a, b) => b.fullPercent - a.fullPercent);
  const clusters = full
    .flatMap((count, color) =>
      !count
        ? []
        : componentsFor(labels, width, height, color, total).map((component) => ({
            index: color,
            name: palette[color].name,
            ...component,
            sourceBounds: {
              x: startX + component.localBounds.x,
              y: startY + component.localBounds.y,
              width: component.localBounds.width,
              height: component.localBounds.height,
            },
          })),
    )
    .sort((a, b) => b.pixels - a.pixels);
  const minorities = clusters.filter((cluster) => cluster.index !== dominant);
  const largestMinority = minorities[0] ?? null;
  const dominantShare = percent(full[dominant], total);
  const edgeCoreDelta = rounded(Math.abs(percent(core[dominant], corePixels) - percent(edge[dominant], edgePixels)));
  const reasons = [];
  const largestShare = largestMinority?.areaPercent ?? 0;
  if (dominantShare < strictThresholds.rejectionDominantMinimum) reasons.push("usable-interior-dominant-below-92%");
  if (largestShare >= strictThresholds.rejectionClusterMinimum) reasons.push("contiguous-minority-at-least-6%");
  if (
    edgeCoreDelta >= strictThresholds.rejectionEdgeCoreDelta &&
    largestShare >= strictThresholds.rejectionDeltaClusterMinimum
  )
    reasons.push("edge/core-difference-at-least-12pp-with-3%-cluster");
  if (coreDominant !== edgeDominant && largestShare >= strictThresholds.rejectionDeltaClusterMinimum)
    reasons.push("edge-and-core-disagree-with-3%-cluster");
  const reviewReasons = [];
  if (dominantShare < strictThresholds.reviewDominantMinimum) reviewReasons.push("usable-interior-dominant-below-96%");
  if (largestShare >= strictThresholds.reviewClusterMinimum) reviewReasons.push("contiguous-minority-at-least-3%");
  if (
    edgeCoreDelta >= strictThresholds.reviewEdgeCoreDelta &&
    largestShare >= strictThresholds.reviewDeltaClusterMinimum
  )
    reviewReasons.push("edge/core-difference-at-least-8pp-with-1.5%-cluster");
  if (coreDominant !== edgeDominant) reviewReasons.push("edge-and-core-disagree");
  const foregroundClusters = clusters.filter((cluster) => cluster.index !== options.transparentIndex);
  const transparentClusters = clusters.filter((cluster) => cluster.index === options.transparentIndex);
  return {
    x,
    y,
    acquisition: "acquired",
    usableBounds: { x: startX, y: startY, width, height },
    usableFractionOfNominalCellPercent: percent(total, horizontal.pitch * vertical.pitch),
    samplePixels: total,
    corePixels,
    edgePixels,
    dominant: palette[dominant].name,
    dominantIndex: dominant,
    purityPercent: dominantShare,
    coreDominant: palette[coreDominant].name,
    edgeDominant: palette[edgeDominant].name,
    dominantCorePercent: percent(core[dominant], corePixels),
    dominantEdgePercent: percent(edge[dominant], edgePixels),
    absoluteEdgeCoreDifferencePercentagePoints: edgeCoreDelta,
    nearestPaletteShares: shares,
    largestMinority,
    minorityClusters: minorities.filter((cluster) => cluster.areaPercent >= 1),
    status: reasons.length ? "reject" : reviewReasons.length ? "review" : "pass",
    reasons: reasons.length ? reasons : reviewReasons,
    source: {
      meanPaletteResidual: rounded(distanceTotal / total),
      offPalettePercent: percent(offPalette, total),
      alphaEmptyPercent: percent(alphaEmpty, total),
      alphaPartialPercent: percent(alphaPartial, total),
    },
    isDominantSubject: options.transparentIndex < 0 || dominant !== options.transparentIndex,
    isPossibleSubject:
      options.transparentIndex < 0 ||
      dominant !== options.transparentIndex ||
      foregroundClusters.some((cluster) => cluster.areaPercent >= strictThresholds.possibleSubjectClusterMinimum),
    hasMeaningfulKey:
      options.transparentIndex >= 0 &&
      (dominant === options.transparentIndex ||
        transparentClusters.some((cluster) => cluster.areaPercent >= strictThresholds.possibleSubjectClusterMinimum)),
  };
}

export function strictSummary(cells, size, palette, options, geometryAcquired) {
  const acquired = cells.filter((cell) => cell.acquisition === "acquired");
  for (const cell of acquired) {
    const adjacent = [
      [cell.x - 1, cell.y],
      [cell.x + 1, cell.y],
      [cell.x, cell.y - 1],
      [cell.x, cell.y + 1],
    ]
      .map(([x, y]) => (x < 0 || x >= size || y < 0 || y >= size ? null : cells[y * size + x]))
      .filter((candidate) => candidate?.acquisition === "acquired");
    cell.isSubjectBoundary =
      options.transparentIndex < 0
        ? adjacent.some((other) => other.dominantIndex !== cell.dominantIndex)
        : (cell.isPossibleSubject && (cell.hasMeaningfulKey || adjacent.some((other) => !other.isDominantSubject))) ||
          (!cell.isDominantSubject && adjacent.some((other) => other.isDominantSubject));
    cell.classification =
      options.transparentIndex < 0
        ? "opaque-design-cell"
        : cell.isDominantSubject
          ? "occupied-dominant"
          : cell.isPossibleSubject
            ? "empty-dominant-with-subject-spill"
            : "empty";
  }
  const summary = (subset) => {
    const lowest = subset.length ? Math.min(...subset.map((cell) => cell.purityPercent)) : null;
    return {
      cells: subset.length,
      rejected: subset.filter((cell) => cell.status === "reject").length,
      review: subset.filter((cell) => cell.status === "review").length,
      pass: subset.filter((cell) => cell.status === "pass").length,
      meanPurityPercent: subset.length ? rounded(mean(subset.map((cell) => cell.purityPercent))) : null,
      lowestPurityPercent: lowest,
      maximumEdgeCoreDifferencePercentagePoints: subset.length
        ? Math.max(...subset.map((cell) => cell.absoluteEdgeCoreDifferencePercentagePoints))
        : null,
    };
  };
  const groups = {
    all: summary(acquired),
    occupied: summary(acquired.filter((cell) => cell.isDominantSubject)),
    subjectOrSpill: summary(acquired.filter((cell) => cell.isPossibleSubject)),
    subjectBoundary: summary(acquired.filter((cell) => cell.isSubjectBoundary)),
    empty: summary(acquired.filter((cell) => !cell.isDominantSubject)),
    emptyFarFromSubject: summary(acquired.filter((cell) => !cell.isPossibleSubject && !cell.isSubjectBoundary)),
  };
  const asDiagnostic = (cell) => ({
    x: cell.x,
    y: cell.y,
    classification: cell.classification,
    subjectBoundary: cell.isSubjectBoundary,
    status: cell.status,
    dominant: cell.dominant,
    purityPercent: cell.purityPercent,
    core: { dominant: cell.coreDominant, sharePercent: cell.dominantCorePercent },
    edge: { dominant: cell.edgeDominant, sharePercent: cell.dominantEdgePercent },
    edgeCoreDifferencePercentagePoints: cell.absoluteEdgeCoreDifferencePercentagePoints,
    largestMinority: cell.largestMinority,
    reasons: cell.reasons,
  });
  const rejected = acquired.filter((cell) => cell.status === "reject");
  const review = acquired.filter((cell) => cell.status === "review");
  return {
    status:
      !geometryAcquired || acquired.length !== cells.length
        ? "unscored-geometry"
        : rejected.length
          ? "reject-grid-fidelity"
          : review.length
            ? "review-grid-fidelity"
            : "pass-grid-fidelity",
    geometryAcquired,
    acquiredCells: acquired.length,
    unscoredCells: cells.filter((cell) => cell.acquisition !== "acquired"),
    thresholds: strictThresholds,
    artifactAcceptance:
      "These are empirical triage thresholds, not permission for intentional subdivisions. A candidate requires every guide/cell acquired, zero rejected cells, zero review cells, a source palette/alpha contract check, and human visual review of the source and native result. Detectable rejection remains actionable even if other cells were unscored.",
    coordinateConvention:
      "zero-based native cell coordinates x,y; source bounds are crop-relative when a crop was supplied",
    protocol:
      "Find enclosing high-coverage loose guide bands on both axes; exclude the measured guide extent and one fringe source pixel; classify every remaining source pixel to its nearest explicit palette color before majority selection. Edge is the outer 22% of the usable interior in either axis, core is the rest. Minority components are four-connected and normalized over the whole usable cell; groups are reported separately. For an opaque asset, a boundary is a four-neighbor palette boundary.",
    groups,
    rejectedCoordinates: rejected.map(asDiagnostic),
    reviewCoordinates: review.map(asDiagnostic),
    paletteCountsFromStrictMajority: Object.fromEntries(
      palette.map((color, index) => [color.name, acquired.filter((cell) => cell.dominantIndex === index).length]),
    ),
    rows: Array.from({ length: size }, (_, y) => cells.filter((cell) => cell.y === y)),
  };
}

export function strictOverlay(source, cells, horizontal, vertical) {
  const out = new PNG({ width: source.width, height: source.height });
  for (let i = 0; i < source.data.length; i += 4) {
    const alpha = source.data[i + 3] / 255;
    for (let c = 0; c < 3; c++)
      out.data[i + c] = Math.round((source.data[i + c] * alpha + 255 * (1 - alpha)) * 0.6 + 255 * 0.4);
    out.data[i + 3] = 255;
  }
  const pixel = (x, y, color) => {
    x = Math.round(x);
    y = Math.round(y);
    if (x < 0 || x >= out.width || y < 0 || y >= out.height) return;
    const i = (y * out.width + x) * 4;
    for (let c = 0; c < 3; c++) out.data[i + c] = color[c];
  };
  const rectangle = (x, y, width, height, color, thickness = 2) => {
    for (let inset = 0; inset < thickness; inset++) {
      for (let px = x + inset; px <= x + width - 1 - inset; px++) {
        pixel(px, y + inset, color);
        pixel(px, y + height - 1 - inset, color);
      }
      for (let py = y + inset; py <= y + height - 1 - inset; py++) {
        pixel(x + inset, py, color);
        pixel(x + width - 1 - inset, py, color);
      }
    }
  };
  for (const cell of cells) {
    if (cell.acquisition !== "acquired") {
      const x = Math.round(horizontal.origin + (cell.x + 0.5) * horizontal.pitch);
      const y = Math.round(vertical.origin + (cell.y + 0.5) * vertical.pitch);
      for (let offset = -5; offset <= 5; offset++) {
        pixel(x + offset, y + offset, [40, 80, 255]);
        pixel(x + offset, y - offset, [40, 80, 255]);
      }
      continue;
    }
    if (cell.status === "pass") continue;
    const color = cell.status === "reject" ? [235, 27, 48] : [240, 137, 0];
    const b = cell.usableBounds;
    rectangle(b.x, b.y, b.width, b.height, color, Math.max(2, Math.round(Math.min(b.width, b.height) / 22)));
    if (cell.largestMinority) {
      const b = cell.largestMinority.sourceBounds;
      for (let py = b.y; py < b.y + b.height; py += 3) pixel(b.x, py, [0, 130, 220]);
      for (let px = b.x; px < b.x + b.width; px += 3) pixel(px, b.y, [0, 130, 220]);
    }
  }
  return out;
}
