"""Pure authoring helpers. All coordinates in this file are tiles."""

from random import Random

from ..compiler.contract import number


def symbol(value):
    if not isinstance(value, str) or len(value) != 1:
        raise ValueError(f"Expected one map symbol, got {value!r}")
    return value


class Layout:
    def __init__(self, width, height, fill=".", *, seed=1):
        self.width = number(width, 1, 4095, "width")
        self.height = number(height, 1, 4095, "height")
        number(((width + 15) // 16) * ((height + 15) // 16), 1, 6000, "region count")
        self.grid = [[symbol(fill)] * width for _ in range(height)]
        self.rng = Random(seed)

    def __iter__(self):
        return ("".join(row) for row in self.grid)

    def rect(self, x, y, width, height, mark, *, outline=False):
        number(width, 1, self.width, "rectangle width")
        number(height, 1, self.height, "rectangle height")
        number(x, 0, self.width - width, "rectangle x")
        number(y, 0, self.height - height, "rectangle y")
        symbol(mark)
        for j in range(y, y + height):
            row = self.grid[j]
            if outline and j != y and j != y + height - 1:
                row[x] = row[x + width - 1] = mark
            else:
                row[x : x + width] = [mark] * width
        return self

    def stamp(self, x, y, rows, *, transparent=None):
        rows = list(rows)
        width = max(map(len, rows), default=0)
        number(x, 0, self.width - width, "stamp x")
        number(y, 0, self.height - len(rows), "stamp y")
        for j, row in enumerate(rows):
            for i, mark in enumerate(row):
                if mark != transparent:
                    self.grid[y + j][x + i] = symbol(mark)
        return self

    def road(self, start, end, mark, *, vertical_first=False):
        x, y = start
        a, b = end
        self.rect(min(x, a), b if vertical_first else y, abs(x - a) + 1, 1, mark)
        self.rect(x if vertical_first else a, min(y, b), 1, abs(y - b) + 1, mark)
        return self

    def scatter(self, marks, *, chance=12, over="."):
        number(chance, 0, 100, "decoration chance")
        choices = [symbol(c) for c in marks]
        if not choices:
            raise ValueError("Add at least one decoration symbol")
        for row in self.grid:
            for x, tile in enumerate(row):
                if tile in over and self.rng.randrange(100) < chance:
                    row[x] = self.rng.choice(choices)
        return self


def dungeon(width, height, *, seed, rooms=6, wall="#", floor=".", entrance="@", exit_mark="D", extras=""):
    """Carve a spanning tree of chambers. Every room after the first joins an earlier neighbor."""
    number(rooms, 2, 128, "chambers")
    candidates = [n for n in range(1, rooms + 1) if width // n >= 5 and height // ((rooms + n - 1) // n) >= 5]
    if not candidates:
        raise ValueError(f"Fit at least 5x5 tiles per chamber. Enlarge {width}x{height} or reduce rooms.")
    if len(set(map(symbol, (wall, floor, entrance, exit_mark)))) != 4:
        raise ValueError("Use distinct wall, floor, entrance and exit symbols")
    result = Layout(width, height, wall, seed=seed)
    rng = result.rng
    columns = min(candidates, key=lambda n: abs(width // n - height // ((rooms + n - 1) // n)))
    lines = (rooms + columns - 1) // columns
    centers = []
    for i in range(rooms):
        col, row = i % columns, i // columns
        x, y = col * width // columns, row * height // lines
        w, h = (col + 1) * width // columns - x, (row + 1) * height // lines - y
        cw, ch = rng.randint(3, w - 2), rng.randint(3, h - 2)
        left, top = x + rng.randint(1, w - cw - 1), y + rng.randint(1, h - ch - 1)
        result.rect(left, top, cw, ch, floor)
        here = (left + cw // 2, top + ch // 2)
        if i:
            near = ([i - 1] if col else []) + ([i - columns] if row else [])
            result.road(centers[rng.choice(near)], here, floor, vertical_first=rng.choice([True, False]))
        centers.append(here)
    number(len(extras), 0, len(centers) - 2, "extra chamber markers")
    marks = [(entrance, centers[0]), (exit_mark, centers[-1]), *zip(extras, centers[1:-1], strict=False)]
    for mark, (x, y) in marks:
        result.grid[y][x] = symbol(mark)
    return result
