// Adapted from ModRetro Chromatic 1.0.35, evaluate-grid.mjs (MIT, see engine/LICENSE).
const maximumSearchCandidates = 25_000;
export const clamp = (value, minimum, maximum) => Math.min(maximum, Math.max(minimum, value));
export const mean = (values) => (values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : 0);
export const rounded = (value, digits = 2) => Number(value.toFixed(digits));
export const percent = (numerator, denominator) => (denominator ? rounded((numerator / denominator) * 100) : 0);
const distanceSquared = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2;
function guideMatch(r, g, b, a, guide, loose) {
  if (a < 200) return false;
  if (guide === "black")
    return Math.max(r, g, b) <= (loose ? 52 : 26) && Math.max(r, g, b) - Math.min(r, g, b) <= (loose ? 18 : 15);
  return loose ? r >= 155 && b >= 150 && g <= 130 && Math.min(r, b) - g >= 55 : r >= 215 && b >= 200 && g <= 70;
}

function smoothProfile(profile, radius) {
  return profile.map((value, index) => {
    let sum = 0;
    let count = 0;
    for (let pos = Math.max(0, index - radius); pos <= Math.min(profile.length - 1, index + radius); pos++) {
      sum += profile[pos];
      count++;
    }
    return sum / count;
  });
}

function searchOffsets(radius, step) {
  // A fractional search radius need not land on zero when stepped from -radius.
  // Always test the caller's expected grid before nearby alternatives.
  const values = [0];
  for (let offset = -radius; offset <= radius + step / 10; offset += step) {
    if (offset !== 0) values.push(offset);
  }
  return values;
}

export function profiles(png, expected, guide, cells) {
  const { width, height, data } = png;
  const xBounds = [
    clamp(Math.round(expected.x), 0, width - 1),
    clamp(Math.round(expected.x + cells * expected.pitchX), 0, width - 1),
  ];
  const yBounds = [
    clamp(Math.round(expected.y), 0, height - 1),
    clamp(Math.round(expected.y + cells * expected.pitchY), 0, height - 1),
  ];
  const columns = { strict: new Array(width).fill(0), loose: new Array(width).fill(0) };
  const rows = { strict: new Array(height).fill(0), loose: new Array(height).fill(0) };
  for (let y = 0; y < height; y++)
    for (let x = 0; x < width; x++) {
      if (!(y >= yBounds[0] && y <= yBounds[1]) && !(x >= xBounds[0] && x <= xBounds[1])) continue;
      const i = (y * width + x) * 4;
      const strict = guideMatch(data[i], data[i + 1], data[i + 2], data[i + 3], guide, false) ? 1 : 0;
      const loose = guideMatch(data[i], data[i + 1], data[i + 2], data[i + 3], guide, true) ? 1 : 0;
      if (y >= yBounds[0] && y <= yBounds[1]) {
        columns.strict[x] += strict;
        columns.loose[x] += loose;
      }
      if (x >= xBounds[0] && x <= xBounds[1]) {
        rows.strict[y] += strict;
        rows.loose[y] += loose;
      }
    }
  for (const values of Object.values(columns)) for (let x = 0; x < width; x++) values[x] /= yBounds[1] - yBounds[0] + 1;
  for (const values of Object.values(rows)) for (let y = 0; y < height; y++) values[y] /= xBounds[1] - xBounds[0] + 1;
  return { columns, rows, xBounds, yBounds };
}

