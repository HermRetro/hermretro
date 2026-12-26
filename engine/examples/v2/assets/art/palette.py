"""Fit a drawing to the CGB's per-tile palettes without a tile-by-tile cost matrix."""

from collections import Counter
from functools import lru_cache


def rgb(color):
    """Convert hex or RGB(A) into the exact upper five bits the game will keep."""
    if isinstance(color, str):
        value = color.removeprefix("#")
        if len(value) != 6:
            raise ValueError(f"Use six hex digits for {color!r}")
        color = bytes.fromhex(value)
    r, g, b = color[:3]
    return r & 248, g & 248, b & 248


@lru_cache(maxsize=32768)
def lab(color):
    """Compare lightness and hue, also penalizing shifts of each CGB channel."""
    r, g, b = ((v / 248) ** 2.2 for v in color)
    l = (0.412 * r + 0.536 * g + 0.051 * b) ** (1 / 3)
    m = (0.212 * r + 0.681 * g + 0.107 * b) ** (1 / 3)
    s = (0.088 * r + 0.282 * g + 0.63 * b) ** (1 / 3)
    return (
        0.21 * l + 0.794 * m - 0.004 * s,
        1.978 * l - 2.429 * m + 0.451 * s,
        0.026 * l + 0.783 * m - 0.809 * s,
        *(0.6 * v / 248 for v in color),
    )


def gap(a, b):
    return sum((x - y) ** 2 for x, y in zip(a, b, strict=True))


def ordered(colors):
    return sorted(colors, key=lambda color: (lab(color), color))


def reduce_colors(counts, limit, initial=None):
    """Weighted clustering in perceptual space. Retain real colours from the painting."""
    if len(counts) <= limit:
        return ordered(counts)
    points = {c: lab(c) for c in counts}
    palette = list(initial or [max(counts, key=counts.get)])
    errors = {c: min(gap(p, lab(q)) for q in palette) for c, p in points.items()}
    while len(palette) < limit:
        next_color = max(counts, key=lambda c: counts[c] * errors[c])
        palette.append(next_color)
        for color, point in points.items():
            errors[color] = min(errors[color], gap(point, points[next_color]))

    def representative(group):
        mass = sum(counts[c] for c in group)
        centre = tuple(sum(points[c][i] * counts[c] for c in group) / mass for i in range(6))
        return min(group, key=lambda c: (gap(points[c], centre), c))

    for _ in range(3):
        groups = [[] for _ in palette]
        for color in counts:
            groups[nearest(color, palette)].append(color)
        refined = [representative(group) if group else old for group, old in zip(groups, palette, strict=True)]
        if refined == palette:
            break
        palette = refined
    return ordered(palette)


def nearest(color, palette):
    target = lab(color)
    return min(range(len(palette)), key=lambda i: gap(target, lab(palette[i])))


def _pack(counts, limit):
    # Small pixel drawings often fit exactly. Pack complete palettes first.
    groups = Counter(tuple(sorted(cell)) for cell in counts)
    palettes = []
    for group in sorted(groups, key=lambda g: (-len(g), -groups[g], g)):
        if len(group) > 4:
            return
        colors = set(group)
        fits = [p for p in palettes if len(p | colors) <= 4]
        if fits:
            max(fits, key=lambda p: len(p & colors)).update(colors)
        elif len(palettes) == limit:
            return
        else:
            palettes.append(colors)
    return [ordered(p) for p in palettes]


def _clusters(histograms, weights, limit):
    # Grow one palette at a time around the tile with the largest remaining
    # error. Each pass visits the unique cells once. Repeated areas have weight.
    palettes = []
    errors = [float("inf")] * len(weights)
    owners = [0] * len(weights)

    def assign(palette, owner):
        costs = {}
        for index, counts in enumerate(histograms):
            loss = 0
            for color, count in counts.items():
                if color not in costs:
                    costs[color] = min(gap(lab(color), lab(other)) for other in palette)
                loss += count * costs[color]
            if loss < errors[index]:
                owners[index], errors[index] = owner, loss

    index = weights.index(max(weights))
    trained = set()
    for i in range(min(limit, len(weights))):
        palette = reduce_colors(histograms[index], 4)
        palettes.append(palette)
        trained.add(index)
        assign(palette, i)
        if len(trained) == len(weights):
            break
        index = max((k for k in range(len(weights)) if k not in trained), key=lambda k: weights[k] * errors[k])
        if not errors[index]:
            break

    # Refit each palette using the actual pixels of its whole group. This
    # keeps thin outlines and repeated landmarks in the cost calculation.
    for _ in range(3):
        groups = [Counter() for _ in palettes]
        for owner, histogram, weight in zip(owners, histograms, weights, strict=True):
            for color, frequency in histogram.items():
                groups[owner][color] += weight * frequency
        refined = [
            reduce_colors(counts, 4, old) if counts else old for counts, old in zip(groups, palettes, strict=True)
        ]
        if palettes == refined:
            break
        palettes = refined
        errors = [float("inf")] * len(weights)
        for i, palette in enumerate(palettes):
            assign(palette, i)
    return palettes


