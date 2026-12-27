"""Resolve author-friendly assertions against actual room slots, never shadow state."""

from ..actors.prefabs import AI
from ..compiler.contract import ident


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
        raise ValueError(f"Choose room= for assertions about {label}")
    stage = 0 if room is None else room_id(game, room)
    if stage >= len(game.actors.records):
        raise ValueError(f"Place {label} before checking it")
    matches = [i for i, spawn in enumerate(game.actors.records[stage]) if kinds[spawn.kind] == label]
    if len(matches) != 1:
        raise ValueError(
            f"{label}: found {len(matches)} placements in room {stage}. Use an explicit actors[i] selector"
        )
    return matches[0]


def resolve(game, values):
    fields = {}

    def field(name, value):
        if name in fields:
            raise ValueError(f"Give a single expectation for {name}")
        fields[name] = int(value) if isinstance(value, bool) else value

    def actor(index, attributes):
        if not isinstance(attributes, dict) or not attributes:
            raise ValueError("Name at least one actor field")
        for key, value in attributes.items():
            if key == "behavior":
                if value not in AI:
                    raise ValueError(f"Choose an actor behavior from {', '.join(AI)}")
                key, value = "ai", AI.index(value)
            key = "enabled" if key == "alive" else ident(key)
            field(f"actors[{index}].{key}", value)

    for key, value in values.items():
        if key == "inventory" and isinstance(value, dict):
            for item, n in value.items():
                if item not in game.inventory.items:
                    raise ValueError(f"{item} is not an inventory item. Check plain counters by name.")
                field(item, n)
        elif key == "room" and not isinstance(value, int):
            field("stage", room_id(game, value))
        elif key == "hero" and isinstance(value, dict):
            if not game.actors.player:
                raise ValueError("hero assertions need a player")
            actor(0, value)
        elif key == "actors" and isinstance(value, dict):
            for name, attrs in value.items():
                actor(actor_slot(game, name, values.get("room")), attrs)
        else:
            field(key, value)
    return fields


class Scenario:
    """A route whose actor and room names are translated after placement."""

    def __init__(self, name, inputs, screen):
        self.name = name
        self.screen = bool(screen)
        self.steps = []
        self.pending = inputs

    def expect(self, **values):
        if self.pending is None or len(self.steps) >= 8 or not values:
            raise ValueError(f"{self.name}: follow each input with one expectation, up to eight steps")
        self.steps.append((self.pending, values))
        self.pending = None
        return self

    def then(self, inputs, **values):
        if self.pending is not None:
            raise ValueError(f"{self.name}: add .expect before .then")
        self.pending = inputs
        return self.expect(**values) if values else self

    def compile(self, game, recipe, expected):
        if self.pending is not None or not self.steps:
            raise ValueError(f"{self.name}: finish the route with .expect")
        return dict(
            steps=[
                dict(inputs=recipe(i), expect=expected(resolve(game, fields))) for i, fields in self.steps
            ],
            screen=self.screen,
        )