export function detectAxis(profiles, origin, pitch, cells, scale, options) {
  const smooth = smoothProfile(profiles.loose, Math.max(1, Math.round(1.5 * scale)));
  const coverageAt = (position) => smooth[clamp(Math.round(position), 0, smooth.length - 1)];
  const phaseSearch = options.phaseSearch ?? Math.max(2, Math.min(30 * scale, pitch * 0.46));
  const pitchSearch = options.pitchSearch ?? Math.max(1, 5 * scale);
  const step = Math.max(0.25, 0.5 * scale);
  const candidateBound = (radius) => Math.floor((2 * radius + step / 10) / step) + 2;
  if (candidateBound(phaseSearch) * candidateBound(pitchSearch) > maximumSearchCandidates) {
    throw new Error(
      `Grid search exceeds the ${maximumSearchCandidates}-candidate budget per axis; reduce search bounds or correct grid`,
    );
  }
  let best = { merit: -Infinity };
  const phases = searchOffsets(phaseSearch, step);
  const pitches = searchOffsets(pitchSearch, step);
  for (const phase of phases)
    for (const delta of pitches) {
      const candidateOrigin = origin + phase;
      const candidatePitch = pitch + delta;
      if (candidateOrigin < 0 || candidateOrigin + candidatePitch * cells > smooth.length - 1 || candidatePitch < 4)
        continue;
      const coverages = Array.from({ length: cells + 1 }, (_, line) =>
        coverageAt(candidateOrigin + candidatePitch * line),
      );
      const worst = [...coverages].sort((a, b) => a - b).slice(0, Math.max(1, Math.ceil(coverages.length / 4)));
      const rawMerit = mean(coverages) * 0.76 + mean(worst) * 0.24;
      const regularization =
        (Math.abs(phase) / Math.max(phaseSearch, 1) + Math.abs(delta) / Math.max(pitchSearch, 1)) * 0.006;
      if (rawMerit - regularization > best.merit)
        best = { merit: rawMerit - regularization, rawMerit, origin: candidateOrigin, pitch: candidatePitch };
    }
  if (!Number.isFinite(best.merit)) best = { merit: 0, rawMerit: 0, origin, pitch };
  const lines = [];
  for (let line = 0; line <= cells; line++) {
    const expectedPosition = best.origin + best.pitch * line;
    const search = Math.max(3, Math.round(best.pitch * 0.2));
    const searchStart = Math.max(0, Math.round(expectedPosition) - search);
    const searchEnd = Math.min(smooth.length - 1, Math.round(expectedPosition) + search);
    let local = searchStart;
    // Smoothing is useful for the periodic fit, but must never place an actual guide
    // on a neighboring low-coverage pixel when a thin guide creates a smoothed plateau.
    // Search the unsmoothed projection first, using expected phase only for exact ties.
    for (let position = searchStart + 1; position <= searchEnd; position++) {
      if (
        profiles.loose[position] > profiles.loose[local] ||
        (profiles.loose[position] === profiles.loose[local] &&
          Math.abs(position - expectedPosition) < Math.abs(local - expectedPosition))
      )
        local = position;
    }
    const peak = profiles.loose[local] ?? 0;
    const threshold = Math.max(0.35, peak * 0.65);
    let first = local;
    let last = local;
    if (peak >= threshold) {
      while (first > 0 && profiles.loose[first - 1] >= threshold && local - first <= best.pitch / 3) first--;
      while (last + 1 < smooth.length && profiles.loose[last + 1] >= threshold && last - local <= best.pitch / 3)
        last++;
      const midpoint = (first + last) / 2;
      // Prefer the center of an equally strong run, but retain the actual raw peak.
      for (let position = first; position <= last; position++) {
        if (profiles.loose[position] !== peak) continue;
        const currentDistance = Math.abs(local - midpoint);
        const candidateDistance = Math.abs(position - midpoint);
        if (
          candidateDistance < currentDistance ||
          (candidateDistance === currentDistance &&
            Math.abs(position - expectedPosition) < Math.abs(local - expectedPosition))
        )
          local = position;
      }
    }
    lines.push({
      line,
      predictedPosition: rounded(expectedPosition),
      observedPosition: local,
      displacement: rounded(local - expectedPosition),
      looseCoveragePercent: percent(peak, 1),
      strictCoveragePercent: percent(profiles.strict[local] ?? 0, 1),
      visibleWidth: peak >= threshold ? last - first + 1 : null,
      visibleStart: peak >= threshold ? first : null,
      visibleEnd: peak >= threshold ? last : null,
    });
  }
  const strong = lines.filter((line) => line.looseCoveragePercent >= 55).length;
  const likely = best.rawMerit >= 0.43 && strong >= Math.ceil((cells + 1) * 0.65);
  return {
    likely,
    origin: rounded(likely ? best.origin : origin),
    pitch: rounded(likely ? best.pitch : pitch),
    fitOrigin: rounded(best.origin),
    fitPitch: rounded(best.pitch),
    fitMeanAndLowCoveragePercent: percent(best.rawMerit, 1),
    observedLineMethod:
      "Maximum unsmoothed loose projection within the fitted-line neighborhood; ties prefer the measured band center, then the fitted phase. Existing line thresholds are unchanged.",
    strongLines: strong,
    totalLines: cells + 1,
    maxLocalDisplacement: rounded(
      Math.max(
        ...lines.filter((line) => line.looseCoveragePercent >= 55).map((line) => Math.abs(line.displacement)),
        0,
      ),
    ),
    medianVisibleWidth: (() => {
      const widths = lines
        .map((line) => line.visibleWidth)
        .filter((width) => width !== null)
        .sort((a, b) => a - b);
      return widths.length ? widths[Math.floor(widths.length / 2)] : null;
    })(),
    lines,
  };
}

