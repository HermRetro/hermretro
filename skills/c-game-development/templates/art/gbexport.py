"""Write previews and copyable C data using the Python standard library."""

import re
import struct
import zlib
from pathlib import Path


def _chunk(kind, data):
    return struct.pack(">I", len(data)) + kind + data + struct.pack(">I", zlib.crc32(kind + data))


def _rgb(color, index):
    # bytes(integer) allocates that many zeros instead of validating a color.
    try:
        r, g, b = color
        return bytes((r, g, b))
    except (TypeError, ValueError, OverflowError) as error:
        raise ValueError(f"Color {index} needs an RGB triple with channels 0–255.") from error


def png(path, pixels, colors, scale=1):
    """Opaque RGB preview. For sprite transparency, composite on a background first."""
    if not pixels or not pixels[0] or type(scale) is not int or scale < 1:
        raise ValueError("Use a nonempty grid and positive integer scale.")
    width = len(pixels[0])
    rgb = [_rgb(color, index) for index, color in enumerate(colors)]
    if not rgb:
        raise ValueError("Use RGB triples.")
    raw = bytearray()
    for y, row in enumerate(pixels):
        if len(row) != width or any(not isinstance(i, int) or not 0 <= i < len(rgb) for i in row):
            raise ValueError(f"Check width and palette indices in row {y}.")
        raw.extend((b"\0" + b"".join(rgb[i] * scale for i in row)) * scale)
    header = struct.pack(">IIBBBBB", width * scale, len(pixels) * scale, 8, 2, 0, 0, 0)
    Path(path).write_bytes(
        b"\x89PNG\r\n\x1a\n" + _chunk(b"IHDR", header) + _chunk(b"IDAT", zlib.compress(raw)) + _chunk(b"IEND", b"")
    )


def c_array(name, data):
    """Return a C definition. Choose the destination file, bank and declarations yourself."""
    if not re.fullmatch(r"[A-Za-z_][A-Za-z0-9_]*", name):
        raise ValueError(f"Use a C identifier for the array name, got {name!r}.")
    if isinstance(data, (list, tuple)) and all(isinstance(item, (bytes, bytearray)) for item in data):
        data = b"".join(data)
    if isinstance(data, int):
        raise ValueError("Supply byte data, not a byte count.")
    data = bytes(data)
    if not data:
        raise ValueError(f"Empty C array {name}. Skip unused banks or use atlas.header(name).")
    rows = [", ".join(f"0x{b:02x}" for b in data[i:i + 16]) for i in range(0, len(data), 16)]
    return f"const unsigned char {name}[] = {{\n    " + ",\n    ".join(rows) + "\n};\n"
