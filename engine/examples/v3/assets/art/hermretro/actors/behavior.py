"""Compile movement paths and the optional incremental path search."""

from ..compiler.contract import number
from ..compiler.emit import array, module
from .prefabs import AI
from .reactions import compile_reactions


def modes_for(actors):
    initial = {AI[row.ai] for rows in actors.records for row in rows}
    responses = {rule.behavior for actor in actors.types.values() for rule in actor.reactions}
    return initial | responses


def behavior(actors, out, plan, modes):
    needs_player = modes - {"still", "orbit", "wander", "formation", "patrol", "vertical", "path"}
    if needs_player and not actors.player:
        raise ValueError(f"{sorted(needs_player)} need a player target. Try patrol, orbit, path or wander.")
    header = [
        "void hr_noise(int16_t x, int16_t y, uint8_t radius) BANKED;",
        "uint8_t hr_sees(hr_actor_t *a, int16_t x, int16_t y) BANKED;",
    ]
    header += compile_reactions(actors, out)
    if "seek" in modes:
        plan.charge("seek", "wram", 184)
        header.append("""
typedef struct {
    uint8_t search[81],first[81],head,tail,best,owner,turn;
    int16_t origin_x,origin_y,target_x,target_y;
    uint16_t nearest;
} hr_search_t;
extern hr_search_t hr_seek;
""")
        out.remember(177, "hr_seek")
    if "path" not in modes:
        return header
    tables = []
    cases = []
    following = {row.kind for scene in actors.records for row in scene if AI[row.ai] == "path"}
    for kind, actor in enumerate(actors.types.values()):
        if kind not in following and not any(rule.behavior == "path" for rule in actor.reactions):
            continue
        points = actor.values.get("path", [])
        if not 1 <= len(points) <= 128:
            raise ValueError(f"Give {actor.name} a path of 1 to 128 pixel positions")
        table = "hr_path_" + actor.name
        entries = [number(v, 0, 32760, actor.name) for x, y in points for v in (x, y)]
        tables.append(array(table, entries, "int16_t"))
        cases.append(f"case KIND_{actor.name}: path = {table}; count = {len(points)}; break;")
    header += ["void hr_path(hr_actor_t *a) BANKED;"]
    out.files["game_paths.c"] = module(
        "\n".join(tables)
        + """
void hr_path(hr_actor_t *a) BANKED {{
    const int16_t *path;
    uint8_t count;
    switch (a->kind) {{
        {}
        default: return;
    }}
    if (a->state >= count) a->state = 0;
    a->target_x = path[2 * a->state];
    a->target_y = path[2 * a->state + 1];
    if (a->x == a->target_x && a->y == a->target_y) ++a->state;
}}
""".format("\n        ".join(cases))
    )
    return header
