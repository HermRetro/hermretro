"""Fit colors across tiles. Each source color is snapped to a representable CGB value first."""

from collections import Counter
from dataclasses import dataclass
from math import isqrt

from PIL import Image

from ..compiler.contract import number
from .pixels import palette

BAYER = ((0, 8, 2, 10), (12, 4, 14, 6), (3, 11, 1, 9), (15, 7, 13, 5))


def rgb(color):
    return tuple((v & 248) | (v >> 5) for v in color[:3])


def distance(a, b):
    return (a[0] - b[0]) ** 2 + 2 * (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2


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
    while len(result) < count and pool:
        best = max(pool, key=lambda c: pool[c] * min(distance(c, other) for other in result))
        result.append(best)
        del pool[best]
    if not result:
        result = [(0, 0, 0)]
    return tuple(result + [result[-1]] * (count - len(result)))


def cost(histogram, colors):
    return sum(n * min(distance(c, p) for p in colors) for c, n in histogram.items())


def group(tiles, slots, protected):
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
    errors = [cost(hist, palettes[0]) for hist in histograms]
    while len(palettes) < slots and max(errors) > 0:
        worst = errors.index(max(errors))
        new = choose(histograms[worst], protected)
        if new in palettes:
            break
        palettes.append(new)
        errors = [min(e, cost(h, new)) for h, e in zip(histograms, errors, strict=True)]
    for _ in range(2):
        assignment = [min(range(len(palettes)), key=lambda i, h=h: cost(h, palettes[i])) for h in histograms]
        merged = [Counter() for _ in palettes]
        for i, h in zip(assignment, histograms, strict=True):
            merged[i].update(h)
        improved = [choose(h, protected) if h else p for h, p in zip(merged, palettes, strict=True)]
        if improved == palettes:
            break
        palettes = improved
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
    preview: object
    patterns: list
    palettes: list
    indices: list
    lost: int
    error: int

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


def convert(source, *, slots=7, protect=(), dither=False, bands=False, proof=None):
    number(slots, 1, 8, "palette slots")
    required = tuple(dict.fromkeys(map(rgb, palette(protect)))) if protect else ()
    image = source if isinstance(source, Image.Image) else Image.open(source)
    w, h = image.size
    if bands and (w, h) != (160, 144):
        raise ValueError("Illustrations need a 160 by 144 PNG")
    if not w or not h or w % 8 or h % 8 or w * h > 512 * 512:
        raise ValueError("Use 8-pixel multiples up to 262144 pixels per imported map")
    image = image.convert("RGB")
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
        palettes, groups = group(chunk, slots, required)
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
    preview = Image.new("RGB", image.size)
    preview.putdata(painted)
    lost = 0
    error = 0
    for i, (before, after) in enumerate(zip(raw, painted, strict=True)):
        error = max(error, distance(before, after))
        for previous in (i - 1 if i % w else -1, i - w):
            if previous >= 0 and after == painted[previous] and distance(before, raw[previous]) > 4096:
                lost += 1
    result = Conversion(image, preview, patterns, bank, indices, lost, isqrt(error))
    if proof:
        result.proof(proof)
    return result
