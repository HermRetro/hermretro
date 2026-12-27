"""Encode named clips and per-frame events for independent playback."""

from ..compiler.emit import array, module
from .prefabs import index


def compile_clips(actors, out):
    definitions = []
    cases = []
    names = []
    for actor in actors.types.values():
        for name, (poses, delays, loop, events) in actor.clips.items():
            label = f"CLIP_{actor.name}_{name}"
            names.append(f"#define {label} {len(names) + 1}")
            ids = [index(list(actors.game.art.poses), p, "sprite") for p in poses]
            event = " ".join(f"if (a->frame == {i}) {{ {v}; }}" for i, v in events.items())
            definitions.extend((array(label + "_frames", ids), array(label + "_delays", delays)))
            end = "a->frame = 0;" if loop else "a->clip = 0; return;"
            cases.append(f"""case {label}:
        if (a->frame >= {len(poses)}) {{ {end} }}
        a->pose = {label}_frames[a->frame];
        a->clock = {label}_delays[a->frame];
        {event}
        ++a->frame;
        break;""")
    if cases:
        names += ["#define HR_CLIPS 1", "void hr_animate(hr_actor_t *a) BANKED;"]
        out.files["game_clips.c"] = module(
            "\n".join(definitions)
            + """
void hr_animate(hr_actor_t *a) BANKED {{
    if (a->clock && --a->clock) return;
    switch (a->clip) {{
        {}
    }}
}}
""".format("\n        ".join(cases))
        )
    return names
