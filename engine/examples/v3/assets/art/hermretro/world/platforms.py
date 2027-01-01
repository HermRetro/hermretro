"""An optimistic jump envelope. Special abilities and moving platforms require real play."""

from ..actors.movement import MOVEMENT


def surfaces(cells, solid, ledge):
    supports = solid | ledge
    for y in range(1, len(cells)):
        start = None
        for x, tile in enumerate(cells[y]):
            if tile in supports and cells[y - 1][x] not in solid:
                if start is None:
                    start = x
            elif start is not None:
                yield start * 8, x * 8, y * 8
                start = None
        if start is not None:
            yield start * 8, len(cells[y]) * 8, y * 8


def jumps(review, room, actors, kinds, cells, solid, ledge):
    player = review.actors.player
    if player.abilities.keys() & {
        "double_jump",
        "dash",
        "float",
        "wall_jump",
        "climb",
        "invert",
        "ledge_grab",
    }:
        return
    if "platform" in kinds or len(cells) * len(cells[0]) > 65536:
        return
    spans = list(surfaces(cells, solid, ledge))
    if not spans or len(spans) > 256:
        return
    hero = actors[0]
    spec = {**MOVEMENT, "speed": player.values.get("speed", 2), **player.tuning}
    apex = spec["time_to_apex"]
    height = spec["jump_height"]
    if spec["gravity"] or type(apex) is not int or apex < 1 or type(height) is not int or height < 1:
        return
    if any(type(spec[k]) is not int for k in ("jump_distance", "speed")):
        return
    speed = spec["jump_distance"] / (2 * apex) if spec["jump_distance"] else spec["speed"]
    initial = [
        i
        for i, (left, right, y) in enumerate(spans)
        if left <= hero.x + hero.width // 2 < right and y >= hero.y + hero.height
    ]
    if not initial:
        return
    pending = [min(initial, key=lambda i: spans[i][2])]
    seen = set(pending)
    while pending:
        left, right, y = spans[pending.pop()]
        for i, (a, b, floor) in enumerate(spans):
            if i in seen or y - floor > height:
                continue
            # Optimistically allow a running start at full speed and a one-frame timing margin.
            ticks = apex * (1 + ((height + floor - y) / height) ** 0.5) + 2
            if max(a - right, left - b, 0) > ticks * speed + hero.width:
                continue
            seen.add(i)
            pending.append(i)
    # A nearly reachable one-way ledge can look like a successful landing for
    # several frames. It may be intentional even if another approach works.
    if ledge:
        near_miss(review, room, spans, seen, cells, ledge, height, apex * speed + hero.width)
    for actor, kind in zip(actors, kinds, strict=True):
        if kind not in ("door", "pickup", "checkpoint"):
            continue
        flat = [
            i
            for i, (left, right, y) in enumerate(spans)
            if left <= actor.x + actor.width // 2 < right and y == actor.y + actor.height
        ]
        if flat and seen.isdisjoint(flat):
            message = f"{kind} at {(actor.x, actor.y)} lies beyond a normal {height}px jump. Check platforms or abilities."
            review.report(room, "jump_gap", message)


def near_miss(review, room, spans, seen, cells, ledge, height, reach):
    for i in sorted(seen):
        left, right, y = spans[i]
        for a, b, top in spans:
            gap = y - top
            if not height < gap <= height + 3 or max(a - right, left - b) > reach:
                continue
            if any(tile in ledge for tile in cells[top // 8][a // 8 : b // 8]):
                review.hint(
                    room,
                    "near_ledge",
                    f"From y={y} the ledge at ({a},{top}) is {gap}px up. A full {height}px jump "
                    f"falls {gap - height}px short. Check the landing or adjust the gap.",
                )
                return
