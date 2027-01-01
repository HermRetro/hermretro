"""Resolve stable room placements after marker expansion and player ordering."""


def room_id(game, name):
    rooms = [r.name for r in game.world.rooms]
    label = getattr(name, "name", name)
    if label not in rooms:
        raise ValueError(f"Unknown room {label!r}. Choose from {rooms}")
    return rooms.index(label)


def actor_slot(game, name, room):
    label = getattr(name, "name", name)
    kinds = list(game.actors.types)
    if label not in kinds:
        raise ValueError(f"Unknown actor {label!r}. Choose from {kinds}")
    if room is None and len(game.world.rooms) > 1:
        raise ValueError(f"Choose room= for references to {label}")
    stage = 0 if room is None else room_id(game, room)
    if stage >= len(game.actors.records):
        raise ValueError(f"Place {label} before checking it")
    matches = [i for i, spawn in enumerate(game.actors.records[stage]) if kinds[spawn.kind] == label]
    if len(matches) != 1:
        raise ValueError(
            f"{label}: found {len(matches)} placements in room {stage}. Use an explicit actors[i] selector"
        )
    return matches[0]


def named_slots(actors, header):
    """Resolve typed references once. An inactive placement must still belong to its script."""
    reserved = set()
    for (name, room), reference in actors.references.items():
        slot = actor_slot(actors.game, name, room)
        stage = 0 if room is None else room_id(actors.game, room)
        header.append(f"#define {reference} {slot}")
        reserved.add((stage, slot))
    if reserved:
        header.append("#define HR_NAMED_SLOT 32u")
    return reserved
