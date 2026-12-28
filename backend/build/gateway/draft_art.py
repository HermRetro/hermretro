"""Original, reusable game pixels. Nothing here chooses a subject or draws from a preset."""

from __future__ import annotations

import re
import struct
import zlib
from dataclasses import dataclass
from pathlib import Path

from ... import game, library
from ...system import engines
from ..plan_fields import StageError

MAX_BYTES = 512 << 10
_MAX_PIXELS = 512 * 512
_CLEAR = bytes(4)


def invalid(reason):
    return StageError("INVALID", reason)


def _chunk(tag, data):
    return struct.pack(">I", len(data)) + tag + data + struct.pack(">I", zlib.crc32(tag + data))


@dataclass(frozen=True)
class Picture:
    width: int
    height: int
    pixels: bytes
    frames: int = 1
    fps: int = 0

    def png(self):
        """Frames stack vertically. Decode just once, even when replaying an animation."""
        stride = self.width * 4
        header = struct.pack(">IIBBBBB", self.width, self.height * self.frames, 8, 6, 0, 0, 0)
        rows = b"".join(b"\0" + self.pixels[i : i + stride] for i in range(0, len(self.pixels), stride))
        data = game.PNG_MAGIC + _chunk(b"IHDR", header) + _chunk(b"IDAT", zlib.compress(rows, 3)) + _chunk(b"IEND", b"")
        if len(data) > MAX_BYTES:
            raise invalid("Use a smaller picture or shorter capture.")
        return data

    def check(self):
        if self.pixels == self.pixels[:4] * (len(self.pixels) // 4):
            raise invalid("Blank picture. Give the player a visible example.")
        if self.frames > 1:
            size = self.width * self.height * 4
            if self.pixels == self.pixels[:size] * self.frames:
                raise invalid("This clip never changes. Adjust the inputs or capture window, or show a still.")
        return self


def colors(value: str) -> list[bytes]:
    fields = [field.removeprefix("#") for field in re.split(r"[,\s]+", value.strip())]
    if not 2 <= len(fields) <= 16 or any(not re.fullmatch(r"[a-fA-F0-9]{3}(?:[a-fA-F0-9]{3})?", c) for c in fields):
        raise invalid("Give 2–16 RGB colours, e.g. 124,38b,ffc.")
    return [bytes.fromhex("".join(c * 2 for c in field) if len(field) == 3 else field) + b"\xff" for field in fields]


def indexed(rows: str, palette: list[bytes]) -> Picture:
    lines = rows.lower().split("/")
    width, height = len(lines[0]), len(lines)
    if not 1 <= width <= 160 or height > 144 or any(len(row) != width for row in lines):
        raise invalid("Give equal-width pixel rows separated by /, up to 160×144.")
    table = {f"{i:x}": value for i, value in enumerate(palette)}
    table["."] = _CLEAR
    try:
        return Picture(width, height, b"".join(table[c] for line in lines for c in line))
    except KeyError as error:
        raise invalid(f"Unknown pixel {error.args[0]!r}. Use 0–{len(palette) - 1:x} or . for clear.") from error


def project_picture(root: Path | None, engine: str, name: str) -> Picture:
    if root is None:
        raise invalid("Before creation use original pixels, scenes or lines.")
    path = root / name
    try:
        if path.suffix.lower() != ".png" or not library.workspace.allowed(root, engine, str(path)):
            raise ValueError
        data = library.read_source(path, MAX_BYTES)
        size = game.game_cover.png_size(data)
        if not size or max(size) > 4096 or not 0 < size[0] * size[1] <= _MAX_PIXELS:
            raise ValueError
        width, height, pixels = game.game_cover.decode_png(data)
    except (OSError, ValueError, RuntimeError, IndexError, struct.error) as error:
        raise invalid("Use this game's non-interlaced PNG (up to 512 KiB and 262144 pixels).") from error
    # GB Studio reserves this green for transparency only on native sprite sheets.
    sprite = engines.of(engine).format == "gbstudio" and path.is_relative_to(root / "assets/sprites")
    rgba = b"".join(
        _CLEAR if not pixel[3] or (sprite and pixel[:3] == (0x65, 0xFF, 0)) else bytes(pixel) for pixel in pixels
    )
    return Picture(width, height, rgba)


def _recolor(picture: Picture, palette: str) -> Picture:
    source = picture.pixels
    pixels = [source[i : i + 4] for i in range(0, len(source), 4)]
    shades = {pixel[:3] for pixel in pixels if pixel[3]}
    replacements = colors(palette)
    if len(replacements) != len(shades):
        raise invalid(f"Supply one replacement per opaque colour, darkest first ({len(shades)} in this picture).")
    order = sorted(shades, key=lambda rgb: (299 * rgb[0] + 587 * rgb[1] + 114 * rgb[2], rgb))
    table = dict(zip(order, replacements, strict=True))
    remapped = b"".join(table[p[:3]][:3] + p[3:] if p[3] else p for p in pixels)
    return Picture(picture.width, picture.height, remapped)


def _strip(picture, spec):
    match = re.fullmatch(r"strip:(\d{1,2}):(\d{1,2})", spec)
    if not match:
        raise invalid("Use strip:frames:fps for horizontal sprite strips.")
    count, fps = map(int, match.groups())
    if not (2 <= count <= 32 and 1 <= fps <= 30) or picture.width % count:
        raise invalid("Supply 2–32 equal-sized frames at 1–30 fps.")
    stride = picture.width * 4
    span = stride // count
    pixels = b"".join(
        picture.pixels[i : i + span] for x in range(0, stride, span) for i in range(x, len(picture.pixels), stride)
    )
    return Picture(picture.width // count, picture.height, pixels, count, fps)


def _layout(root, engine, base):
    """One real project sheet, shared by all candidates. Keep the exact recipe for the selected map."""
    spec, _, path = base.partition(" ")
    match = re.fullmatch(r"tiles:(\d{1,2})(?::(\d{1,5}(?:,\d{1,5}){0,15}))?", spec)
    if not match or not path or len(path) > 512 or any(ord(c) < 32 for c in path):
        raise invalid("Use tiles:size path.png or tiles:size:0,2,7 path.png with row-major tile IDs.")
    side = int(match[1])
    sheet = project_picture(root, engine, path)
    if not side or sheet.width % side or sheet.height % side:
        raise invalid("Use a tile size that divides both dimensions of the sheet.")
    across = sheet.width // side
    count = across * (sheet.height // side)
    ids = [int(x) for x in match[2].split(",")] if match[2] else range(min(count, 16))
    if max(ids) >= count:
        raise invalid("Use tile IDs present in the project sheet, starting at 0.")

    def tile(index):
        row, column = divmod(index, across)
        start = (row * sheet.width + column) * side * 4
        stride = sheet.width * 4
        return [sheet.pixels[pos : pos + side * 4] for pos in range(start, start + side * stride, stride)]

    tiles = {f"{i:x}": tile(index) for i, index in enumerate(ids)}

    def draw(value):
        rows = value.lower().split("/")
        width, height = len(rows[0]) * side, len(rows) * side
        if (
            not width
            or width * height > _MAX_PIXELS
            or max(width, height) > 4096
            or any(len(row) * side != width for row in rows)
        ):
            raise invalid("Use equal-width tile rows separated by /, up to 262144 pixels.")
        try:
            pixels = b"".join(tiles[key][y] for row in rows for y in range(side) for key in row)
        except KeyError as error:
            raise invalid("Use 0–f to index the selected tiles.") from error
        return Picture(width, height, pixels)

    return draw


def renderer(root, engine, base):
    """Decode the common source once. Each candidate can then fail independently."""
    if base.startswith("tiles:"):
        return _layout(root, engine, base)
    if base.startswith("ink:"):
        return lambda value: indexed(base[4:], colors(value))
    if base.startswith("colors:"):
        palette = colors(base[7:])
        return lambda value: indexed(value, palette)
    if base.lower().endswith(".png"):
        original = project_picture(root, engine, base)
        return lambda value: original if value == "=" else _recolor(original, value)
    if base.startswith("strip:"):
        return lambda name: _strip(project_picture(root, engine, name), base)
    if not base:
        return lambda name: project_picture(root, engine, name)
    raise invalid(
        "Use a project PNG, tiles:8 sheet.png, ink:rows, colors:palette, scene:palette, lines, strip, play or tune."
    )
