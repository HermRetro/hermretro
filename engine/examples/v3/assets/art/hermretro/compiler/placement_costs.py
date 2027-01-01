"""Initial actor load in any camera position. Dynamic effects need a real playtest."""

from collections import Counter
from itertools import islice

from ..actors.interactions import overlaps


def busiest(pieces, height):
    """Slide a viewport over the occupied rows. Horizontal pieces are eight pixels wide."""
    best = []
    at = 0
    ordered = sorted(pieces)
    for bottom in sorted({y for _, y, _ in pieces}):
        row = [p for p in ordered if bottom - height < p[1] <= bottom]
        if len(row) <= len(best):
            continue
        start = 0
        for end, (x, _, _) in enumerate(row):
            # At distance 166, the first and last pieces can each contribute one pixel.
            while x - row[start][0] > 166:
                start += 1
            if end - start + 1 > len(best):
                best = row[start : end + 1]
                at = bottom
    return len(best), at, Counter(name for _, _, name in best)


def causes(owners):
    return ", ".join(f"{n} {name}" for name, n in owners.most_common(3))


def placement_costs(game):
    rooms = {}
    warnings = []
    names = list(game.actors.types)
    poses = list(game.art.poses.values())
    for room, actors in zip(game.world.rooms, game.actors.records, strict=True):
        warnings.extend(islice(overlaps(actors, game.actors, room.name), 4))
        pieces = [
            (actor.x + left, actor.y + top, names[actor.kind])
            for actor in actors
            if not actor.wave
            for left, top, _, _ in poses[actor.pose]
        ]
        peak, y, owners = busiest(pieces, game.sprite_height)
        screen, _, visible = busiest(pieces, 143 + game.sprite_height)
        reserved = sum(bool(a.wave) for a in actors)
        rooms[room.name] = dict(
            **game.world.costs[room.name],
            actors=len(actors),
            pieces=len(pieces),
            spritePeak=screen,
            linePeak=peak,
            **({"line": y, "actorsOnLine": dict(owners.most_common(3))} if peak else {}),
            **({"reserved": reserved} if reserved else {}),
        )
        if peak > 10:
            warnings.append(
                f"{room.name}: up to {peak} initial pieces on world line {y} ({causes(owners)}). "
                "Stagger them vertically or use background tiles. Check the ROM for sprite loss."
            )
        if screen > 40:
            warnings.append(
                f"{room.name}: up to {screen} initial pieces in one view ({causes(visible)}), above 40. "
                "Move stationary parts to terrain or spread them across screens."
            )
    return rooms, warnings
