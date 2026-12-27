"""Immutable clip definition shared by playback, weapon timing, sockets and contact geometry."""

from dataclasses import dataclass

from ..compiler.contract import ident, number


@dataclass(frozen=True)
class Clip:
    frames: tuple
    delays: tuple
    loop: bool
    events: dict
    then: str | None
    boxes: dict
    sockets: dict


def clip(poses, speed, loop, events, then, boxes, sockets):
    frames = tuple(poses.split() if isinstance(poses, str) else poses)
    number(len(frames), 1, 64, "clip length")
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
    return Clip(
        frames, delays, bool(loop), events or {}, ident(then) if then else None, boxes or {}, sockets or {}
    )
