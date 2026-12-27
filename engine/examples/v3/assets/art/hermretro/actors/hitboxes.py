"""Optional contact shapes are local to a prefab and stay inside its solid body."""

from ..compiler.contract import number


def boxes_for(actor, instances):
    width = min(a.width for a in instances)
    height = min(a.height for a in instances)

    def shape(boxes):
        number(len(boxes), 0, 8, "frame hitboxes")
        if not boxes:
            return "return 0;"
        entries = []
        for box in boxes:
            if not isinstance(box, (list, tuple)) or len(box) != 4:
                raise ValueError(f"{actor.name}: hitboxes use (left,top,width,height) in pixels")
            x, y, w, h = box
            number(x, 0, width - 1, actor.name + " hitbox x")
            number(y, 0, height - 1, actor.name + " hitbox y")
            number(w, 1, width - x, actor.name + " hitbox width")
            number(h, 1, height - y, actor.name + " hitbox height")
            entries.append(f"{{{x},{y},{w},{h}}}")
        return f"""{{ static const Box data[]={{{", ".join(entries)}}};
            *boxes=data;
            return {len(entries)}; }}"""

    changes = []
    for name, clip in actor.clips.items():
        for frame, boxes in clip.boxes.items():
            changes.append(
                f"if (a->clip==CLIP_{actor.name}_{name} && a->frame=={frame + 1}) {{ {shape(boxes)} }}"
            )
    default = shape(actor.boxes) if actor.boxes else "return 1;"
    return f"case KIND_{actor.name}: {{ {' '.join(changes)} {default} }}"


def hitboxes(actors, out, plan):
    plan.charge("contact", "wram", actors.capacity * 4)
    out.header += """
uint8_t hr_contact(hr_actor_t *a,hr_actor_t *b) BANKED;
uint8_t hr_intersects(hr_actor_t *a,int16_t x,int16_t y,uint16_t w,uint16_t h) BANKED;
"""
    cases = []
    for kind, actor in enumerate(actors.types.values()):
        if not actor.boxes and not any(clip.boxes for clip in actor.clips.values()):
            continue
        instances = [a for room in actors.records for a in room if a.kind == kind]
        if instances:
            cases.append(boxes_for(actor, instances))
    if cases:
        out.header += "\n#define HR_CUSTOM_HITS 1"
        out.files["game_bounds.h"] = f"""static uint8_t shapes(const hr_actor_t *a, const Box **boxes) {{
    switch (a->kind) {{
        {chr(10).join(cases)}
        default: return 1;
    }}
}}
"""
