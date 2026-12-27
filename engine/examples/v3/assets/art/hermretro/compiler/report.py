"""Compact descriptive data for project inspection. Measurements come separately from a real build."""

from collections import Counter


def _crowding(rows):
    """Max pieces on one scanline in any 160-pixel viewport at initial placement."""
    best = []
    at = 0
    for y, pieces in rows.items():
        if len(pieces) <= len(best):
            continue
        pieces.sort()
        start = 0
        for end, (x, _) in enumerate(pieces):
            # A piece 166 pixels to the left can still show its rightmost pixel.
            while x - pieces[start][0] > 166:
                start += 1
            if end - start + 1 > len(best):
                best = pieces[start : end + 1]
                at = y
    return len(best), at, Counter(n for _, n in best)


def placement_costs(game):
    rooms = {}
    warnings = []
    names = list(game.actors.types)
    poses = list(game.art.poses.values())
    for room, actors in zip(game.world.rooms, game.actors.records, strict=True):
        rows = {}
        count = 0
        for actor in actors:
            if actor.wave:
                continue
            for left, top, _, _ in poses[actor.pose]:
                count += 1
                for y in range(actor.y + top, actor.y + top + game.sprite_height):
                    rows.setdefault(y, []).append((actor.x + left, names[actor.kind]))
        peak, y, causes = _crowding(rows)
        rooms[room.name] = dict(
            **game.world.costs[room.name],
            actors=len(actors),
            pieces=count,
            linePeak=peak,
            **({"reserved": sum(bool(a.wave) for a in actors)} if any(a.wave for a in actors) else {}),
        )
        if peak > 10:
            main = ", ".join(f"{n} {name}" for name, n in causes.most_common(3))
            warnings.append(
                f"{room.name}: up to {peak} initial pieces on world line {y} ({main}). Stagger them vertically or use background tiles. Check the ROM for sprite loss."
            )
    return rooms, warnings


def outline(game, plan, checks):
    return dict(
        rooms=[r.name for r in game.world.rooms],
        fields=list(game.fields),
        groups={"actors": game.actors.capacity} if game.actors.spawns else {},
        checks=list(checks),
        rules=sum(map(len, game.code.values())),
        native=any(game.code.values()),
        detached=False,
        loop="immediate",
        restart="manual",
        poses=list(game.art.poses),
        plugins=list(plan.packages),
        title=game.title,
        actors=list(game.actors.types),
    )


def resources(game, plan):
    rooms, warnings = placement_costs(game)
    return dict(
        target=game.target,
        saveBytes=plan.used.get("sram", 0),
        save=game.save.layout,
        rewind=game.history.report,
        estimates=plan.used,
        systems=plan.costs,
        rooms=rooms,
        mapBytes=game.world.size,
        claims=plan.claims,
        levels=game.world.findings,
        artwork=game.art.reports,
        audio=game.audio.report,
        warnings=game.art.warnings
        + game.audio.warn
        + warnings
        + [f"{item['room']} {item['code']}: {item['message']}" for item in game.world.findings],
    )
