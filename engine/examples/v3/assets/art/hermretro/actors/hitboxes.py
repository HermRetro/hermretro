"""Optional contact shapes are local to a prefab and stay inside its solid body."""

from ..compiler.contract import number


def fit(actor, instances):
    """Intersect bounding rectangles, including flips, without changing the solid body."""
    art = actor.game.art
    catalog = list(art.poses)
    poses = {catalog[a.pose] for a in instances}
    poses.update(pose for clip in actor.clips.values() for pose in clip.frames)
    right = min(a.width for a in instances)
    bottom = min(a.height for a in instances)
    left = top = 0
    for name in sorted(poses):
        w, h, image, _ = art.pose_info[name]
        ink = [(x, y) for y, row in enumerate(image) for x, color in enumerate(row) if color]
        if not ink:
            raise ValueError(f"{actor.name}: {name} is transparent. Give explicit hitboxes.")
        xs, ys = zip(*ink, strict=True)
        pad_x = max(min(xs), w - max(xs) - 1)
        pad_y = max(min(ys), h - max(ys) - 1)
        left, top = max(left, pad_x), max(top, pad_y)
        right, bottom = min(right, w - pad_x), min(bottom, h - pad_y)
    i = actor.inset
    if right - left <= i * 2 or bottom - top <= i * 2:
        raise ValueError(f"{actor.name}: no shared contact area. Reduce the inset or give explicit hitboxes.")
    return ((left + i, top + i, right - left - 2 * i, bottom - top - 2 * i),)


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
        if actor.inset is None and not actor.boxes and not any(clip.boxes for clip in actor.clips.values()):
            continue
        instances = [a for room in actors.records for a in room if a.kind == kind]
        if instances:
            if actor.inset is not None:
                actor.boxes = fit(actor, instances)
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
