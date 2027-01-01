"""Game Boy Color tile data. No drawing conventions or runtime dependencies."""

from collections.abc import Mapping, Sequence, Set


def _tile(pixels, left, top):
    data = bytearray()
    for y in range(top, top + 8):
        lo = hi = 0
        for x in range(left, left + 8):
            ink = pixels[y][x]
            if not isinstance(ink, int) or not 0 <= ink <= 3:
                hint = " Decode ASCII rows with art.gbart.grid(rows)." if isinstance(ink, str) else ""
                raise ValueError(f"Pixel ({x}, {y}) needs an index 0–3. Got {ink!r}.{hint}")
            lo = (lo << 1) | (ink & 1)
            hi = (hi << 1) | (ink >> 1)
        data.extend((lo, hi))
    return bytes(data)


def dimensions(pixels, *, tall=False):
    """Check the whole rectangle before encoding any blocks. Return its pixel dimensions."""
    if type(tall) is not bool:
        raise ValueError("Choose tall=True for 8×16 objects or omit it for 8×8.")
    height = 16 if tall else 8
    if isinstance(pixels, str):
        raise ValueError("Decode the ASCII sketch with art.gbart.grid(text) first.")
    if not isinstance(pixels, Sequence):
        raise ValueError("Supply a rectangular grid of pixel rows.")
    width = 0
    for i, row in enumerate(pixels):
        if not isinstance(row, Sequence):
            raise ValueError(f"Supply a rectangular grid of pixel rows. Check row {i}.")
        if not i:
            width = len(row)
        elif len(row) != width:
            raise ValueError(f"Row {i} has width {len(row)} instead of {width}. Use grid(rows, pad=0) for ASCII.")
    if not width or width % 8 or len(pixels) % height:
        raise ValueError(f"Use a rectangular grid of whole 8×{height} blocks. Got {width}×{len(pixels)}.")
    return width, len(pixels)


def _blocks(pixels, tall):
    width, rows = dimensions(pixels, tall=tall)
    height = 16 if tall else 8
    for y in range(0, rows, height):
        for x in range(0, width, 8):
            yield _tile(pixels, x, y)
            if height == 16:
                yield _tile(pixels, x, y + 8)


def tiles(pixels, *, tall=False):
    """Row-major 2bpp bytes. tall=True keeps each 8×16 object's pair together."""
    return b"".join(_blocks(pixels, tall))


def tilemap(pixels, first=0):
    """Return (deduplicated tile bytes, row-major map IDs) for one VRAM bank."""
    if type(first) is not int or not 0 <= first <= 255:
        raise ValueError("First tile ID must be 0–255.")
    unique = {}
    ids = bytearray()
    for tile in _blocks(pixels, False):
        index = unique.setdefault(tile, first + len(unique))
        if index > 255:
            y, x = divmod(len(ids), len(pixels[0]) // 8)
            raise ValueError(
                f"Tile IDs exceed 255 at cell ({x},{y}), {256 - first} available from ID {first}. "
                "Split the map or use art.gbatlas.pack for both banks."
            )
        ids.append(index)
    return b"".join(unique), bytes(ids)


def rgb8(color, index=0):
    """Normalize an RGB triple or #RRGGBB to a tuple. Never guess the format of packed integers."""
    if isinstance(color, (Set, Mapping)):
        raise ValueError(f"Color {index} needs an ordered RGB triple.")
    try:
        if isinstance(color, str) and color.startswith("#") and len(color) == 7:
            color = bytes.fromhex(color[1:])
        r, g, b = color
    except (TypeError, ValueError) as error:
        raise ValueError(f"Color {index} needs an RGB triple with channels 0–255 or #RRGGBB.") from error
    if any(not isinstance(c, int) or not 0 <= c <= 255 for c in (r, g, b)):
        raise ValueError(f"Color {index} needs RGB channels 0–255. Use original RGB8 colors for PNGs.")
    return r, g, b


def rgb555(colors):
    """Validate four RGB8 triples and return the RGB5 triples the hardware displays."""
    if not isinstance(colors, Sequence) or len(colors) != 4:
        raise ValueError("One hardware palette has four entries, including sprite transparency.")
    result = []
    for index, color in enumerate(colors):
        r, g, b = rgb8(color, index)
        result.append((r >> 3, g >> 3, b >> 3))
    return result


def palette(colors):
    """Four RGB8 triples to GBC little-endian colour bytes."""
    return b"".join((r | g << 5 | b << 10).to_bytes(2, "little") for r, g, b in rgb555(colors))
