"""Shared pixel and marker rectangles for zones and pointer targets."""

from ..compiler.contract import number


def register(game, name, at, size, kind):
    if isinstance(at, str):
        if len(at) != 1:
            raise ValueError(f"{name}: use a single marker for a {kind}")
        game.world.markers.add(at)
    elif not isinstance(at, (tuple, list)) or len(at) != 2:
        raise ValueError(f"{name}: use a pair of pixel coordinates")
    if not isinstance(size, (tuple, list)) or len(size) != 2:
        raise ValueError(f"{name}: give a pair for size")


def rectangle(name, room, at, size):
    if isinstance(at, str):
        tx, ty = room.point(at)
        x, y = tx * 8, ty * 8
    else:
        x, y = at
    w, h = size
    number(w, 1, 32760, f"{name} width")
    number(h, 1, 32760, f"{name} height")
    number(x, 0, len(room.rows[0]) * 8 - w, f"{name} x")
    number(y, 0, len(room.rows) * 8 - h, f"{name} y")
    return x, y, w, h
