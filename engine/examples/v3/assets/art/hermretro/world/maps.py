"""Scene definitions, marker positions and the shared terrain catalog."""

from dataclasses import dataclass
from pathlib import Path

from ..actors.movement import grid_timing
from ..compiler.contract import ident, number
from ..compiler.emit import array
from .buffers import RoomBuffers
from .importers import layer, read_world
from .inspect import Review
from .layout import Layout, dungeon, symbol
from .paths import grid_inputs, route
from .regions import direct, pack, regions
from .screens import ScreenCache
from .tiles import connected

MATERIALS = (
    "solid",
    "ledge",
    "hurt",
    "water",
    "ice",
    "ladder",
    "breakable",
    "left",
    "right",
    "rise",
    "fall",
    "bounce",
    "mud",
    "metal",
    "rope",
    "trigger",
)
DEFAULTS = {
    "#": ("solid", "33333333 32222221 22212222 11111111 12111121 11121111 11111111 11111111"),
    "=": ("ledge", "33333333 22222222 11111111 ........ ........ ........ ........ ........"),
    "^": ("hurt", "........ ........ ...3.... ...3...3 ..232.23 ..232.23 .1232123 11222122"),
    "~": ("water", "........ 22...22. ..222..2 11111111 11111111 11211111 11111111 11111121"),
}


def mask(kinds):
    if not isinstance(kinds, str):
        raise ValueError("Give material names as text, e.g. 'solid ice' or 'ledge'")
    value = 0
    for kind in kinds.replace("|", " ").split():
        if kind not in MATERIALS:
            raise ValueError(f"Unknown material {kind}. Choose from {', '.join(MATERIALS)}.")
        value |= 1 << MATERIALS.index(kind)
    return value


@dataclass
class Room:
    world: object
    name: str
    rows: list
    controller: str | None
    overlay: list | None = None
    ending: bool = False

    def positions(self, mark):
        """Resolve only requested actor markers, without storing every empty or terrain tile."""
        for y, row in enumerate(self.overlay or self.rows):
            at = row.find(mark)
            while at != -1:
                yield at * 8, y * 8
                at = row.find(mark, at + 1)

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

    def path(self, start, goal, *, blocked="#", body=(8, 8)):
        return route(self.overlay or self.rows, self.point(start), self.point(goal), blocked, body=body)

    def reachable(self, start, goal, *, blocked="#", body=(8, 8)):
        return self.path(start, goal, blocked=blocked, body=body) is not None

    def inputs(self, start, goal, *, blocked="#", speed=None, body=None):
        actors = self.world.game.actors
        if body is None:
            body = actors.player_body(self)
        timing = grid_timing(actors.player, self.controller, speed)
        inputs = grid_inputs(
            self.overlay or self.rows, self.point(start), self.point(goal), blocked, body, *timing
        )
        if inputs is None:
            raise ValueError(f"{self.name}: no open path from {start} to {goal} with {timing[1]}-pixel steps")
        return inputs


def progress_bytes(world):
    return 2 + 4 * world["changes"] + 5 * world["stack"]


