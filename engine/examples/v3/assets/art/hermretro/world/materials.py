"""Bounded changes to ordinary terrain, shared with physics, streaming and saves."""

from dataclasses import dataclass

from ..compiler.contract import number
from .layout import symbol
from .maps import DEFAULTS

# Callers can supply their own terrain for any token. Defaults use two
# palettes for all seven materials, and distinguish them by value on DMG.
WARM = "261833 983435 e67f36 fce595"
COOL = "11253b 396783 48c3c4 dbffee"
STOCK = {
    "sand": ("solid", "23323232 32333323 22232222 32222232 22212222 12122121 21211212 11121111", WARM),
    "water": (*DEFAULTS["~"], COOL),
    "fire": ("hurt", "....2... ...22... ..221.2. .122212. .222222. 12233221 22333322 .233332.", WARM),
    "fuel": ("solid", "11111111 22212221 21212121 21212221 21212121 12212121 22212221 11111111", WARM),
    "wire": ("metal", "...11... ...11... ..1221.. 11211211 11211211 ..1221.. ...11... ...11...", COOL),
    "live": (
        "metal trigger",
        "...33... ...33... ..2332.. 33322333 33322333 ..2332.. ...33... ...33...",
        COOL,
    ),
    "source": (
        "metal trigger",
        ".222222. 21133112 21333112 21333332 21113312 21133112 21131112 .222222.",
        COOL,
    ),
}


@dataclass
class Field:
    x: int
    y: int
    width: int
    height: int
    pause: int

    @property
    def cells(self):
        return self.width * self.height


class Materials:
    def __init__(self, game):
        self.game = game
        self.marks = {}
        self.fields = {}

    def add(self, *, room=None, area=None, pause=2, empty=".", **marks):
        """Set one active tile rectangle per room. Other terrain acts as a wall."""
        room = self.game.world.resolve(room)
        if room.name in self.fields:
            raise ValueError(f"{room.name}: use one simulation rectangle")
        w, h = len(room.rows[0]), len(room.rows)
        if area is not None and (not isinstance(area, (tuple, list)) or len(area) != 4):
            raise ValueError("Use area=(x,y,width,height) in tiles")
        x, y, width, height = area if area is not None else (0, 0, w, h)
        number(x, 0, w - 1, "simulation x")
        number(y, 0, h - 1, "simulation y")
        number(width, 1, min(w - x, 128), "simulation width")
        number(height, 1, min(h - y, 128), "simulation height")
        field = Field(x, y, width, height, number(pause, 0, 255, "pause between simulation passes"))
        number(field.cells, 1, 128, "simulation area in cells, set area=(x,y,width,height)")
        if unknown := marks.keys() - STOCK.keys():
            raise ValueError(f"Unknown materials {sorted(unknown)}. Choose from {list(STOCK)}")
        if not marks and not self.marks:
            raise ValueError("Choose materials such as sand='s', water='~'")
        if self.marks and marks and self.marks != dict(empty=empty, **marks):
            raise ValueError("Use the same material legend in all rooms")
        if marks:
            self.marks = dict(empty=symbol(empty), **{kind: symbol(mark) for kind, mark in marks.items()})
            if len(set(self.marks.values())) != len(self.marks):
                raise ValueError("Use a different map symbol for each material")
        if (
            self.marks.keys() & {"wire", "live", "source"}
            and not {"wire", "live", "source"} <= self.marks.keys()
        ):
            raise ValueError("Connect wire, live and source symbols together")
        if "fuel" in self.marks and "fire" not in self.marks:
            raise ValueError("Give fuel a fire symbol")
        for kind, mark in marks.items():
            if mark not in self.game.world.terrain:
                material, pixels, colors = STOCK[kind]
                self.game.terrain(mark, pixels, material, colors, name=kind)
        self.fields[room.name] = field
        self.game.use("materials")
        return self

    def reserve(self, requested):
        if self.fields and "changes" not in requested.get("world", {}):
            count = sum(f.cells for f in self.fields.values())
            requested["world"] = {**requested.get("world", {}), "changes": max(16, min(128, count))}

    def compile(self, out, plan):
        if "materials" not in plan.packages:
            return
        if not self.fields:
            raise ValueError("Describe a material simulation with g.simulate")
        world = self.game.world
        ids = {}
        for kind, mark in self.marks.items():
            if (
                mark not in world.indices
                or mark in world.markers
                or any(m == mark for m, _ in world.variants)
            ):
                raise ValueError(
                    f"{kind}: use a single terrain tile for {mark!r}, separate from actor markers"
                )
            ids[kind] = world.indices[mark]
        if len(set(ids.values())) != len(ids):
            raise ValueError("Give each simulation material distinct terrain")
        cells = max(f.cells for f in self.fields.values())
        changes = sum(f.cells for f in self.fields.values())
        capacity = plan.packages["world"].values["changes"]
        if changes > capacity:
            raise ValueError(
                f"Allow {changes} world changes for the simulation or reduce its area. Limit 128."
            )
        values = plan.packages["materials"].values
        count = min(cells, values["writes"])
        if "fire" in ids and values["writes"] < 5:
            raise ValueError("Use at least five writes to resolve a fire and its neighbors together")
        plan.charge("materials", "wram", cells * (4 if "wire" in ids else 2) + 5 * count + 28)
        plan.charge("materials", "rom", 8 * len(self.fields))
        cases = []
        for name, f in self.fields.items():
            cases.append(
                f"case ROOM_{name}: left={f.x * 8}; top={f.y * 8}; width={f.width}; cells={f.cells}; pause_after={f.pause}; break;"
            )
        defines = [f"#define CELL_{kind.upper()} {ids.get(kind, 255)}" for kind in ["empty", *STOCK]]
        out.header += """
#define MATERIAL_PUBLISH 4
extern uint16_t material_steps;
extern uint8_t material_changes, material_blocked, material_busy;
extern uint16_t hr_terrain_revision;
"""
        out.files["game_materials.h"] = f"""{chr(10).join(defines)}
#define FIELD_CELLS {cells}
#define MAX_EDITS {count}
static void locate(void) {{
    switch(stage) {{
        {chr(10).join(cases)}
        default: cells=0; break;
    }}
}}
"""
