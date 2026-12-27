"""Scheduled activities use the game clock. Only active rooms have actor storage."""

from ..compiler.contract import ident, number


class Town:
    def __init__(self, game):
        self.game = game
        self.hours = 0
        self.schedules = {}
        self.bounds = {}

    def clock(self, *, hour=6, ticks=1800):
        self.game.use("town")
        if self.hours:
            raise ValueError("Configure the town clock once")
        self.hours = number(ticks, 1, 65535, "updates per hour")
        self.game.state(hour=number(hour, 0, 23, "hour"), day=1, clock_ticks=0)
        return self

    def relationship(self, field, *, initial=0, minimum=0, maximum=100):
        self.game.use("town")
        number(minimum, -32768, 32767, "minimum affinity")
        number(maximum, minimum, 32767, "maximum affinity")
        self.game.state(**{ident(field): number(initial, minimum, maximum, field)})
        self.bounds[field] = (minimum, maximum)
        return self

    def schedule(self, actor, positions):
        self.game.use("town")
        name = actor if isinstance(actor, str) else actor.name
        if not positions or name in self.schedules:
            raise ValueError(f"Give {name} a single schedule with at least one position")
        entries = []
        for hour, position in positions.items():
            number(hour, 0, 23, "activity hour")
            if position is None:
                entries.append((hour, -1, -1))
            else:
                x, y = position
                entries.append((hour, number(x, 0, 32767, "activity x"), number(y, 0, 32767, "activity y")))
        self.schedules[ident(name)] = sorted(entries)
        return self

    def _schedule(self, name, entries):
        if name not in self.game.actors.types:
            raise ValueError(f"Unknown actor {name} on town schedule")
        kind = list(self.game.actors.types).index(name)
        for room, actors in zip(self.game.world.rooms, self.game.actors.records, strict=True):
            for actor in actors:
                if actor.kind == kind:
                    for _, x, y in entries:
                        if x >= 0 and (
                            x + actor.width > 8 * len(room.rows[0]) or y + actor.height > 8 * len(room.rows)
                        ):
                            raise ValueError(f"{name} at ({x},{y}) would leave {room.name}")
        # Select the most recent activity, wrapping at midnight.
        actions = []
        for since, x, y in [*reversed(entries), (-1, *entries[-1][1:])]:
            change = "a->hidden=1;" if x < 0 else f"a->hidden=0; a->x={x}; a->y={y};"
            if since < 0:
                actions.append(change)
            else:
                actions.append(f"if (hour>={since}) {{ {change} return; }}")
        return f"case KIND_{name}: {' '.join(actions)} return;"

    def compile(self, out, plan):
        if "town" not in plan.packages:
            return
        if self.schedules and not self.hours:
            raise ValueError("Use g.town.clock() for scheduled actors")
        entries = "\n        ".join(self._schedule(k, v) for k, v in self.schedules.items())
        functions = []
        for key, (low, high) in self.bounds.items():
            fn = f"void hr_adjust_{key}(int16_t delta) BANKED"
            out.header += "\n" + fn + ";"
            functions.append(f"""{fn} {{
    int32_t value=(int32_t){key}+delta;
    {key}=value>{high}?{high}:(value<({low})?({low}):value);
}}""")
        if self.hours:
            out.header += "\nvoid hr_advance(uint8_t hours) BANKED;"
        out.files["game_town.h"] = f"""#include "game_fields.h"
#define HR_HOUR {self.hours}u
#define HR_ROUTINES {len(self.schedules)}
{chr(10).join(functions)}
#if HR_ROUTINES
static void hr_town_reposition(hr_actor_t *a) {{
    switch (a->kind) {{
        {entries}
        default: return;
    }}
}}
#endif
"""
