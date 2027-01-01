"""Resolve tile orientation and transparent ink when baking a layered room."""

from .codec import decode_tiles
from .pixels import planar

# Tiled transforms, in display order: transpose, reflect along x, reflect along y.
HORIZONTAL, VERTICAL, DIAGONAL = 1, 2, 4


def pattern(art, pixels, mirror):
    for flags in (0, 32, 64, 96) if mirror else (0,):
        rows = pixels[::-1] if flags & 64 else pixels
        encoded = planar([line[::-1] for line in rows] if flags & 32 else rows)
        if encoded in art.static:
            return art.static[encoded], flags
    return art.allocate(planar(pixels)), 0


class Compositor:
    """Memoize by tile pair, never by map position. Preserve animation slots when no bake is needed."""

    def __init__(self, game):
        self.art = game.art
        self.color = game.target == "gbc"
        self.flips = {}
        self.blends = {}

    def pixels(self, record):
        tile, flags = record
        data = self.art.tiles[tile]
        if self.art.static.get(data) != tile:
            raise ValueError("cannot bake an animated tile. Use whole tiles or a separate sprite")
        rows = [[int(c) for c in line] for line in decode_tiles(data)]
        if flags & 32:
            rows = [row[::-1] for row in rows]
        if flags & 64:
            rows.reverse()
        return rows

    def transform(self, record, flip):
        if not flip:
            return record
        if self.color and not flip & DIAGONAL:
            return record[0], record[1] ^ (flip << 5)
        key = (record, flip)
        if key not in self.flips:
            rows = self.pixels(record)
            if flip & DIAGONAL:
                rows = list(zip(*rows, strict=True))
            if flip & HORIZONTAL:
                rows = [row[::-1] for row in rows]
            if flip & VERTICAL:
                rows.reverse()
            tile, attributes = pattern(self.art, rows, self.color)
            self.flips[key] = tile, (record[1] & ~96) | attributes
        return self.flips[key]

    def blend(self, lower, upper, ink):
        key = (lower, upper, ink)
        if key not in self.blends:
            over = self.pixels(upper)
            if all(pixel == ink for row in over for pixel in row):
                return lower
            if all(pixel != ink for row in over for pixel in row):
                return upper
            if (lower[1] & 7) != (upper[1] & 7):
                raise ValueError("transparent ink needs the same palette on both tiles")
            under = self.pixels(lower)
            rows = [[under[y][x] if c == ink else c for x, c in enumerate(row)] for y, row in enumerate(over)]
            tile, flags = pattern(self.art, rows, self.color)
            self.blends[key] = tile, (upper[1] & 7) | flags
        return self.blends[key]