class World:
    def __init__(self, game):
        self.game = game
        self.rooms = []
        self.terrain = {".": (0, 0, 0), " ": (0, 0, 0)}
        self._pictures = {}
        self.variants = {}
        self.records = [(0, 0, 0)]
        self.indices = {}
        self.names = {".": "empty"}
        self.findings = []
        self.strict = False
        self.buffers = RoomBuffers()
        self.screen_cache = 4096
        self.markers = set()
        self.size = 0
        self.costs = {}

    def reserve_edits(self, requested):
        """Every simulated tile and gate may need one persistent record."""
        areas = list(self.game.materials.fields.items())
        areas.extend((gate.body.room.name, gate.body) for gate in self.game.puzzle.gates)
        if not areas:
            return
        cells = {
            (room, x, y)
            for room, area in areas
            for y in range(area.y, area.y + area.height)
            for x in range(area.x, area.x + area.width)
        }
        count = len(cells)
        world = requested.get("world", {})
        if count > 128 or isinstance(world.get("changes"), int) and count > world["changes"]:
            raise ValueError(
                f"Allow {count} world changes for gates and simulations or reduce their area. Limit 128."
            )
        if "changes" not in world:
            requested["world"] = {**world, "changes": max(16, count)}

    def layout(self, width, height, fill=".", *, seed=None):
        return Layout(width, height, fill, seed=self.game.seed if seed is None else seed)

    def dungeon(self, name, width=40, height=28, *, seed=None, **options):
        return self.add(
            name, dungeon(width, height, seed=self.game.seed if seed is None else seed, **options)
        )

    def connected(self, mark, pattern, material="", colors="default", *, edge=3):
        connected(self, mark, pattern, material, colors, edge=edge)
        return self

    def biome(self, definitions):
        for mark, data in definitions.items():
            if data.get("connected"):
                connected(self, mark, **{k: v for k, v in data.items() if k != "connected"})
            else:
                self.define(mark, **data)
        return self

    def reference(self, mark):
        return "TERRAIN_" + self.names.get(symbol(mark), f"u{ord(mark)}")

    def import_rooms(self, path):
        return read_world(self, path)

    def resolve(self, room):
        if not self.rooms:
            raise ValueError("Define a room first with g.room")
        if room is None:
            return self.rooms[0]
        for candidate in self.rooms:
            if room is candidate or isinstance(room, str) and candidate.name == room:
                return candidate
        raise ValueError(f"Choose a room from this game: {[r.name for r in self.rooms]}")

    def add(self, name, rows=None, *, controller=None, ending=False):
        if type(ending) is not bool:
            raise ValueError(f"{name}: ending must be True or False")
        if name in [r.name for r in self.rooms]:
            raise ValueError(f"Duplicate room {name}")
        if rows is None:
            rows = ["." * 20] * 18
        elif isinstance(rows, str):
            rows = rows.strip().split()
        rows = list(rows)
        if not rows or not rows[0] or any(len(row) != len(rows[0]) for row in rows):
            raise ValueError(f"{name}: use a rectangular map with equal row lengths.")
        number(len(rows[0]), 1, 4095, "room width")
        number(len(rows), 1, 4095, "room height")
        number(len(self.rooms), 0, 253, "room count before adding")
        if any(not isinstance(row, str) for row in rows):
            raise ValueError(f"{name}: use one string of tile symbols per row")
        regions_needed = ((len(rows[0]) + 15) // 16) * ((len(rows) + 15) // 16)
        number(regions_needed, 1, 6000, f"{name} region count")
        room = Room(self, ident(name), rows, controller, ending=ending)
        self.rooms.append(room)
        self.game.use("world")
        if controller in ("pointer", "shooter"):
            self.game.use(controller)
        return room

    def load(self, name, path, legend, *, layer_name=None, **opts):
        return self.add(name, layer(path, legend, layer_name), **opts)

    def picture_tile(self, tile, attributes, flags):
        """Share only generated symbols. An author's own marker may use the very same art."""
        record = (tile, attributes, flags)
        if record not in self._pictures:
            key = chr(0xE000 + len(self._pictures))
            if key in self.terrain or ord(key) > 0xF8FF:
                raise ValueError("Private-use map symbols are reserved for picture tiles")
            self._pictures[record] = key
            self.terrain[key] = record
        return self._pictures[record]

    def define(self, mark, pixels, material="", colors="default", *, variants=None, name=None):
        symbol(mark)
        if mark in self._pictures.values():
            raise ValueError("This symbol already belongs to a picture tile. Choose another terrain marker.")
        if name is not None:
            if ident(name) in self.names.values():
                raise ValueError(f"Duplicate terrain name {name}")
            self.names[mark] = name
        art = self.game.art
        key = f"terrain{ord(mark)}"
        if isinstance(pixels, str) and pixels in art.tile_names:
            key = pixels
        else:
            art.tile(key, pixels, colors)
        self.terrain[mark] = (*art.tile_names[key], mask(material))
        if variants:
            for neighbors, pattern in variants.items():
                index = number(neighbors, 0, 15, "neighbor mask")
                tile = art.tile(f"{key}_{index}", pattern, colors)
                self.variants[mark, index] = (*art.tile_names[tile], mask(material))

    def _index(self, record):
        if record not in self.records:
            if len(self.records) >= 255:
                raise ValueError(
                    "More than 255 terrain definitions. Each pattern, palette, flip and material "
                    "combination counts. Reuse tiles or replace covered picture cells with "
                    "g.background(markers=..., terrain=...)."
                )
            self.records.append(record)
        return self.records.index(record)

    def _cell(self, room, x, y):
        rows = room.rows
        c = rows[y][x]
        # A painted room can keep its actor symbols in both layers. Preserve
        # real terrain under a marker, but leave a bare spawn on empty floor.
        if c in self.markers and (room.overlay is None or (c not in self.terrain and c not in DEFAULTS)):
            c = "."
        if c not in self.terrain:
            if c not in DEFAULTS:
                raise ValueError(f"{room.name} at tile ({x},{y}): declare terrain or spawn for {c!r}")
            material, pixels = DEFAULTS[c]
            self.define(c, pixels, material)
        record = self.terrain[c]
        if self.variants:
            neighbors = [(x, y - 1), (x + 1, y), (x, y + 1), (x - 1, y)]
            edges = sum(
                1 << i
                for i, (a, b) in enumerate(neighbors)
                if 0 <= b < len(rows) and 0 <= a < len(rows[0]) and rows[b][a] == c
            )
            record = self.variants.get((c, edges), record)
        return self._index(record)

    def _preview(self, x, y, cell):
        tile, pal, _ = self.records[cell]
        art = self.game.art
        data = art.tiles[tile]
        colors = art.bg[pal & 7]
        for dy in range(8):
            for dx in range(8):
                bit = dx if pal & 32 else 7 - dx
                row = 7 - dy if pal & 64 else dy
                color = (data[row * 2] >> bit & 1) | ((data[row * 2 + 1] >> bit & 1) << 1)
                art.preview.putpixel((x * 8 + dx, y * 8 + dy), colors[color])

    def compile(self, out, plan):
        if not self.rooms:
            return
        screens = ScreenCache(len(self.rooms), number(self.screen_cache, 0, 12000, "screen_cache bytes"))
        tables = []
        unique = {}
        slots = []
        in_place = False
        review = Review(self, solid=mask("solid"), hurt=mask("hurt"), ledge=mask("ledge"))
        for i, room in enumerate(self.rooms):
            w, h = len(room.rows[0]), len(room.rows)
            cells = [bytes(self._cell(room, x, y) for x in range(w)) for y in range(h)]
            ids = set().union(*(set(row) for row in cells))
            self.costs[room.name] = dict(
                width=w,
                height=h,
                patterns=len({self.records[i][0] for i in ids}),
                palettes=len({self.records[i][1] & 7 for i in ids}),
            )
            review.room(i, room, cells)
            if i == 0:
                for y in range(min(18, h)):
                    for x in range(min(20, w)):
                        self._preview(x, y, cells[y][x])
            tables.append((w * 8, h * 8, (w + 15) // 16, len(slots)))
            # Charge each shared region to the first room that needs it. All
            # rooms pay for their index, including repeats of earlier rooms.
            sizes = self.costs[room.name]
            sizes["mapBytes"] = sizes["sharedRegions"] = 0
            for data in regions(cells):
                sizes["mapBytes"] += 2
                if data in unique:
                    sizes["sharedRegions"] += 1
                else:
                    sizes["mapBytes"] += 2 + len(data)
                slots.append(unique.setdefault(data, len(unique)))
            if len(self.rooms) == 1:
                in_place = direct(out, cells, sizes)
            if cost := screens.add(i, cells, self.records):
                sizes["screenBytes"] = cost
                sizes["mapBytes"] += cost
        screens.emit(out)
        self.buffers.compile(out, plan, self.costs)
        self.findings = review.finish()
        number(len(slots), 1, 6000, "region index size")
        if not in_place:
            pack(out, unique, slots)
        self.size = sum(row["mapBytes"] for row in self.costs.values())
        for mark, record in self.terrain.items():
            self.indices[mark] = self._index(record)
        header = [f"#define MAT_{name.upper()} {1 << i}u" for i, name in enumerate(MATERIALS)]
        if all(len(room.rows) <= 32 and len(room.rows[0]) <= 32 for room in self.rooms):
            header.append("#define HR_RESIDENT_MAPS 1")
        materials = 0
        for _, _, bits in self.records:
            materials |= bits
        header.append(f"#define HR_TERRAIN_MASK {materials}u")
        if any(color for _, color, _ in self.records):
            header.append("#define HR_MAP_COLORS 1")
        for i, material in enumerate(MATERIALS):
            if materials & 1 << i:
                header.append(f"#define HR_TERRAIN_{material.upper()} 1")
        if materials & mask("rise fall"):
            header.append("#define HR_SLOPES 1")
        header.extend(f"#define {self.reference(m)} {i}" for m, i in self.indices.items())
        header.extend(f"#define ROOM_{r.name} {i}" for i, r in enumerate(self.rooms))
        header.extend(
            [
                f"#define HR_ROOMS {len(self.rooms)}",
                f"#define HR_TERRAIN {len(self.records)}",
                "typedef struct { uint16_t width, height, columns, start; } hr_area_t;",
                "extern const hr_area_t hr_rooms[];",
                "extern const uint8_t hr_tiles[], hr_colors[];",
                "extern const uint16_t hr_kinds[];",
                "extern uint8_t stage, previous_stage, room_changed;",
                "extern int16_t world_width, world_height, spawn_x, spawn_y;",
                "void hr_region(uint16_t id, uint8_t *out) BANKED;",
                "void hr_go(uint8_t room, int16_t x, int16_t y) BANKED;",
                "void hr_push(uint8_t room, int16_t x, int16_t y) BANKED;",
                "void hr_pop(void) BANKED;",
                "void hr_transition(void) BANKED;",
                "void hr_reset_world(void) BANKED;",
                "uint16_t hr_at(int16_t x, int16_t y) BANKED;",
                "uint8_t hr_get(int16_t x, int16_t y) BANKED;",
                "uint8_t hr_put(int16_t x, int16_t y, uint8_t tile) BANKED;",
                "void hr_enter(void) BANKED;",
                "void hr_leave(void) BANKED;",
            ]
        )
        header.append(Path(__file__).with_name("progress.h").read_text())
        out.header += "\n" + "\n".join(header)
        out.manages_entry = True
        out.after["init"] = "hr_enter();"
        out.after["events"] = "hr_change_room();" if "transition" in plan.packages else "hr_transition();"
        out.files["game_terrain.c"] = '#include "art.h"\n' + (
            "const hr_area_t hr_rooms[] = {\n"
            + ",\n".join("    {" + ", ".join(map(str, row)) + "}" for row in tables)
            + "\n};\n"
            + array("hr_tiles", [t[0] for t in self.records])
            + array("hr_colors", [t[1] for t in self.records])
            + array("hr_kinds", [t[2] for t in self.records], "uint16_t")
        )
