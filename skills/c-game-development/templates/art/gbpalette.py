"""Resolve mixed palette inks per 8×8 cell before encoding a GBC background."""

from collections import Counter
from collections.abc import Sequence
from dataclasses import dataclass, replace
from itertools import chain

from .gbart import blank
from .gbatlas import Atlas, TileBudgetError, pack
from .gbexport import png
from .gbfont import missing_glyphs
from .gbtiles import dimensions, rgb555


def _distance(left, right):
    return sum((a - b) ** 2 for a, b in zip(left, right, strict=True))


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
    overfull: tuple = ()
    first_changed: tuple = ()
    first_inks: tuple = ()

    @property
    def rgb(self):
        """Flat RGB8 palette for this painting's preview pixels, including added slots."""
        return tuple(tuple((v << 3) | (v >> 2) for v in color) for color in self.colors)

    def preview(self, path, scale=1):
        """Preview the resolved colors, including any approximations."""
        png(path, self.pixels, self.rgb, scale)

    def header(self, name, *, approximate=False):
        """Emit NAME_colors, NAME_map_ids, NAME_map_attrs and draw_NAME(). Lossy export is opt-in."""
        if type(approximate) is not bool:
            raise ValueError("Use approximate=True only after reviewing the preview.")
        if self.conflicts and not approximate:
            raise ValueError(self._conflict_report())
        source = self.atlas.header(name + "_map")
        words = ", ".join(f"0x{r | g << 5 | b << 10:04x}" for r, g, b in self.colors)
        return source + f"""
const uint16_t {name}_colors[] = {{{words}}};
void draw_{name}(void) {{
    set_bkg_palette(0, {len(self.colors) // 4}, {name}_colors);
    draw_{name}_map();
}}
"""

    def _conflict_report(self):
        total = len(self.conflicts)
        cells = " ".join(f"({x},{y})" for x, y in list(self.conflicts)[:16])
        suffix = " …" if total > 16 else ""
        lines = [f"{total} palette conflicts ({sum(self.conflicts.values())} pixels). Tiles {cells}{suffix}."]
        if self.first_changed:
            x, y = self.first_changed
            lines.append(f"First change at pixel ({x},{y}). Cell inks {self.first_inks}.")
        if self.overfull:
            x, y = self.overfull[0]
            lines.append(f"Reduce cells with over four RGB555 colors, starting at ({x},{y}).")
        if total > len(self.overfull):
            if len(self.colors) == 32:
                lines.append("All 8 slots are in use. Draw each 8×8 cell from one palette.")
            else:
                lines.append("For mixed palettes with up to four colors try fit(..., slots=8) if slots are free.")
        lines.append("Inspect .conflicts and .preview(path). Use approximate=True only after review.")
        return " ".join(lines)


def _cells(pixels, count):
    for y in range(0, len(pixels), 8):
        for x in range(0, len(pixels[0]), 8):
            cell = [ink for row in pixels[y:y + 8] for ink in row[x:x + 8]]
            for i, ink in enumerate(cell):
                if type(ink) is not int or not 0 <= ink < count:
                    dy, dx = divmod(i, 8)
                    hint = " Decode ASCII rows with art.gbart.grid(rows)." if isinstance(ink, str) else ""
                    raise ValueError(
                        f"Cell ({x // 8},{y // 8}) needs inks 0–{count - 1}. Pixel ({x + dx},{y + dy}) has {ink!r}.{hint}"
                    )
            yield x, y, cell


def _repack(required, limit):
    """Retry mixed cells largest first. Only replace the greedy result with an exact fit."""
    # Each slot can cover at most 11 distinct sets of two, three or four colors.
    if len(required) > 11 * limit or len(set().union(*required)) > 4 * limit:
        return None
    budget = 4096

    def place(pending, groups):
        nonlocal budget
        if not pending:
            return groups
        if not budget:
            return None
        budget -= 1
        # All unused slots are equivalent. Try merging before opening one new slot.
        for i in range(min(len(groups) + 1, limit)):
            merged = groups[i] | pending[0] if i < len(groups) else pending[0]
            if len(merged) > 4:
                continue
            rest = [inks for inks in pending[1:] if not inks <= merged]
            result = place(rest, groups[:i] + [merged] + groups[i + 1:])
            if result is not None:
                return result
        return None

    return place(sorted(required, key=len, reverse=True), [])


def _extra_palettes(cells, colors, slots):
    """Give frequent mixed cells priority. Keep supplied slots and indices intact."""
    existing = [set(colors[i:i + 4]) for i in range(0, len(colors), 4)]
    free = slots - len(existing)
    needed = Counter(frozenset(colors[ink] for ink in cell) for _, _, cell in cells)
    required = [
        inks for inks, _ in needed.most_common()
        if len(inks) <= 4 and not any(inks <= group for group in existing)
    ]
    extra = []
    missed = False
    for inks in required:
        # Reuse the tightest fit before spending another hardware slot.
        fits = [group for group in extra if len(group | inks) <= 4]
        if fits:
            min(fits, key=lambda group: len(inks - group)).update(inks)
        elif len(extra) < free:
            extra.append(set(inks))
        else:
            missed = True
    # Reassigning spare slots can worsen a previous approximation in overfull cells.
    retry = _repack(required, free) if missed and all(len(inks) <= 4 for inks in needed) else None
    return extra, retry


