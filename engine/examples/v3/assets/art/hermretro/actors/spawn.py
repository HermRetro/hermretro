"""Emit compact room spawns, contact handlers and the actor interface."""

from pathlib import Path

from ..compiler.contract import number
from ..compiler.emit import module
from .animation import compile_clips
from .behavior import behavior, modes_for
from .hitboxes import hitboxes
from .interactions import compile_interactions
from .movement import tuning
from .prefabs import AI, CONTROLS, ROLES, defines
from .records import ALWAYS_AWAKE, PINNED, SURFACES
from .rules import compile_rules
from .slots import named_slots
from . import trackmap


def compile_origins(actors, out, plan):
    """Store the common offset by actor kind and emit only the room exceptions."""
    rooms = {room.name for room in actors.game.world.rooms}
    offsets = [actor.draw_offset for actor in actors.types.values()]
    exceptions = []
    for kind, actor in enumerate(actors.types.values()):
        overrides = []
        for room, offset in actor.room_offsets.items():
            if room not in rooms:
                raise ValueError(f"{actor.name}: unknown room {room} for artwork origin")
            if offset == actor.draw_offset:
                continue
            if offset not in offsets:
                offsets.append(offset)
            overrides.append(f"case ROOM_{room}: return hr_origins[{offsets.index(offset)}];")
        if overrides:
            cases = " ".join(overrides)
            exceptions.append(f"case {kind}: switch(stage) {{ {cases} }} break;")
    if not any(pair != (0, 0) for pair in offsets):
        return
    rows = ", ".join(f"{{{x}, {y}}}" for x, y in offsets)
    code = f"static const int8_t hr_origins[][2] = {{ {rows} }};\n"
    if exceptions:
        code += f"""
static const int8_t *hr_draw_origin(uint8_t kind) {{
    switch (kind) {{ {chr(10).join(exceptions)} }}
    return hr_origins[kind];
}}
"""
    else:
        code += "#define hr_draw_origin(kind) hr_origins[kind]\n"
    out.files["game_origins.h"] = code
    out.header += f"\n#define HR_DRAW_ORIGINS {len(actors.types)}\n"
    plan.charge("actors", "rom", 2 * len(offsets))


def compile_actors(actors, out, plan):
    if not actors.spawns:
        if actors.references:
            raise ValueError("Place an actor before using g.actor_ref")
        return
    compile_origins(actors, out, plan)
    count = sum(map(len, actors.records))
    number(count, 1, 4096, "placed actors")
    flags = (count + 7) // 8
    custom_recovery = any(actor.hit_recovery for actor in actors.types.values())
    base_size = 49 + int(custom_recovery)
    roles = {row.role for room in actors.records for row in room}
    surfaces = 0
    for room in actors.records:
        for row in room:
            surfaces |= row.surface
    if surfaces:
        out.header += "\n#define HR_ACTOR_SURFACES 1\n"
        out.header += "".join(f"#define HR_SURFACE_{name.upper()} {flag}u\n" for name, flag in SURFACES.items())
        base_size += 1
        if surfaces & (SURFACES["solid"] | SURFACES["platform"]):
            roles.add(ROLES.index("platform"))
        if surfaces & SURFACES["solid"]:
            out.header += "#define HR_HAS_SOLID_ACTORS 1\n"
    if actors.resize:
        out.header += "\n#define HR_RESIZABLE 1\n"
        base_size += 4
    if actors.playback.uses:
        actors.playback.validate(actors)
        out.header += "\n#define HR_PLAYBACK 1\n"
        base_size += 2
    if custom_recovery:
        _recovery(actors, out, plan)
    plan.charge("actors", "wram", actors.capacity * base_size + flags)
    # Match hr_spawn_t. The optional wave id is one byte per placement.
    plan.charge("actors", "rom", count * (18 if "waves" in plan.packages else 17))
    stride = base_size + (4 if "contact" in plan.packages else 0) + (5 if "combat" in plan.packages else 0)
    if "waves" in plan.packages:
        actors.waves.compile(out, plan, actors.capacity)
        stride += 1
    modes = modes_for(actors)
    reactive = any(actor.reactions for actor in actors.types.values())
    if reactive:
        plan.charge("encounters", "wram", actors.capacity)
        stride += 1
    hears_targets = bool(modes & {"investigate", "guard", "ambush"})
    if hears_targets:
        # Hearing is independent of the current path or reaction target.
        plan.charge("encounters", "wram", 5 * actors.capacity)
        stride += 5
    out.remember(stride * actors.capacity, "actors")
    out.remember(flags, "collected")
    out.remember(1, "actor_count", "won", "lost", "retries", "checkpoint", "refused")
    out.remember(2, "checkpoint_x", "checkpoint_y")
    if any(row.flags & ALWAYS_AWAKE for room in actors.records for row in room):
        out.header += f"\n#define HR_KEEP_AWAKE {ALWAYS_AWAKE}u\n#define HR_PINNED {PINNED}u\n"
    if "camera" in plan.packages:
        plan.charge("camera", "wram", 14)
        out.remember(1, "camera_locked")
        out.remember(2, "focus_x", "focus_y")
        out.remember(9, "hr_lens")
    header = [
        defines("ROLE", ROLES),
        defines("AI", AI),
        defines("CONTROL", CONTROLS),
        f"#define HR_CAPACITY {actors.capacity}",
        f"#define HR_PLACEMENTS {count}",
        *(f"#define HR_HAS_{ROLES[i].upper()} 1" for i in sorted(roles)),
        *(f"#define HR_AI_{name.upper()} 1" for name in AI if name in modes),
        *(["#define HR_REACTIONS 1"] if reactive else []),
        *(["#define HR_HEARING 1"] if hears_targets else []),
        *(f"#define KIND_{name} {i}" for i, name in enumerate(actors.types)),
        (Path(__file__).with_name("actors.h")).read_text(),
    ]
    if actors.player:
        header += ["#define HR_PLAYER 1", "#define hero actors[0]"]
        travel = [f"(a)->kind == KIND_{name}" for name, target, _, _ in actors.doors if target]
        if travel:
            header.append(f"#define HR_TRAVEL_DOOR(a) ({' || '.join(travel)})")
    _placements(actors, out, header, "waves" in plan.packages)
    if "encounters" in plan.packages:
        header += behavior(actors, out, plan, modes)
    header += compile_clips(actors, out)
    out.header += "\n" + "\n".join(header)
    trackmap.choose(actors, out, plan)
    if actors.player:
        tuning(actors, out, plan)
    if "contact" in plan.packages:
        hitboxes(actors, out, plan)
        compile_interactions(actors, out, plan)
        _contact(actors, out)
        plan.charge("contact", "wram", 1)
        out.after["events"] = "hr_commit_reset();\n" + out.after["events"]
    compile_rules(actors, out)


