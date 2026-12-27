"""Track geometry. Do the expensive line work once during conversion."""

from math import atan2, hypot, pi

from ..compiler.contract import number
from ..world.layout import Layout, symbol


def segments(points):
    return zip(points, points[1:] + points[:1], strict=True)


def checkpoints(points, w, h, margin=0):
    points = list(points)
    number(len(points), 3, 64, "track points")
    result = []
    for i, pair in enumerate(points):
        if not isinstance(pair, (list, tuple)) or len(pair) != 2:
            raise ValueError(f"Track point {i} needs (x,y) in tiles")
        x, y = pair
        number(x, margin, w - 1 - margin, f"track point {i} x")
        number(y, margin, h - 1 - margin, f"track point {i} y")
        if (x, y) in result:
            raise ValueError("Use each checkpoint once. The track closes automatically.")
        result.append((x, y))
    return result


def line(a, b):
    x, y = a
    dx, dy = b[0] - x, b[1] - y
    n = max(abs(dx), abs(dy))
    for i in range(n):
        yield x + round(dx * i / n), y + round(dy * i / n)


def draw(w, h, points, radius, road, edge, finish):
    if len({symbol(road), symbol(edge), symbol(finish)}) != 3:
        raise ValueError("Use three different road, edge and finish tiles")
    track = Layout(w, h, edge)
    margin = number(radius, 1, 6, "road radius") + 1
    if points is None:
        points = [
            (margin, margin),
            (w - margin - 1, margin),
            (w - margin - 1, h - margin - 1),
            (margin, h - margin - 1),
        ]
    points = checkpoints(points, w, h, margin)
    side = radius * 2 + 1
    for a, b in segments(points):
        for x, y in line(a, b):
            track.rect(x - radius, y - radius, side, side, road)
    x, y = points[0]
    dx, dy = points[1]
    if abs(dx - x) >= abs(dy - y):
        track.rect(x, y - radius, 1, side, finish)
    else:
        track.rect(x - radius, y, side, 1, finish)
    return track, points


def angle(a, b):
    return round(atan2(b[1] - a[1], b[0] - a[0]) * 8 / pi) % 16


FINISHES = ("forward", "any", "right", "down", "left", "up")


def finish_gate(points, direction):
    """Accept the incoming edge of the checkpoint, or either edge on a diagonal."""
    if direction not in FINISHES:
        raise ValueError(f"Choose finish_direction from {', '.join(FINISHES)}")
    if direction == "any":
        return ""
    heading = angle(points[-1], points[0]) if direction == "forward" else (FINISHES.index(direction) - 2) * 4
    x = 0 if heading in (4, 12) else -1 if 4 < heading < 12 else 1
    y = 0 if heading in (0, 8) else -1 if heading > 8 else 1
    return f"#define HR_FINISH_HEADING {heading}\n#define HR_FINISH_X {x}\n#define HR_FINISH_Y {y}\n"


def lane_path(points, lane):
    """Offset each straight and intersect adjacent lines at their corner."""
    normals = []
    for a, b in segments(points):
        dx, dy = b[0] - a[0], b[1] - a[1]
        length = hypot(dx, dy)
        normals.append((-dy / length, dx / length))
    result = []
    for i, (x, y) in enumerate(points):
        ux, uy = normals[i - 1]
        vx, vy = normals[i]
        scale = lane * 8 / max(0.5, 1 + ux * vx + uy * vy)
        result.append((x * 8 + round((ux + vx) * scale), y * 8 + round((uy + vy) * scale)))
    return result


def validate_line(room, a, b, w, h, name, duration):
    """An AI follows a precise line even when sleeping outside the camera."""
    if a == b:
        raise ValueError(f"{name}: lane collapses at a corner. Widen the track or reduce the offset.")
    # Match signed integer stepping in the cartridge, including rounding
    # toward the start of a leg rather than toward the nearest pixel.
    dx, dy = b[0] - a[0], b[1] - a[1]
    for tick in range(duration):
        x = a[0] + (abs(dx) * tick // duration) * (1 if dx >= 0 else -1)
        y = a[1] + (abs(dy) * tick // duration) * (1 if dy >= 0 else -1)
        for j in range(y // 8, (y + h - 1) // 8 + 1):
            for i in range(x // 8, (x + w - 1) // 8 + 1):
                if 0 <= j < len(room.rows) and 0 <= i < len(room.rows[0]):
                    mark = room.rows[j][i]
                    if mark in room.world.markers or not room.world.terrain[mark][2] & 1:
                        continue
                raise ValueError(f"{name}: lane crosses a barrier at ({i},{j}). Move or widen the road.")
