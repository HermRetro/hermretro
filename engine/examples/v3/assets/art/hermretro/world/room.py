"""One authoring grid and its layered terrain, spawn points and navigation helpers."""

from dataclasses import dataclass, field

from ..actors.movement import grid_timing
from .layers import Layer, attach, oriented
from .layout import symbol
from .paths import barriers, grid_inputs, route
from .terrain import DEFAULTS, SIDES, mask

WALLS = SIDES | mask("solid ledge")


@dataclass
class Room:
    world: object
    name: str
    rows: list
    controller: str | None
    overlay: list | None = None
    ending: bool = False
    layers: dict[str, Layer] = field(default_factory=dict)
    transforms: dict = field(default_factory=dict)

    def layer(self, name, rows, *, role="art", empty=".", ink=None, priority=False, materials=None):
        """Stack art, terrain, collision or markers in order. Coordinates are tiles."""
        attach(self, name, rows, role=role, empty=empty, ink=ink, priority=priority, materials=materials)
        return self

    def base_symbol(self, x, y):
        mark = self.rows[y][x]
        if mark not in self.world.markers:
            return mark
        separate = self.overlay is not None or any(item.role == "markers" for item in self.layers.values())
        if separate and (mark in self.world.terrain or mark in DEFAULTS):
            return mark
        return "."

    def material(self, x, y):
        """Flags at a tile in the initial room, before runtime edits."""
        if not 0 <= y < len(self.rows) or not 0 <= x < len(self.rows[0]):
            raise ValueError(f"{self.name}: tile ({x},{y}) is outside the room")
        for item in reversed(self.layers.values()):
            if item.role in ("collision", "terrain") and (mark := item.at(x, y)) is not None:
                try:
                    return oriented(item.flags(self.world, mark), item.grid.transforms.get((x, y)))
                except ValueError as exc:
                    raise ValueError(f"layer {item.name}: {exc}") from None
        mark = self.base_symbol(x, y)
        if mark in self.world.terrain:
            flags = self.world.terrain[mark][2]
        else:
            flags = mask(DEFAULTS[mark][0]) if mark in DEFAULTS else 0
        return oriented(flags, self.transforms.get((x, y)))

    def navigation(self, blocked):
        if blocked is None:
            if self.layers or self.transforms:
                # Index distinct surfaces rather than store a Python integer for every cell.
                ids = {}
                rows = [
                    bytes(ids.setdefault(self.material(x, y) & WALLS, len(ids)) for x in range(len(row)))
                    for y, row in enumerate(self.rows)
                ]
                terrain = {index: flags for flags, index in ids.items()}
            else:
                rows = self.rows
                terrain = {mark: mask(item[0]) for mark, item in DEFAULTS.items()}
                terrain.update({mark: item[2] for mark, item in self.world.terrain.items()})
                if self.overlay is None:
                    for mark in self.world.markers:
                        terrain.pop(mark, None)
            solid = {key for key, flags in terrain.items() if flags & 1}
            return rows, solid, barriers(terrain, solid)
        rows = self.overlay or self.rows
        for layer in self.layers.values():
            if layer.role in ("collision", "terrain"):
                rows = [
                    "".join(c if c != layer.empty else below[x] for x, c in enumerate(top))
                    for below, top in zip(rows, layer.grid.rows, strict=True)
                ]
        return rows, blocked, None

    def positions(self, mark):
        """Resolve only requested actor markers, without storing every empty or terrain tile."""
        symbol(mark)
        markers = [layer for layer in self.layers.values() if layer.role == "markers"]
        grids = [layer.grid.rows for layer in markers if layer.empty != mark]
        if self.overlay is not None or not markers:
            grids.insert(0, self.overlay or self.rows)
        for y in range(len(self.rows)):
            hits = set()
            for rows in grids:
                row = rows[y]
                at = row.find(mark)
                while at != -1:
                    hits.add(at)
                    at = row.find(mark, at + 1)
            for x in sorted(hits):
                yield x * 8, y * 8

    def spawn(self, actor, **values):
        return self.world.game.spawn(actor, room=self.name, **values)

    def buffer(self, name, count, kind="u8"):
        """Return BUF_name, an array valid in this room and zeroed on each entry."""
        return self.world.buffers.add(self.name, name, count, kind)

    def point(self, value):
        if not isinstance(value, str):
            return tuple(value)
        places = list(self.positions(value))
        if len(places) != 1:
            raise ValueError(f"{self.name} needs exactly one {value!r} goal marker")
        return places[0][0] // 8, places[0][1] // 8

    def path(self, start, goal, *, blocked=None, body=(8, 8)):
        rows, obstacles, faces = self.navigation(blocked)
        return route(rows, self.point(start), self.point(goal), obstacles, body=body, faces=faces)

    def reachable(self, start, goal, *, blocked=None, body=(8, 8)):
        return self.path(start, goal, blocked=blocked, body=body) is not None

    def inputs(self, start, goal, *, blocked=None, speed=None, body=None):
        actors = self.world.game.actors
        if body is None:
            body = actors.player_body(self)
        timing = grid_timing(actors.player, self.controller, speed)
        rows, obstacles, faces = self.navigation(blocked)
        inputs = grid_inputs(rows, self.point(start), self.point(goal), obstacles, body, *timing, faces=faces)
        if inputs is None:
            raise ValueError(f"{self.name}: no open path from {start} to {goal} with {timing[1]}-pixel steps")
        return inputs
