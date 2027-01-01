"""Scripted shots share a bounded pool. Equipped slots select definitions for future launches."""

from dataclasses import dataclass
from math import isfinite

from ..compiler.contract import ident, number
from ..timeline.controls import code
from .clips import FrameMask
from .combat import ORB
from .receivers import Receivers

DIRECTIONS = ("up", "right", "down", "left")


def vector(values, label, *limits):
    if not isinstance(values, (tuple, list)) or len(values) != len(limits):
        raise ValueError(f"Expected {len(limits)} numbers for {label}")
    return tuple(number(n, low, high, label) for n, (low, high) in zip(values, limits, strict=True))


def track(poses):
    if isinstance(poses, str):
        return (ident(poses),)
    if not isinstance(poses, (tuple, list)) or not 1 <= len(poses) <= 64:
        raise ValueError("Use one projectile sprite or up to 64 poses per direction")
    return tuple(map(ident, poses))


def tracks(sprite):
    if isinstance(sprite, dict):
        if set(sprite) != set(DIRECTIONS):
            raise ValueError("Supply projectile poses for up, right, down and left")
        return tuple(track(sprite[key]) for key in DIRECTIONS)
    return (track(sprite),) * 4


@dataclass(frozen=True)
class Projectile:
    tracks: tuple
    speed: int
    life: int
    group: int
    mask: int
    pierce: int
    advance: int
    period: int | FrameMask
    loop: bool
    box: tuple
    origin: tuple

    def encode(self, offsets):
        synced = isinstance(self.period, FrameMask)
        flags = ["SHOT_LOOP"] if self.loop else []
        if synced:
            flags.append("SHOT_SYNC")
        values = (
            self.speed,
            self.life,
            self.group,
            self.mask,
            self.pierce,
            self.advance,
            self.period.value if synced else self.period,
            "|".join(flags) or "0",
            *self.box,
            *self.origin,
        )
        runs = ",".join(f"{{{offsets[row]},{len(row)}}}" for row in self.tracks)
        return "{" + ",".join(map(str, values)) + ",{" + runs + "}}"


