"""Resolve author-friendly assertions against actual room slots, never shadow state."""

import re

from ..actors.prefabs import AI
from ..actors.slots import actor_slot, room_id
from ..compiler.contract import ident
from .proofs import MAX_STEP_FIELDS, MAX_STEPS, Proofs

SELECTOR = re.compile(r"[A-Za-z_]\w*(?:\[\d+\]|\.[a-zA-Z_]\w*)*(?::[iu](?:8|16))?", re.ASCII)


def dialogue_id(game, label):
    names = list(game.ui.messages)
    if isinstance(label, str):
        if label not in names:
            raise ValueError(f"Unknown dialogue {label!r}. Choose from {names}")
        return names.index(label) + 1
    return label


def choice_id(game, message, label):
    messages = list(game.ui.messages.values())
    if type(message) is not int or not 1 <= message <= len(messages):
        raise ValueError("Check a named choice together with its dialogue, e.g. dialogue='shop', choice='Buy'")
    options = list(messages[message - 1].choices)
    if label not in options:
        raise ValueError(f"Unknown choice {label!r}. Use an original label from {options}")
    return options.index(label), len(options)


def resolve(game, values, where, *, room=None, optional=False, limit=8):
    """Check the number and type of ROM reads after expanding the author's shorthands."""
    try:
        fields = _expand(game, values, room)
    except ValueError as exc:
        raise ValueError(f"{where}: {exc}") from None
    if not fields and not optional:
        raise ValueError(f"{where}: add an expectation such as overflow=0, even for a screenshot.")
    if len(fields) > limit:
        raise ValueError(
            f"{where}: {len(fields)} globals after expansion, maximum {limit}. "
            "Each actor property counts separately. Check fewer fields or replay in a second check."
        )
    for key, value in fields.items():
        if (
            not isinstance(key, str)
            or len(key) > 80
            or not SELECTOR.fullmatch(key)
            or type(value) is not int
            or not -32768 <= value <= 65535
        ):
            raise ValueError(f"{where}: expect a compiled field and a 16-bit integer, got {key}={value!r}")
    return fields


def asserted_room(game, values, fallback=None):
    """A numeric field or named state called room is an ordinary user variable."""
    value = values.get("room")
    if value is None or isinstance(value, int) or (isinstance(value, str) and "room" in game.state_sets):
        return fallback
    return value


def _expand(game, values, room):
    if not isinstance(values, dict):
        raise ValueError("Give a mapping of fields to expected values")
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
        if key in game.state_sets and isinstance(value, str):
            field(key, game.state_sets[key].value(value))
        elif key == "dialogue" and isinstance(value, str):
            field("dialogue", dialogue_id(game, value))
        elif key == "choice" and isinstance(value, str):
            index, count = choice_id(game, dialogue_id(game, values.get("dialogue")), value)
            field("choice", index)
            # Choice zero is also the default on earlier pages without options.
            if values.get("hr_options", count) != count:
                raise ValueError(f"Expected {count} options in that dialogue")
            if "hr_options" not in values:
                field("hr_options", count)
        elif key == "inventory" and isinstance(value, dict):
            for item, n in value.items():
                if item not in game.inventory.items:
                    raise ValueError(f"{item} is not an inventory item. Check plain counters by name.")
                field(item, n)
        elif key == "room" and not isinstance(value, int):
            field("stage", room_id(game, value))
        elif key == "zone" and isinstance(value, str):
            if value not in game.zones.items:
                raise ValueError(f"Unknown zone {value}")
            field("hr_zone", list(game.zones.items).index(value) + 1)
        elif key == "focus" and isinstance(value, str):
            if value not in game.hotspots.items:
                raise ValueError(f"Unknown hotspot {value}")
            field("pointer_focus", list(game.hotspots.items).index(value) + 1)
        elif key == "hero" and isinstance(value, dict):
            if not game.actors.player:
                raise ValueError("hero assertions need a player")
            actor(0, value)
        elif key == "motion" and isinstance(value, dict):
            if not game.actors.player or not value:
                raise ValueError("Motion assertions need a player and at least one controller reading")
            for prop, expected in value.items():
                field(f"hr_controls.{ident(prop)}", expected)
        elif key == "tasks" and isinstance(value, dict):
            names = list(game.tasks.items)
            statuses = ("idle", "running", "paused", "done", "stopped", "failed")
            for name, attrs in value.items():
                if name not in game.tasks.items:
                    raise ValueError(f"Unknown task {name}")
                if isinstance(attrs, str):
                    attrs = {"state": attrs}
                if not isinstance(attrs, dict) or not attrs:
                    raise ValueError(f"Give a state or fields for task {name}")
                for prop, expected in attrs.items():
                    if prop == "state" and isinstance(expected, str):
                        if expected not in statuses:
                            raise ValueError(f"{name}: use a task state from {statuses}")
                        expected = statuses.index(expected)
                    if prop in ("state", "step", "frame"):
                        field(f"hr_tasks[{names.index(name)}].{prop}", expected)
                    elif prop == "line" and name in game.vm_scripts:
                        lines = game.vm_scripts[name].lines
                        if type(expected) is not int or expected not in lines:
                            raise ValueError(f"{name}: no GBVM instruction at line {expected}")
                        field(f"task_{name}.pc", lines.index(expected))
                    elif prop in game.tasks.items[name].local:
                        field(f"task_{name}.{prop}", expected)
                    else:
                        raise ValueError(f"{name}: unknown task field {prop}")
        elif key == "actors" and isinstance(value, dict):
            target = asserted_room(game, values, room)
            for name, attrs in value.items():
                actor(actor_slot(game, name, target), attrs)
        else:
            field(key, value)
    if room is not None:
        stage = room_id(game, room)
        if fields.get("stage", stage) != stage:
            raise ValueError("Use the same room for observations and assertions")
        fields["stage"] = stage
    return fields


