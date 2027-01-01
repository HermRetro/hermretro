"""Expand prefabs and point markers to per-room spawn lists and animation clips."""

from dataclasses import dataclass, field

from ..compiler.contract import ident, number
from ..timeline.controls import code
from .clips import MOTIONS, clip
from .reactions import Reaction
from .rules import add_rule

RETUNABLE = frozenset(
    ["sprite", "behavior", "width", "height", "health", "damage", "speed", "distance", "delay", "direction"]
)
ROLES = ("actor", "player", "enemy", "pickup", "door", "checkpoint", "platform", "crate", "trigger", "npc")
AI = (
    "still",
    "patrol",
    "vertical",
    "chase",
    "flee",
    "follow",
    "orbit",
    "wander",
    "guard",
    "ambush",
    "turret",
    "path",
    "formation",
    "investigate",
    "boss",
    "seek",
)
CONTROLS = ("none", "topdown", "platformer", "grid", "swim", "fly", "vehicle", "climb", "gravity", "pointer", "shooter")
ALIASES = {"adventure": "topdown", "racing": "vehicle", "flying": "fly", "swimming": "swim"}
# Characters are palette indices. Zero is transparent.
SHAPES = {
    "actor": "..333... .32223.. 3222223. 3222223. 3222223. .32223.. ..333... ........",
    "player": "..3333.. .322223. .323113. .322223. ..1111.. .122221. ..2112.. .33..33.",
    "enemy": ".2....2. ..2112.. .211112. 11311311 11211211 .211112. ..2112.. .2....2.",
    "pickup": "...3.... ..333... .33223.. 3322223. .32223.. ..323... ...3.... ........",
    "door": "..3333.. .322223. 32111123 32111123 32111323 32111123 32111123 32111123",
    "checkpoint": "3333333. 322222.. 3222222. 3....... 3....... 3....... 3....... 333.....",
    "crate": "33333333 32222223 32122123 32211223 32211223 32122123 32222223 33333333",
    "platform": "33333333 22222222 11111111 ........ ........ ........ ........ ........",
}


def index(options, value, label):
    if value not in options:
        raise ValueError(f"Unknown {label} {value}. Choose from {', '.join(options)}")
    return options.index(value)


def defines(prefix, values):
    return "\n".join(f"#define {prefix}_{name.upper()} {i}" for i, name in enumerate(values))


