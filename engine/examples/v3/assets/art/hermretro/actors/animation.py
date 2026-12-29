"""Encode named clips and per-frame events for independent playback."""

from ..compiler.contract import number
from ..compiler.emit import array, module
from .layers import compile_layers
from .prefabs import index


def lookup(tables, values, name):
    """Use immediates for constant clips and one table for each distinct sequence."""
    if len(set(values)) == 1:
        return str(values[0])
    label = tables.setdefault(tuple(values), name)
    return f"{label}[a->frame]"


def compile_appearances(actors, out, names):
    """Generate local display rules only for games with conditional poses."""
    cases = []
    for actor in actors.types.values():
        if not actor.appearances:
            continue
        rules = []
        for sprite, when in reversed(actor.appearances):
            if sprite is not None and sprite not in actors.game.art.poses:
                raise ValueError(f"{actor.name}: unknown conditional sprite {sprite}")
            pose = f"POSE_{sprite}" if sprite is not None else "255"
            rules.append(f"if ({when}) return {pose};")
        cases.append(f"case KIND_{actor.name}: {' '.join(rules)} break;")
    if cases:
        names.append("#define HR_APPEARANCES 1")
        out.files["game_appearances.h"] = f"""#include "game_fields.h"
static uint8_t hr_appearance(const hr_actor_t *a) {{
    switch (a->kind) {{
        {chr(10).join(cases)}
        default: break;
    }}
    return a->pose;
}}
"""


def compile_clips(actors, out):
    tables = {}
    cases = []
    names = []
    for actor in actors.types.values():
        if actor.variants and actor is not actors.player:
            raise ValueError(f"{actor.name}: use conditional animation only for the player or use actor.pose")
        for name, clip in actor.clips.items():
            number(len(names), 0, 254, "previous animation clips")
            poses, delays, loop, events = clip.frames, clip.delays, clip.loop, clip.events
            label = f"CLIP_{actor.name}_{name}"
            names.append(f"#define {label} {len(names) + 1}")
            ids = [index(list(actors.game.art.poses), p, "sprite") for p in poses]
            event = " ".join(f"if (a->frame == {i + 1}) {{ {v}; }}" for i, v in events.items())
            pose = lookup(tables, ids, label + "_frames")
            delay = lookup(tables, delays, label + "_delays")
            end = "a->frame = 0;" if loop else "a->clip = 0; return;"
            if clip.then:
                if clip.then not in actor.clips:
                    raise ValueError(f"{actor.name}.{name} ends at unknown clip {clip.then}")
                end = f"HR_CLIP(a,CLIP_{actor.name}_{clip.then}); return;"
            cases.append(f"""case {label}:
        if (a->frame >= {len(poses)}) {{ {end} }}
        a->pose = {pose};
        a->clock = {delay};
        ++a->frame;
        {event}
        break;""")
    if cases:
        names += ["#define HR_CLIPS 1", "void hr_animate(hr_actor_t *a) BANKED;"]
        out.files["game_clips.c"] = module(
            "\n".join(array(label, data, private=True) for data, label in tables.items())
            + """
void hr_animate(hr_actor_t *a) BANKED {{
    if (a->clock && --a->clock) return;
    switch (a->clip) {{
        {}
    }}
}}
""".format("\n        ".join(cases))
        )
    directed = [
        f"a->clip==CLIP_{actor.name}_{name}"
        for actor in actors.types.values()
        for name in actor.clips
        if name.endswith(("_left", "_right", "_up", "_down"))
    ]
    if directed:
        names.append(f"#define HR_DIRECTED(a) ({' || '.join(directed)})")
    compile_appearances(actors, out, names)
    compile_layers(actors, out, names)
    return names
