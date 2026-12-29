"""Lay text out once at conversion. Only inline values change on the cartridge."""

import re
from string import Formatter

from ..compiler.contract import number
from ..compiler.emit import array
from ..graphics.pixels import block, planar
from .font import HUD

VALUE = re.compile(r"[A-Za-z]\w*(?:\.\w+|\[\d+\])*", re.ASCII)
CLOCKS = {"timer": "00:00", "clock": "00:00.00"}
EXTRA = {
    "#": [10, 31, 10, 10, 31, 10, 0],
    "@": [14, 17, 23, 21, 23, 16, 14],
    "♥": [0, 10, 31, 31, 31, 14, 4],
    "|": [4] * 7,
}


class Typesetter:
    def __init__(self, ui):
        self.ui = ui
        self.art = ui.game.art
        self.glyphs = {**HUD, **EXTRA, **ui.glyphs}
        self.proportional = ui.proportional
        self.face = ui.face
        self.strings = {}
        self.digits = None
        self.clocks = False

    def tile(self, pixels):
        return self.art.allocate(planar(pixels))

    def glyph(self, char):
        if char not in self.glyphs:
            raise ValueError(f"Font lacks {char!r}. Register a 5 by 7 or 5 by 8 glyph with g.ui.glyph.")
        rows = self.glyphs[char]
        return [[3 if n & (1 << shift) else 0 for shift in reversed(range(5))] for n in rows] + [[0] * 5] * (
            8 - len(rows)
        )

    def piece(self, char):
        if self.face and char not in self.ui.glyphs and char in self.face.glyphs:
            return self.face.glyphs[char]
        glyph = self.glyph(char)
        if not self.proportional:
            return [[0, *row, 0, 0] for row in glyph]
        columns = [i for i in range(5) if any(row[i] for row in glyph)]
        left, right = (min(columns), max(columns) + 1) if columns else (0, 2)
        return [[*row[left:right], 0] for row in glyph]

    def characters(self, text):
        return self.face.encode(text) if self.face else text

    def letter(self, char):
        if self.face:
            char = next(self.characters(char))
            return self.tile(block(self.piece(char), 0, 0))
        return self.tile([[0, *line, 0, 0] for line in self.glyph(char)])

    def columns(self, field, spec, conversion):
        if (
            not VALUE.fullmatch(field)
            or conversion is not None
            or (spec and spec not in CLOCKS and spec not in ("1", "2", "3", "4", "5", "6"))
        ):
            raise ValueError(f"Use a variable with 1–6 columns, {{score:3}} or {{ticks:clock}}, got {field!r}.")
        if spec in CLOCKS:
            return len(CLOCKS[spec])
        if spec:
            return int(spec)
        # A fixed layout must at least fit the starting value, including a minus sign.
        return len(str(self.ui.game.fields.get(field, 0)))

    def width(self, text):
        size = 0
        for literal, field, width, conversion in Formatter().parse(text):
            if self.proportional or self.face:
                pixels = sum(len(self.piece(char)[0]) for char in self.characters(literal))
                size += (pixels + 7) // 8
            else:
                size += len(literal)
            if field is not None:
                size += self.columns(field, width, conversion)
        return size

    def render(self, text):
        if not self.proportional and not self.face:
            return [self.letter(c) for c in text]
        pixels = [[] for _ in range(8)]
        for char in self.characters(text):
            for dst, src in zip(pixels, self.piece(char), strict=True):
                dst.extend(src)
        return [self.tile(block(pixels, x, 0)) for x in range(0, len(pixels[0]), 8)]

    def layout(self, text):
        tiles = []
        dynamic = []
        for literal, field, width, conversion in Formatter().parse(text):
            tiles.extend(self.render(literal))
            if field is None:
                continue
            columns = self.columns(field, width, conversion)
            writer = "hr_timecode" if width in CLOCKS else "hr_number"
            dynamic.append((len(tiles), field, columns, writer))
            if width in CLOCKS:
                self.clocks = True
                # Only the digits change. Emit the separators in the static tile row.
                tiles.extend(0 if c == "0" else self.letter(c) for c in CLOCKS[width])
            else:
                tiles.extend([0] * columns)
            if not self.digits:
                self.digits = [self.letter(c) for c in "0123456789-#"]
        return tiles, dynamic

    def line(self, text, row, *, align="left", indent=0, columns=20):
        if align not in ("left", "center", "right"):
            raise ValueError("Choose left, center or right alignment")
        tiles, dynamic = self.layout(text)
        space = columns - len(tiles)
        if space < 0:
            font = "proportional" if self.proportional else "fixed"
            fields = ", ".join(f"{name}={width}" for _, name, width, _ in dynamic)
            raise ValueError(
                f"{text!r} needs {len(tiles)} columns. Shorten it to {columns} "
                f"({font} font, row {row + 1}, column {indent + 1}"
                + (f", field widths {fields}" if fields else "")
                + ")."
            )
        x = indent + (space if align == "right" else space // 2 if align == "center" else 0)
        offset = number(row, 0, 17, "line") * 20 + x
        lines = []
        if tiles and any(tiles):
            key = self.strings.setdefault(tuple(tiles), f"line_{len(self.strings)}")
            lines.append(f"memcpy(&hr_panel[{offset}],{key},{len(tiles)});")
        for delta, field, width, writer in dynamic:
            lines.append(f"{writer}({offset + delta},{field},{width});")
        return " ".join(lines)

    def tables(self):
        return "\n".join("static " + array(name, tiles) for tiles, name in self.strings.items())
