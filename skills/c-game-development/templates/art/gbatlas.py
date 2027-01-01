"""Pack a GBC background into both VRAM banks without changing the pixels."""

from dataclasses import dataclass

from .gbart import blank, blit
from .gbexport import c_array
from .gbfont import glyphs, missing_glyphs
from .gbtiles import dimensions, tiles

_REVERSE = bytes(int(f"{value:08b}"[::-1], 2) for value in range(256))


class TileBudgetError(ValueError):
    """The packed background needs more tile IDs than the two VRAM banks have free."""

    def __init__(self, count, first, image, x, y):
        self.capacity = 256 - first
        self.tiles = count
        self.overflow = count - 2 * self.capacity
        self.image = image
        self.cell = x, y
        max_first = 256 - (count + 1) // 2
        hint = f" If IDs are free, use first={max_first} or lower." if max_first >= 0 else ""
        super().__init__(
            f"{count} distinct tiles after flips, {2 * self.capacity} available from ID {first}. "
            f"First overflow at image {image}, cell ({x},{y}). "
            f"Reuse {self.overflow} more tiles or split the map.{hint}"
        )


def label(message, *, font=None, ink=3, paper=0):
    """One centered 8×8 cell per character. No clipping or guessed glyphs."""
    if not isinstance(message, str) or not message or len(message) > 32:
        raise ValueError("Use one line of 1–32 characters (20 visible on screen).")
    if font is None:
        font = glyphs(ink=ink, paper=paper)
    if missing := missing_glyphs(message, font):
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

    def region(self, x, y, w, h):
        """Return (ids, attributes) in row order for a rectangle in tile coordinates."""
        if any(type(n) is not int for n in (x, y, w, h)) or not (
            0 <= x < x + w <= self.width and 0 <= y < y + h <= self.height
        ):
            raise ValueError(f"Choose a nonempty tile rectangle within {self.width}×{self.height}.")
        starts = range(y * self.width + x, (y + h) * self.width + x, self.width)
        return tuple(b"".join(data[i:i + w] for i in starts) for data in (self.ids, self.attributes))

    def header(self, name, *, load_tiles=True):
        """Emit NAME_ids, NAME_attrs and draw_NAME(). Load shared tiles once with the display off."""
        if type(load_tiles) is not bool:
            raise ValueError("Use load_tiles=False only for maps sharing already loaded banks.")
        data = c_array(name + "_ids", self.ids) + c_array(name + "_attrs", self.attributes)
        draw = [f"void draw_{name}(void) {{", "    uint8_t saved = VBK_REG & 1;"]
        for bank, raw in enumerate(self.banks):
            draw.append(f"    VBK_REG = {bank};")
            if raw and load_tiles:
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
    return pack_many([pixels], first=first, palette=palette)[0]


def pack_many(images, *, first=0, palette=0):
    """Return an Atlas per image, with stable IDs and one shared pair of tile banks."""
    if type(first) is not int or not 0 <= first <= 255:
        raise ValueError("Use a first tile ID from 0 to 255.")
    if type(palette) is not int or not 0 <= palette <= 7:
        raise ValueError("Use a background palette from 0 to 7.")
    capacity = 256 - first
    index = TileIndex()
    maps = []
    for pixels in images:
        w, h = dimensions(pixels)
        if w > 256 or h > 256:
            raise ValueError("Split the map into pages of at most 32×32 tiles.")
        raw = tiles(pixels)
        cells = [index.add(raw[i:i + 16]) for i in range(0, len(raw), 16)]
        maps.append((w // 8, h // 8, cells))
    if not maps:
        raise ValueError("Supply at least one image.")
    unique = index.unique
    if len(unique) > 2 * capacity:
        for image, (width, _, cells) in enumerate(maps):
            for i, (n, _) in enumerate(cells):
                if n == 2 * capacity:
                    raise TileBudgetError(len(unique), first, image, i % width, i // width)
    banks = b"".join(unique[:capacity]), b"".join(unique[capacity:])
    result = []
    for width, height, cells in maps:
        ids = bytes(first + n % capacity for n, _ in cells)
        attrs = bytes(palette | (n // capacity << 3) | flip for n, flip in cells)
        result.append(Atlas(width, height, first, banks, ids, attrs))
    return tuple(result)
