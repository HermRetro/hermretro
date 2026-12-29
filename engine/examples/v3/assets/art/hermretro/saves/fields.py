"""Allocate tagged values by stable names. The cartridge never stores host or native pointers."""

from dataclasses import dataclass
from zlib import crc32

from ..compiler.contract import ident, number
from ..world.maps import progress_bytes


def tag(name):
    return crc32(name.encode("utf8"))


@dataclass(frozen=True)
class Field:
    key: str
    symbol: str
    size: int
    initial: int = 0

    def record(self):
        return f"{{{tag(self.key)}ul, (uint8_t*)&{self.symbol}, {self.size}, {self.initial & 65535}u}}"


def fields(saves, plan):
    game = saves.game
    names = saves.names if saves.names is not None else game.fields.keys()
    for name in names:
        if name not in game.fields:
            raise ValueError(f"Cannot save unknown field {name}")
        yield Field("field:" + name, ident(name), 2, game.fields[name])
    for name, size in saves.blobs.items():
        yield Field(f"blob:{name}:{size}", name, size)
    for package in plan.packages.values():
        version = package.meta.get("save_version", 1)
        for label, state in package.state.items():
            if state.save:
                stored, key = state.storage(version, label)
                name = f"plugin:{package.name}:{stored}:{key}:{state.kind}{state.suffix}"
                yield Field(name, package.prefix + label, state.size, state.initial)
    if "actors" in plan.packages:
        if game.actors.player:
            yield Field("actor:abilities", "abilities", 2, game.actors.initial_abilities)
        # Positional state is meaningful only for the original placements. A
        # changed layout may keep counters, but must never hide a different item.
        placements = [
            (room.name, [placement_key(game, s) for s in scene])
            for room, scene in zip(game.world.rooms, game.actors.records, strict=True)
        ]
        size = (sum(map(len, game.actors.records)) + 7) // 8
        yield Field(f"actor:placed:{tag(repr(placements))}", "collected", size)
    if "world" in plan.packages:
        areas = [(r.name, len(r.rows[0]), len(r.rows)) for r in game.world.rooms]
        key = f"world:{tag(repr(areas))}"
        yield Field(key + ":spawn", "hr_resume", 7)
        if "actors" in plan.packages:
            yield Field(key + ":checkpoint", "checkpoint", 1, 255)
            yield Field(key + ":cx", "checkpoint_x", 2)
            yield Field(key + ":cy", "checkpoint_y", 2)
        world = plan.packages["world"].values
        world_size = progress_bytes(world)
        layouts = [game.world.layouts.get(room.name, room.rows) for room in game.world.rooms]
        if game.world.separate_art:
            layouts.append(game.world.logical)
        world_schema = tag(repr((world, game.world.records, layouts)))
        yield Field(f"{key}:state:{world_schema}", "hr_progress", world_size)
        if "motion" in plan.packages:
            # Separate tag so older records keep their stack and terrain.
            yield Field(f"{key}:faces:{world_schema}", "hr_return_faces", world["stack"])


def placement_key(game, spawn):
    return list(game.actors.types)[spawn.kind], spawn.x, spawn.y, spawn.persistent


def records(saves, plan):
    result = list(fields(saves, plan))
    if not result:
        raise ValueError("Save needs a game field, plugin value, world, or g.save.blob.")
    number(len(result), 1, 254, "number of saved fields")
    tags = {}
    for field in result:
        fingerprint = tag(field.key)
        if fingerprint in tags:
            raise ValueError(f"Save names overlap: {tags[fingerprint]} and {field.key}. Rename one.")
        tags[fingerprint] = field.key
    return result
