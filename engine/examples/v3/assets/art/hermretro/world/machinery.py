"""Large bodies live on the tile map. Only moving and interactive parts need actors."""

from ..compiler.contract import ident, number
from ..compiler.emit import module
from .maps import DEFAULTS


def rectangle(rows):
    rows = list(rows)
    if not rows or not rows[0] or not all(isinstance(row, str) and len(row) == len(rows[0]) for row in rows):
        raise ValueError("Give the machine a rectangle of terrain symbols")
    return rows


class Machine:
    def __init__(self, game, name, rows, at, room):
        self.game = game
        self.name = ident(name)
        self.room = room
        self.x, self.y = at
        self.frames = {"base": rectangle(rows)}
        self.height = len(self.frames["base"])
        self.width = len(self.frames["base"][0])
        number(self.x, 0, len(room.rows[0]) - self.width, "machine tile x")
        number(self.y, 0, len(room.rows) - self.height, "machine tile y")
        self._stamp()

    def _stamp(self):
        for j, line in enumerate(self.frames["base"], self.y):
            row = list(self.room.rows[j])
            for i, mark in enumerate(line, self.x):
                if mark != " ":
                    row[i] = mark
            self.room.rows[j] = "".join(row)

    def part(self, name, *, offset, role="actor", **options):
        """Place an ordinary prefab in pixel coordinates relative to the body."""
        dx, dy = offset
        at = (self.x * 8 + dx, self.y * 8 + dy)
        return self.game.actor(name, at=at, room=self.room, role=role, **options)

    def weakpoint(self, name, *, offset, health=1, **options):
        return self.part(name, offset=offset, role="enemy", health=health, **options)

    def variant(self, name, rows):
        if ident(name) in self.frames:
            raise ValueError(f"Duplicate state {self.name}.{name}")
        rows = rectangle(rows)
        if (len(rows), len(rows[0])) != (self.height, self.width):
            raise ValueError(f"Keep {self.name} states at {self.width}x{self.height} tiles")
        for mark in set("".join(rows)):
            if mark in DEFAULTS and mark not in self.game.world.terrain:
                material, pattern = DEFAULTS[mark]
                self.game.terrain(mark, pattern, material)
        self.frames[name] = rows
        self.game.use("machine")
        return self

    def show(self, name="base"):
        if name not in self.frames or len(self.frames) < 2:
            raise ValueError(f"Define variant {name!r} on {self.name} before showing it")
        return f"hr_machine_{self.name}(STATE_{self.name}_{name})"

    def _cells(self):
        """Every switch writes the full difference set, including reversions to the base."""
        for j, row in enumerate(self.frames["base"]):
            for i, base in enumerate(row):
                marks = [frame[j][i] if frame[j][i] != " " else base for frame in self.frames.values()]
                if len(set(marks)) == 1:
                    continue
                if base == " ":
                    raise ValueError(f"{self.name}: place a base tile under each change at ({i},{j})")
                unknown = set(marks) - self.game.world.indices.keys()
                if unknown:
                    raise ValueError(f"{self.name}: define variant terrain {sorted(unknown)}")
                yield (self.x + i) * 8, (self.y + j) * 8, [self.game.world.indices[mark] for mark in marks]

    def compile(self, out, plan):
        if len(self.frames) < 2:
            return
        cells = list(self._cells())
        limit = plan.packages["world"].values["changes"]
        if not cells:
            raise ValueError(f"{self.name} needs at least one changed cell")
        if len(cells) > limit:
            raise ValueError(
                f"{self.name} needs {len(cells)} terrain changes. Raise g.use('world', changes=...) up to 128 or animate tiles."
            )
        number(len(self.frames), 2, 128, "machine variants")
        size = len(cells) * (4 + len(self.frames))
        number(size, 1, 14000, "bytes per machine")
        plan.charge("machine", "rom", size)
        positions = ",".join(f"{{{x},{y}}}" for x, y, _ in cells)
        states = []
        for i, key in enumerate(self.frames):
            out.header += f"\n#define STATE_{self.name}_{key} {i}"
            states.append("    {" + ",".join(str(data[i]) for _, _, data in cells) + "}")
        fn = f"uint8_t hr_machine_{self.name}(uint8_t frame) BANKED"
        out.header += f"\n{fn};"
        out.files[f"game_machine_{self.name}.c"] = module(f"""
static const hr_cell_point_t points[]={{{positions}}};
static const uint8_t states[][{len(cells)}]={{
{("," + chr(10)).join(states)}
}};
{fn} {{
    if(stage!=ROOM_{self.room.name} || frame>={len(states)}) return 0;
    return hr_patch(points, states[frame], {len(cells)});
}}
""")


class Machinery:
    def __init__(self, game):
        self.game = game
        self.parts = {}

    def add(self, name, body, *, at, room=None):
        if name in self.parts:
            raise ValueError(f"Duplicate machine {name}")
        rooms = self.game.world.rooms
        if not rooms:
            self.game.room("start")
        room = rooms[0] if room is None else room
        if isinstance(room, str):
            room = next((r for r in rooms if r.name == room), None)
        if not any(room is r for r in rooms):
            raise ValueError(f"{name} needs a room from this game")
        machine = Machine(self.game, name, body, at, room)
        self.parts[name] = machine
        return machine

    def compile(self, out, plan):
        if "machine" not in plan.packages:
            return
        out.header += """
typedef struct {int16_t x,y;} hr_cell_point_t;
extern uint8_t machine_writes, machine_refused;
uint8_t hr_written(int16_t x,int16_t y) BANKED;
uint8_t hr_patch(const hr_cell_point_t *points,const uint8_t *tiles,uint8_t count) NONBANKED;
"""
        for machine in self.parts.values():
            machine.compile(out, plan)
