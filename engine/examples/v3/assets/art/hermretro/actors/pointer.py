"""Resolve clickable regions and compile one shared set of focus callbacks."""

from dataclasses import dataclass

from ..compiler.contract import ident, number


@dataclass(frozen=True)
class Target:
    at: object
    size: tuple | None
    actor: str | None
    room: object
    priority: int
    when: str
    action: str
    enter: str
    leave: str


def geometry(game, name, target, room):
    if target.actor is not None:
        if target.actor not in game.actors.types or target.actor == game.actors.player.name:
            raise ValueError(f"{name}: choose a non-player actor from this game")
        return f"KIND_{target.actor},0,0,0,0"
    if isinstance(target.at, str):
        tx, ty = room.point(target.at)
        x, y = tx * 8, ty * 8
    else:
        x, y = target.at
    w, h = target.size
    number(w, 1, 32760, f"{name} width")
    number(h, 1, 32760, f"{name} height")
    number(x, 0, len(room.rows[0]) * 8 - w, f"{name} x")
    number(y, 0, len(room.rows) * 8 - h, f"{name} y")
    return f"255,{x},{y},{w},{h}"


class Hotspots:
    def __init__(self, game):
        self.game = game
        self.items = {}
        self.bind("a", "b", "select", "")

    def bind(self, confirm, cancel, cycle, on_cancel):
        buttons = [key for key in (confirm, cancel, cycle) if key is not None]
        if not confirm or any(key not in ("a", "b", "start", "select") for key in buttons):
            raise ValueError("Use a, b, select or start. Disable cycle or cancel with None.")
        if len(set(buttons)) != len(buttons) or not isinstance(on_cancel, str) or (on_cancel and not cancel):
            raise ValueError("Use distinct pointer buttons and a cancel button for on_cancel")
        self.buttons = {"CONFIRM": confirm, "CANCEL": cancel, "CYCLE": cycle}
        self.on_cancel = on_cancel

    def add(self, name, action, at, size, actor, room, priority, when, enter, leave):
        if ident(name) in self.items:
            raise ValueError(f"Duplicate hotspot {name}")
        if (actor is None) == (at is None) or (actor is not None and size is not None):
            raise ValueError(f"{name}: use at=(x,y) with optional size=(w,h), or actor= for live bounds")
        if isinstance(at, str):
            if len(at) != 1:
                raise ValueError(f"{name}: use a single marker for a hotspot")
            self.game.world.markers.add(at)
        elif at is not None and (not isinstance(at, (tuple, list)) or len(at) != 2):
            raise ValueError(f"{name}: use a pair of pixel coordinates")
        if size is not None and (not isinstance(size, (tuple, list)) or len(size) != 2):
            raise ValueError(f"{name}: give a pair for size")
        if not all(isinstance(value, str) for value in (action, when, enter, leave)) or not when.strip():
            raise ValueError(f"{name}: use a C condition for when and C actions for callbacks")
        number(priority, 0, 255, f"{name} priority")
        kind = None if actor is None else ident(getattr(actor, "name", actor))
        self.items[name] = Target(at, size or (8, 8), kind, room, priority, when, action, enter, leave)
        self.game.use("pointer")
        return f"hr_focus(HOT_{name})"

    def compile(self, out, plan):
        if "pointer" not in plan.packages:
            return
        count = number(len(self.items), 0, 96, "pointer hotspots")
        player = self.game.actors.player
        if player.tuning.get("restart", True) and "start" in self.buttons.values():
            raise ValueError("Set restart=False to use Start for pointer actions")
        definitions = [f"#define HR_HOT_COUNT {count}"]
        for key, value in self.buttons.items():
            mask = "J_" + value.upper() if value else "0"
            definitions.append(f"#define HR_POINT_KEY_{key} {mask}")
        entries, cases = [], []
        for index, (name, target) in enumerate(self.items.items(), 1):
            room = self.game.world.resolve(target.room)
            if (room.controller or player.values.get("controller")) != "pointer":
                raise ValueError(f"{name}: use a pointer controller for {room.name}")
            rect = geometry(self.game, name, target, room)
            entries.append(f"{{ROOM_{room.name},{target.priority},{rect}}}")
            definitions.append(f"#define HOT_{name} {index}")
            cases.append(f"""case HOT_{name}:
            if (event == HR_POINT_TEST) return !!({target.when});
            if (event == HR_POINT_ENTER) {{ {target.enter}; }}
            if (event == HR_POINT_LEAVE) {{ {target.leave}; }}
            if (event == HR_POINT_PRESS) {{ {target.action}; }}
            break;""")
        plan.charge("pointer", "rom", count * 11)
        out.remember(1, "pointer_focus")
        out.header += "\n" + "\n".join(definitions) + "\n"
        if entries:
            out.files["game_hotspots.h"] = "static const Target targets[] = {\n" + ",\n".join(entries) + "\n};\n"
        out.callbacks.append(f"""
uint8_t hr_pointer_event(uint8_t id, uint8_t event) BANKED {{
    switch (id) {{
        {chr(10).join(cases)}
        case 0: if (event == HR_POINT_CANCEL) {{ {self.on_cancel}; }} break;
    }}
    return 0;
}}
""")
