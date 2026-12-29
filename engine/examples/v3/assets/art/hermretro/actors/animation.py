"""Encode named clips and per-frame events for independent playback."""

from ..compiler.contract import number
from ..compiler.emit import array, module
from . import playback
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


def directional_ranges(actors):
    """Group adjacent directional clip IDs in the order used by compile_clips."""
    first = last = None
    for actor in actors.types.values():
        for name in actor.clips:
            if name.endswith(("_left", "_right", "_up", "_down")):
                last = f"CLIP_{actor.name}_{name}"
                first = first or last
            elif first:
                yield first, last
                first = last = None
    if first:
        yield first, last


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
            finish = f"if (a->frame >= {len(poses)}) {{ {end} }}"
            if actors.playback.uses:
                finish, delay, event = playback.controlled_clip(len(poses), end, delay, event)
            cases.append(f"""case {label}:
        {finish}
        a->pose = {pose};
        a->clock = {delay};
        ++a->frame;
        {event}
        break;""")
    if cases:
        names += ["#define HR_CLIPS 1", "void hr_animate(hr_actor_t *a) BANKED;"]
        branches = "\n        ".join(cases)
        if actors.playback.uses:
            names.append(playback.DECLARATIONS)
            player = playback.controlled_player(branches)
        else:
            player = f"""
void hr_animate(hr_actor_t *a) BANKED {{
    if (a->clock && --a->clock) return;
    switch (a->clip) {{
        {branches}
    }}
}}
"""
        out.files["game_clips.c"] = module(
            "\n".join(array(label, data, private=True) for data, label in tables.items()) + player
        )
    directed = [
        f"(a)->clip=={start}" if start == end else f"((uint8_t)((a)->clip-{start})<=({end}-{start}))"
        for start, end in directional_ranges(actors)
    ]
    if directed:
        names.append(f"#define HR_DIRECTED(a) ({' || '.join(directed)})")
    compile_appearances(actors, out, names)
    compile_layers(actors, out, names)
    return names
