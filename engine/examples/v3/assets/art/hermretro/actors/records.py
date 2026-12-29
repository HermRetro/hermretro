"""The converter's counterpart of hr_spawn_t. Records are immutable after validation."""

from typing import NamedTuple

from ..compiler.contract import number
from .prefabs import AI, ROLES, index

PINNED = 64
ALWAYS_AWAKE = 128
SURFACES = {"flag1": 1, "flag2": 2, "platform": 4, "solid": 8}


def surfaces(value, name):
    if not isinstance(value, str):
        raise ValueError(f"{name}: use surface='solid' or 'platform'")
    bits = 0
    for kind in value.split():
        if kind not in SURFACES:
            raise ValueError(f"{name}: unknown surface {kind}. Choose from {', '.join(SURFACES)}")
        bits |= SURFACES[kind]
    return bits


class Spawn(NamedTuple):
    x: int
    y: int
    kind: int
    role: int
    ai: int
    pose: int
    width: int
    height: int
    health: int
    damage: int
    speed: int
    distance: int
    delay: int
    direction: int
    flags: int
    wave: int = 0

    @property
    def persistent(self):
        # Screen placement and sleeping are independent of save identity.
        return self.flags & 1

    @property
    def surface(self):
        return (self.flags >> 1) & 15

    @property
    def player(self):
        return ROLES[self.role] == "player"


def collision_size(art, data, pose):
    # The converter registers the 8x8 defaults after route planning.
    width, height = art.pose_info.get(pose, (8, 8))[:2]
    return (
        number(data.get("width", width), 1, 128, "collision width"),
        number(data.get("height", height), 1, 128, "collision height"),
    )


def record(actor, room, data, position, pose):
    game = actor.game
    role = data.get("role", "actor")
    pinned = data.get("pinned", False)
    always = data.get("always_awake", False)
    if type(pinned) is not bool or type(always) is not bool:
        raise ValueError(f"{actor.name}: pinned and always_awake need booleans")
    if pinned and role == "player":
        raise ValueError("Use a separate pinned actor for screen artwork. The player uses world coordinates.")
    flags = int(bool(data.get("persistent", role == "pickup")))
    shape = surfaces(data.get("surface", ""), actor.name)
    if shape and role in ("player", "crate"):
        raise ValueError(f"{actor.name}: a {role} already has its own collision rules")
    flags |= shape << 1
    if pinned:
        flags |= PINNED
    if pinned or always:
        flags |= ALWAYS_AWAKE
    width, height = collision_size(game.art, data, pose)
    x, y = position
    x = number(x, -32768, 32767, actor.name + ".x") + number(data.get("dx", 0), -32768, 32767, "dx")
    y = number(y, -32768, 32767, actor.name + ".y") + number(data.get("dy", 0), -32768, 32767, "dy")
    return Spawn(
        number(x, 0, (160 if pinned else len(room.rows[0]) * 8) - width, actor.name + ".x"),
        number(y, 0, (144 if pinned else len(room.rows) * 8) - height, actor.name + ".y"),
        index(list(game.actors.types), actor.name, "prefab"),
        index(ROLES, role, "role"),
        index(AI, data.get("behavior", "still"), "behavior"),
        index(list(game.art.poses), pose, "pose"),
        width,
        height,
        number(data.get("health", 1), 1, 255, "health"),
        number(data.get("damage", 1), 0, 255, "damage"),
        number(data.get("speed", 1), 0, 12, "speed"),
        number(data.get("distance", 32), 1, 255, "distance"),
        number(data.get("delay", 1), 1, 255, "delay"),
        number(data.get("direction", 1), -1, 1, "direction"),
        flags,
    )
