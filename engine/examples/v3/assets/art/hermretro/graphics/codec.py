"""Round trips for game tables and plugin assets. The renderer uses the same pixel packing."""

from PIL import Image

from .pixels import COLORS, block, palette, pixels, planar, word


def _height(value):
    if type(value) is not int or value not in (8, 16):
        raise ValueError("Use height=8 for tiles or 16 for paired sprite tiles")


def encode_tiles(rows, *, height=8, colors=COLORS, sprite=False):
    """Pack whole pieces from left to right, then top to bottom. No deduplication or flips."""
    _height(height)
    image = pixels(rows, palette(colors), sprite)
    if len(image[0]) % 8 or len(image) % height:
        raise ValueError(f"Use complete 8 by {height} pixel pieces")
    return b"".join(
        planar(block(image, x, y, height))
        for y in range(0, len(image), height)
        for x in range(0, len(image[0]), 8)
    )


def decode_tiles(data, *, columns=1, height=8):
    """Return reusable rows of 0..3 digits from raw, interleaved Game Boy bytes."""
    _height(height)
    if type(columns) is not int or not 1 <= columns <= 512:
        raise ValueError("Give a sheet width of 1 to 512 columns of pieces")
    stride = columns * height * 2
    if not isinstance(data, (bytes, bytearray)) or not data or len(data) % stride or len(data) > 2**21:
        raise ValueError(f"Use whole rows of {stride} tile bytes each, up to 2 MiB")
    rows = []
    for base in range(0, len(data), stride):
        for y in range(height):
            line = bytearray()
            for pos in range(base + y * 2, base + stride, height * 2):
                low, high = data[pos], data[pos + 1]
                for bit in range(7, -1, -1):
                    line.append(48 + ((low >> bit) & 1) + 2 * ((high >> bit) & 1))
            rows.append(line.decode("ascii"))
    return rows


def encode_palette(colors):
    """One four-color CGB palette as little-endian RGB555, padded like g.palette."""
    return b"".join(word(rgb).to_bytes(2, "little") for rgb in palette(colors))


def preview_tiles(data, colors=COLORS, *, columns=1, height=8, sprite=False):
    """Return a PIL image at original resolution, using the quantized cartridge colors."""
    rows = decode_tiles(data, columns=columns, height=height)
    colors = [tuple((v & 248) | (v >> 5) for v in color) for color in palette(colors)]
    result = Image.frombytes("P", (8 * columns, len(rows)), bytes(int(c) for row in rows for c in row))
    result.putpalette([v for color in colors for v in color])
    if sprite:
        result.info["transparency"] = 0
    return result.convert("RGBA" if sprite else "RGB")


def verify_tiles(name, data, rows, height):
    expected = encode_tiles(rows, height=height)
    if data == expected:
        return
    if len(data) != len(expected):
        raise ValueError(f"{name}: got {len(data)} tile bytes, expected {len(expected)}")
    offset = next(i for i, byte in enumerate(data) if byte != expected[i])
    start = offset - offset % 16
    tile = expected[start : start + 16]
    hint = (
        "Interleave low then high for each row instead of grouping planes."
        if data[start : start + 16] == tile[::2] + tile[1::2]
        else "Compare decode_tiles(data) with the original pixels."
    )
    raise ValueError(
        f"{name}: tile {offset // 16}, row {offset % 16 // 2}, byte {offset}: "
        f"got {data[offset]:02x}, expected {expected[offset]:02x}. {hint}"
    )
