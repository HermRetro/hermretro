"""Compile actor art offsets into ROM, resolving conditional outfits before room defaults."""


def compile_origins(actors, out, plan):
    rooms = {room.name for room in actors.game.world.rooms}
    offsets = [actor.draw_offset for actor in actors.types.values()]
    cases = []

    def lookup(offset):
        if offset not in offsets:
            offsets.append(offset)
        return f"hr_origins[{offsets.index(offset)}]"

    for kind, actor in enumerate(actors.types.values()):
        rules = []
        for room, when, offset in reversed(actor.origin_rules):
            if room is not None:
                check_room(rooms, actor, room)
                when = f"stage==ROOM_{room} && ({when})"
            rules.append(f"if ({when}) return {lookup(offset)};")
        for room, offset in actor.room_offsets.items():
            check_room(rooms, actor, room)
            if offset != actor.draw_offset:
                rules.append(f"if (stage==ROOM_{room}) return {lookup(offset)};")
        if rules:
            cases.append(f"case {kind}: {' '.join(rules)} break;")
    if not any(offset != (0, 0) for offset in offsets):
        return
    rows = ", ".join(f"{{{x}, {y}}}" for x, y in offsets)
    code = f"static const int8_t hr_origins[][2] = {{ {rows} }};\n"
    if cases:
        code += f"""#include "game_fields.h"
static const int8_t *hr_draw_origin(const hr_actor_t *a) {{
    switch (a->kind) {{
        {chr(10).join(cases)}
        default: break;
    }}
    return hr_origins[a->kind];
}}
"""
    else:
        code += "#define hr_draw_origin(a) hr_origins[(a)->kind]\n"
    out.files["game_origins.h"] = code
    out.header += f"\n#define HR_DRAW_ORIGINS {len(actors.types)}\n"
    plan.charge("actors", "rom", 2 * len(offsets))


def check_room(rooms, actor, room):
    if room not in rooms:
        raise ValueError(f"{actor.name}: unknown room {room} for artwork origin")
