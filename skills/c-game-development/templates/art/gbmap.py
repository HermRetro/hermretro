"""Editable rooms. All positions are tile coordinates, with (0, 0) at the upper left."""

from .gbart import blank, blit
from .gbexport import c_array
from .gbtiles import palette, tiles


def _size(rows):
    width = len(rows[0]) if rows else 0
    if not width or any(len(row) != width for row in rows):
        raise ValueError("Use a nonempty rectangle.")
    return width, len(rows)


class Room:
    """Use any tile names. A motif is rows of names with None for holes."""

    def __init__(self, width, height, atlas, base, *, motifs=None):
        if any(type(n) is not int or n < 1 for n in (width, height)):
            raise ValueError("Supply positive integer room dimensions.")
        self.width, self.height = width, height
        self.atlas = atlas
        self.motifs = motifs or {}
        self._tile(base)
        self._cells = [(base, 0, 0)] * (width * height)
        self._protected = set()

    def _tile(self, key):
        if key is None or key not in self.atlas or _size(self.atlas[key]) != (8, 8):
            raise ValueError(f"Supply an 8x8 tile named {key!r} in the atlas.")
        return tiles(self.atlas[key])

    def _area(self, x, y, width=1, height=1):
        if any(type(n) is not int for n in (x, y, width, height)) or not (
            0 <= x < x + width <= self.width and 0 <= y < y + height <= self.height
        ):
            raise ValueError(f"Outside room: {(x, y, width, height)}.")
        for j in range(y, y + height):
            yield from range(j * self.width + x, j * self.width + x + width)

    def protect(self, x, y, width=1, height=1):
        self._protected.update(self._area(x, y, width, height))

    def _edits(self, op):
        position = "at" if "at" in op else "area"
        if len(op) != 2 or position not in op:
            raise ValueError("Choose one operation and at or area.")
        action = next(k for k in op if k != position)
        value = op[action]
        coords = op[position]
        if len(coords) != (2 if position == "at" else 4):
            raise ValueError("Use at=[x,y] or area=[x,y,w,h].")
        if action == "stamp":
            if position != "at" or value not in self.motifs:
                raise ValueError("Stamp a named motif at [x,y].")
            rows = self.motifs[value]
            cells = self._area(*coords, *_size(rows))
            for row in rows:
                for tile in row:
                    index = next(cells)
                    if tile is not None:
                        yield index, 0, tile
            return
        if action in ("place", "fill"):
            if (action == "place") != (position == "at"):
                raise ValueError("Use place with at, fill with area.")
            field = 0
        elif action in ("palette", "collision"):
            limit = 8 if action == "palette" else 256
            if type(value) is not int or not 0 <= value < limit:
                raise ValueError(f"Use {action} values from 0 to {limit - 1}.")
            field = 1 if action == "palette" else 2
        else:
            raise ValueError(f"Unknown edit {action!r}.")
        for index in self._area(*coords):
            yield index, field, value

    def apply(self, operations, *, dry_run=False):
        """Apply a whole batch or none. Count only final changes, even for overlapping edits."""
        pending = self._cells.copy()
        for op in operations:
            for index, field, value in self._edits(op):
                if index in self._protected:
                    raise ValueError(f"Protected cell {(index % self.width, index // self.width)}.")
                if field == 0 and (value is None or value not in self.atlas):
                    raise ValueError(f"Unknown tile {value!r}.")
                cell = list(pending[index])
                cell[field] = value
                pending[index] = tuple(cell)
        art = {key: self._tile(key) for key in {k for k, _, _ in pending}}
        result = {
            "changed": sum(a != b for a, b in zip(self._cells, pending, strict=True)),
            "tiles": len(set(art.values())),
            "palettes": sorted({slot for _, slot, _ in pending}),
        }
        if not dry_run:
            self._cells = pending
        return result

    @property
    def collision(self):
        return bytes(mask for _, _, mask in self._cells)

    def data(self, first=0):
        """Pack only referenced tiles in order of first use. Share matching pixels across palettes."""
        if type(first) is not int or not 0 <= first <= 255:
            raise ValueError("First tile ID must be 0–255.")
        art = {key: self._tile(key) for key in {k for k, _, _ in self._cells}}
        unique = {}
        ids = bytearray()
        for key, _, _ in self._cells:
            slot = unique.setdefault(art[key], first + len(unique))
            if slot > 255:
                raise ValueError(f"Tile IDs exceed 255 starting at {first}. Split the art or change first.")
            ids.append(slot)
        return {
            "tiles": b"".join(unique),
            "map": bytes(ids),
            "attrs": bytes(slot for _, slot, _ in self._cells),
            "collision": self.collision,
        }

    def export(self, name, first=0):
        """Return definitions for C source. Use data() to select or split individual arrays."""
        return "".join(c_array(f"{name}_{suffix}", data) for suffix, data in self.data(first).items())

    def render(self, palettes, *, overlay=False):
        """Return (pixels, colors) for png(). Mark nonzero collision cells with a diagonal."""
        for colors in palettes:
            palette(colors)
        colors = [rgb for row in palettes for rgb in row]
        image = blank(self.width * 8, self.height * 8)
        for i, (key, slot, mask) in enumerate(self._cells):
            if slot >= len(palettes):
                raise ValueError(f"Supply palette slot {slot}.")
            x, y = (i % self.width) * 8, (i // self.width) * 8
            tile = [[slot * 4 + ink for ink in row] for row in self.atlas[key]]
            blit(image, tile, x, y)
            if overlay and mask:
                for j in range(8):
                    image[y + j][x + j] = len(colors)
        if overlay:
            colors.append((255, 0, 144))
        return image, colors
