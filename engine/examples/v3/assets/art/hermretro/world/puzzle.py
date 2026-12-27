"""Room-local sensors and safe gates use ordinary actors and machine patches."""

from dataclasses import dataclass

from ..actors.prefabs import ROLES
from ..compiler.contract import ident, number
from ..compiler.emit import module
from .push_history import PushHistory
from .signals import Signal, combine, ordered

PLATE = "........ ........ ........ .333333. .222222. 11111111 ........ ........"
TOGGLE = "...33... ...32... ...3.... ...3.... ..333... .32223.. 33333333 ........"


@dataclass
class Gate:
    name: str
    source: str
    body: object

    def sync(self, world):
        m = self.body
        opened = m.frames["open"][0][0]
        closed = m.frames["base"][0][0]
        if world.indices[opened] == world.indices[closed]:
            raise ValueError(f"{self.name}: the two gate tiles must have different art or collision")
        return (
            f"if(stage==ROOM_{m.room.name}) "
            f"{self.name}=hr_get({8 * m.x},{8 * m.y})=={world.reference(opened)};"
        )

    def code(self, signals):
        if self.source not in signals:
            raise ValueError(f"{self.name}: no puzzle signal {self.source}")
        m = self.body
        x, y, w, h = m.x * 8, m.y * 8, m.width * 8, m.height * 8
        return f"""
    if(stage==ROOM_{m.room.name} && {self.name}!={self.source}) {{
        if(!{self.source} && hr_obstructed({x},{y},{w},{h})) ++hr_waits;
        else if(hr_machine_{self.name}({self.source})) {self.name}={self.source};
        else ++hr_denied;
    }}"""


class Puzzle:
    def __init__(self, game):
        self.game = game
        self.history = PushHistory(game)
        self.signals = {}
        self.gates = []
        self.plates = False
        self.toggles = False

    def undo(self, *, steps=16, button="b", fields=()):
        """Return the player and the last pushed crate to their pre-push cells."""
        self.history.enable(steps, button, fields)
        return self

    def _field(self, name):
        number(len(self.signals) + len(self.gates), 0, 63, "puzzle components before adding")
        self.game.use("puzzle")
        self.game.state(**{ident(name): 0})

    def _add(self, name, expression, inputs=(), *, delay=0, hold=0, latch=False):
        self._field(name)
        self.signals[name] = Signal(
            name,
            expression,
            inputs,
            number(delay, 0, 255, "activation delay"),
            number(hold, 0, 255, "release delay"),
            bool(latch),
        )
        return name

    def _point(self, at, room, image):
        room = self.game.world.resolve(room)
        x, y = room.point(at)
        number(x, 0, len(room.rows[0]) - 1, "sensor column")
        number(y, 0, len(room.rows) - 1, "sensor row")
        if isinstance(at, str) and at not in self.game.world.terrain and room.overlay is None:
            self.game.terrain(at, image, "trigger")
        return f"stage==ROOM_{room.name}", 8 * x, 8 * y

    def plate(self, name, *, at, room=None, roles="player crate", minimum=1, **timing):
        """Use actor centers and ignore carried crates."""
        self.plates = True
        here, x, y = self._point(at, room, PLATE)
        roles = set(roles.split() if isinstance(roles, str) else roles)
        if not roles or roles - set(ROLES):
            raise ValueError(f"Choose plate roles from {ROLES}")
        mask = sum(1 << ROLES.index(r) for r in roles)
        number(minimum, 1, 96, "actors needed on a pressure plate")
        return self._add(name, f"{here} && hr_weight({x},{y},{mask})>={minimum}", **timing)

    def switch(self, name, *, at, room=None, button="a", reach=8):
        self.toggles = True
        here, x, y = self._point(at, room, TOGGLE)
        if button not in ("a", "b", "select", "start"):
            raise ValueError("Choose a, b, select or start for a switch")
        number(reach, 0, 64, "switch reach in pixels")
        pressed = f"{here} && (pressed & J_{button.upper()}) && hr_near_switch({x + 4},{y + 4},{reach})"
        return self._add(name, f"({pressed}) ? !{name} : {name}")

    def signal(self, name, when, **timing):
        """Sample a native condition, e.g. an energized wire."""
        if not isinstance(when, str) or not when.strip():
            raise ValueError("Give a C expression for the signal")
        return self._add(name, when, **timing)

    def connect(self, name, *signals, how="all", **timing):
        keys = tuple(map(ident, signals))
        return self._add(name, combine(keys, how), keys, **timing)

    def gate(self, name, source, *, at, room=None, size=(1, 1), closed="#", opened="."):
        room = self.game.world.resolve(room)
        position = room.point(at)
        w, h = size
        number(w, 1, 16, "gate width")
        number(h, 1, 16, "gate height")
        if len(closed) != 1 or len(opened) != 1 or " " in (closed, opened) or closed == opened:
            raise ValueError("Give distinct closed and opened tiles, using . for empty")
        x, y = position
        for gate in self.gates:
            other = gate.body
            if other.room is not room:
                continue
            if (
                x < other.x + other.width
                and y < other.y + other.height
                and x + w > other.x
                and y + h > other.y
            ):
                raise ValueError(f"Gate {name} overlaps {gate.name} in {room.name}")
        self._field(name)
        m = self.game.machine(name, [closed * w] * h, at=position, room=room)
        m.variant("open", [opened * w] * h)
        self.gates.append(Gate(name, ident(source), m))
        return name

    def compile(self, out, plan):
        self.history.compile(out, plan)
        if "puzzle" not in plan.packages:
            return
        if self.plates and not self.game.actors.spawns:
            raise ValueError("Place actors before using a pressure plate")
        if self.toggles and not self.game.actors.player:
            raise ValueError("Add a player to use switches, or use a signal for native controls")
        if not self.signals:
            raise ValueError("Add a pressure plate, switch or signal")
        timers = []
        signals = [node.assignment(timers) for node in ordered(self.signals)]
        gates = [g.code(self.signals) for g in self.gates]
        if timers:
            plan.charge("puzzle", "wram", 2 * len(timers))
            out.remember(len(timers), "hr_puzzle_on", "hr_puzzle_off")
        plan.charge("puzzle", "wram", 2)
        out.header += f"""
#define HR_PLATES {int(self.plates)}
#define HR_SWITCHES {int(self.toggles)}
#define HR_TIMERS {len(timers)}
#define HR_GATES {len(gates)}
extern uint8_t puzzle_waiting, puzzle_refused;
#if HR_TIMERS
extern uint8_t hr_puzzle_on[HR_TIMERS],hr_puzzle_off[HR_TIMERS];
uint8_t hr_debounce(uint8_t id,uint8_t on,uint8_t delay,uint8_t hold) BANKED;
#endif
uint8_t hr_obstructed(int16_t x,int16_t y,uint8_t w,uint8_t h) BANKED;
uint8_t hr_weight(int16_t x,int16_t y,uint16_t roles) BANKED;
uint8_t hr_near_switch(int16_t x,int16_t y,uint8_t reach) BANKED;
void hr_signals(void) BANKED;
void hr_sync_gates(void) BANKED;
"""
        sync = "\n    ".join(g.sync(self.game.world) for g in self.gates)
        actions = "\n    ".join(signals + gates)
        out.files["game_puzzle.c"] = module(f"""
void hr_sync_gates(void) BANKED {{
    {sync}
}}

void hr_signals(void) BANKED {{
    uint8_t hr_waits=0, hr_denied=0;
    {actions}
    puzzle_waiting=hr_waits;
    puzzle_refused=hr_denied;
}}
""")
