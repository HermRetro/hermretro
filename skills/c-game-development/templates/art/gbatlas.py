"""Pack a GBC background into both VRAM banks without changing the pixels."""

from dataclasses import dataclass

from .gbart import blank, blit
from .gbexport import c_array
from .gbfont import glyphs
from .gbtiles import tiles

_REVERSE = bytes(int(f"{value:08b}"[::-1], 2) for value in range(256))


class TileBudgetError(ValueError):
    """The packed background needs more tile IDs than the two VRAM banks have free."""


def label(message, *, font=None, ink=3, paper=0):
    """One centered 8×8 cell per character. No clipping or guessed glyphs."""
    if not isinstance(message, str) or not message or len(message) > 32:
        raise ValueError("Use one line of 1–32 characters (20 visible on screen).")
    if font is None:
        font = glyphs(ink=ink, paper=paper)
    missing = "".join(dict.fromkeys(c for c in message if c not in font))
    if missing:
        raise ValueError(f"Missing glyphs {missing!r}. Use capitals or extend the font.")
    pixels = blank(8 * len(message), 8, paper)
    for i, char in enumerate(message):
        image = font[char]
        width = len(image[0]) if image else 0
        if not 1 <= width <= 8 or len(image) > 8 or any(len(row) != width for row in image):
            raise ValueError(f"Glyph {char!r} needs a rectangle within 8×8.")
        blit(pixels, image, i * 8 + (8 - width) // 2, (8 - len(image)) // 2)
    return pixels


def _variants(tile):
    # A vertical flip reverses all 8 or 16 rows, keeping each row's bitplanes together.
    vertical = b"".join(tile[i:i + 2] for i in range(len(tile) - 2, -1, -2))
    yield tile, 0
    yield tile.translate(_REVERSE), 0x20
    yield vertical, 0x40
    yield vertical.translate(_REVERSE), 0x60


class TileIndex:
    """Share 2bpp patterns across cells or poses, keeping the first orientation."""

    def __init__(self):
        self.unique = []
        self._known = {}

    def add(self, tile):
        if tile not in self._known:
            for variant, flip in _variants(tile):
                self._known.setdefault(variant, (len(self.unique), flip))
            self.unique.append(tile)
        return self._known[tile]


@dataclass(frozen=True)
class Atlas:
    width: int
    height: int
    first: int
    banks: tuple
    ids: bytes
    attributes: bytes

    @property
    def counts(self):
        return tuple(len(data) // 16 for data in self.banks)

    def header(self, name):
        """Include once after gb/gb.h. Call draw_NAME() with the display off."""
        data = c_array(name + "_ids", self.ids) + c_array(name + "_attrs", self.attributes)
        draw = [f"void draw_{name}(void) {{", "    uint8_t saved = VBK_REG & 1;"]
        for bank, raw in enumerate(self.banks):
            draw.append(f"    VBK_REG = {bank};")
            if raw:
                key = f"{name}_tiles{bank}"
                data += c_array(key, raw)
                for start in range(0, self.counts[bank], 128):
                    count = min(128, self.counts[bank] - start)
                    draw.append(f"    set_bkg_data({self.first + start}, {count}, {key} + {16 * start});")
            suffix = "attrs" if bank else "ids"
            draw.append(f"    set_bkg_tiles(0, 0, {self.width}, {self.height}, {name}_{suffix});")
        return data + "\n".join([*draw, "    VBK_REG = saved;", "}", ""])


def pack(pixels, *, first=0, palette=0):
    """Reserve the first IDs in each bank. Reuse mirrored tiles with hardware flip bits."""
    if type(first) is not int or not 0 <= first <= 255:
        raise ValueError("Use a first tile ID from 0 to 255.")
    if type(palette) is not int or not 0 <= palette <= 7:
        raise ValueError("Use a background palette from 0 to 7.")
    if len(pixels) > 256 or any(len(row) > 256 for row in pixels):
        raise ValueError("Split the map into pages of at most 32×32 tiles.")
    raw = tiles(pixels)
    capacity = 256 - first
    index = TileIndex()
    cells = [index.add(raw[i:i + 16]) for i in range(0, len(raw), 16)]
    unique = index.unique
    if len(unique) > 2 * capacity:
        excess = len(unique) - 2 * capacity
        raise TileBudgetError(
            f"{len(unique)} distinct tiles after flips, {2 * capacity} available from ID {first}. "
            f"Reuse {excess} more tiles or split the map."
        )
    banks = b"".join(unique[:capacity]), b"".join(unique[capacity:])
    ids = bytes(first + n % capacity for n, _ in cells)
    attrs = bytes(palette | (n // capacity << 3) | flip for n, flip in cells)
    return Atlas(len(pixels[0]) // 8, len(pixels) // 8, first, banks, ids, attrs)
