"""Game Boy Color tile data. No drawing conventions or runtime dependencies."""


def _tile(pixels, left, top):
    data = bytearray()
    for y in range(top, top + 8):
        lo = hi = 0
        for x in range(left, left + 8):
            ink = pixels[y][x]
            if not isinstance(ink, int) or not 0 <= ink <= 3:
                raise ValueError(f"Pixel ({x}, {y}) needs an index 0–3. Got {ink!r}.")
            lo = (lo << 1) | (ink & 1)
            hi = (hi << 1) | (ink >> 1)
        data.extend((lo, hi))
    return bytes(data)


def _blocks(pixels, height):
    width = len(pixels[0]) if pixels else 0
    if not width or width % 8 or len(pixels) % height or any(len(row) != width for row in pixels):
        bad = next((i for i, row in enumerate(pixels) if len(row) != width), None)
        issue = f"Row {bad} has width {len(pixels[bad])} instead of {width}." if bad is not None else f"Got {width}×{len(pixels)}."
        raise ValueError(f"Use a rectangular grid of whole 8×{height} blocks. {issue}")
    for y in range(0, len(pixels), height):
        for x in range(0, width, 8):
            yield _tile(pixels, x, y)
            if height == 16:
                yield _tile(pixels, x, y + 8)


def tiles(pixels, *, tall=False):
    """Row-major 2bpp bytes. tall=True keeps each 8×16 object's pair together."""
    if type(tall) is not bool:
        raise ValueError("Choose tall=True for 8×16 objects or omit it for 8×8.")
    return b"".join(_blocks(pixels, 16 if tall else 8))


def tilemap(pixels, first=0):
    """Return (deduplicated tile bytes, row-major map IDs) for one VRAM bank."""
    if type(first) is not int or not 0 <= first <= 255:
        raise ValueError("First tile ID must be 0–255.")
    unique = {}
    ids = bytearray()
    for tile in _blocks(pixels, 8):
        index = unique.setdefault(tile, first + len(unique))
        if index > 255:
            raise ValueError(f"Tile IDs exceed 255 starting at {first}. Split the map or use art.gbatlas.pack for both banks.")
        ids.append(index)
    return b"".join(unique), bytes(ids)


def palette(colors):
    """Four RGB8 triples to GBC little-endian colour bytes."""
    if len(colors) != 4:
        raise ValueError("One hardware palette has four entries, including sprite transparency.")
    data = bytearray()
    for r, g, b in colors:
        if any(not isinstance(c, int) or not 0 <= c <= 255 for c in (r, g, b)):
            raise ValueError("Use RGB channels 0–255.")
        word = (r >> 3) | ((g >> 3) << 5) | ((b >> 3) << 10)
        data.extend(word.to_bytes(2, "little"))
    return bytes(data)
