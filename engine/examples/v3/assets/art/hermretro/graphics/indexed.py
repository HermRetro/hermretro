"""Refine small pixel-art palettes without hiding high-contrast interior edges."""

from collections import Counter
from itertools import combinations
from math import comb

EDGE_THRESHOLD = 4096


def distance(a, b):
    return (a[0] - b[0]) ** 2 + 2 * (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2


def contours(tile):
    """Count horizontal and vertical edges inside one 8x8 tile."""
    edges = Counter()
    for i, color in enumerate(tile):
        for j in (i - 1 if i % 8 else -1, i - 8):
            if j >= 0 and distance(color, tile[j]) > EDGE_THRESHOLD:
                edges[color, tile[j]] += 1
    return edges


def costs(bank, colors, samples):
    nearest = {c: min(bank, key=lambda p: distance(c, p)) for c in colors}
    losses = {c: distance(c, nearest[c]) for c in colors}
    result = []
    for counts, edges in samples:
        error = sum(n * losses[c] for c, n in counts.items())
        lost = sum(n for (a, b), n in edges.items() if nearest[a] == nearest[b])
        # Prefer a small change in hue over flattening a one-pixel stroke.
        result.append(error + lost * EDGE_THRESHOLD * 8)
    return result


def refine(tiles, histograms, protected, palettes):
    """Exchange one four-color bank at a time, with a fixed work budget per picture."""
    colors = set()
    for hist in histograms:
        colors.update(hist)
        if len(colors) > 16:
            return None
    optional = sorted(colors.difference(protected))
    free = 4 - len(protected)
    if not free or len(optional) <= free:
        return None
    # A continuous-tone image or large map keeps the linear clustering path.
    if comb(len(optional), free) * len(tiles) * len(palettes) > 600_000:
        return None
    samples = [(h, contours(t)) for h, t in zip(histograms, tiles, strict=True)]
    candidates = {protected + other for other in combinations(optional, free)}
    scores = {p: costs(p, colors, samples) for p in sorted(candidates.union(palettes))}
    selected = palettes.copy()
    for _ in range(2):
        changed = False
        for i, current in enumerate(selected):
            others = [scores[p] for j, p in enumerate(selected) if i != j]
            if others:
                best = list(map(min, zip(*others, strict=True)))
                losses = {p: sum(map(min, row, best)) for p, row in scores.items()}
            else:
                losses = {p: sum(row) for p, row in scores.items()}
            choice = min(losses, key=losses.get)
            if losses[choice] < losses[current]:
                selected[i] = choice
                changed = True
        if not changed:
            break
    assigns = [row.index(min(row)) for row in zip(*(scores[p] for p in selected), strict=True)]
    return selected, assigns
