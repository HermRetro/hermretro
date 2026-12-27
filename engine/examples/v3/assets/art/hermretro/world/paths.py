"""Bounded structural analysis. Dynamic doors, moving objects and combat need cartridge tests."""

from collections import deque

DIRECTIONS = ((0, -1, "up"), (1, 0, "right"), (0, 1, "down"), (-1, 0, "left"))


def flood(rows, start, blocked, *, goal=None, limit=65536):
    width, height = len(rows[0]), len(rows)
    x, y = start
    if not (0 <= x < width and 0 <= y < height) or rows[y][x] in blocked:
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
            if (a, b) in seen or not (0 <= a < width and 0 <= b < height) or rows[b][a] in blocked:
                continue
            if len(seen) >= limit:
                return seen, False
            seen[a, b] = (current, button)
            queue.append((a, b))
    return seen, True


def route(rows, start, goal, blocked):
    seen, complete = flood(rows, start, blocked, goal=goal)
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
