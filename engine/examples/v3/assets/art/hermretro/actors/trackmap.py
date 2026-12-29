"""Directional animation tables for independently moving actors, indexed by idle/walk and facing."""

from ..compiler.contract import number
from ..compiler.emit import module


def choose(actors, out, plan):
    for index, (name, tracks) in enumerate(actors.track_maps.items()):
        number(len(tracks), 1, 255, "directional animation sets")
        rows = []
        for row in tracks:
            if len(row) != 8 or any(label not in actors.types[name].clips for label in row):
                raise ValueError(f"{name}: choose four idle and four walking animations per set")
            rows.append("{" + ",".join("CLIP_" + name + "_" + label for label in row) + "}")
        decl = f"void hr_tracks_{name}(hr_actor_t *a,uint8_t set,uint8_t walking) BANKED"
        out.header += "\n" + decl + ";\n"
        plan.charge("actors", "rom", 8 * len(rows))
        out.files[f"game_tracks_{index}.c"] = module(f"""
static const uint8_t hr_tracks[][8]={{{", ".join(rows)}}};
{decl} {{
    if (set>={len(rows)}) set=0;
    uint8_t clip=hr_tracks[set][(a->state&3u) + (walking?4:0)];
    HR_CLIP(a,clip);
}}
""")
