"""Room-local artwork. The collision map keeps only a material and a display marker."""

from dataclasses import dataclass

from ..compiler.contract import number
from .composite import pattern

# Bit 4 is unused in the CGB attribute plane. Replace it before writing VRAM.
LOCAL = 0x10
BANK1 = 0x08


@dataclass(frozen=True)
class Cell:
    pixels: bytes
    colors: tuple
    flip: int = 0

    def rows(self, *, displayed=False):
        rows = [self.pixels[i : i + 8] for i in range(0, 64, 8)]
        if displayed and self.flip & 32:
            rows = [row[::-1] for row in rows]
        return rows[::-1] if displayed and self.flip & 64 else rows


class Scenery:
    """A parallel art plane. Authored symbols, interactions and saved edits stay in the world."""

    def __init__(self, width, height):
        number(width * height, 1, 65535, "room art cells")
        self.width = width
        self.cells = []
        self.plane = b""
        self.shared = set()
        self.replaceable = False

    def add(self, world, pixels, colors, flags, priority=0, *, flip=0):
        self.cells.append(Cell(pixels, colors, flip))
        return world.picture_tile(0, LOCAL | priority, flags)

    def at(self, x, y):
        return self.cells[y * self.width + x]

    def budget(self, cost, pool):
        patterns = pool.used.union(tile for tile, _ in self.shared)
        colors = pool.colors.union(color for _, color in self.shared)
        cost.update(patterns=len(patterns), palettes=len(colors), bank1=sum(tile >= 256 for tile in patterns))

    def resolve(self, x, y, record):
        if not record[1] & LOCAL:
            return record
        offset = 2 * (y * self.width + x)
        tile, attr = self.plane[offset : offset + 2]
        return tile, attr | (record[1] & 128), record[2]

    def recolor(self, changes):
        for i, cell in enumerate(self.cells):
            if cell and cell.colors in changes:
                self.cells[i] = Cell(cell.pixels, changes[cell.colors], cell.flip)

    def blend(self, x, y, lower, upper, ink, compositor):
        """Composite partial tiles without promoting their background to the shared pool."""
        foreground = bytes(c for line in compositor.pixels(upper) for c in line)
        if ink not in foreground:
            return upper
        if foreground.count(ink) == 64:
            return lower
        cell = self.at(x, y)
        if compositor.art.bg[upper[1] & 7] != cell.colors:
            raise ValueError("transparent ink needs the same palette on both tiles")
        base = b"".join(cell.rows(displayed=True)) if cell.flip else cell.pixels
        pixels = bytes(base[i] if c == ink else c for i, c in enumerate(foreground))
        self.cells[y * self.width + x] = Cell(pixels, cell.colors)
        return lower


class TilePool:
    """Reuse static global tiles, then occupy the remaining signed BG slots in either VRAM bank."""

    def __init__(self, game, name, scenery):
        art = game.art
        self.name = name
        self.color = game.target == "gbc"
        # A swap changes all uses of one VRAM slot. Keep the room's
        # patterns independent of the shared font and controller graphics.
        self.static = {} if scenery.replaceable else art.static.copy()
        self.mirror = self.color and not scenery.replaceable
        self.first = len(art.tiles)
        self.tiles = []
        self.palettes = art.bg.copy()
        self.first_palette = len(art.bg)
        # Slot zero initially clears the map. When no tile or font uses it,
        # allow a full set of eight painted palettes on the same screen.
        required = {cell.colors for cell in scenery.cells if cell}
        if len(required.union(art.bg)) > 8 and not art.default_used and art.bg[0] not in required:
            self.palettes[0] = next(cell.colors for cell in scenery.cells if cell and cell.colors not in art.bg)
            self.first_palette = 0
        self.patterns = {}
        self.used = set()
        self.colors = set()

    def allocate(self, data):
        capacity = 512 if self.color else 256
        slot = self.first + len(self.tiles)
        if slot >= capacity:
            raise ValueError(
                f"{self.name}: more than {capacity} visible background tiles including {self.first} shared. "
                "Reuse 8x8 patterns, reduce dithering or split this room."
            )
        self.tiles.append(data)
        self.static[data] = slot
        return slot

    def encode(self, cell):
        if cell is None:
            return 0, 0
        if cell.pixels not in self.patterns:
            self.patterns[cell.pixels] = pattern(self, cell.rows(), self.mirror)
        tile, flip = self.patterns[cell.pixels]
        colors = cell.colors
        if colors not in self.palettes:
            if len(self.palettes) == 8:
                raise ValueError(
                    f"{self.name}: over eight background palettes. Reduce slots or match terrain and HUD colors."
                )
            self.palettes.append(colors)
        bank = self.palettes.index(colors)
        self.used.add(tile)
        self.colors.add(bank)
        # A packing flip undoes the storage orientation. The authored flip
        # still applies when a runtime swap replaces the shared pattern.
        return tile & 255, bank | (flip ^ cell.flip) | (BANK1 if tile >= 256 else 0)

    def pack(self, scenery):
        plane = bytearray()
        for cell in scenery.cells:
            plane.extend(self.encode(cell))
        return bytes(plane)
