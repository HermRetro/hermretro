"""Scene definitions, marker positions and the shared terrain catalog."""

from hashlib import sha256
from pathlib import Path

from ..compiler.contract import ident, number
from ..compiler.emit import array
from ..graphics.scenery import LOCAL
from .buffers import RoomBuffers
from .importers import read_world
from .inspect import Review
from .layers import Painter
from .layout import Layout, dungeon, maze, symbol
from .map_files import load_layers
from .regions import direct, emit_clearance, open_rows, pack, regions
from .room import Room
from .screens import ScreenCache
from .terrain import DEFAULTS, mask, properties
from .tiles import connected


def progress_bytes(world):
    return 2 + 4 * world["changes"] + 5 * world["stack"]


class World:
    def __init__(self, game):
        self.game = game
        self.rooms = []
        self.check_arrivals = False
        self.terrain = {".": (0, 0, 0), " ": (0, 0, 0)}
        self._pictures = {}
        self.scenery = {}
        self.sources = {}
        self.variant_sources = {}
        self.variants = {}
        self.records = [(0, 0, 0)]
        self._ids = {(self.records[0], None): 0}
        self.logical = [0]
        self.separate_art = False
        self.indices = {}
        self.names = {".": "empty"}
        self.findings = []
        self.strict = False
        self.buffers = RoomBuffers()
        self.screen_cache = 4096
        self.markers = set()
        self.size = 0
        self.costs = {}
        self.layouts = {}
        self.snapshot = None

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
            raise ValueError(f"Allow {count} world changes for gates and simulations or reduce their area. Limit 128.")
        if "changes" not in world:
            requested["world"] = {**world, "changes": max(16, count)}

    def layout(self, width, height, fill=".", *, seed=None):
        return Layout(width, height, fill, seed=self.game.seed if seed is None else seed)

    def dungeon(self, name, width=40, height=28, *, seed=None, **options):
        return self.add(name, dungeon(width, height, seed=self.game.seed if seed is None else seed, **options))

    def maze(self, name, width=20, height=18, *, seed=None, via="", wall="#", floor=".", entrance="@", exit_mark="D"):
        """Place via markers in order on the only path from entrance to exit."""
        seed = self.game.seed if seed is None else seed
        rows = maze(width, height, seed=seed, via=via, wall=wall, floor=floor, entrance=entrance, exit_mark=exit_mark)
        return self.add(name, rows)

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

    def clear(self, room, x, y, width, height):
        """Return a C condition for an in-bounds pixel box free of solid terrain, including saved edits."""
        target = self.resolve(room)
        w = number(width, 1, 255, "box width")
        h = number(height, 1, 255, "box height")
        for axis in (x, y):
            if not isinstance(axis, str) or not axis.strip():
                number(axis, -32768, 32767, "coordinate or C expression")
        self.check_arrivals = True
        return f"hr_room_clear(ROOM_{target.name},({x}),({y}),{w},{h})"

    def add(self, name, rows=None, *, controller=None, ending=False):
        return self._add(name, rows, controller=controller, ending=ending)

    def _add(self, name, rows, *, controller=None, ending=False, layers=(), transforms=None):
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
        room.transforms = transforms or {}
        for label, data, options in layers:
            room.layer(label, data, **options)
        self.rooms.append(room)
        self.game.use("world")
        if controller in ("pointer", "shooter"):
            self.game.use(controller)
        return room

    def load(self, name, path, legend, *, layer_name=None, level=None, layers=None, controller=None, ending=False):
        base, extra = load_layers(path, legend, layer_name, level, layers)
        return self._add(
            name, base.rows, controller=controller, ending=ending, layers=extra, transforms=base.transforms
        )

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

    def uses_picture_tile(self, slot):
        return any(tile == slot for tile, _, _ in self._pictures)

    def replace_tile(self, name, tile, bank):
        for entries, names in ((self.terrain, self.sources), (self.variants, self.variant_sources)):
            for key, label in names.items():
                if label == name:
                    entries[key] = (tile, bank, entries[key][2])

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
        self.sources[mark] = key
        self.terrain[mark] = (*art.tile_names[key], mask(material))
        if variants:
            for neighbors, pattern in variants.items():
                index = number(neighbors, 0, 15, "neighbor mask")
                tile = art.tile(f"{key}_{index}", pattern, colors)
                self.variants[mark, index] = (*art.tile_names[tile], mask(material))
                self.variant_sources[mark, index] = tile

    def index(self, record, logical=None):
        key = record, logical
        if key not in self._ids:
            if len(self.records) >= 255:
                raise ValueError(
                    "More than 255 terrain definitions. Each pattern, palette, flip and material "
                    "combination counts. Reuse tiles or replace covered picture cells with "
                    "g.background(markers=..., terrain=...) or use local=True for detailed room art."
                )
            index = len(self.records)
            self._ids[key] = index
            self.records.append(record)
            self.logical.append(index if logical is None else logical)
            if logical is not None:
                self.separate_art = True
        return self._ids[key]

    def terrain_id(self, record):
        return self._ids.get((record, None))

    def record(self, rows, x, y, c):
        if c not in self.terrain:
            if c not in DEFAULTS:
                raise ValueError(f"declare terrain or spawn for {c!r}")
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
        return record

    def _preview(self, x, y, cell):
        tile, pal, _ = self.records[cell]
        art = self.game.art
        if pal & LOCAL:
            detail = self.scenery[self.rooms[0].name].at(x, y)
            for i, index in enumerate(detail.pixels):
                art.preview.putpixel((x * 8 + i % 8, y * 8 + i // 8), detail.colors[index])
            return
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
        local_art = bool(self.scenery)
        scrolling = False
        solid = mask("solid")
        clearance = {}
        check_bodies = self.check_arrivals or self.game.actors.resize or not {"bodies", "tasks"}.isdisjoint(plan.packages)
        index_rows = check_bodies and sum(len(room.rows) for room in self.rooms) <= 256
        review = Review(self, solid=solid, hurt=mask("hurt"), ledge=mask("ledge"))
        for i, room in enumerate(self.rooms):
            w, h = len(room.rows[0]), len(room.rows)
            scrolling |= w > 20 or h > 18
            cells = Painter(room).rows()
            if self.snapshot is not None:
                self.snapshot[room.name] = cells
            if room.layers or room.transforms:
                # Saved mutations address final cells. A collision-only edit can
                # move a wall between two cells without changing the tile set.
                self.layouts[room.name] = sha256(b"".join(cells)).hexdigest()
            ids = set().union(*(set(row) for row in cells))
            # The art plane alone describes the original display only if no
            # shared tiles or priority overrides survive layer composition.
            if local_art and any(self.records[k][1] != LOCAL for k in ids):
                local_art = False
            self.costs[room.name] = dict(
                width=w,
                height=h,
                patterns=len({self.records[i][0] for i in ids}),
                palettes=len({self.records[i][1] & 7 for i in ids}),
            )
            if room.layers:
                self.costs[room.name]["layers"] = {key: layer.role for key, layer in room.layers.items()}
            if scenery := self.scenery.get(room.name):
                for cell in ids:
                    tile, attributes, _ = self.records[cell]
                    if not attributes & LOCAL:
                        scenery.shared.add((tile, attributes & 7))
            review.room(i, room, cells)
            if index_rows:
                clearance[room.name] = open_rows(cells, self.records, solid)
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
            if room.name not in self.scenery and (cost := screens.add(i, cells, self.records)):
                sizes["screenBytes"] = cost
                sizes["mapBytes"] += cost
        screens.emit(out)
        self.buffers.compile(out, plan, self.costs)
        self.findings = review.finish()
        number(len(slots), 1, 6000, "region index size")
        if not in_place:
            pack(out, unique, slots)
        if any(flags & solid for _, _, flags in self.records):
            emit_clearance(out, clearance, self.costs)
        self.size = sum(row["mapBytes"] for row in self.costs.values())
        for mark, record in self.terrain.items():
            self.indices[mark] = self.index(record)
        header = []
        terrain = properties(self.records, header, plan)
        if scrolling and local_art:
            header.append("#define HR_SCENERY_ONLY 1")
        if self.separate_art:
            header.extend(["#define HR_LAYERED_ART 1", "extern const uint8_t hr_logical[];"])
            plan.charge("world", "rom", len(self.logical))
        resident = all(len(room.rows) <= 32 and len(room.rows[0]) <= 32 for room in self.rooms)
        if resident:
            header.append("#define HR_RESIDENT_MAPS 1")
        if any(color for _, color, _ in self.records) or any(not draw.window for draw in self.game.ui.draws):
            header.append("#define HR_MAP_COLORS 1")
        header.extend(f"#define {self.reference(m)} {i}" for m, i in self.indices.items())
        if self.check_arrivals:
            header.append("#define HR_ROOM_CHECKS 1")
            header.append("uint8_t hr_room_clear(uint8_t room, int16_t x, int16_t y, uint8_t w, uint8_t h) BANKED;")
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
                f"uint16_t hr_at(int16_t x, int16_t y) {'NONBANKED' if resident else 'BANKED'};",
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
        transition = plan.packages.get("transition")
        out.after["events"] = "hr_transition();"
        if transition:
            if transition.values["automatic"]:
                out.after["events"] = "hr_change_room();"
            elif transition.values["retries"]:
                raise ValueError("Automatic retry fades need automatic room transitions")
            else:
                plan.charge("transition", "wram", 4)
                out.remember(5, "hr_fade")
        out.files["game_terrain.c"] = '#include "art.h"\n' + (
            "const hr_area_t hr_rooms[] = {\n"
            + ",\n".join("    {" + ", ".join(map(str, row)) + "}" for row in tables)
            + "\n};\n"
            + array("hr_tiles", [t[0] for t in self.records])
            + array("hr_colors", [t[1] for t in self.records])
            + terrain
            + (array("hr_logical", self.logical) if self.separate_art else "")
        )