class Scenario(Proofs):
    """A route whose actor and room names are translated after placement."""

    def __init__(self, name, inputs, screen, sync):
        if type(sync) is not bool:
            raise ValueError(f"{name}: use sync=True to count game ticks from the first draw")
        if type(screen) is int:
            screen = [screen]
        if type(screen) is not bool:
            if not isinstance(screen, (list, tuple)) or not 1 <= len(screen) <= 2:
                raise ValueError(f"{name}: use screen=True for the final step or one or two step indices")
            if any(type(i) is not int or i < 0 for i in screen) or len(set(screen)) != len(screen):
                raise ValueError(f"{name}: use distinct screen indices starting at zero")
            screen = list(screen)
        self.sync = sync
        self.name = name
        self.screen = screen
        self.steps = []
        self.proofs = {}
        self.transitions = set()
        self.pending = inputs

    def expect(self, **values):
        if self.pending is None or not values:
            raise ValueError(f"{self.name}: follow each input with one expectation, e.g. .then('a:4', score=1)")
        if len(self.steps) >= MAX_STEPS:
            raise ValueError(f"{self.name}: use up to {MAX_STEPS} steps. Combine holds into one input string.")
        self.steps.append((self.pending, values))
        self.pending = None
        return self

    def until(self, **values):
        """End this input on the first video frame where all the requested fields become true."""
        if self.sync:
            raise ValueError(f"{self.name}: use .until on a video-frame route without sync=True")
        self.expect(**values)
        self.transitions.add(len(self.steps) - 1)
        return self

    def then(self, inputs, **values):
        if self.pending is not None:
            raise ValueError(f"{self.name}: add .expect before .then")
        self.pending = inputs
        return self.expect(**values) if values else self

    def compile(self, game):
        if self.pending is not None or not self.steps:
            raise ValueError(f"{self.name}: finish the route with .expect")
        if isinstance(self.screen, list) and max(self.screen) >= len(self.steps):
            raise ValueError(f"{self.name}: choose screen indices from 0 to {len(self.steps) - 1}")
        steps = [
            dict(inputs=inputs, expect=resolve(game, values, f"{self.name} step {i}", limit=MAX_STEP_FIELDS))
            for i, (inputs, values) in enumerate(self.steps, 1)
        ]
        self.apply_proofs(steps)
        for index in sorted(self.transitions):
            step = steps[index]
            if len(step["expect"]) > 4:
                raise ValueError(f"{self.name} step {index + 1}: use up to four resolved fields with .until")
            step["until"] = True
        if self.sync:
            return dict(probe="sync", steps=steps, **({"screen": self.screen} if self.screen else {}))
        return dict(steps=steps, screen=self.screen)
