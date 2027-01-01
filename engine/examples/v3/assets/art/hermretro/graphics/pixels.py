"""Indexed pixel art, PNGs, palette assignment and clipped multi-piece poses."""

from pathlib import Path

from PIL import Image

COLORS = "10182e 346483 79ccad ffe7aa"


def palette(value):
    colors = value.split() if isinstance(value, str) else value
    if not 1 <= len(colors) <= 4:
        raise ValueError("A palette holds 1 to 4 RRGGBB colors")
    result = []
    for color in colors:
        if isinstance(color, str):
            color = color.lstrip("#")
            if len(color) != 6:
                raise ValueError("Use six hex digits per color")
            color = bytes.fromhex(color)
        if (
            not isinstance(color, (tuple, list, bytes))
            or len(color) != 3
            or any(type(c) is not int or not 0 <= c <= 255 for c in color)
        ):
            raise ValueError("Use RGB triples with values from 0 to 255")
        result.append(tuple(color))
    return tuple(result + [result[-1]] * (4 - len(result)))


def word(rgb):
    return sum((v >> 3) << (i * 5) for i, v in enumerate(rgb))


def pixels(value, colors, sprite=False):
    if isinstance(value, Path | Image.Image) or (isinstance(value, str) and value.lower().endswith(".png")):
        im = value if isinstance(value, Image.Image) else Image.open(value)
        if im.width > 4096 or im.height > 4096:
            raise ValueError("Use PNGs up to 4096 pixels on each side")
        im = im.convert("RGBA")
        table = {}
        for pixel in im.get_flattened_data() if hasattr(im, "get_flattened_data") else im.getdata():
            if pixel not in table:
                distance = lambda i, pixel=pixel: sum((pixel[j] - colors[i][j]) ** 2 for j in range(3))
                table[pixel] = 0 if sprite and pixel[3] < 128 else min(range(int(sprite), 4), key=distance)
        return [[table[im.getpixel((x, y))] for x in range(im.width)] for y in range(im.height)]
    rows = value.split() if isinstance(value, str) else value
    if sprite and rows and all(isinstance(row, str) for row in rows):
        # Match canvas stamps. Index zero is transparent only on sprites.
        width = max(map(len, rows))
        rows = [row.ljust(width, ".") for row in rows]
    if not rows or not rows[0] or any(len(row) != len(rows[0]) for row in rows):
        raise ValueError("Use equal-length pixel rows")
    try:
        result = [[0 if c == "." else int(c) for c in row] for row in rows]
    except ValueError as exc:
        raise ValueError("Use . or 0 through 3 for pixels") from exc
    if any(not 0 <= c <= 3 for row in result for c in row):
        raise ValueError("Pixel index outside 0..3")
    return result


def planar(rows):
    return bytes(
        sum(((pixel >> plane) & 1) << (7 - x) for x, pixel in enumerate(row))
        for row in rows
        for plane in (0, 1)
    )


def block(rows, x, y, height=8):
    return [list(row[x : x + 8]) + [0] * (8 - len(row[x : x + 8])) for row in rows[y : y + height]] + [
        [0] * 8 for _ in range(height - len(rows[y : y + height]))
    ]
