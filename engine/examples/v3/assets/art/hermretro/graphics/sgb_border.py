"""Pack a Super Game Boy frame without using the game's tile or palette budgets."""

from pathlib import Path

from PIL import Image

from .pixels import palette, planar, word

WIDTH, HEIGHT = 256, 224


def _colors(values):
    """Reserve zero for the transparent screen. Number visible inks from 1."""
    if isinstance(values, str):
        values = [values]
    if not isinstance(values, (list, tuple)) or len(values) > 3:
        raise ValueError("Use up to three border palettes of 1–15 visible colors each")
    groups = []
    for line in values:
        line = line.split() if isinstance(line, str) else line
        if not isinstance(line, (list, tuple)) or not 1 <= len(line) <= 15:
            raise ValueError("A border palette needs 1–15 visible RGB colors")
        colors = [word(palette([item])[0]) for item in line]
        if len(set(colors)) != len(colors):
            raise ValueError("Use distinct RGB555 colors within each border palette")
        groups.append(colors)
    return groups


def _picture(image, groups):
    if isinstance(image, (Path, str)):
        with Image.open(image) as source:
            if source.size != (WIDTH, HEIGHT):
                raise ValueError("Use a 256×224 border image")
            image = source.convert("RGBA")
    if isinstance(image, Image.Image):
        if image.size != (WIDTH, HEIGHT):
            raise ValueError("Use a 256×224 border image")
        rgba = image.convert("RGBA").load()
        return lambda x, y: word(rgba[x, y][:3]) if rgba[x, y][3] >= 128 else None
    if not groups or not isinstance(image, (list, tuple)) or len(image) != HEIGHT:
        raise ValueError("Supply a 256×224 PNG or indexed rows and a border palette")
    if any(not isinstance(row, str) or len(row) != WIDTH for row in image):
        raise ValueError("Give 224 rows of 256 border pixels")
    inks = [n for group in groups for n in group]
    if len(groups) > 1:
        raise ValueError("Give one palette for indexed rows. Use a PNG for multiple border palettes")
    lookup = {f"{i:x}": ink for i, ink in enumerate(inks, 1)}
    lookup.update({"0": None, ".": None})

    def pixel(x, y):
        key = image[y][x].lower()
        if key not in lookup:
            raise ValueError(f"Border pixel ({x},{y}): use . or ink 1 to {len(inks):x}")
        return lookup[key]

    return pixel


def _banks(tiles, supplied):
    if supplied:
        return supplied
    # Fold subsets and reuse the closest fit. An explicit assignment also
    # accepts a valid packing if this bounded greedy pass cannot find one.
    needs = {frozenset(tile) - {None} for tile in tiles}
    banks = []
    for group in sorted(needs, key=lambda s: (-len(s), sorted(s))):
        if len(group) > 15:
            raise ValueError("One border tile uses more than 15 visible colors")
        choices = [bank for bank in banks if len(bank | group) <= 15]
        if choices:
            max(choices, key=lambda bank: len(bank & group)).update(group)
        elif len(banks) < 3:
            banks.append(set(group))
        else:
            raise ValueError("Could not fit the border into three palettes. Reduce colors or supply palettes")
    return [sorted(bank) for bank in banks]


def _tile(pixels):
    rows = [pixels[i : i + 8] for i in range(0, 64, 8)]
    return planar(rows) + planar([[n >> 2 for n in row] for row in rows])


def _place(known, pieces, pixels):
    if pixels in known:
        return known[pixels]
    index = len(pieces)
    if index == 256:
        raise ValueError("Border exceeds 256 tiles including the blank tile. Repeat or mirror more pieces")
    pieces.append(_tile(pixels))
    for flip, offset in enumerate((0, 7, 56, 63)):
        known.setdefault(tuple(pixels[i ^ offset] for i in range(64)), index | flip << 14)
    return index


def border(image, palettes):
    """Return the two CHR_TRN banks and PCT_TRN data, omitting unreferenced tile bytes."""
    supplied = _colors(palettes)
    pixel = _picture(image, supplied)
    blank = (None,) * 64
    tiles = []
    for y in range(0, HEIGHT, 8):
        for x in range(0, WIDTH, 8):
            if 48 <= x < 208 and 40 <= y < 184:
                tiles.append(blank)
            else:
                tiles.append(tuple(pixel(x + i % 8, y + i // 8) for i in range(64)))
    banks = _banks(tiles, supplied)
    pieces = []
    known = {}
    _place(known, pieces, (0,) * 64)
    data = bytearray(0x800 + 96)
    for i, tile in enumerate(tiles):
        inks = set(tile) - {None}
        match = next((j for j, bank in enumerate(banks) if inks.issubset(bank)), None)
        if match is None:
            raise ValueError(f"No supplied border palette fits tile ({i % 32},{i // 32})")
        colors = [None, *banks[match]]
        entry = _place(known, pieces, tuple(colors.index(value) for value in tile))
        data[i * 2 : i * 2 + 2] = (entry | (4 + match) << 10).to_bytes(2, "little")
    for index, bank in enumerate(banks):
        for i, color in enumerate(bank, 1):
            offset = 0x800 + index * 32 + i * 2
            data[offset : offset + 2] = color.to_bytes(2, "little")
    return b"".join(pieces), bytes(data)
