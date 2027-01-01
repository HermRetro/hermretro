"""Indexed drawing and background layers. Keep the artwork and tile layout independent."""

from math import isqrt

from .gbart import blank, blit, line
from .gbtiles import palette, tilemap


def rect(dst, x, y, w, h, ink, *, fill=True):
    if w <= 0 or h <= 0:
        return
    for j in range(max(y, 0), min(y + h, len(dst))):
        if fill or j in (y, y + h - 1):
            line(dst, x, j, x + w - 1, j, ink)
        else:
            for i in (x, x + w - 1):
                if 0 <= i < len(dst[j]):
                    dst[j][i] = ink


def disc(dst, x, y, radius, ink):
    if radius < 0:
        raise ValueError("Choose a nonnegative radius.")
    for j in range(max(0, y - radius), min(len(dst), y + radius + 1)):
        span = isqrt(radius**2 - (j - y) ** 2)
        line(dst, x - span, j, x + span, j, ink)


def compose(width, height, layers, *, base=0):
    """Paint (image, x, y, transparent index or None) in back-to-front order."""
    result = blank(width, height, base)
    for image, x, y, transparent in layers:
        blit(result, image, x, y, transparent=transparent)
    return result


def background(pixels, palettes, slots, *, first=0):
    """Pack one bank. One palette slot per tile, even when identical shapes share data."""
    data, ids = tilemap(pixels, first)
    if not 1 <= len(palettes) <= 8:
        raise ValueError("Supply one to eight background palettes.")
    if isinstance(slots, int):
        raise ValueError("Supply a sequence of palette slots, one per tile in row-major order.")
    attrs = bytes(slots)
    if len(attrs) != len(ids) or any(slot >= len(palettes) for slot in attrs):
        raise ValueError("Choose one available palette per tile, row-major.")
    return data, ids, attrs, b"".join(palette(colors) for colors in palettes)
