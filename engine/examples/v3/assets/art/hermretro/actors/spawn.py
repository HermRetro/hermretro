"""Emit compact room spawns, contact handlers and the actor interface."""

from pathlib import Path

from ..compiler.contract import number
from ..compiler.emit import module
from .animation import compile_clips
from .behavior import behavior, modes_for
from .hitboxes import hitboxes
from .movement import tuning
from .prefabs import AI, CONTROLS, ROLES, defines


def compile_actors(actors, out, plan):
    if not actors.spawns:
        return
    game = actors.game
    count = sum(map(len, actors.records))
    number(count, 1, 4096, "placed actors")
    flags = (count + 7) // 8
    plan.charge("actors", "wram", actors.capacity * 48 + flags)
    stride = 48 + (4 if "contact" in plan.packages else 0) + (5 if "combat" in plan.packages else 0)
    modes = modes_for(actors)
    reactive = any(actor.reactions for actor in actors.types.values())
    if reactive:
        plan.charge("encounters", "wram", actors.capacity)
        stride += 1
    out.remember(stride * actors.capacity, "actors")
    out.remember(flags, "collected")
    out.remember(1, "actor_count", "won", "lost", "retries", "checkpoint", "refused")
    out.remember(2, "checkpoint_x", "checkpoint_y")
    if "camera" in plan.packages:
        out.remember(1, "camera_locked")
        out.remember(2, "focus_x", "focus_y")
        out.remember(7, "hr_lens")
    header = [
        defines("ROLE", ROLES),
        defines("AI", AI),
        defines("CONTROL", CONTROLS),
        f"#define HR_CAPACITY {actors.capacity}",
        f"#define HR_PLACEMENTS {count}",
        *(
            f"#define HR_HAS_{ROLES[i].upper()} 1"
            for i in sorted({e.role for scene in actors.records for e in scene})
        ),
        *(f"#define HR_AI_{name.upper()} 1" for name in AI if name in modes),
        *(["#define HR_REACTIONS 1"] if reactive else []),
        *(f"#define KIND_{name} {i}" for i, name in enumerate(actors.types)),
        (Path(__file__).with_name("actors.h")).read_text(),
    ]
    if actors.player:
        header += ["#define HR_PLAYER 1", "#define hero actors[0]"]
    banks = []
    for r, records in enumerate(actors.records):
        if not banks or sum(len(e[1]) for e in banks[-1]) + len(records) > 480:
            banks.append([])
        banks[-1].append((r, records))
    initial = " ".join(
        f"case KIND_{a.name}: a->clip=CLIP_{a.name}_idle; break;"
        for a in actors.types.values()
        if "idle" in a.clips
    )
    start_clip = f"switch (a->kind) {{ {initial} default: break; }}" if initial else ""
    calls = []
    serial = 0
    for i, rooms in enumerate(banks):
        fn = f"void hr_place_{i}(void) BANKED"
        header.append(fn + ";")
        cases = []
        values = []
        for r, records in rooms:
            if not records:
                continue
            cases.append(f"case {r}: start = {len(values)}; count = {len(records)}; base = {serial}; break;")
            for record in records:
                values.append("    {" + ", ".join(map(str, record)) + "}")
                if r == 0:
                    game.art.stamp(list(game.art.poses)[record.pose], record.x, record.y)
            serial += len(records)
        if not values:
            continue
        calls.append(f"if (stage <= {rooms[-1][0]}) {{ hr_place_{i}(); return; }}")
        table = ",\n".join(values)
        out.files[f"game_spawns_{i}.c"] = module(f"""
static const hr_spawn_t spawns[] = {{
{table}
}};
{fn} {{
    uint16_t start, base;
    uint8_t count, i;
    switch (stage) {{
        {" ".join(cases)}
        default: return;
    }}
    actor_count=count;
    for (i = 0; i < count; ++i) {{
        hr_actor_t *a = &actors[i];
        const hr_spawn_t *s = &spawns[start + i];
        a->id = base + i;
        if (s->persistent && (collected[a->id >> 3] & (1 << (a->id & 7)))) continue;
        a->enabled = 1; a->x = s->x; a->y = s->y;
        a->start_x = s->x; a->start_y = s->y;
        a->kind = s->kind; a->role = s->role; a->ai = s->ai;
#ifdef HR_REACTIONS
        a->base_ai = s->ai;
#endif
        a->pose = s->pose; a->w = s->w; a->h = s->h;
        a->health = a->max_health = s->health; a->damage = s->damage; a->speed = s->speed;
        a->distance = s->distance; a->delay = s->delay; a->dir = s->dir;
        a->persistent = s->persistent;
        {start_clip}
    }}
}}
""")
    out.files["game_spawn.c"] = module("void hr_place(void) BANKED {\n    " + "\n    ".join(calls) + "\n}")
    if "encounters" in plan.packages:
        header += behavior(actors, out, plan, modes)
    header += compile_clips(actors, out)
    out.header += "\n" + "\n".join(header)
    if actors.player:
        tuning(actors, out, plan)
    if "contact" in plan.packages:
        hitboxes(actors, out, plan)
        _contact(actors, out)


def _contact(actors, out):
    lines = []
    for name, (field, amount, effect) in actors.pickups.items():
        if field in actors.game.inventory.items:
            action = f"if (hr_give(ITEM_{field}, {amount})) {{ hr_take(other); {effect}; }}"
        else:
            check = f"{field} <= {32767 - amount}" if amount > 0 else f"{field} >= {-32768 - amount}"
            action = f"if ({check}) {{ {field} += ({amount}); hr_take(other); {effect}; }}"
        lines.append(f"case KIND_{name}: {{ {action} }} break;")
    for name, action in actors.on_contact.items():
        lines.append(f"case KIND_{name}: {{ {action} }} break;")
    out.files["game_contacts.c"] = module(
        """
void hr_touch(hr_actor_t *other) BANKED {{
    switch (other->kind) {{
        {}
        default: break;
    }}
}}
""".format("\n        ".join(lines))
    )
