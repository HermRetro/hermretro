"""Shared terrain, point markers and independent 16 by 16 tile regions."""

from collections import defaultdict, deque
from dataclasses import dataclass
from pathlib import Path
import csv
import json

from PIL import Image

from .art import array
from .code import module
from .plugins import ident, number

MATERIALS = ("solid", "ledge", "hurt", "water", "ice", "ladder", "breakable", "left", "right",
             "rise", "fall", "bounce", "mud", "metal", "rope", "trigger")
DEFAULTS = {
    "#": ("solid", "33333333 32222221 22212222 11111111 12111121 11121111 11111111 11111111"),
    "=": ("ledge", "33333333 22222222 11111111 ........ ........ ........ ........ ........"),
    "^": ("hurt", "........ ........ ...3.... ...3...3 ..232.23 ..232.23 .1232123 11222122"),
    "~": ("water", "........ 22...22. ..222..2 11111111 11111111 11211111 11111111 11111121"),
}


def mask(kinds):
    value = 0
    for kind in kinds.replace("|", " ").split():
        if kind not in MATERIALS:
            raise ValueError(f"Unknown material {kind}. Choose from {', '.join(MATERIALS)}.")
        value |= 1 << MATERIALS.index(kind)
    return value


def runs(values):
    """Byte pairs, count then tile. Raw storage bounds worst-case size."""
    pairs = []
    for item in values:
        if pairs and pairs[-1] == item and pairs[-2] < 255:
            pairs[-2] += 1
        else:
            pairs.extend((1, item))
    return bytes([1, *pairs]) if len(pairs) < 256 else bytes([0, *values])


def regions(rows):
    width, height = len(rows[0]), len(rows)
    for y in range(0, height, 16):
        for x in range(0, width, 16):
            yield runs([rows[j][i] if j < height and i < width else 0
                        for j in range(y, y + 16) for i in range(x, x + 16)])


def layer(path, legend, layer_name=None):
    """Read finite orthogonal tile, integer grid, CSV or exact RGB marker layers."""
    path = Path(path)
    if path.suffix.lower() == ".png":
        with Image.open(path) as im:
            im = im.convert("RGB")
            rows = [[im.getpixel((x, y)) for x in range(im.width)] for y in range(im.height)]
    elif path.suffix.lower() == ".csv":
        rows = [[int(cell) for cell in row] for row in csv.reader(path.read_text().splitlines())]
    else:
        data = json.loads(path.read_text())
        if "levels" in data:
            layers = data["levels"][0]["layerInstances"]
            item = next((v for v in layers if v.get("intGridCsv") and
                         (not layer_name or v["__identifier"] == layer_name)), None)
            if not item:
                raise ValueError("Select an embedded LDtk IntGrid layer in the first level.")
            width, values = item["__cWid"], item["intGridCsv"]
        else:
            item = next((v for v in data["layers"] if v.get("type") == "tilelayer" and
                         (not layer_name or v["name"] == layer_name)), None)
            if not item or not isinstance(item.get("data"), list):
                raise ValueError("Select a finite unencoded Tiled JSON tile layer.")
            width, values = item["width"], [v & 0x0fffffff for v in item["data"]]
        rows = [values[i:i + width] for i in range(0, len(values), width)]
    try:
        return ["".join(legend[v] for v in row) for row in rows]
    except KeyError as exc:
        raise ValueError(f"{path}: add a legend entry for {exc.args[0]}") from None


@dataclass
class Room:
    world: object
    name: str
    rows: list
    controller: str | None
    markers: dict

    def spawn(self, actor, **values):
        return self.world.game.spawn(actor, room=self.name, **values)

    def reachable(self, start, goal, *, blocked="#"):
        """Static four-direction connectivity with a caller-specified set of walls."""
        queue = deque([start])
        seen = {start}
        while queue:
            x, y = queue.popleft()
            if (x, y) == goal:
                return True
            for pos in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)):
                a, b = pos
                if (pos not in seen and 0 <= b < len(self.rows) and 0 <= a < len(self.rows[b])
                        and self.rows[b][a] not in blocked):
                    seen.add(pos)
                    queue.append(pos)
        return False


