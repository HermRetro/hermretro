"""Resolve mixed palette inks per 8×8 cell before encoding a GBC background."""

from collections import Counter
from itertools import chain
from dataclasses import dataclass, replace

from .gbart import blank
from .gbatlas import Atlas, pack
from .gbexport import png
from .gbtiles import palette


def _distance(left, right):
    return sum((a - b) ** 2 for a, b in zip(left, right))


def _choices(colors):
    """Precompute the nearest ink for each hardware color in each possible slot."""
    for start in range(0, len(colors), 4):
        yield [min((_distance(color, colors[start + i]), i) for i in range(4)) for color in colors]


def _assign(cell, choices):
    # A tie goes to the slot used most by the artist, then to the lower slot number.
    counts = Counter(cell)

    def cost(slot):
        error = sum(choices[slot][ink][0] * n for ink, n in counts.items())
        preferred = sum(n for ink, n in counts.items() if ink // 4 == slot)
        return error, -preferred, slot

    return min(range(len(choices)), key=cost)


@dataclass(frozen=True)
class Painting:
    atlas: Atlas
    colors: tuple
    conflicts: dict
    pixels: list

    def preview(self, path, scale=1):
        """Preview the resolved colors, including any approximations."""
        rgb = [tuple((v << 3) | (v >> 2) for v in color) for color in self.colors]
        png(path, self.pixels, rgb, scale)

    def header(self, name, *, approximate=False):
        """Emit a palette and tile loader. Refuse lossy changes without explicit opt-in."""
        if self.conflicts and not approximate:
            raise ValueError(
                f"{len(self.conflicts)} palette conflicts ({sum(self.conflicts.values())} pixels). "
                f"First tile {next(iter(self.conflicts))}. "
                "Inspect .conflicts and .preview(path). Try fit(..., slots=8) if slots are free, "
                "adjust the art or use approximate=True after review."
            )
        source = self.atlas.header(name + "_map")
        words = ", ".join(f"0x{r | g << 5 | b << 10:04x}" for r, g, b in self.colors)
        return source + f"""
const uint16_t {name}_colors[] = {{{words}}};
void draw_{name}(void) {{
    set_bkg_palette(0, {len(self.colors) // 4}, {name}_colors);
    draw_{name}_map();
}}
"""


def _cells(pixels, count):
    for y in range(0, len(pixels), 8):
        for x in range(0, len(pixels[0]), 8):
            cell = [ink for row in pixels[y:y + 8] for ink in row[x:x + 8]]
            if any(type(ink) is not int or not 0 <= ink < count for ink in cell):
                raise ValueError(f"Cell ({x // 8},{y // 8}) needs inks 0–{count - 1}.")
            yield x, y, cell


def _extra_colors(cells, colors, slots):
    """Give frequent mixed cells priority. Keep supplied slots and indices intact."""
    existing = [set(colors[i:i + 4]) for i in range(0, len(colors), 4)]
    needed = Counter(frozenset(colors[ink] for ink in cell) for _, _, cell in cells)
    extra = []
    for inks, _ in needed.most_common():
        if len(inks) > 4 or any(inks <= group for group in existing):
            continue
        # Reuse the tightest fit before spending another hardware slot.
        fits = [group for group in extra if len(group | inks) <= 4]
        if fits:
            min(fits, key=lambda group: len(inks - group)).update(inks)
        elif len(existing) + len(extra) < slots:
            extra.append(set(inks))
    return list(chain.from_iterable(sorted(group) + [colors[0]] * (4 - len(group)) for group in extra))


def fit(pixels, palettes, *, first=0, slots=None):
    """Draw with ink 4 * slot + shade. Optional slots is the total palette budget, including supplied slots."""
    w, h = len(pixels[0]) if pixels else 0, len(pixels)
    if not (0 < w <= 256 and 0 < h <= 256) or w % 8 or h % 8 or any(len(row) != w for row in pixels):
        raise ValueError("Use a rectangle of 1–32 whole 8×8 cells on each axis.")
    if not 1 <= len(palettes) <= 8:
        raise ValueError("Supply one to eight palettes of four RGB colors each.")
    colors = []
    for bank in palettes:
        palette(bank)  # Validate the four RGB8 colors before comparing them at hardware precision.
        colors.extend(tuple(v >> 3 for v in rgb) for rgb in bank)
    cells = list(_cells(pixels, len(colors)))
    if slots is not None:
        if type(slots) is not int or not len(palettes) <= slots <= 8:
            raise ValueError(f"Give a total budget of {len(palettes)}–8 background palette slots.")
        colors.extend(_extra_colors(cells, colors, slots))
    choices = list(_choices(colors))
    local, preview = blank(w, h), blank(w, h)
    assigned, conflicts = [], {}
    for x, y, cell in cells:
        slot = _assign(cell, choices)
        assigned.append(slot)
        changed = 0
        for i, ink in enumerate(cell):
            dy, dx = divmod(i, 8)
            error, shade = choices[slot][ink]
            local[y + dy][x + dx] = shade
            preview[y + dy][x + dx] = 4 * slot + shade
            changed += error != 0
        if changed:
            conflicts[x // 8, y // 8] = changed
    atlas = pack(local, first=first)
    attrs = bytes(flags | slot for flags, slot in zip(atlas.attributes, assigned, strict=True))
    return Painting(replace(atlas, attributes=attrs), tuple(colors), conflicts, preview)
