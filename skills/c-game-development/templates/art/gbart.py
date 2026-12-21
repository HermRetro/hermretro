"""Editable indexed pixel grids. Coordinates start at the upper left."""


def blank(width, height, ink=0):
    if width < 1 or height < 1:
        raise ValueError("Choose positive grid dimensions.")
    return [[ink] * width for _ in range(height)]


def grid(rows, key=None):
    """Turn an ASCII sketch into rows of indices. Supply any character mapping."""
    if key is None:
        key = {".": 0, " ": 0, "0": 0, "1": 1, "2": 2, "3": 3}
    pixels = []
    for y, row in enumerate(rows):
        if not row or (pixels and len(row) != len(pixels[0])):
            raise ValueError(f"Check width at row {y}.")
        try:
            pixels.append([key[c] for c in row])
        except KeyError as exc:
            raise ValueError(f"Unknown pixel {exc} at row {y}.") from exc
    if not pixels:
        raise ValueError("Supply at least one row.")
    return pixels


def blit(dst, src, x, y, *, transparent=None, flip_x=False, flip_y=False):
    """Stamp a clipped image. Pass transparent=0 for a sprite."""
    for j, row in enumerate(reversed(src) if flip_y else src, y):
        if 0 <= j < len(dst):
            for i, ink in enumerate(reversed(row) if flip_x else row, x):
                if ink != transparent and 0 <= i < len(dst[j]):
                    dst[j][i] = ink


def line(dst, x, y, end_x, end_y, ink):
    """Draw between integer endpoints, inclusive."""
    dx, dy = abs(end_x - x), -abs(end_y - y)
    sx, sy = (1 if x < end_x else -1), (1 if y < end_y else -1)
    error = dx + dy
    while True:
        if 0 <= y < len(dst) and 0 <= x < len(dst[y]):
            dst[y][x] = ink
        if (x, y) == (end_x, end_y):
            return
        twice = 2 * error
        if twice >= dy:
            error += dy
            x += sx
        if twice <= dx:
            error += dx
            y += sy
