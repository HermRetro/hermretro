"""Translate Studio's directional animation slots, including reuse and mirroring."""

DIRECTIONS = ("right", "left", "up", "down")
STATES = {
    "fixed",
    "fixed_movement",
    "multi",
    "multi_movement",
    "horizontal",
    "horizontal_movement",
    "platform_player",
    "cursor",
}


def has_walk_cycle(kind):
    return kind.endswith("_movement") or kind == "platform_player"


def slot(kind, flip_left, direction, moving=False):
    """Return the index on the source sheet and whether to mirror its tiles."""
    if kind == "cursor":
        return int(direction == "right" and not moving), False
    side = DIRECTIONS.index(direction)
    if kind.startswith("fixed"):
        side = 0
    if kind.startswith("horizontal"):
        side %= 2
    index = side + (4 if moving and has_walk_cycle(kind) else 0)
    mirror = flip_left and (side == 1 or kind == "platform_player" and index == 3)
    return index - int(mirror), mirror


def tracks(uid, state, frames, facing, *, directional, platform):
    """Decode only the movements this actor can display."""
    kind = state.get("animationType")
    if not isinstance(kind, str) or kind not in STATES:
        raise ValueError(f"{uid}: unknown animation type {kind}")
    flip = bool(state.get("flipLeft"))
    clips = {"idle": {}}
    for face in DIRECTIONS if directional else (facing,):
        idle = frames(*slot(kind, flip, face)) or frames(0)
        if not idle:
            raise ValueError(f"{uid}: default sprite frame has no tiles")
        clips["idle"][face] = idle
        if directional and has_walk_cycle(kind):
            clips.setdefault("run", {})[face] = frames(*slot(kind, flip, face, True)) or idle
    if platform:
        # The platform controller uses the down and up engine slots for
        # left and right throughout a jump, including the descent.
        air = {d: clips["idle"]["down" if d == "left" else "up"] for d in DIRECTIONS}
        if air != clips["idle"] or "run" in clips:
            clips["jump"] = air
        climb = frames(*slot(kind, flip, "up", True))
        if climb and (climb != clips["idle"]["up"] or "run" in clips):
            clips["climb"] = climb
    return clips
