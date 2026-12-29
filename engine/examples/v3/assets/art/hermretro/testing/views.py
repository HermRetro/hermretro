"""Read-only build views. Describe frame shapes and names, never host addresses."""

import base64
import zlib

from ..actors.prefabs import ROLES
from ..compiler.contract import number
from ..actors.slots import actor_slot, room_id


def actor_view(game, slot, stage, clips):
    number(slot, 0, game.actors.capacity - 1, "actor slot")
    row = game.actors.records[stage]
    if slot >= len(row):
        return dict(slot=slot)
    kind = row[slot].kind
    actor = list(game.actors.types.values())[kind]
    frames = []
    for name, clip in actor.clips.items():
        for index, boxes in clip.boxes.items():
            frames.append(dict(clip=clips[actor.name, name], frame=index + 1, boxes=boxes))
    number(len(frames), 0, 256, actor.name + " contact keyframes for a debug view")
    return dict(slot=slot, name=actor.name, kind=kind, role=ROLES[row[slot].role], boxes=actor.boxes, frames=frames)


def collision_plane(world, stage, plan):
    """Store only the requested scene in the inspection data, outside the ROM."""
    room = world.rooms[stage]
    cells = world.snapshot[room.name]
    first = sum(((len(r.rows[0]) + 15) // 16) * ((len(r.rows) + 15) // 16) for r in world.rooms[:stage])
    return dict(
        width=len(cells[0]),
        height=len(cells),
        first=first,
        changes=plan.packages["world"].values["changes"],
        cells=base64.b64encode(zlib.compress(b"".join(cells))).decode("ascii"),
    )


def view(game, request, plan):
    actors, room, tiles, terrain, signals = request
    if room is None and len(game.world.rooms) > 1:
        raise ValueError("Specify the expected room for this debug view")
    stage = room_id(game, room) if room is not None else 0
    if actors is None:
        actors = range(min(4, len(game.actors.records[stage]))) if game.actors.records else []
    number(len(actors), 0, 8, "actors in a debug view")
    number(len(tiles), 0, 12, "tiles in a debug view")
    number(len(signals), 0, 8, "extra variables for a debug view")
    points = []
    for x, y in tiles:
        points.append([number(x, 0, 159, "screen x"), number(y, 0, 143, "screen y")])
    if actors and not game.actors.spawns:
        raise ValueError("Debugging an actor needs at least one placement in the game")
    if isinstance(actors, str):
        raise ValueError("Give a list of actor names or slots")
    slots = [a if isinstance(a, int) else actor_slot(game, a, room) for a in actors]
    if len(set(slots)) != len(slots):
        raise ValueError("Specify each actor only once in the debug view")
    clips = [(a.name, name) for a in game.actors.types.values() for name in a.clips]
    ids = {key: i for i, key in enumerate(clips, 1)}
    audio = "none"
    if "audio" in plan.packages:
        audio = "score" if any(k.startswith("song_") for k in game.audio.report) else "effects"
    result = dict(
        stage=stage if game.world.rooms else None,
        actors=[actor_view(game, slot, stage, ids) for slot in slots],
        combat="combat" in plan.packages,
        materials=game.world.records if terrain and game.world.rooms else [],
        tiles=points,
        read=list(signals),
        audio=audio,
    )
    if terrain and game.world.rooms:
        result["collision"] = collision_plane(game.world, stage, plan)
    return result
