"""Compile ordered, non-actor player and camera regions into room-local tables."""

from dataclasses import dataclass

from ..compiler.contract import ident, number
from ..timeline.controls import code
from .handling import button as button_mask, switch
from .rectangles import rectangle, register


@dataclass(frozen=True)
class Zone:
    room: object
    at: object
    size: tuple
    enter: str
    leave: str
    key: str
    camera: bool


class Zones:
    def __init__(self, game):
        self.game = game
        self.items = {}

    def add(self, name, enter, leave, at, size, room, button, camera):
        if ident(name) in self.items:
            raise ValueError(f"Duplicate zone {name}")
        switch(camera, "zone camera")
        if not enter and not leave:
            raise ValueError(f"{name}: give a zone an enter or leave action")
        if button is not None and (camera or not enter):
            raise ValueError(f"{name}: a repeat button needs a player zone with an enter action")
        key = button_mask(button, name, optional=True)
        start = code(enter, name) if enter != "" else ""
        end = code(leave, name) if leave != "" else ""
        register(self.game, name, at, size, "zone")
        self.items[name] = Zone(room, at, size, start, end, key, camera)
        self.game.use("contact")
        return f"ZONE_{name}"

    def compile(self, out, plan):
        if not self.items:
            return
        if not self.game.actors.player:
            raise ValueError("Zones need a player")
        count = number(len(self.items), 1, 255, "zone count")
        world = self.game.world
        per_room = {room.name: [] for room in world.rooms}
        cases = []
        definitions = []
        for index, (name, zone) in enumerate(self.items.items(), 1):
            room = world.resolve(zone.room)
            x, y, w, h = rectangle(name, room, zone.at, zone.size)
            definitions.append(f"#define ZONE_{name} {index}")
            per_room[room.name].append(f"{{{x}, {y}, {x + w}, {y + h}, ZONE_{name}, {zone.key}, {int(zone.camera)}}}")
            cases.append(f"""case ZONE_{name}:
            if (entering) {{ {zone.enter}; }}
            else {{ {zone.leave}; }}
            break;""")

        rows, offsets = [], [0]
        for places in per_room.values():
            rows.extend(places)
            offsets.append(len(rows))
        plan.charge("contact", "rom", 11 * count + len(offsets))
        plan.charge("contact", "wram", 1)
        out.remember(1, "hr_zone")
        out.before["enter"] = "hr_zone = 0;\n" + out.before.get("enter", "")
        out.header += "\n#define HR_ZONES 1\nextern uint8_t hr_zone;\n" + "\n".join(definitions)
        out.header += "\nvoid hr_zone_event(uint8_t id, uint8_t entering) BANKED;\n"
        out.files["game_zones.h"] = (
            "static const uint8_t hr_zone_offsets[] = {" + ", ".join(map(str, offsets)) + "};\n"
            "static const hr_zone_t hr_zones[] = {\n    " + ",\n    ".join(rows) + "\n};\n"
        )
        out.callbacks.append(f"""
void hr_zone_event(uint8_t id, uint8_t entering) BANKED {{
    switch (id) {{
        {chr(10).join(cases)}
        default: break;
    }}
}}
""")
