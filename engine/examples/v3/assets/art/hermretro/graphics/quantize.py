"""Fit colors across tiles. Each source color is snapped to a representable CGB value first."""

from collections import Counter
from dataclasses import dataclass
from math import isqrt

from PIL import Image

from ..compiler.contract import number
from .indexed import EDGE_THRESHOLD, distance, refine
from .pixels import palette

BAYER = ((0, 8, 2, 10), (12, 4, 14, 6), (3, 11, 1, 9), (15, 7, 13, 5))


def rgb(color):
    return tuple((v & 248) | (v >> 5) for v in color[:3])


def choose(histogram, protected, count=4):
    """Keep mandatory ink, then add the best represented missing contrasts."""
    result = list(protected)
    if len(result) > count:
        raise ValueError(f"Protect at most {count} colors")
    pool = histogram.copy()
    if not result and pool:
        result.append(max(pool, key=pool.get))
    for color in result:
        pool.pop(color, None)
    if pool and len(result) < count:
        errors = {c: min(distance(c, other) for other in result) for c in pool}
        while errors:
            best = max(errors, key=lambda c: pool[c] * errors[c])
            result.append(best)
            if len(result) == count:
                break
            del errors[best]
            for color, value in errors.items():
                errors[color] = min(value, distance(color, best))
    if not result:
        result = [(0, 0, 0)]
    return tuple(result + [result[-1]] * (count - len(result)))


def costs(histograms, colors):
    """A pixel color has the same error against this palette on every tile."""
    cache = {}
    result = []
    for histogram in histograms:
        error = 0
        for c, n in histogram.items():
            if c not in cache:
                cache[c] = min(distance(c, p) for p in colors)
            error += n * cache[c]
        result.append(error)
    return result


def group(tiles, slots, protected, columns):
    """Cluster complete tiles, so no tile ever requires two palettes."""
    histograms = [Counter(tile) for tile in tiles]
    # Preserve indexed artwork when each distinct tile palette already fits.
    exact = [tuple(sorted(set(hist).union(protected))) for hist in histograms]
    unique = list(dict.fromkeys(exact))
    if len(unique) <= slots and max(map(len, unique)) <= 4:
        return [palette(colors) for colors in unique], [unique.index(colors) for colors in exact]
    all_colors = Counter()
    for hist in histograms:
        all_colors.update(hist)
    palettes = [choose(all_colors, protected)]
    totals = [costs(histograms, palettes[0])]
    errors = totals[0]
    while len(palettes) < slots and max(errors) > 0:
        worst = errors.index(max(errors))
        new = choose(histograms[worst], protected)
        if new in palettes:
            break
        palettes.append(new)
        totals.append(costs(histograms, new))
        errors = list(map(min, errors, totals[-1]))
    for iteration in range(3):
        assignment = [row.index(min(row)) for row in zip(*totals, strict=True)]
        if iteration == 2:
            break
        merged = [Counter() for _ in palettes]
        for i, h in zip(assignment, histograms, strict=True):
            merged[i].update(h)
        improved = [choose(h, protected) if h else p for h, p in zip(merged, palettes, strict=True)]
        if improved == palettes:
            break
        totals = [
            old if p == q else costs(histograms, q)
            for old, p, q in zip(totals, palettes, improved, strict=True)
        ]
        palettes = improved
    if max(errors):
        return refine(tiles, histograms, protected, palettes, columns) or (palettes, assignment)
    return palettes, assignment


def pick(color, colors, x, y, dither):
    errors = [distance(color, p) for p in colors]
    a = errors.index(min(errors))
    if not dither or not errors[a]:
        return a
    b = min((i for i in range(len(colors)) if i != a), key=errors.__getitem__)
    if 16 * errors[a] > BAYER[y & 3][x & 3] * (errors[a] + errors[b]):
        return b
    return a


@dataclass
class Conversion:
    image: object
    patterns: list
    palettes: list
    indices: list
    lost: int
    error: int

    @property
    def preview(self):
        result = Image.new("RGB", self.image.size)
        columns = self.image.width // 8
        for i, (tile, group) in enumerate(zip(self.patterns, self.indices, strict=True)):
            ink = self.palettes[group]
            x, y = i % columns * 8, i // columns * 8
            piece = Image.new("RGB", (8, 8))
            piece.putdata([ink[value] for row in tile for value in row])
            result.paste(piece, (x, y))
        return result

    def proof(self, path):
        sheet = Image.new("RGB", (self.image.width * 2, self.image.height))
        sheet.paste(self.image)
        sheet.paste(self.preview, (self.image.width, 0))
        sheet.save(path)

    def report(self):
        return dict(
            width=self.image.width,
            height=self.image.height,
            palettes=len(set(self.palettes)),
            lostEdges=self.lost,
            maxError=self.error,
        )


def convert(source, *, slots=7, protect=(), dither=False, bands=False, proof=None, cache=None):
    number(slots, 1, 8, "palette slots")
    required = tuple(dict.fromkeys(map(rgb, palette(protect)))) if protect else ()
    image = source if isinstance(source, Image.Image) else Image.open(source)
    w, h = image.size
    if bands and (w, h) != (160, 144):
        raise ValueError("Illustrations need a 160 by 144 PNG")
    if not w or not h or w % 8 or h % 8 or w * h > 512 * 512:
        raise ValueError("Use 8-pixel multiples up to 262144 pixels per imported map")
    image = image.convert("RGB")
    args = (image, slots, required, bool(dither), bool(bands))
    fit = cache.fit(solve, *args) if cache is not None else solve(*args)
    result = Conversion(image, *fit)
    if proof:
        result.proof(proof)
    return result


def solve(image, slots, required, dither, bands):
    w, h = image.size
    raw = list(image.get_flattened_data() if hasattr(image, "get_flattened_data") else image.getdata())
    colors = [rgb(c) for c in raw]
    tiles = [
        [colors[(y + j) * w + x + i] for j in range(8) for i in range(8)]
        for y in range(0, h, 8)
        for x in range(0, w, 8)
    ]
    patterns, bank, indices = [], [], []
    painted = [None] * (w * h)
    stride = w // 8 if bands else len(tiles)
    for start in range(0, len(tiles), stride):
        chunk = tiles[start : start + stride]
        palettes, groups = group(chunk, slots, required, w // 8)
        indices.extend(len(bank) + i for i in groups)
        bank.extend(palettes + [palettes[-1]] * (slots - len(palettes)) if bands else palettes)
        for tile, n in zip(chunk, groups, strict=True):
            x, y = len(patterns) % (w // 8) * 8, len(patterns) // (w // 8) * 8
            pixels = []
            for j in range(8):
                line = []
                for i in range(8):
                    index = pick(tile[j * 8 + i], palettes[n], i, j, dither)
                    painted[(y + j) * w + x + i] = palettes[n][index]
                    line.append(index)
                pixels.append(line)
            patterns.append(pixels)
    lost = 0
    error = 0
    for i, (before, after) in enumerate(zip(raw, painted, strict=True)):
        error = max(error, distance(before, after))
        for previous in (i - 1 if i % w else -1, i - w):
            if (
                previous >= 0
                and after == painted[previous]
                and distance(before, raw[previous]) > EDGE_THRESHOLD
            ):
                lost += 1
    return patterns, bank, indices, lost, isqrt(error)