def _recovery(actors, out, plan):
    # Keep the table in the contact bank. Only games with custom timings
    # need to remember a per-hit recoil threshold across movement systems.
    rows = [a.hit_recovery or (36, 30) for a in actors.types.values()]
    plan.charge("contact", "rom", 2 * len(rows))
    out.header += "\n#define HR_CUSTOM_RECOVERY 1\n"
    out.files["game_recovery.h"] = (
        "static const struct { uint8_t frames, recoil_at; } hr_recovery[] = {\n"
        + ",\n".join(f"    {{{frames}, {end}}}" for frames, end in rows)
        + "\n};\n"
    )


def _placements(actors, out, header, waves):
    game = actors.game
    reserved = named_slots(actors, header)
    banks = []
    for r, records in enumerate(actors.records):
        if not banks or sum(len(e[1]) for e in banks[-1]) + len(records) > 480:
            banks.append([])
        banks[-1].append((r, records))
    initial = " ".join(
        f"case KIND_{a.name}: a->clip=CLIP_{a.name}_idle; break;" for a in actors.types.values() if "idle" in a.clips
    )
    start_clip = ""
    if initial:
        start_clip = f"""
#define HR_HAS_IDLE 1
static void hr_start_clip(hr_actor_t *a) {{
    switch (a->kind) {{ {initial} default: break; }}
}}
"""
    out.files["game_place.h"] = start_clip + Path(__file__).with_name("place.h").read_text()
    calls = []
    serial = 0
    for i, rooms in enumerate(banks):
        fn = f"uint8_t hr_place_{i}(uint8_t group) BANKED"
        header.append(fn + ";")
        cases = []
        values = []
        for r, records in rooms:
            if not records:
                continue
            cases.append(f"case {r}: start = {len(values)}; count = {len(records)}; base = {serial}; break;")
            for slot, record in enumerate(records):
                fields = list(map(str, record if waves else record[:-1]))
                if (r, slot) in reserved:
                    fields[record._fields.index("flags")] += " | HR_NAMED_SLOT"
                values.append("    {" + ", ".join(fields) + "}")
                if r == 0 and not record.wave:
                    game.art.stamp(list(game.art.poses)[record.pose], record.x, record.y)
            serial += len(records)
        if not values:
            continue
        calls.append(f"if (stage <= {rooms[-1][0]}) {{ return hr_place_{i}(group); }}")
        table = ",\n".join(values)
        out.files[f"game_spawns_{i}.c"] = module(f"""
#include "game_place.h"

static const hr_spawn_t hr_spawns[] = {{
{table}
}};
{fn} {{
    uint16_t start, base;
    uint8_t count;
    switch (stage) {{
        {" ".join(cases)}
        default: return 0;
    }}
    return hr_place_rows(hr_spawns + start, base, count, group);
}}
""")
    launch = "uint8_t hr_launch(uint8_t group) BANKED { return group && hr_place_group(group); }" if waves else ""
    out.files["game_spawn.c"] = module(f"""
static uint8_t hr_place_group(uint8_t group) {{
    {" ".join(calls)}
    return 0;
}}
void hr_place(void) BANKED {{ hr_place_group(0); }}
{launch}
""")


def _contact(actors, out):
    lines = []
    counters = False
    for name, (field, amount, effect) in actors.pickups.items():
        if field in actors.game.inventory.items:
            apply = f"hr_give(ITEM_{field}, {amount})"
        else:
            counters = True
            apply = f"hr_change_counter(&{field}, {amount})"
        action = f"if ({apply}) {{ hr_take(other); {effect}; }}"
        lines.append(f"case KIND_{name}: {{ {action} }} break;")
    for name, action in actors.on_contact.items():
        lines.append(f"case KIND_{name}: {{ {action} }} break;")
    helpers = Path(__file__).with_name("pickups.h").read_text() if counters else ""
    if actors.blocking_doors:
        if not actors.player:
            raise ValueError("A blocking door requires a player")
        helpers += Path(__file__).with_name("doors.h").read_text()
    out.actions(
        actors.game,
        "game_contacts.c",
        helpers
        + """
void hr_touch(hr_actor_t *other) BANKED {{
    switch (other->kind) {{
        {}
        default: break;
    }}
}}
""".format("\n        ".join(lines)),
    )
