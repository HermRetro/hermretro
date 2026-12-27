"""Bounded structural analysis. Dynamic doors, moving objects and combat need cartridge tests."""

from collections import deque

from ..compiler.contract import number

DIRECTIONS = ((0, -1, "up"), (1, 0, "right"), (0, 1, "down"), (-1, 0, "left"))


def footprint(body):
    if not isinstance(body, (tuple, list)) or len(body) != 2:
        raise ValueError("Give a body as (width, height) in pixels")
    return tuple((number(size, 1, 128, "body size") + 7) // 8 for size in body)


def flood(rows, start, blocked, *, goal=None, limit=65536, body=(8, 8)):
    """Nodes are aligned top-left corners. Moving one tile exposes only one new strip."""
    w, h = footprint(body)
    width, height = len(rows[0]) - w + 1, len(rows) - h + 1
    x, y = start
    if not (0 <= x < width and 0 <= y < height):
        return {}, True
    if any(rows[j][i] in blocked for j in range(y, y + h) for i in range(x, x + w)):
        return {}, True
    queue = deque([start])
    seen = {start: None}
    while queue:
        current = queue.popleft()
        if current == goal:
            break
        x, y = current
        for dx, dy, button in DIRECTIONS:
            a, b = x + dx, y + dy
            if (a, b) in seen or not (0 <= a < width and 0 <= b < height):
                continue
            edge_x = a + (w - 1 if dx > 0 else 0)
            edge_y = b + (h - 1 if dy > 0 else 0)
            if rows[edge_y][edge_x] in blocked:
                continue
            if dx and h > 1 and any(rows[j][edge_x] in blocked for j in range(b + 1, b + h)):
                continue
            if dy and w > 1 and any(rows[edge_y][i] in blocked for i in range(a + 1, a + w)):
                continue
            if len(seen) >= limit:
                return seen, False
            seen[a, b] = (current, button)
            queue.append((a, b))
    return seen, True


def route(rows, start, goal, blocked, *, body=(8, 8)):
    seen, complete = flood(rows, start, blocked, goal=goal, body=body)
    if not complete:
        raise ValueError("The path search visited 65,536 cells. Choose a closer goal.")
    if goal not in seen:
        return None
    moves = []
    while goal != start:
        goal, button = seen[goal]
        moves.append(button)
    return list(reversed(moves))


def grid_inputs(moves, speed=2):
    if not moves:
        return "-:4"
    frames = (8 + speed - 1) // speed
    inputs = []
    for step in moves:
        if inputs and inputs[-1][0] == step:
            inputs[-1][1] += frames
        else:
            inputs.append([step, frames])
    return " ".join(f"{key}:{ticks}" for key, ticks in inputs)