export function nearestColor(rgb, palette) {
  let index = 0;
  let distance = Infinity;
  for (let candidate = 0; candidate < palette.length; candidate++) {
    const next = distanceSquared(rgb, palette[candidate].rgb);
    if (next < distance) {
      distance = next;
      index = candidate;
    }
  }
  return { index, distance: Math.sqrt(distance) };
}

// Precompute palette-pair spans once, as a large image may need a mixture test for every source pixel.
export function mixtures(colors) {
  const pairs = [];
  for (let i = 0; i < colors.length; i++)
    for (let j = i + 1; j < colors.length; j++) {
      const a = colors[i];
      const span = colors[j].map((value, c) => value - a[c]);
      const lengthSquared = span.reduce((sum, value) => sum + value * value, 0);
      if (lengthSquared >= 2500) pairs.push({ a, span, lengthSquared });
    }
  return pairs;
}

function transitionColor(rgb, pairs) {
  for (const { a, span, lengthSquared } of pairs) {
    const t = (span[0] * (rgb[0] - a[0]) + span[1] * (rgb[1] - a[1]) + span[2] * (rgb[2] - a[2])) / lengthSquared;
    if (t < 0.15 || t > 0.85) continue;
    const r = rgb[0] - (a[0] + span[0] * t);
    const g = rgb[1] - (a[1] + span[1] * t);
    const b = rgb[2] - (a[2] + span[2] * t);
    if (r * r + g * g + b * b <= 18 ** 2) return true;
  }
  return false;
}
export function scanAlpha(png) {
  const { data, width, height } = png;
  let empty = 0;
  let partial = 0;
  let opaque = 0;
  const alphas = new Set();
  const rgbaColors = new Set();
  for (let index = 0; index < data.length; index += 4) {
    const alpha = data[index + 3];
    alphas.add(alpha);
    if (alpha === 0) empty++;
    else if (alpha === 255) opaque++;
    else partial++;
    rgbaColors.add(data.readUInt32BE(index));
  }
  const total = width * height;
  return {
    rgbaColorCount: rgbaColors.size,
    distinctAlphaCount: alphas.size,
    transparentPixels: empty,
    partiallyTransparentPixels: partial,
    opaquePixels: opaque,
    transparentPercent: percent(empty, total),
    partiallyTransparentPercent: percent(partial, total),
    opaquePercent: percent(opaque, total),
    hasActualTransparency: empty + partial > 0,
  };
}

