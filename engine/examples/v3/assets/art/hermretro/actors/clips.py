"""Immutable clip definition shared by playback, weapon timing, sockets and contact geometry."""

from dataclasses import dataclass

from ..compiler.contract import ident, number

MOTIONS = (
    "idle",
    "walk",
    "run",
    "jump",
    "hurt",
    "fall",
    "dash",
    "attack",
    "hang",
    "slide",
    "swim",
    "climb",
    "push",
    "float",
    "knockback",
    "blank",
)


def selection(actor, name):
    directions = [d for d in ("left", "right", "up", "down") if f"{name}_{d}" in actor.clips]
    if name not in actor.clips and not directions:
        return None
    default = name if name in actor.clips else f"{name}_{directions[0]}"
    selected = f"CLIP_{actor.name}_{default}"
    for direction in directions:
        selected = f"(facing==J_{direction.upper()} ? CLIP_{actor.name}_{name}_{direction} : {selected})"
    return selected


def motion_clips(actor):
    if actor.variants:
        yield "#define HR_PLAYER_VARIANTS 1"
    for name in MOTIONS:
        selected = selection(actor, name)
        if not selected and name in actor.variants:
            raise ValueError(f"{actor.name}: give {name} a default animation without when")
        for condition, label in actor.variants.get(name, []):
            selected = f"(({condition}) ? {selection(actor, label)} : {selected})"
        if selected:
            yield f"#define HR_CLIP_{name.upper()} {selected}"


@dataclass(frozen=True)
class FrameMask:
    """Use a shared scene clock for imported animation tracks."""

    value: int


@dataclass(frozen=True)
class Clip:
    frames: tuple
    delays: tuple
    loop: bool
    events: dict
    then: str | None
    boxes: dict
    sockets: dict
    mask: int | None


def clip(poses, speed, loop, events, then, boxes, sockets):
    frames = tuple(poses.split() if isinstance(poses, str) else poses)
    number(len(frames), 1, 64, "clip length")
    mask = None
    if isinstance(speed, FrameMask):
        mask = number(speed.value, 0, 255, "animation speed")
        speed = 1
    delays = (speed,) * len(frames) if isinstance(speed, int) else tuple(speed)
    if len(delays) != len(frames):
        raise ValueError("Supply one delay per frame or one common delay")
    for delay in delays:
        number(delay, 1, 255, "animation delay")
    for frame in set(events or {}) | set(boxes or {}):
        number(frame, 0, len(frames) - 1, "animation frame")
    for key, positions in (sockets or {}).items():
        if len(positions) != len(frames):
            raise ValueError(f"{key} needs one offset per frame")
    return Clip(frames, delays, bool(loop), events or {}, ident(then) if then else None, boxes or {}, sockets or {}, mask)