class World:
    def __init__(self, game):
        self.game = game
        self.rooms = []
        self.terrain = {".": (0, 0, 0), " ": (0, 0, 0)}
        self.variants = {}
        self.records = [(0, 0, 0)]
        self.indices = {}
        self.markers = set()
        self.size = 0

    def add(self, name, rows=None, *, controller=None):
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
        markers = defaultdict(list)
        for y, row in enumerate(rows):
            for x, c in enumerate(row):
                markers[c].append((x * 8, y * 8))
        room = Room(self, ident(name), rows, controller, markers)
        self.rooms.append(room)
        self.game.use("world")
        return room

    def load(self, name, path, legend, *, layer_name=None, **opts):
        return self.add(name, layer(path, legend, layer_name), **opts)

    def define(self, mark, pixels, material="", colors="default", *, variants=None):
        if len(mark) != 1:
            raise ValueError("Use one character per terrain symbol")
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

    def _cell(self, room, x, y):
        rows = room.rows
        c = rows[y][x]
        if c in self.markers:
            c = "."
        if c not in self.terrain:
            if c not in DEFAULTS:
                raise ValueError(f"{room.name} at tile ({x},{y}): declare terrain or spawn for {c!r}")
            material, pixels = DEFAULTS[c]
            self.define(c, pixels, material)
        record = self.terrain[c]
        if self.variants:
            neighbors = [(x, y - 1), (x + 1, y), (x, y + 1), (x - 1, y)]
            edges = sum(1 << i for i, (a, b) in enumerate(neighbors)
                        if 0 <= b < len(rows) and 0 <= a < len(rows[0]) and rows[b][a] == c)
            record = self.variants.get((c, edges), record)
        if record not in self.records:
            self.records.append(record)
        index = self.records.index(record)
        number(index, 0, 254, "terrain id")
        return index

    def _preview(self, x, y, cell):
        tile, pal, _ = self.records[cell]
        art = self.game.art
        data = art.tiles[tile]
        colors = art.bg[pal]
        for dy in range(8):
            for dx in range(8):
                bit = 7 - dx
                color = (data[dy * 2] >> bit & 1) | ((data[dy * 2 + 1] >> bit & 1) << 1)
                art.preview.putpixel((x * 8 + dx, y * 8 + dy), colors[color])

    def compile(self, out):
        if not self.rooms:
            return
        tables = []
        unique = {}
        slots = []
        for i, room in enumerate(self.rooms):
            w, h = len(room.rows[0]), len(room.rows)
            cells = [[self._cell(room, x, y) for x in range(w)] for y in range(h)]
            if i == 0:
                for y in range(min(18, h)):
                    for x in range(min(20, w)):
                        self._preview(x, y, cells[y][x])
            tables.append((w * 8, h * 8, (w + 15) // 16, len(slots)))
            for data in regions(cells):
                slots.append(unique.setdefault(data, len(unique)))
        number(len(slots), 1, 6000, "region index size")
        self.size = sum(map(len, unique)) + 2 * len(slots)
        for mark, record in self.terrain.items():
            if record not in self.records:
                self.records.append(record)
            self.indices[mark] = self.records.index(record)
        number(len(self.records), 1, 255, "terrain definitions")
        header = [f"#define MAT_{name.upper()} {1 << i}u" for i, name in enumerate(MATERIALS)]
        if any(mask("rise fall") & m for _, _, m in self.records):
            header.append("#define HR_SLOPES 1")
        header.extend(f"#define ROOM_{r.name} {i}" for i, r in enumerate(self.rooms))
        header.extend([
            f"#define HR_ROOMS {len(self.rooms)}", f"#define HR_TERRAIN {len(self.records)}",
            "typedef struct { uint16_t width, height, columns, start; } hr_area_t;",
            "extern const hr_area_t hr_rooms[];", "extern const uint8_t hr_tiles[], hr_colors[];",
            "extern const uint16_t hr_kinds[];", "extern uint8_t stage, previous_stage, room_changed;",
            "extern int16_t world_width, world_height, spawn_x, spawn_y;",
            "void hr_region(uint16_t id, uint8_t *out) BANKED;",
            "void hr_go(uint8_t room, int16_t x, int16_t y) BANKED;",
            "void hr_push(uint8_t room, int16_t x, int16_t y) BANKED;",
            "void hr_pop(void) BANKED;", "void hr_transition(void) BANKED;",
            "void hr_reset_world(void) BANKED;", "uint16_t hr_at(int16_t x, int16_t y) BANKED;",
            "uint8_t hr_get(int16_t x, int16_t y) BANKED;",
            "uint8_t hr_put(int16_t x, int16_t y, uint8_t tile) BANKED;",
            "void hr_enter(void) BANKED;", "void hr_leave(void) BANKED;",
        ])
        out.header += "\n" + "\n".join(header)
        out.manages_entry = True
        out.after["init"] = "hr_enter();"
        out.after["events"] = "hr_transition();"
        out.files["game_terrain.c"] = '#include "art.h"\n' + (
            "const hr_area_t hr_rooms[] = {\n" + ",\n".join("    {%d, %d, %d, %d}" % row for row in tables) + "\n};\n"
            + array("hr_tiles", [t[0] for t in self.records]) + array("hr_colors", [t[1] for t in self.records])
            + array("hr_kinds", [t[2] for t in self.records], "uint16_t")
        )
        self._pack(out, unique, slots)

    def _pack(self, out, regions, slots):
        # The tiny lookup lives beside the index. The decoder runs in the data's own bank.
        pieces = []
        data, offsets = bytearray(), []
        for region in regions:
            if len(data) + len(region) + 2 * len(offsets) > 13000:
                pieces.append((data, offsets))
                data, offsets = bytearray(), []
            offsets.append(len(data))
            data.extend(region)
        pieces.append((data, offsets))
        calls, declarations = [], []
        base = 0
        for i, (data, offsets) in enumerate(pieces):
            fn = f"void hr_region_{i}(uint16_t n, uint8_t *out) BANKED"
            declarations.append(fn + ";")
            calls.append(f"    if (k < {base + len(offsets)}) {{ hr_region_{i}(k - {base}, out); return; }}")
            out.files[f"game_region_{i}.c"] = module(
                array(f"hr_offset_{i}", offsets, "uint16_t") + array(f"hr_data_{i}", data) + f"""
{fn} {{
    const uint8_t *src = hr_data_{i} + hr_offset_{i}[n];
    uint16_t left = 256;
    if (!*src++) {{ memcpy(out, src, 256); return; }}
    while (left) {{
        uint8_t count = *src++;
        memset(out, *src++, count);
        left -= count;
        out += count;
    }}
}}
""")
            base += len(offsets)
        out.files["game_regions.c"] = module(
            "\n".join(declarations) + "\n" + array("hr_index", slots, "uint16_t")
            + "void hr_region(uint16_t id, uint8_t *out) BANKED {\n    uint16_t k = hr_index[id];\n"
            + "\n".join(calls) + "\n}")
