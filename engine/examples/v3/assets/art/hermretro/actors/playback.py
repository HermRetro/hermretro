"""Optional, per-placement playback controls shared by scripts and Studio event bindings."""

from ..compiler.contract import ident, number


class Playback:
    def __init__(self):
        self.uses = set()

    def bind(self, name, clip=None):
        self.uses.add((ident(name), None if clip is None else ident(clip)))

    def validate(self, actors):
        for name, label in sorted(self.uses, key=lambda row: (row[0], row[1] or "")):
            if name not in actors.types or not actors.types[name].clips:
                raise ValueError(f"{name}: attach an animation before setting playback")
            if label is not None and label not in actors.types[name].clips:
                raise ValueError(f"{name}: unknown clip {label}. Choose from {list(actors.types[name].clips)}")

    def action(self, target, ref, clip, frame, speed, loop):
        name = ident(getattr(target, "name", target))
        actions = []
        if clip is not None:
            actions.append(f"HR_CLIP(hr_subject,CLIP_{name}_{ident(clip)})")
        if speed is not None:
            amount = -1 if speed == "default" else number(speed, 0, 255, "frame delay")
            actions.append(f"hr_clip_speed(hr_subject,{amount})")
        if loop is not None:
            if type(loop) is not bool and loop != "default":
                raise ValueError("Give loop=True, False or 'default' for authored behavior")
            mode = 0 if loop == "default" else int(loop) + 1
            actions.append(f"hr_clip_end(hr_subject,{mode})")
        if frame is not None:
            actions.append(f"hr_seek_frame(hr_subject,{number(frame, 0, 255, 'animation frame')})")
        if not actions:
            raise ValueError("Choose clip, frame, speed or loop for playback")
        self.bind(name, clip)
        return f"{{ hr_actor_t *hr_subject=&{ref}; {'; '.join(actions)}; }}"


DECLARATIONS = """
#define HR_CLIP_PAUSED 1u
#define HR_CLIP_HOLD 2u
#define HR_CLIP_REPEAT 4u
#define HR_CLIP_DRAWN 8u
#define HR_CLIP_MASK 16u
static inline void hr_clip_set_mask(hr_actor_t *a, uint8_t mask) {
    a->play = (a->play & ~HR_CLIP_PAUSED) | HR_CLIP_MASK;
    a->period = mask;
}
void hr_seek_frame(hr_actor_t *a, uint8_t position) BANKED;
void hr_clip_speed(hr_actor_t *a, int16_t ticks_per_frame) BANKED;
void hr_clip_end(hr_actor_t *a, uint8_t mode) BANKED;
"""


def controlled_clip(length, end, delay, event):
    # Natural playback fires frame events. Explicit seeking only updates the
    # displayed pose, hitboxes and clock, even when the clip has a successor.
    finish = f"""if (seeking) a->frame %= {length};
        else if (a->frame >= {length}) {{
            if (a->play & HR_CLIP_HOLD) return;
            if (a->play & HR_CLIP_REPEAT) a->frame=0;
            else {{ {end} }}
        }}"""
    return finish, f"(a->period ? a->period : {delay})", f"if (!seeking) {{ {event} }}" if event else ""


def controlled_player(cases):
    return (
        """
static void hr_advance_clip(hr_actor_t *a, uint8_t seeking) {
    switch (a->clip) {
"""
        + cases
        + """
    }
}

void hr_animate(hr_actor_t *a) BANKED {
    if (a->play & HR_CLIP_DRAWN) {
        a->play &= ~HR_CLIP_DRAWN;
        if (a->frame) return;
    }
    if (a->frame && (a->play & HR_CLIP_PAUSED)) return;
    if (a->clock && --a->clock) return;
    hr_advance_clip(a, 0);
}

void hr_seek_frame(hr_actor_t *a, uint8_t position) BANKED {
    if (!a->clip) return;
    a->frame = position;
    hr_advance_clip(a, 1);
    a->play |= HR_CLIP_DRAWN;
}

void hr_clip_speed(hr_actor_t *a, int16_t ticks_per_frame) BANKED {
    if (!ticks_per_frame) {
        a->play |= HR_CLIP_PAUSED;
        return;
    }
    a->play &= ~(HR_CLIP_PAUSED | HR_CLIP_MASK);
    a->period = ticks_per_frame < 0 ? 0 : (uint8_t)ticks_per_frame;
    if (a->frame && a->clip) hr_seek_frame(a, a->frame - 1u);
}

void hr_clip_end(hr_actor_t *a, uint8_t mode) BANKED {
    a->play &= ~(HR_CLIP_HOLD | HR_CLIP_REPEAT);
    if (mode == 1) a->play |= HR_CLIP_HOLD;
    if (mode == 2) a->play |= HR_CLIP_REPEAT;
}
"""
    )
