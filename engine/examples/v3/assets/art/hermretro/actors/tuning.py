"""Promote individual controller constants to mutable, rewindable ROM settings."""

from dataclasses import dataclass

from ..compiler.contract import ident, number
from ..compiler.emit import module


@dataclass(frozen=True)
class Dial:
    macro: str
    maximum: int
    scale: int = 1
    minimum: int = 0


# Authors use whole pixels and update counts. Gravity and acceleration are
# finer grained, in sixteenths of a pixel per update squared.
DIALS = {
    "speed": Dial("SPEED", 16, 16),
    "accel": Dial("ACCEL", 256),
    "brake": Dial("STOP_RATE", 256),
    "turn": Dial("TURN_RATE", 256),
    "jump": Dial("JUMP", 24, 16),
    "gravity": Dial("GRAVITY", 128),
    "terminal": Dial("TERMINAL", 16, 16),
    "coyote": Dial("COYOTE", 60),
    "buffer": Dial("BUFFER", 60),
    "climb": Dial("CLIMB_SPEED", 16, 16),
    "run": Dial("RUN_TOP", 16, 16),
    "dash": Dial("DASH", 32, 16),
    "dash_frames": Dial("DASH_TIME", 60, minimum=1),
    "cooldown": Dial("DASH_WAIT", 255),
    "grid": Dial("GRID", 32, minimum=1),
}


class Tuning:
    def __init__(self):
        self.values = {}
        self.defaults = {}
        self.overrides = {}
        self.expressions = {}
        self.uses_rates = False

    def rate(self, word):
        """Convert an unsigned magnitude stored in a signed 1/2048 pixel field."""
        self.uses_rates = True
        return f"hr_motion_rate({word})"

    def register(self, name, initial, kind="int16_t"):
        key = ident(name)
        if self.values.setdefault(key, (kind, initial)) != (kind, initial):
            raise ValueError(f"Two initial values for {key}")
        return key

    def override(self, macro, expr, mode=None):
        owners = self.overrides.setdefault(macro, {})
        if owners and (mode is None or None in owners) and owners.get(mode) != expr:
            raise ValueError(f"Already tuning {macro} from another controller setting")
        owners[mode] = expr

    def enable(self, key):
        if not isinstance(key, str) or key not in DIALS:
            raise ValueError(f"Unknown movement setting {key!r}. Choose from {', '.join(DIALS)}")
        dial = DIALS[key]
        name = "hr_tune_" + key
        self.defaults[name] = dial.macro
        self.override(dial.macro, name)
        return name, dial

    def action(self, settings):
        if not settings:
            raise ValueError("Name at least one motion setting")
        changes = []
        for key, raw in settings.items():
            name, dial = self.enable(key)
            if raw is None:
                value = f"HR_INITIAL_{dial.macro}"
            else:
                value = number(raw, dial.minimum, dial.maximum, key) * dial.scale
            changes.append(f"{name}={value}")
        return ";".join(changes)

    def read(self, key):
        name, dial = self.enable(key)
        return f"({name}/{dial.scale})" if dial.scale != 1 else name

    def compile(self, values, out, plan):
        for symbol, macro in self.defaults.items():
            self.register(symbol, values[macro])
            out.header += f"\n#define HR_INITIAL_{macro} {values[macro]}\n"
        if self.values:
            rows = []
            reset = []
            for key, (kind, initial) in self.values.items():
                size = 2 if kind == "int16_t" else 1
                out.header += f"\nextern {kind} {key};"
                plan.charge("motion", "wram", size)
                out.remember(size, key)
                rows.append(f"{kind} {key}={initial};")
                reset.append(f"{key}={initial};")
            out.header += "\n"
            out.before["restart"] = out.before.get("restart", "") + "\n" + " ".join(reset)
            if self.uses_rates:
                # A single call keeps repeated rate comparisons small. SDCC
                # can also lose the source register when inlining this shift
                # inside a conditional with another live 16-bit operand.
                signature = "int16_t hr_motion_rate(int16_t word) NONBANKED"
                out.header += signature + ";\n"
                rows.append(signature + " { return word < 0 ? 0 : (int16_t)(((uint16_t)word + 64u) >> 7); }")
            out.files["game_tuning.c"] = module("\n".join(rows))
        base_jump = values["JUMP"]
        base_extra = values["EXTRA_IMPULSE"]
        for key, choices in self.overrides.items():
            values["LIVE_" + key] = 1
            value = values[key]
            for mode, expr in choices.items():
                value = expr if mode is None else f"(hr_mode[stage]==CONTROL_{mode} ? ({expr}) : ({value}))"
            values[key] = value
        if "JUMP" in self.overrides and "EXTRA_IMPULSE" not in self.overrides and base_extra == base_jump:
            values["EXTRA_IMPULSE"] = values["JUMP"]
        for name, base in (("AIR_ACCEL", "ACCEL"), ("AIR_TURN_RATE", "TURN_RATE"), ("AIR_STOP_RATE", "STOP_RATE")):
            if base in self.overrides and name not in self.overrides:
                values[name] = values[base]
        for name, expr in self.expressions.items():
            values[name] = expr
        tuned = set(self.overrides)
        if tuned & {
            "ACCEL",
            "MIN_SPEED",
            "STOP_RATE",
            "TURN_RATE",
            "RUN_ACCEL",
            "AIR_CONTROL",
            "AIR_TURN",
            "AIR_STOP_RATE",
        }:
            values["STEERING_TUNED"] = 1
        # Preserve specialization if a field is not used. C preprocessor
        # guards must depend on availability, never a run-time expression.
        for key in (
            "JUMP_HOLD",
            "HOLD_SPEED",
            "RUN_TOP",
            "RUN_RAMP",
            "BRAKE_TURN",
            "WALL_LIMIT",
            "RUN_BOOST",
            "DASH_JUMP",
            "DASH_GRAVITY",
            "PUSH_DELAY",
        ):
            values["HAS_" + key] = int(bool(values[key]))
        values["HAS_EXTRA_IMPULSE"] = int(values["JUMP"] != values["EXTRA_IMPULSE"])
        return bool(
            tuned & {"GRAVITY", "JUMP", "TERMINAL", "JUMP_HOLD", "RUN_BOOST", "EXTRA_IMPULSE", "JUMP_REDUCTION"}
        )
