"""Bounded structural analysis. Dynamic doors, moving objects and combat need cartridge tests."""

from collections import deque
from itertools import groupby

from ..compiler.contract import number
from .terrain import bit

DIRECTIONS = ((0, -1, "up"), (1, 0, "right"), (0, 1, "down"), (-1, 0, "left"))
FACES = {(0, -1): bit("ceiling"), (1, 0): bit("wall_left"), (0, 1): bit("ledge"), (-1, 0): bit("wall_right")}


def barriers(terrain, solid):
    """One-way faces block entry only. A body may start inside or leave a tile."""
    return {step: solid | {tile for tile, flags in terrain.items() if flags & face} for step, face in FACES.items()}


def touches(seen, actor, width, height):
    """Whether a reachable top-left corner overlaps the target's initial rectangle."""
    return any(
        (x, y) in seen
        for x in range((actor.x - width) // 8 + 1, (actor.x + actor.width - 1) // 8 + 1)
        for y in range((actor.y - height) // 8 + 1, (actor.y + actor.height - 1) // 8 + 1)
    )


def dimensions(body):
    if not isinstance(body, (tuple, list)) or len(body) != 2:
        raise ValueError("Give a body as (width, height) in pixels")
    return tuple(number(size, 1, 128, "body size") for size in body)


def _search(start, goal, width, height, stride, clear, limit=65536):
    queue = deque([start])
    seen = {start: None}
    if start == goal:
        return seen, True
    while queue:
        current = queue.popleft()
        x, y = current
        for dx, dy, button in DIRECTIONS:
            a, b = x + dx * stride, y + dy * stride
            if (a, b) in seen or not (0 <= a < width and 0 <= b < height):
                continue
            if not clear(a, b, dx, dy):
                continue
            if len(seen) >= limit:
                return seen, False
            seen[a, b] = (current, button)
            if (a, b) == goal:
                return seen, True
            queue.append((a, b))
    return seen, True


def flood(rows, start, blocked, *, goal=None, limit=65536, body=(8, 8), faces=None):
    """Nodes are aligned top-left corners. Moving one tile exposes only one new strip."""
    w, h = ((size + 7) // 8 for size in dimensions(body))
    width, height = len(rows[0]) - w + 1, len(rows) - h + 1
    x, y = start
    if not (0 <= x < width and 0 <= y < height):
        return {}, True
    if any(rows[j][i] in blocked for j in range(y, y + h) for i in range(x, x + w)):
        return {}, True

    def clear(a, b, dx, dy):
        denied = faces[dx, dy] if faces else blocked
        edge_x = a + (w - 1 if dx > 0 else 0)
        edge_y = b + (h - 1 if dy > 0 else 0)
        if rows[edge_y][edge_x] in denied:
            return False
        if dx and h > 1:
            return all(rows[j][edge_x] not in denied for j in range(b + 1, b + h))
        if dy and w > 1:
            return all(rows[edge_y][i] not in denied for i in range(a + 1, a + w))
        return True

    return _search(start, goal, width, height, 1, clear, limit)


def _moves(start, goal, seen, complete):
    if not complete:
        raise ValueError("The path search visited 65,536 cells. Choose a closer goal.")
    if goal not in seen:
        return None
    moves = []
    while goal != start:
        goal, button = seen[goal]
        moves.append(button)
    return list(reversed(moves))


def route(rows, start, goal, blocked, *, body=(8, 8), faces=None):
    return _moves(start, goal, *flood(rows, start, blocked, goal=goal, body=body, faces=faces))


def _grid_route(rows, start, goal, blocked, body, grid, faces):
    """Search in pixels when a grid step can pass a tile boundary without stopping there."""
    w, h = dimensions(body)
    width, height = len(rows[0]) * 8 - w + 1, len(rows) * 8 - h + 1
    x, y = origin = (start[0] * 8, start[1] * 8)
    target = (goal[0] * 8, goal[1] * 8)
    if (target[0] - x) % grid or (target[1] - y) % grid:
        raise ValueError(f"Cannot reach {goal} from {start} in whole {grid}-pixel steps")

    def clear(a, b, dx, dy):
        # Sweep the entire body from its previous position to the new one.
        left, top = min(a, a - dx * grid), min(b, b - dy * grid)
        right, bottom = max(a, a - dx * grid) + w, max(b, b - dy * grid) + h
        old_x, old_y = a - dx * grid, b - dy * grid
        denied = faces[dx, dy] if faces and (dx or dy) else blocked
        for row in range(top // 8, (bottom + 7) // 8):
            for column in range(left // 8, (right + 7) // 8):
                occupied = old_x // 8 <= column <= (old_x + w - 1) // 8 and old_y // 8 <= row <= (old_y + h - 1) // 8
                if rows[row][column] in (blocked if occupied else denied):
                    return False
        return True

    if not (0 <= x < width and 0 <= y < height and clear(x, y, 0, 0)):
        return None
    return _moves(origin, target, *_search(origin, target, width, height, grid, clear))


def grid_inputs(rows, start, goal, blocked, body, speed, grid, delay, *, faces=None):
    # For steps that divide a tile, use the compact tile search on large maps.
    if 8 % grid == 0:
        moves = route(rows, start, goal, blocked, body=body, faces=faces)
        steps_per_move = 8 // grid
    else:
        moves = _grid_route(rows, start, goal, blocked, body, grid, faces)
        steps_per_move = 1
    if moves is None:
        return None
    frames = (grid + speed - 1) // speed
    inputs = []
    for direction, segment in groupby(moves):
        steps = steps_per_move * sum(1 for _ in segment)
        # Only the first repeat waits. New turns begin as soon as the cell is clear.
        wait = max(0, delay - frames) if steps > 1 else 0
        inputs.append(f"{direction}:{steps * frames + wait}")
    return " ".join(inputs) or "-:4"