def fit(cells, most):
    """Return palettes, per-cell palette and indices, and the number of colour sets seen."""
    if not cells or not 1 <= most <= 7:
        raise ValueError("Supply a drawing and 1 to 7 background palettes")
    cells = [tuple(map(rgb, cell)) for cell in cells]
    weights = Counter(cells)
    histograms = [Counter(cell) for cell in weights]
    palettes = _pack(histograms, most)
    wanted = len(palettes) if palettes else len({frozenset(h) for h in histograms})
    if not palettes:
        palettes = _clusters(histograms, list(weights.values()), most)

    # Only compare to the final hardware palettes. Cache once per input colour.
    choices = []
    colors = {c for hist in histograms for c in hist}
    for palette in palettes:
        lookup = {}
        for color in colors:
            i = nearest(color, palette)
            lookup[color] = i, gap(lab(color), lab(palette[i]))
        choices.append(lookup)

    done = {}
    for cell, histogram in zip(weights, histograms, strict=True):
        costs = [sum(table[c][1] * n for c, n in histogram.items()) for table in choices]
        i = costs.index(min(costs))
        done[cell] = i, tuple(choices[i][c][0] for c in cell), costs[i] > 0
    return palettes, [done[c] for c in cells], wanted


def see_through(palettes, cells, ahead):
    """Give the edge around each foreground shape colour 0 so sprites can show through it."""
    beside = {}
    for index, mask in ahead.items():
        palette, tile, _ = cells[index]
        seen = beside.setdefault(palette, [0] * 4)
        for value, drawn in zip(tile, mask, strict=True):
            seen[value] += not drawn
    for i, seen in beside.items():
        k = seen.index(max(seen))
        order = [k, *(v for v in range(len(palettes[i])) if v != k)]
        palettes[i][:] = [palettes[i][v] for v in order]
        if len(palettes[i]) == 1:
            palettes[i].append(palettes[i][0])
        cells[:] = [
            (p, tuple(map(order.index, tile)), lost) if p == i else (p, tile, lost) for p, tile, lost in cells
        ]
    for index, mask in ahead.items():
        p, tile, lost = cells[index]
        other = 1 + nearest(palettes[p][0], palettes[p][1:])
        cells[index] = p, tuple((v or other) if drawn else 0 for v, drawn in zip(tile, mask, strict=True)), lost


def merge(tiles, most):
    """Merge similar 2-bit patterns. Keep an unbroken mapping to each survivor."""
    if most < 1 or len(tiles) > 2 * most:
        raise ValueError(f"{len(tiles)} different tiles, {most} fit. Reuse more of the picture.")
    if len(tiles) <= most:
        return tiles, list(range(len(tiles)))

    def masks(tile):
        return tuple(sum(1 << i for i, v in enumerate(tile) if v >= n) for n in (1, 2, 3))

    # XOR of threshold masks counts the exact sum of absolute index gaps.
    # 193 buckets avoid building and sorting hundreds of thousands of triples.
    grouped = [[] for _ in range(193)]
    planes = [masks(t) for t in tiles]
    for i, (a, b, c) in enumerate(planes):
        for j in range(i):
            x, y, z = planes[j]
            distance = (a ^ x).bit_count() + (b ^ y).bit_count() + (c ^ z).bit_count()
            grouped[distance].append((i, j))

    removed = {}
    for group in grouped:
        for i, j in group:
            if i in removed or j in removed:
                continue
            removed[i] = j
            if len(tiles) - len(removed) == most:
                break
        if len(tiles) - len(removed) == most:
            break
    kept = [i for i in range(len(tiles)) if i not in removed]
    indices = {i: n for n, i in enumerate(kept)}
    for i in reversed(removed):
        indices[i] = indices[removed[i]]
    return [tiles[i] for i in kept], [indices[i] for i in range(len(tiles))]
