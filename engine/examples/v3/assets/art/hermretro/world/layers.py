"""A room's ordered authoring layers collapse to one display cell and one material per tile."""

from collections.abc import Mapping
from dataclasses import dataclass, field

from ..compiler.contract import number
from ..graphics.composite import DIAGONAL, HORIZONTAL, VERTICAL, Compositor
from ..graphics.scenery import LOCAL
from .layout import symbol
from .terrain import DEFAULTS, mask


LEFT, RIGHT = mask("left"), mask("right")
WEST, EAST = mask("wall_left"), mask("wall_right")
RISE, FALL = mask("rise"), mask("fall")
TOP, BOTTOM = mask("ledge"), mask("ceiling")


def _swap(flags, a, b):
    return flags ^ (a | b) if bool(flags & a) != bool(flags & b) else flags


def oriented(flags, flip):
    """Match Tiled's order: transpose, then reflect the transformed axes."""
    if not flip:
        return flags
    if (flip & (VERTICAL | DIAGONAL) and flags & (RISE | FALL)) or (flip & DIAGONAL and flags & (LEFT | RIGHT)):
        raise ValueError("this transform changes the surface direction. Supply a separate collision layer")
    if flip & DIAGONAL:
        flags = _swap(_swap(flags, WEST, TOP), EAST, BOTTOM)
    if flip & HORIZONTAL:
        for a, b in ((LEFT, RIGHT), (WEST, EAST), (RISE, FALL)):
            flags = _swap(flags, a, b)
    if flip & VERTICAL:
        flags = _swap(flags, TOP, BOTTOM)
    return flags


@dataclass
class Grid:
    rows: list[str]
    transforms: dict[tuple[int, int], int] = field(default_factory=dict)


@dataclass
class Layer:
    name: str
    grid: Grid
    role: str
    empty: str | None
    ink: int | None
    priority: bool
    materials: dict

    def at(self, x, y):
        mark = self.grid.rows[y][x]
        return None if mark == self.empty else mark

    def flags(self, world, mark):
        if mark in self.materials:
            return self.materials[mark]
        if mark in world.terrain:
            return world.terrain[mark][2]
        if mark in DEFAULTS:
            return mask(DEFAULTS[mark][0])
        raise ValueError(f"give material flags for {mark!r} or define it with g.terrain")


def attach(room, name, rows, *, role, empty, ink, priority, materials):
    if not isinstance(name, str) or not name.strip() or not name.isprintable() or len(name) > 64 or name in room.layers:
        raise ValueError(f"{room.name}: choose a distinct layer name up to 64 characters, got {name!r}")
    label = f"{room.name}/{name}"
    number(len(room.layers), 0, 15, f"{room.name}: extra layers before adding")
    if role not in ("art", "terrain", "collision", "markers"):
        raise ValueError(f"{label}: choose art, terrain, collision or markers")
    if empty is not None:
        symbol(empty)
    if ink is not None:
        number(ink, 0, 3, f"{label} transparent ink")
    if type(priority) is not bool or priority and room.world.game.target != "gbc":
        raise ValueError(f"{label}: priority=True needs target='gbc'")
    if role in ("markers", "collision") and (priority or ink is not None):
        raise ValueError(f"{label}: use ink and priority only for visible layers")
    if materials is not None and (role != "collision" or not isinstance(materials, Mapping)):
        raise ValueError(f"{label}: materials maps symbols to flags on a collision layer")
    rules = {symbol(k): mask(v) for k, v in (materials or {}).items()}
    if isinstance(rows, str):
        rows = rows.strip().split()
    if not isinstance(rows, Grid):
        try:
            rows = Grid(list(rows))
        except TypeError:
            raise ValueError(f"{label}: use equal rows of map symbols") from None
    w, h = len(room.rows[0]), len(room.rows)
    if len(rows.rows) != h or any(not isinstance(row, str) or len(row) != w for row in rows.rows):
        raise ValueError(f"{label}: match the base grid of {w} columns by {h} rows")
    room.layers[name] = Layer(name, rows, role, empty, ink, priority, rules)


class Painter:
    def __init__(self, room):
        self.room = room
        self.world = room.world
        self.scenery = self.world.scenery.get(room.name)
        if self.scenery and (
            self.scenery.width != len(room.rows[0]) or self.scenery.width * len(room.rows) != len(self.scenery.cells)
        ):
            raise ValueError(f"{room.name}: keep the same dimensions or replace the whole background")
        self.visual = [layer for layer in room.layers.values() if layer.role in ("art", "terrain")]
        self.compositor = Compositor(self.world.game)

    def cell(self, x, y):
        room = self.room
        label = room.name
        try:
            base = self.world.record(room.rows, x, y, room.base_symbol(x, y))
            if base[1] & LOCAL and (not self.scenery or not self.scenery.at(x, y)):
                raise ValueError("use a named terrain mark for cells without room artwork")
            surface = base[:2]
            graphic = self.compositor.transform(base[:2], room.transforms.get((x, y)))
            for layer in self.visual:
                mark = layer.at(x, y)
                if mark is None:
                    continue
                label = f"{room.name}/{layer.name}"
                above = self.world.record(layer.grid.rows, x, y, mark)
                if above[1] & LOCAL:
                    raise ValueError("use a named terrain mark for a visible overlay")
                if layer.role == "terrain":
                    surface = above[:2]
                graphic_above = self.compositor.transform(above[:2], layer.grid.transforms.get((x, y)))
                if layer.ink is None:
                    graphic = graphic_above
                elif graphic[1] & LOCAL:
                    graphic = self.scenery.blend(x, y, graphic, graphic_above, layer.ink, self.compositor)
                else:
                    graphic = self.compositor.blend(graphic, graphic_above, layer.ink)
                if layer.priority:
                    graphic = graphic[0], graphic[1] | 128
            label = room.name
            flags = room.material(x, y) if room.layers or room.transforms else base[2]
            # Rules, material simulations and weighted paths see the original
            # terrain, even if two different surfaces share one decoration.
            terrain = self.world.index((*surface, flags))
            if graphic == surface:
                return terrain
            return self.world.index((*graphic, flags), terrain)
        except ValueError as exc:
            raise ValueError(f"{label} at tile ({x},{y}): {exc}") from None

    def rows(self):
        width = len(self.room.rows[0])
        return [bytes(self.cell(x, y) for x in range(width)) for y in range(len(self.room.rows))]
