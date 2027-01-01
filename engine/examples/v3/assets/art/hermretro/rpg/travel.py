"""Stable per-destination fields for map discovery, menus, fast travel and saves."""

from ..compiler.contract import ident, number
from ..interface.atlas import Atlas


class Travel:
    def __init__(self, game):
        self.game = game
        self.destinations = {}

    def add(self, room, *, at=(-1, -1), label=None, known=False):
        self.game.use("travel")
        name = ident(room if isinstance(room, str) else room.name)
        if name in self.destinations:
            raise ValueError(f"Duplicate destination {name}")
        self.game.state(**{"visited_" + name: int(known)})
        self.destinations[name] = (label or name.replace("_", " ").title(), at)
        return self

    def menu(self, name="atlas", *, button="select", **options):
        choices = {label: f"hr_travel(ROOM_{room})" for room, (label, _) in self.destinations.items()}
        if not choices or len(choices) != len(self.destinations):
            raise ValueError("Add destinations with unique labels before making a travel menu")
        return self.game.menu(name, choices, button=button, **options)

    def map(self, name, rows, rooms, *, title="", button=None, here="@", unknown="."):
        if isinstance(rows, str) or not isinstance(rooms, dict) or not rooms:
            raise ValueError("Use map rows and a mapping of characters to room names")
        labels = {char: ident(getattr(room, "name", room)) for char, room in rooms.items()}
        diagram = Atlas(tuple(rows), labels, here, unknown)
        for room in labels.values():
            if room not in self.destinations:
                self.add(room)
        show = self.game.dialogue(name, title, button=button, speed=0, cancel=True)
        self.game.ui.diagrams[name] = diagram
        return show

    def compile(self, out, plan):
        if "travel" not in plan.packages:
            return
        rooms = {r.name: r for r in self.game.world.rooms}
        cases = []
        for name, (_, (x, y)) in self.destinations.items():
            if name not in rooms:
                raise ValueError(f"Missing travel destination {name}")
            room = rooms[name]
            number(x, -1, 8 * len(room.rows[0]) - 1, "travel x")
            number(y, -1, 8 * len(room.rows) - 1, "travel y")
            cases.append(f"case ROOM_{name}: *x={x}; *y={y}; return &visited_{name};")
        out.header += "\nextern uint8_t travel_locked;\nuint8_t hr_travel(uint8_t room) BANKED;"
        out.files["game_atlas.h"] = f"""#include "game_fields.h"
static int16_t *hr_travel_find_destination(uint8_t room, int16_t *x, int16_t *y) {{
    switch (room) {{
        {" ".join(cases)}
        default: return 0;
    }}
}}
"""
