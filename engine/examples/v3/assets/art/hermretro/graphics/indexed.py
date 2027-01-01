"""Refine small pixel-art palettes without hiding high-contrast edges."""

from collections import Counter
from itertools import combinations
from math import comb

EDGE_THRESHOLD = 4096
STROKE_COST = EDGE_THRESHOLD * 8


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
        result.append(error + lost * STROKE_COST)
    return result


def boundaries(tiles, columns):
    """Store each high-contrast border pixel pair at both adjacent tiles."""
    edges = [[] for _ in tiles]
    for i, tile in enumerate(tiles):
        for j, horizontal in ((i - 1, True), (i - columns, False)):
            if j < 0 or (horizontal and not i % columns):
                continue
            for k in range(8):
                a = tile[8 * k if horizontal else k]
                b = tiles[j][8 * k + 7 if horizontal else 56 + k]
                if distance(a, b) > EDGE_THRESHOLD:
                    edges[i].append((a, j, b))
                    edges[j].append((b, i, a))
    return edges


def preserve_seams(tiles, columns, colors, banks, scores, assigns):
    """Resolve remaining losses across tile borders with the banks already paid for."""
    nearest = [{c: min(bank, key=lambda p: distance(c, p)) for c in colors} for bank in banks]
    borders = boundaries(tiles, columns)
    for i, links in enumerate(borders):
        if not links:
            continue
        neighbors = [(a, nearest[assigns[j]][b]) for a, j, b in links]
        current = assigns[i]
        if not any(nearest[current][a] == b for a, b in neighbors):
            continue
        totals = [
            scores[bank][i] + STROKE_COST * sum(nearest[j][a] == b for a, b in neighbors)
            for j, bank in enumerate(banks)
        ]
        best = min(totals)
        if best < totals[current]:
            assigns[i] = totals.index(best)


def refine(tiles, histograms, protected, palettes, columns):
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
    preserve_seams(tiles, columns, colors, selected, scores, assigns)
    return selected, assigns
