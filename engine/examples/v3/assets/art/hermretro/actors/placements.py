"""Resolve prefab instances and validate placements before producing C."""

from collections import ChainMap

from ..compiler.contract import ident, number
from .playback import Playback
from .prefabs import SHAPES, Actor
from .records import collision_size, record
from .spawn import compile_actors
from .waves import Waves

OPTIONS = {
    "role",
    "at",
    "x",
    "y",
    "dx",
    "dy",
    "sprite",
    "width",
    "height",
    "controller",
    "behavior",
    "health",
    "damage",
    "speed",
    "distance",
    "delay",
    "direction",
    "persistent",
    "pinned",
    "always_awake",
    "surface",
    "path",
}


def _spawn_hint(name, room):
    target = getattr(room, "name", room)
    where = f", room={target!r}" if isinstance(target, str) else ""
    return f"Use g.spawn({name!r}{where}, at=(x,y)) with pixel coordinates."


class Actors:
    def __init__(self, game):
        self.game = game
        self.types = {}
        self.spawns = []
        self.waves = Waves(self)
        self.player = None
        self.initial_abilities = 0
        self.extra = 0
        self.capacity = 0
        self.records = []
        self.references = {}
        self.playback = Playback()
        self.resize = False
        self.track_maps = {}
        self.on_contact = {}
        self.interactions = {}
        self.pickups = {}
        self.doors = []
        self.blocking_doors = False

    def prefab(self, name, **options):
        if ident(name) in self.types:
            hint = _spawn_hint(name, options.get("room"))
            raise ValueError(f"{name} already exists. {hint}")
        if "controller" in options:
            options.setdefault("role", "player")
        actor = Actor(self.game, name, options)
        self.types[name] = actor
        return actor

    def spawn(self, actor, *, room=None, **values):
        if isinstance(actor, str):
            if actor not in self.types:
                raise ValueError(f"Define a prefab named {actor} before spawning it")
            actor = self.types[actor]
        if not isinstance(actor, Actor) or self.types.get(actor.name) is not actor:
            raise ValueError("Use a prefab from this game")
        options = {**actor.values, **values}
        default_room = options.pop("room", None)
        if room is None:
            room = default_room
        if hasattr(room, "name"):
            room = room.name
        at = options.get("at")
        if isinstance(at, str):
            if len(at) != 1:
                raise ValueError(f"{actor.name}: use a single marker or a pair of pixel coordinates")
            self.game.world.markers.add(at)
        elif "at" in options and (not isinstance(at, (list, tuple)) or len(at) != 2):
            raise ValueError(f"{actor.name}: use at=(x,y) in pixels, or a marker like at='P'")
        self.game.use("actors")
        role = options.get("role", "actor")
        if role == "player":
            if self.player and self.player is not actor:
                hint = _spawn_hint(self.player.name, room)
                raise ValueError(f"Use one player prefab with different spawns or room controllers. {hint}")
            self.player = actor
            self.game.use("motion").use("contact").use("camera")
            if options.get("controller") in ("pointer", "shooter"):
                self.game.use(options["controller"])
        if options.get("behavior", "still") != "still":
            self.game.use("encounters")
        if role not in ("actor", "player"):
            self.game.use("contact")
        if unknown := options.keys() - OPTIONS:
            raise ValueError(f"{actor.name}: unknown options {sorted(unknown)}. Choose from {sorted(OPTIONS)}")
        # Keep only explicit overrides above the shared prefab. Later tuning
        # remains visible to every placement that inherits that setting.
        self.spawns.append((actor, room, ChainMap(values, actor.values)))
        return actor

    def _positions(self, room, target, data):
        if target is not None and target != room.name:
            return ()
        at = data.get("at", (data.get("x", 0), data.get("y", 0)))
        if isinstance(at, str):
            return room.positions(at)
        if target is None and room is not self.game.world.rooms[0]:
            return ()
        return (at,)

    def player_body(self, room):
        """Read placed dimensions without registering a default sprite during planning."""
        for actor, target, data in self.spawns:
            if actor is not self.player or data.get("role") != "player":
                continue
            if next(iter(self._positions(room, target, data)), None) is not None:
                pose = data.get("sprite") or "default_player"
                return collision_size(self.game.art, data, pose)
        return 8, 8

    def _pose(self, data, role):
        art = self.game.art
        sprite = data.get("sprite")
        if not sprite:
            sprite = "default_" + role
            if sprite not in art.poses:
                colors = "161636 3f2156 e55257 ffce6b" if role == "enemy" else "141934 425284 60d6bc fff8bc"
                if role == "pickup":
                    colors = "0c122c e57b4b ffa22c fff09c"
                art.sprite(sprite, SHAPES.get(role, SHAPES["actor"]), colors)
        if sprite not in art.poses:
            raise ValueError(f"Define sprite {sprite!r} before building")
        return sprite

    def prepare(self):
        game = self.game
        if self.spawns and not game.world.rooms:
            game.room("start")
        seen = set()
        self.records = []
        for name, target, dest, required in self.doors:
            if unknown := required.keys() - game.fields.keys():
                raise ValueError(f"Door {name} requires unknown fields {sorted(unknown)}")
            if target not in (None, "return"):
                other = next((r for r in game.world.rooms if r.name == target), None)
                if not other:
                    raise ValueError(f"Door {name} leads to missing room {target}")
                x, y = dest
                if x >= 8 * len(other.rows[0]) or y >= 8 * len(other.rows):
                    raise ValueError(f"Door {name} destination outside {target}")
        for room in game.world.rooms:
            instances = []
            for item, (actor, target, data) in enumerate(self.spawns):
                for point in self._positions(room, target, data):
                    if len(instances) >= 96:
                        raise ValueError(
                            f"{room.name}: over 96 actors at once. Split the room or use terrain for repeated {actor.name}."
                        )
                    seen.add(item)
                    role = data.get("role", "actor")
                    if role == "player" and any(spawn.player for spawn in instances):
                        raise ValueError(f"{room.name}: choose one player start")
                    entry = record(actor, room, data, point, self._pose(data, role))
                    instances.append(entry._replace(wave=self.waves.slots.get(item, 0)))
            instances.sort(key=lambda spawn: not spawn.player)
            if self.player and (not instances or not instances[0].player):
                hint = _spawn_hint(self.player.name, room)
                raise ValueError(f"{room.name} needs a player start. {hint}")
            self.records.append(instances)
        for i, (actor, target, data) in enumerate(self.spawns):
            if i not in seen:
                raise ValueError(f"{actor.name}: no spawn for {data.get('at')} in {target or 'the map'}")
        self.capacity = max(1, max(map(len, self.records), default=0) + self.extra)
        number(self.capacity, 1, 96, "active actor capacity")
        number(len(self.types), 0, 255, "prefabs")

    def compile(self, out, plan):
        compile_actors(self, out, plan)