export function countTop(counts) {
  let index = 0;
  for (let i = 1; i < counts.length; i++) if (counts[i] > counts[index]) index = i;
  return index;
}
export function sampleCell(png, x, y, geometry, palette, options) {
  const { width, height, data } = png;
  const left = geometry.x + geometry.pitchX * x;
  const top = geometry.y + geometry.pitchY * y;
  const margin = options.margin;
  const startX = clamp(Math.ceil(left + margin * geometry.pitchX), 0, width - 1);
  const endX = clamp(Math.floor(left + (1 - margin) * geometry.pitchX), 0, width - 1);
  const startY = clamp(Math.ceil(top + margin * geometry.pitchY), 0, height - 1);
  const endY = clamp(Math.floor(top + (1 - margin) * geometry.pitchY), 0, height - 1);
  const centerX = left + 0.5 * geometry.pitchX;
  const centerY = top + 0.5 * geometry.pitchY;
  const counts = new Array(palette.length).fill(0);
  const centerCounts = counts.slice();
  const exact = new Map();
  let sampled = 0;
  let centers = 0;
  let residual = 0;
  let offPalette = 0;
  let likelyTransition = 0;
  let guideInterior = 0;
  let boundaries = 0;
  let boundaryTransition = 0;
  let boundaryGuide = 0;
  let ignoredAlpha = 0;

  function position(px, py) {
    const index = (py * width + px) * 4;
    const rgba = [data[index], data[index + 1], data[index + 2], data[index + 3]];
    if (rgba[3] < 32 && options.transparentIndex !== -1)
      return { rgba, mapped: { index: options.transparentIndex, distance: 0 }, guideLike: false, transition: false };
    const mapped = nearestColor(rgba, palette);
    const guideLike = guideMatch(...rgba, options.guide, true);
    const transition = mapped.distance > 20 && transitionColor(rgba, options.mixtures);
    return { rgba, mapped, guideLike, transition };
  }
  for (let py = startY; py <= endY; py++)
    for (let px = startX; px <= endX; px++) {
      const { rgba, mapped, guideLike, transition } = position(px, py);
      sampled++;
      counts[mapped.index]++;
      residual += mapped.distance;
      if (mapped.distance > options.tolerance) offPalette++;
      if (transition) likelyTransition++;
      if (guideLike) guideInterior++;
      if (rgba[3] < 32) ignoredAlpha++;
      const key = rgba.join(",");
      exact.set(key, (exact.get(key) ?? 0) + 1);
      if (Math.abs(px - centerX) <= geometry.pitchX * 0.12 && Math.abs(py - centerY) <= geometry.pitchY * 0.12) {
        centers++;
        centerCounts[mapped.index]++;
      }
    }
  const ringMinX = clamp(Math.ceil(left + 0.08 * geometry.pitchX), 0, width - 1);
  const ringMaxX = clamp(Math.floor(left + 0.92 * geometry.pitchX), 0, width - 1);
  const ringMinY = clamp(Math.ceil(top + 0.08 * geometry.pitchY), 0, height - 1);
  const ringMaxY = clamp(Math.floor(top + 0.92 * geometry.pitchY), 0, height - 1);
  for (let py = ringMinY; py <= ringMaxY; py++)
    for (let px = ringMinX; px <= ringMaxX; px++) {
      if (px >= startX && px <= endX && py >= startY && py <= endY) continue;
      const { guideLike, transition } = position(px, py);
      boundaries++;
      if (guideLike) boundaryGuide++;
      if (transition) boundaryTransition++;
    }
  const majority = countTop(counts);
  const center = countTop(centerCounts);
  const centerPixel = position(clamp(Math.round(centerX), 0, width - 1), clamp(Math.round(centerY), 0, height - 1));
  let exactTop = ["", 0];
  for (const pair of exact) if (pair[1] > exactTop[1]) exactTop = pair;
  const representative = exactTop[0] ? exactTop[0].split(",").map(Number) : centerPixel.rgba;
  const sortedPalette = counts
    .map((count, index) => ({ name: palette[index].name, index, sharePercent: percent(count, sampled) }))
    .sort((a, b) => b.sharePercent - a.sharePercent);
  return {
    x,
    y,
    samplePixels: sampled,
    majority: palette[majority].name,
    majorityIndex: majority,
    dominantPalettePercent: percent(counts[majority], sampled),
    center: palette[center].name,
    centerIndex: center,
    centerDominantPalettePercent: percent(centerCounts[center], centers),
    centerPixel: {
      rgba: centerPixel.rgba,
      nearest: palette[centerPixel.mapped.index].name,
      residual: rounded(centerPixel.mapped.distance),
    },
    representativeRgba: representative,
    dominantExactRgbaPercent: percent(exactTop[1], sampled),
    meanPaletteResidual: rounded(residual / Math.max(1, sampled)),
    offPalettePercent: percent(offPalette, sampled),
    likelyTransitionInteriorPercent: percent(likelyTransition, sampled),
    guideLikeInteriorPercent: percent(guideInterior, sampled),
    transitionBoundaryRingPercent: percent(boundaryTransition, boundaries),
    guideLikeBoundaryRingPercent: percent(boundaryGuide, boundaries),
    transparentSourceInteriorPercent: percent(ignoredAlpha, sampled),
    nearestPaletteShares: sortedPalette,
  };
}
