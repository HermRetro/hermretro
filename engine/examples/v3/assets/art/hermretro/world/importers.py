"""Load authored rooms and placements using the same validation as Python maps."""

import json
from pathlib import Path


def read_world(world, path):
    """Import data only, using existing prefab IDs and normal placement validation."""
    document = json.loads(Path(path).read_text(encoding="utf8"))
    if not isinstance(document, dict) or not isinstance(document.get("rooms"), list):
        raise ValueError(f"{path}: expected a rooms array")
    result = []
    for data in document["rooms"]:
        if not isinstance(data, dict) or not {"name", "rows"} <= data.keys():
            raise ValueError(f"{path}: each room needs a name and rows")
        room = world.add(data["name"], data["rows"], controller=data.get("controller"))
        layers = data.get("layers", [])
        if not isinstance(layers, list):
            raise ValueError(f"{room.name}: give layers as a list")
        for layer in layers:
            if not isinstance(layer, dict) or not {"name", "rows"} <= layer.keys():
                raise ValueError(f"{room.name}: each layer needs a name and rows")
            if extra := layer.keys() - {"name", "rows", "role", "empty", "ink", "priority", "materials"}:
                raise ValueError(f"{room.name}: unknown layer options {sorted(extra)}")
            room.layer(**layer)
        for spawn in data.get("actors", []):
            if not isinstance(spawn, dict) or spawn.get("type") not in world.game.actors.types:
                raise ValueError(f"{room.name}: use a previously defined prefab in each actor's type")
            room.spawn(spawn["type"], **{k: v for k, v in spawn.items() if k != "type"})
        for door in data.get("doors", []):
            if not isinstance(door, dict) or "name" not in door or "to" not in door:
                raise ValueError(f"{room.name}: each door needs a name and to. Use null to finish.")
            world.game.door(room=room.name, **door)
        result.append(room)
    return result