@dataclass
class Actor:
    game: object
    name: str
    values: dict
    tuning: dict = field(default_factory=dict)
    abilities: dict = field(default_factory=dict)
    clips: dict = field(default_factory=dict)
    variants: dict = field(default_factory=dict)
    reactions: list = field(default_factory=list)
    defeat_actions: list = field(default_factory=list)
    rules: dict = field(default_factory=dict)
    collision_action: str = ""
    hit_recovery: tuple | None = None

    boxes: tuple = ()
    inset: int | None = None
    layers: list = field(default_factory=list)
    appearances: list = field(default_factory=list)
    draw_offset: tuple = (0, 0)
    room_offsets: dict = field(default_factory=dict)
    origin_rules: list = field(default_factory=list)

    def origin(self, x, y, *, room=None, when=None):
        """Offset artwork and attachments. The last matching rule wins over room and actor defaults."""
        offset = number(x, -128, 127, "artwork x"), number(y, -128, 127, "artwork y")
        stage = None if room is None else ident(getattr(room, "name", room))
        if when is not None:
            if not isinstance(when, str) or not when.strip():
                raise ValueError(f"{self.name}: give a condition for the artwork origin")
            self.origin_rules.append((stage, when.strip(), offset))
        elif stage is None:
            self.draw_offset = offset
        else:
            self.room_offsets[stage] = offset
        return self

    def pose(self, sprite, *, when):
        """Override only the visible pose. Keep the clip and contacts running."""
        if not isinstance(when, str) or not when.strip():
            raise ValueError(f"{self.name}: give a condition for the pose")
        self.appearances.append((sprite, when))
        return self

    def fit_hitbox(self, *, inset=0):
        """Fit one stable contact box to the shared ink bounds of this actor's poses."""
        if self.boxes:
            raise ValueError(f"{self.name}: choose hitboxes or fit_hitbox")
        self.inset = number(inset, 0, 31, "contact inset")
        self.game.use("contact")
        return self

    def hitboxes(self, *boxes):
        if self.inset is not None:
            raise ValueError(f"{self.name}: choose hitboxes or fit_hitbox")
        number(len(boxes), 1, 8, "hitboxes per actor")
        self.boxes = boxes
        self.game.use("contact")
        return self

    def movement(self, **values):
        self.tuning.update(values)
        return self

    def ability(self, name, **values):
        if "." in name:
            self.game.use(name, **values)
        else:
            self.abilities[name] = values
        return self

    def attack(self, style="melee", **options):
        self.game.combat.equip(self, style, **options)
        return self

    def resist(self, **defenses):
        self.game.combat.resist(self, defenses)
        return self

    def drop(self, field, amount=1):
        self.game.combat.reward(self, field, amount)
        return self

    def on(self, when, action, *, phase="events"):
        """Run a rule for each awake instance of this prefab, available as other."""
        add_rule(self, when, action, phase)
        return self

    def collisions(self, *, world=True, actors=True):
        """Evaluate both switches before any actor moves, independently of visibility."""

        def flag(value):
            if isinstance(value, bool):
                return str(int(value))
            if isinstance(value, str) and value.strip():
                return f"!!({value})"
            raise ValueError(f"{self.name}: collision switches need a boolean or C condition")

        self.collision_action = f"hr_collisions(other,{flag(world)},{flag(actors)});"
        return self

    def on_defeat(self, *actions):
        """After drops, run once at the defeated enemy. The instance is available as other."""
        if self.values.get("role") != "enemy":
            raise ValueError(f"{self.name}: on_defeat needs an enemy")
        if not actions or any(not isinstance(a, str) or not a.strip() for a in actions):
            raise ValueError(f"{self.name}: add an effect or action to on_defeat")
        self.game.use("combat")
        self.defeat_actions.extend(a.rstrip().rstrip(";") + ";" for a in actions)
        return self

    def recovery(self, frames=36, *, knockback=None):
        """Count the impact update in immunity. Recoil starts on the following update."""
        frames = number(frames, 0, 255, "damage recovery")
        limit = max(0, frames - 1)
        recoil = min(6, limit) if knockback is None else number(knockback, 0, limit, "knockback")
        self.hit_recovery = (frames, frames - recoil if recoil else 0)
        self.game.use("contact")
        return self

    def react(
        self, behavior, *, health=None, near=None, seen=None, alerted=None, when=None,
        after=1, linger=0, enter=None, leave=None,
    ):
        """Choose the first ready rule. Count consecutive matches and linger in awake updates."""
        index(AI, behavior, "reaction")
        number(after, 1, 255, f"{self.name} reaction after")
        number(linger, 0, 255, f"{self.name} reaction linger")
        if enter is not None:
            enter = code(enter, f"{self.name} reaction enter")
        if leave is not None:
            leave = code(leave, f"{self.name} reaction leave")
        self.reactions.append(Reaction(behavior, health, near, seen, alerted, when, after, linger, enter, leave))
        self.game.use("encounters")
        return self

    def configure(self, **defaults):
        """Retune all current and future placements except their explicit overrides."""
        if unknown := defaults.keys() - RETUNABLE:
            raise ValueError(f"Choose placement, controller and role when spawning. Cannot retune {sorted(unknown)}")
        if "behavior" in defaults:
            index(AI, defaults["behavior"], "behavior")
            if defaults["behavior"] != "still":
                self.game.use("encounters")
        self.values.update(defaults)
        return self

    def path(self, points):
        self.values["path"] = list(points)
        return self.configure(behavior="path")

    def layer(self, sprite, *, offset=(0, 0), socket=None, when="1"):
        self.layers.append((ident(sprite), offset, socket, when))
        return self

    def animation(
        self, name, frames, *, speed=6, loop=True, events=None, then=None, boxes=None, sockets=None, when=None
    ):
        variants = frames if isinstance(frames, dict) else {None: frames}
        if not variants:
            raise ValueError(f"{name} needs at least one direction")
        base = name
        if when is not None:
            if name not in MOTIONS or not isinstance(when, str) or not when.strip():
                raise ValueError(f"{self.name}: conditional animation needs a player motion and a nonempty when")
            name = f"v{len(self.variants.get(base, []))}_{name}"
        additions = {}
        for direction, poses in variants.items():
            if direction is not None:
                index(("up", "down", "left", "right"), direction, "direction")
            label = ident(name if not direction else name + "_" + direction)
            if label in self.clips:
                raise ValueError(f"{self.name} already defines {label}")
            additions[label] = clip(poses, speed, loop, events, then, boxes, sockets)
        self.clips.update(additions)
        if when is not None:
            self.variants.setdefault(base, []).append((when, name))
        if boxes:
            self.game.use("contact")
        return self