class Projectiles:
    def __init__(self, game):
        self.game = game
        self.types = {}
        self.references = set()
        self.receivers = Receivers(game)
        self.slots = 0
        self.defaults = {}
        self.needs_player = False

    @property
    def synchronized(self):
        return any(isinstance(spec.period, FrameMask) for spec in self.types.values())

    def define(
        self,
        name,
        sprite=None,
        *,
        speed=2,
        life=60,
        group=3,
        mask=(1,),
        pierce=False,
        advance=0,
        period=8,
        loop=True,
        box=(0, 0, 8, 8),
        origin=(0, 0),
    ):
        """Speed is pixels per update. Pierce once per crossing with True or on every check with "repeat"."""
        if ident(name) in self.types:
            raise ValueError(f"Duplicate projectile {name}")
        number(len(self.types), 0, 126, "previous projectile definitions")
        if sprite is None:
            sprite = "default_orb"
            if sprite not in self.game.art.poses:
                self.game.sprite(sprite, ORB)
        if (
            type(speed) not in (int, float)
            or not 0 <= speed < 16
            or not isfinite(speed)
            or int(speed * 16) != speed * 16
        ):
            raise ValueError("Use projectile speed in sixteenths from 0 through 15.9375")
        if type(pierce) is not bool and pierce != "repeat":
            raise ValueError('Choose pierce=False, True or "repeat"')
        if type(loop) is not bool:
            raise ValueError("Choose True or False for projectile loop")
        if not isinstance(mask, (list, tuple)):
            raise ValueError("Use a list of target groups, 0 for the player")
        bits = 0
        for hit in mask:
            bits |= 1 << number(hit, 0, 7, "target group")
        offset = (-255, 255)
        size = (1, 128)
        rows = tracks(sprite)
        if isinstance(period, FrameMask):
            number(period.value, 0, 255, "frame mask")
            if all(len(track) == 1 for track in rows):
                period = 0
        else:
            number(period, 0, 255, "frame period")
        self.types[name] = Projectile(
            rows,
            int(speed * 16),
            number(life, 0, 255, "projectile life"),
            number(group, 1, 7, "projectile group"),
            bits,
            2 if pierce == "repeat" else int(pierce),
            number(advance, 0, 256, "initial distance"),
            period,
            loop,
            vector(box, "projectile box", offset, offset, size, size),
            vector(origin, "projectile origin", offset, offset),
        )
        self.game.use("projectiles")
        return name

    def target(self, actor, group, *, hits=None, touch=None, room=None):
        """Assign a target group. Hit actions are keyed by incoming projectile group."""
        self.receivers.add(actor, group, hits, touch, room)
        return self.game

    def _type(self, name):
        self.references.add(ident(name))
        return "PROJECTILE_" + name

    def _slot(self, slot):
        self.slots = max(self.slots, number(slot, 0, 31, "projectile slot") + 1)
        return f"hr_launchers[{slot}]"

    def load(self, slot, name):
        """C action that equips a numbered slot. Existing flights keep their type."""
        self.game.use("projectiles")
        return f"{self._slot(slot)}={self._type(name)}"

    def prime(self, room, slot, name):
        self.defaults[room, slot] = self.load(slot, name)

    def launch(self, name, x, y, angle):
        key = self._slot(name) if type(name) is int else self._type(name)
        self.game.use("projectiles")
        return f"hr_launch({key},{x},{y},(uint8_t)({angle}))"

    def fire(self, name, *, source=None, aim="facing", target=None, offset=(0, 0), room=None):
        """C success expression. Aim clockwise from up in 1/256 turns, or at another actor."""
        dx, dy = vector(offset, "launch offset", (-1024, 1024), (-1024, 1024))
        if source is None:
            self.needs_player = True
            ref = "hero"
        else:
            ref = self.game.actor_ref(source, room=room)
        x, y = center(ref)
        if target is not None:
            if aim != "facing":
                raise ValueError("Choose aim or target for a launch")
            self.game.use("numbers")
            tx, ty = center(self.game.actor_ref(target, room=room))
            angle = f"hr_aim({ty}-{y},{tx}-{x})"
        elif aim == "facing":
            angle = f"hr_shot_face(&{ref})"
        elif aim in DIRECTIONS:
            angle = str(DIRECTIONS.index(aim) * 64)
        elif isinstance(aim, str):
            angle = ident(code(aim, "aim"))
            if angle not in self.game.fields:
                raise ValueError("Aim with a direction, angle, or declared game field")
        else:
            angle = str(number(aim, 0, 255, "launch angle"))
        return self.launch(name, f"{x}+({dx - 4})", f"{y}+({dy - 4})", angle)

    def compile(self, out, plan):
        if "projectiles" not in plan.packages:
            return
        if self.needs_player and not self.game.actors.player:
            raise ValueError("Use g.player() or select a projectile source")
        if not self.game.actors.spawns:
            raise ValueError("Place actors before using projectiles")
        unknown = self.references - self.types.keys()
        if unknown:
            raise ValueError(f"Unknown projectiles {sorted(unknown)}")
        if not self.types and (self.slots or not self.receivers.rows):
            raise ValueError("Use g.shots.define before firing")
        self.receivers.compile(out, plan, self.defaults)
        if not self.types:
            return
        settings = plan.packages["projectiles"].values
        slots = settings["slots"]
        spread = 1 << settings["spread"]
        # Only one-hit-per-crossing shots remember which actors were
        # inside on their last collision check. Any slot can hold one.
        crossings = any(p.pierce == 1 and p.mask for p in self.types.values())
        contact_bytes = (self.game.actors.capacity + 7) // 8 if crossings else 0
        storage = slots * (15 + (2 if spread > 1 else 0) + contact_bytes)
        poses = []
        offsets = {}
        pieces = 0
        for i, (name, spec) in enumerate(self.types.items(), 1):
            out.header += f"\n#define PROJECTILE_{name} {i}\n"
            for row in spec.tracks:
                if row in offsets:
                    continue
                offsets[row] = len(poses)
                for pose in row:
                    if pose not in self.game.art.poses:
                        raise ValueError(f"{name}: unknown projectile pose {pose}")
                    pieces = max(pieces, len(self.game.art.poses[pose]))
                    poses.append("POSE_" + pose)
        number(len(poses), 1, 4096, "projectile frames")
        plan.charge("projectiles", "sprites", slots * pieces)
        plan.charge("projectiles", "wram", storage + self.slots + 4)
        plan.charge("projectiles", "rom", len(poses) + len(self.types) * 31 + 65 + 8)
        out.remember(1, "flights", "flight_drops")
        out.remember(storage, "hr_flights")
        if self.slots:
            out.remember(self.slots, "hr_launchers")
        if self.synchronized:
            out.header += "\n#define HR_SYNC_SHOTS 1\n"
        if len(offsets) == 1:
            out.header += "\n#define HR_SHARED_TRACK 1\n"
        rows = ",\n    ".join(p.encode(offsets) for p in self.types.values())
        out.header += f"""
#define HR_FLIGHTS {slots}
#define HR_IMPACT_SPREAD {spread}
#define HR_FLIGHT_CONTACTS {contact_bytes}
#define HR_LAUNCHERS {self.slots}
#define HR_PROJECTILE_TYPES {len(self.types)}
#if HR_LAUNCHERS
extern uint8_t hr_launchers[HR_LAUNCHERS];
#endif
typedef struct {{
    int16_t x, y, dx, dy;
    uint8_t fx, fy, kind, life, dir, frame, clock;
#if HR_IMPACT_SPREAD > 1
    int8_t travel_x, travel_y;
#endif
#if HR_FLIGHT_CONTACTS
    uint8_t touching[HR_FLIGHT_CONTACTS];
#endif
}} hr_flight_t;
#if HR_FLIGHT_CONTACTS
void hr_forget_target(uint8_t slot) BANKED;
#endif
extern hr_flight_t hr_flights[HR_FLIGHTS];
extern uint8_t flights, flight_drops;
uint8_t hr_launch(uint8_t kind,int16_t x,int16_t y,uint8_t angle) BANKED;
uint8_t hr_shot_face(hr_actor_t *a) BANKED;
"""
        out.files["game_projectiles.h"] = f"""static const uint8_t poses[] = {{ {", ".join(poses)} }};
static const projectile_t types[] = {{
    {rows}
}};
"""


def center(actor):
    return (f"({actor}.x+({actor}.w>>1))", f"({actor}.y+({actor}.h>>1))")
