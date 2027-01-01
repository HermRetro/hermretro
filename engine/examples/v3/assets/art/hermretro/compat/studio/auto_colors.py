"""Build tile patterns and CGB palette slots from a Studio color PNG and optional DMG indices."""

from functools import lru_cache

BLACK = (0, 0, 0)


@lru_cache(maxsize=1)
def display_colors():
    """Group the 32K display colors by red to bound nearest-color searches."""
    buckets = [dict() for _ in range(256)]
    for r in range(32):
        for g in range(32):
            for b in range(32):
                red = (13 * r + 2 * g + b) // 2
                green = 6 * g + 2 * b
                blue = (3 * r + 2 * g + 11 * b) // 2
                buckets[red][green, blue] = (r, g, b)
    return buckets


@lru_cache(maxsize=8192)
def raw(rgb):
    """Find the closest display color, breaking ties in RGB order."""
    r, g, b = rgb
    buckets = display_colors()
    match = buckets[r].get((g, b))
    if match is None:
        best = (3 * 256 * 256, ())
        for distance in range(256):
            square = distance * distance
            if square > best[0]:
                break
            for red in (r,) if not distance else (r - distance, r + distance):
                if 0 <= red <= 255:
                    for (y, z), value in buckets[red].items():
                        error = square + (y - g) ** 2 + (z - b) ** 2
                        if (error, value) < best:
                            best = error, value
        match = best[1]
    return tuple((x * 255 + 15) // 31 for x in match)


def linear(byte):
    level = byte / 255
    return level / 12.92 if level <= 0.04045 else ((level + 0.055) / 1.055) ** 2.4


def lightness(rgb):
    red, green, blue = map(linear, rgb)
    y = 0.2126729 * red + 0.7151522 * green + 0.072175 * blue
    return 116 * y ** (1 / 3) - 16 if y > 216 / 24389 else y * 24389 / 27


def ordered(colors):
    """Match each shade to its usual monochrome index, then place collisions nearby."""
    groups = [[], [], [], []]
    anchors = (100, 66, 33, 0)
    for rgb in sorted(colors, key=lightness, reverse=True):
        green = rgb[1]
        slot = (green < 65) + (green < 130) + (green < 205)
        groups[slot].append((abs(lightness(rgb) - anchors[slot]), slot, rgb))
    result = [None] * 4
    extra = []
    for slot, entries in enumerate(groups):
        if entries:
            entries.sort(key=lambda item: item[0])
            result[slot] = entries[0][2]
            extra.extend(entries[1:])
    for _, slot, rgb in sorted(extra, key=lambda item: item[0]):
        free = [i for i, color in enumerate(result) if color is None]
        result[next((i for i in free if i > slot), free[-1])] = rgb
    return tuple(c or BLACK for c in result)


class Colors:
    """Pack tiles in source order, keeping explicit DMG shade indices fixed."""

    def __init__(self, corrected, hinted):
        self.corrected = corrected
        self.hinted = hinted
        self.banks = []
        self.tiles = []
        self.slots = []
        self.codes = {}

    def color(self, rgb):
        if rgb not in self.codes:
            if len(self.codes) >= 256:
                raise ValueError("Too many source colors")
            self.codes[rgb] = raw(rgb) if self.corrected else rgb
        return self.codes[rgb]

    def add(self, pixels, hint):
        tile = tuple(self.color(rgb) for rgb in pixels)
        match = {}
        for index, rgb in enumerate(tile):
            key = hint[index] if self.hinted else rgb
            if key in match and match[key] != rgb:
                raise ValueError(f"More than one color at DMG shade {key}")
            match[key] = rgb
            if len(match) > 4:
                raise ValueError("More than four colors")
        for slot, bank in enumerate(self.banks):
            if len(match.keys() | bank.keys()) <= 4 and all(bank.get(k, c) == c for k, c in match.items()):
                bank.update(match)
                self.slots.append(slot)
                self.tiles.append(hint if self.hinted else tile)
                return
        if len(self.banks) == 8:
            raise ValueError("More than eight palettes")
        self.slots.append(len(self.banks))
        self.banks.append(match)
        self.tiles.append(hint if self.hinted else tile)

    def finish(self):
        if self.hinted:
            palettes = [tuple(bank.get(i, BLACK) for i in range(4)) for bank in self.banks]
            return palettes, self.slots, self.tiles
        palettes = [ordered(bank) for bank in self.banks]
        patterns = [
            bytes(palettes[slot].index(rgb) for rgb in tile) for tile, slot in zip(self.tiles, self.slots, strict=True)
        ]
        return palettes, self.slots, patterns


def reduce_colors(catalog, name, picture, correct):
    from ...graphics.quantize import convert

    fit = convert(picture, slots=8)
    catalog.diag.note(
        f"{name}: V3 palette reduction lost {fit.lost} edges, maximum error {fit.error} before display correction. Check artwork and palette events."
    )
    palettes = [tuple(raw(c) for c in colors) for colors in fit.palettes] if correct else fit.palettes
    return palettes, fit.indices, [bytes(v for row in tile for v in row) for tile in fit.patterns]


def extract(catalog, bg, picture, mono):
    name = catalog.paths["background", bg["id"]]
    correct = catalog.options.get("colorCorrection", "default") == "default"
    colors = Colors(correct, mono is not None)
    for y in range(0, picture.height, 8):
        for x in range(0, picture.width, 8):
            box = (x, y, x + 8, y + 8)
            image = picture.crop(box).convert("RGB")
            rgb = image.get_flattened_data() if hasattr(image, "get_flattened_data") else image.getdata()
            hint = mono.crop(box).tobytes() if mono is not None else None
            try:
                colors.add(rgb, hint)
            except ValueError as exc:
                if (
                    mono is None
                    and picture.width * picture.height <= 512 * 512
                    and catalog.repairs.apply("quantize", name)
                ):
                    return reduce_colors(catalog, name, picture, correct)
                raise ValueError(
                    f"{name} at tile ({x // 8}, {y // 8}): {exc}. Reduce the source palette or convert a copy with g.background."
                ) from None
    return colors.finish()
