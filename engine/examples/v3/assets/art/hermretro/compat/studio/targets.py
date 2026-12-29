"""Bind Studio actor IDs to V3 placements, independent of creation and script order."""

from dataclasses import dataclass, field, replace

from .catalog import items, string, symbol
from .reveal import Reveal
from .sprites import direction

DIRECTIONS = ("down", "right", "up", "left")


def task_name(path):
    return symbol("task", path, "task")


@dataclass
class Target:
    name: str
    ref: str
    left: int
    top: int
    face: str
    update: str | None = None
    player: bool = False
    row: dict = field(default_factory=dict)

    def offset(self, axis):
        base = self.left if axis == "x" else self.top
        return f"({base}+HR_BOX_{axis.upper()}(&{self.ref}))"

    def axis(self, axis, units):
        offset = self.offset(axis)
        position = f"({self.ref}.{axis} - ({offset}))"
        if units == "pixels":
            return position
        if units != "tiles":
            raise ValueError("Choose tiles or pixels for actor coordinates")
        return f"({position} >> 3)"

    def facing(self):
        if self.player:
            return "(facing==J_RIGHT ? 1 : facing==J_UP ? 2 : facing==J_LEFT ? 3 : 0)"
        return self.ref + ".state"

    def read(self, attribute):
        if attribute == "direction":
            return self.facing()
        if attribute in ("xpos", "ypos"):
            return self.axis(attribute[0], "tiles")
        if attribute in ("pxpos", "pypos"):
            return self.axis(attribute[1], "pixels")
        if attribute == "frame":
            return f"({self.ref}.frame ? {self.ref}.frame-1 : 0)"
        raise ValueError(f"Unsupported actor property {attribute!r}")


@dataclass(frozen=True)
class Site:
    scene: str
    path: str
    targets: dict
    owner: str = "player"
    bindings: dict = field(default_factory=dict)
    actors: dict = field(default_factory=dict)
    stack: tuple = ()
    depth: int = 0
    trigger: str | None = None
    reveal: Reveal | None = None
    scope: str = ""
    callers: tuple = ()

    @property
    def entity_id(self):
        # A trigger owns its variables, but $self$ still denotes the player.
        return self.trigger or (self.scene if self.owner == "player" else self.owner)

    def child(self, key):
        return replace(self, path=self.path + key, depth=self.depth + 1)

    def enter(self, path, identifier):
        # Positions identify a jump inside this compilation. Saved games
        # must follow event IDs even if the source list is rearranged.
        child = self.child(" -> " + path + ".script")
        event = identifier if isinstance(identifier, str) else None
        return replace(child, scope=child.path, callers=self.callers + ((self.entity_id, event),))

    def actor(self, uid):
        if type(uid) is int:
            uid = str(uid)
        key = string(uid, "actor id")
        if key == "$self$":
            key = self.owner
        if key in self.actors:
            return self.actors[key]
        if key not in self.targets:
            raise ValueError(f"Actor {key!r} is not in this scene")
        return self.targets[key]

    def actor_arguments(self, params, args):
        if not isinstance(params, dict) or len(params) > 16:
            raise ValueError("Use up to 16 actor parameters in a custom script")
        result = {}
        for row in items(list(params.values()), "actor parameters"):
            raw = row.get("id")
            index = string(str(raw) if type(raw) is int else raw, "actor parameter id")
            if index in result or index in ("player", "$self$"):
                raise ValueError(f"Invalid or duplicate actor parameter {index}")
            result[index] = self.actor(args.get(f"$actor[{index}]$"))
        return result


def placements(game, catalog, uid, player, children):
    room = catalog.name("scene", uid)
    targets = {}
    if player:
        sheet, body, _ = player
        targets["player"] = Target(
            "player", "hero", body.left, body.top, "down", player=True, row={"spriteSheetId": sheet}
        )
    for kind, path, row in children:
        if kind != "actor":
            continue
        try:
            key = row["id"]
            if key in ("player", "$self$"):
                raise ValueError(f"Reserved actor ID {key}")
            name = catalog.name("actor", key)
            face = direction(row.get("direction", "down"))
            sheet = catalog.get("sprite", row["spriteSheetId"]) if row.get("spriteSheetId") else {}
            left, top = sheet.get("boundsX", 0), sheet.get("boundsY", 0)
            if type(left) is not int or type(top) is not int:
                raise ValueError("Use integer offsets for actor bounds")
            ref = game.actor_ref(name, room=room)
            update = task_name(path + ".updateScript") if row.get("updateScript") else None
            targets[key] = Target(name, ref, left, top, face, update, row=row)
        except ValueError as exc:
            catalog.diag.block(path, exc)
    return targets
