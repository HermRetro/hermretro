"""Emit lookups for layered sprites without allocating per-actor attachment buffers."""

from ..compiler.contract import number
from ..compiler.emit import module


def placement(actor, socket, offset):
    def point(pair):
        x, y = pair
        return f"dx={number(x, -128, 127, 'layer x')};dy={number(y, -128, 127, 'layer y')};"

    if not socket:
        return point(offset)
    cases = []
    for name, clip in actor.clips.items():
        if socket not in clip.sockets:
            continue
        coords = " ".join(
            f"case {i + 1}: {point(pos)} break;"
            for i, pos in enumerate(clip.sockets[socket])
            if pos is not None
        )
        cases.append(
            f"case CLIP_{actor.name}_{name}: switch (a->frame) {{ {coords} default: visible=0; }} break;"
        )
    if not cases:
        raise ValueError(f"{actor.name} has no attachment named {socket}")
    return f"switch(a->clip) {{ {' '.join(cases)} default: visible=0; }}"


def compile_layers(actors, out, names):
    cases = []
    for actor in actors.types.values():
        if not actor.layers:
            continue
        layers = []
        for sprite, offset, socket, when in actor.layers:
            if sprite not in actors.game.art.pose_info:
                raise ValueError(f"Unknown layer sprite {sprite}")
            w, h = actors.game.art.pose_info[sprite][:2]
            # Only socket positions can be hidden for individual animation frames.
            gate = "" if when == "1" else f"if ({when}) "
            flag = "uint8_t visible=1;" if socket else ""
            draw = "if (visible) " if socket else ""
            layers.append(f"""{gate}{{
                int16_t dx=0,dy=0;
                {flag}
                {placement(actor, socket, offset)}
                if (a->flip & S_FLIPX) dx=(int16_t)a->w-{w}-dx;
                if (a->flip & S_FLIPY) dy=(int16_t)a->h-{h}-dy;
                {draw}hr_draw(POSE_{sprite},x+dx,y+dy,a->flip);
            }}""")
        cases.append(f"case KIND_{actor.name}: {' '.join(layers)} break;")
    if not cases:
        return
    fn = "void hr_layers(hr_actor_t *a, int16_t x, int16_t y) BANKED"
    names.extend(["#define HR_LAYERS 1", fn + ";"])
    out.files["game_layers.c"] = module(f"""
{fn} {{
    switch(a->kind) {{
        {chr(10).join(cases)}
        default:break;
    }}
}}
""")