def _with_extra(colors, groups):
    return colors + list(chain.from_iterable(sorted(group) + [colors[0]] * (4 - len(group)) for group in groups))


def _hardware_colors(palettes):
    if not isinstance(palettes, Sequence) or not 1 <= len(palettes) <= 8:
        raise ValueError("Supply one to eight palettes of four RGB colors each.")
    colors = []
    for slot, bank in enumerate(palettes):
        try:
            colors.extend(rgb555(bank))
        except ValueError as error:
            raise ValueError(f"Palette {slot}: {error} For one palette use [four_rgb_triples].") from error
    return colors


def fit(pixels, palettes, *, first=0, slots=None):
    """Draw with ink 4 * slot + shade. Optional slots is the total palette budget, including supplied slots."""
    w, h = dimensions(pixels)
    if w > 256 or h > 256:
        raise ValueError("Split the map into pages of at most 32×32 tiles.")
    colors = _hardware_colors(palettes)
    cells = list(_cells(pixels, len(colors)))
    if slots is not None and (type(slots) is not int or not len(palettes) <= slots <= 8):
        raise ValueError(f"Give a total budget of {len(palettes)}–8 background palette slots.")
    if slots is not None and slots > len(palettes):
        extra, retry = _extra_palettes(cells, colors, slots)
        if retry:
            try:
                return _paint(cells, _with_extra(colors, retry), w, h, first)
            except TileBudgetError:
                # Exact colors can cost more tiles. Keep the original preview if it fits.
                pass
        colors = _with_extra(colors, extra)
    return _paint(cells, colors, w, h, first)


def preflight(pixels, palettes=None, *, first=0, slots=None, messages=(), font=None):
    """Check export and optional lettering without writing. Omit palettes for pack(), supply them for fit()."""
    report = _check_pixels(pixels, palettes, first, slots)
    try:
        missing = missing_glyphs(messages, font)
    except ValueError as error:
        detail = str(error)
    else:
        if not missing:
            return report
        report["missing"] = missing
        detail = f"Missing glyphs {missing!r}. Use capitals or extend the font."
    report.update(ok=False, error=" ".join(filter(None, (report.get("error"), detail))))
    return report


def _check_pixels(pixels, palettes, first, slots):
    try:
        if palettes is None:
            if slots is not None:
                raise ValueError("Supply palettes when setting a palette slot budget.")
            paint = None
            atlas = pack(pixels, first=first)
        else:
            paint = fit(pixels, palettes, first=first, slots=slots)
            atlas = paint.atlas
    except TileBudgetError as error:
        return {
            "ok": False, "error": str(error), "capacity_per_bank": error.capacity,
            "tiles": error.tiles, "overflow": error.overflow, "cell": error.cell,
        }
    except ValueError as error:
        return {"ok": False, "error": str(error)}

    report = {"ok": True, "banks": atlas.counts, "capacity_per_bank": 256 - first}
    if paint is not None:
        usage = Counter(attr & 7 for attr in atlas.attributes)
        count = len(paint.colors) // 4
        report.update(
            palettes=count, palette_usage=tuple(usage[i] for i in range(count)),
            conflicts=len(paint.conflicts), overfull=len(paint.overfull),
        )
        if paint.conflicts:
            report.update(
                ok=False, error=paint._conflict_report(), cell=next(iter(paint.conflicts)),
                inks=list(paint.first_inks), pixel=paint.first_changed,
            )
    return report


def _paint(cells, colors, w, h, first):
    choices = list(_choices(colors))
    local, preview = blank(w, h), blank(w, h)
    assigned, conflicts, overfull = [], {}, []
    first_changed = first_inks = ()
    for x, y, cell in cells:
        slot = _assign(cell, choices)
        assigned.append(slot)
        changed = 0
        for i, ink in enumerate(cell):
            dy, dx = divmod(i, 8)
            error, shade = choices[slot][ink]
            local[y + dy][x + dx] = shade
            preview[y + dy][x + dx] = 4 * slot + shade
            if error:
                changed += 1
                if not first_changed:
                    first_changed = x + dx, y + dy
                    first_inks = tuple(sorted(set(cell)))
        if changed:
            conflicts[x // 8, y // 8] = changed
            if len({colors[ink] for ink in cell}) > 4:
                overfull.append((x // 8, y // 8))
    atlas = pack(local, first=first)
    attrs = bytes(flags | slot for flags, slot in zip(atlas.attributes, assigned, strict=True))
    return Painting(
        replace(atlas, attributes=attrs), tuple(colors), conflicts, preview, tuple(overfull), first_changed, first_inks
    )
