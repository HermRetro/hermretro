"""Fixed and variable-width sheets. Only characters used by a layout consume VRAM."""

from dataclasses import dataclass
from pathlib import Path

from PIL import Image

from ..compiler.contract import ident, number


def ink(r, g, b, a):
    # Studio uses green or magenta for columns outside the glyph.
    if not a or g > 249 or (r > 249 and b > 249):
        return None
    return 3 if g < 65 else 2 if g < 130 else 1 if g < 205 else 0


def rows(source):
    if isinstance(source, (str, Path)):
        try:
            with Image.open(source, formats=("PNG",)) as picture:
                return rows(picture)
        except (OSError, Image.DecompressionBombError) as exc:
            raise ValueError(f"Cannot read font PNG: {exc}") from None
    if isinstance(source, Image.Image):
        w, h = source.size
        if w * h > 256 * 64:
            raise ValueError("Font sheets hold up to 256 pieces")
        rgba = source.convert("RGBA")
        return [[ink(*rgba.getpixel((x, y))) for x in range(w)] for y in range(h)]
    if not isinstance(source, (list, tuple)) or not source:
        raise ValueError("Use an 8px grid of font rows or a PNG")
    if not all(isinstance(row, str) and row and all(c in "0123." for c in row) for row in source):
        raise ValueError("Font rows need 0..3 for ink and . outside the character")
    return [[None if c == "." else int(c) for c in row] for row in source]


def piece(sheet, x, y):
    tile = [row[x : x + 8] for row in sheet[y : y + 8]]
    used = [i for i in range(8) if any(row[i] is not None for row in tile)]
    if not used:
        return ((),) * 8
    return tuple(tuple(v or 0 for v in row[used[0] : used[-1] + 1]) for row in tile)


def aliases(mapping):
    if not isinstance(mapping, dict) or len(mapping) > 1024:
        raise ValueError("Use a font mapping with at most 1024 entries")
    result = {}
    for key, value in mapping.items():
        if not isinstance(key, str) or not 1 <= len(key) <= 32:
            raise ValueError("Use 1 to 32 characters per font mapping")
        codes = value if isinstance(value, list) else [value]
        number(len(codes), 1, 32, "mapped glyph count")
        result.setdefault(key[0], {})[key] = "".join(chr(number(code, 0, 255, "font code")) for code in codes)
    return {char: sorted(items.items(), key=lambda item: -len(item[0])) for char, items in result.items()}


@dataclass
class Face:
    glyphs: dict
    mapping: dict

    def encode(self, text):
        start = 0
        while start < len(text):
            char = text[start]
            for match, codes in self.mapping.get(char, ()):
                if text.startswith(match, start):
                    yield from codes
                    start += len(match)
                    break
            else:
                yield char
                start += 1


def read(source, first, mapping, table):
    sheet = rows(source)
    w, h = len(sheet[0]), len(sheet)
    if not w or w % 8 or h % 8 or any(len(row) != w for row in sheet):
        raise ValueError("Use a rectangular font sheet of complete 8x8 cells")
    number(first, 0, 255, "first font code")
    number(w * h // 64, 1, 256 - first, "font characters")
    cells = [piece(sheet, x, y) for y in range(0, h, 8) for x in range(0, w, 8)]
    glyphs = {chr(i): tile for i, tile in enumerate(cells, first)}
    if table is not None:
        if not isinstance(table, dict) or len(table) > 256:
            raise ValueError("Use a font table of up to 256 characters")
        unique = list(dict.fromkeys(cells))
        for char, index in table.items():
            if not isinstance(char, str) or len(char) != 1 or ord(char) > 255:
                raise ValueError("Use a byte character as the font table key")
            glyphs[char] = unique[number(index, 0, len(unique) - 1, "font tile reference")]
    return Face(glyphs, aliases({} if mapping is None else mapping))


def add(ui, name, source, first, mapping, table, default):
    if ident(name) in ui.faces:
        raise ValueError(f"Already defined font {name}")
    if type(default) is not bool:
        raise ValueError("Use default=True for the first font")
    if default and list(ui.faces) != ["base"]:
        raise ValueError("Declare the default font before additional fonts")
    face = read(source, first, mapping, table)
    if default:
        ui.faces.clear()
    ui.faces[name] = face
    ui.game.use("interface")
    return f"hr_set_font(FONT_{name})"
