"""Bounded emulator experiments. Only input recipes and selectors go in the project."""

from ..compiler.contract import ident, number
from .assertions import actor_slot, resolve, room_id


def plan(game, item, expected):
    result = dict(item)
    if "expect" in item:
        result["expect"] = dict(item["expect"])
    if result.get("expect"):
        result["expect"] = expected(resolve(game, result["expect"]))
    if result.get("probe") == "measure":
        result["signals"] = signals(game, result)
    return result


def signals(game, spec):
    keys = {"late": "late", "overflow": "overflow"}
    room = spec.pop("room")
    enemy = spec.pop("enemy")
    if game.actors.player:
        keys.update(
            x="actors[0].x",
            y="actors[0].y",
            health="actors[0].health",
            cx="hr_display_x",
            cy="hr_display_y",
            ground="grounded",
            checkpoint="checkpoint",
        )
    if room is not None:
        stage = room_id(game, room)
        if spec["expect"].get("stage", stage) != stage:
            raise ValueError("Use the same room for observations and assertions")
        spec["expect"]["stage"] = stage
    if enemy is not None:
        keys["alert"] = f"actors[{actor_slot(game, enemy, room)}].alert"
    for role, field in spec.pop("observe").items():
        if role not in ("x", "y", "cx", "cy", "health", "checkpoint", "ground", "alert", "event", "attack"):
            raise ValueError(
                f"Unknown measurement {role}. Use event, attack, alert, health, checkpoint, ground, x, y, cx, cy"
            )
        if field is None:
            keys.pop(role, None)
        else:
            keys[role] = field
    if spec.get("landing") and not {"x", "ground"} <= keys.keys():
        raise ValueError("Landing measurements need x and ground")
    for key, role in (("maxGap", "event"), ("maxDamage", "health")):
        if key in spec and role not in keys:
            raise ValueError(f"Set observe={{'{role}': 'field'}} for {key}")
    if len(set(keys.values()) | spec["expect"].keys()) > 12 or len(spec["expect"]) > 8:
        raise ValueError(
            "Use up to 12 unique globals including measurements. Disable unused roles with observe={'checkpoint':None}."
        )
    return keys


class Studies:
    def idle(self, field="won", *, name="idle", frames=300, value=1, policy="forbid", setup=None):
        if policy not in ("forbid", "allow", "require"):
            raise ValueError("Choose forbid, allow or require for idle success")
        return self._add(
            name,
            dict(
                probe="idle",
                variable=field,
                value=number(value, -32768, 65535, "value"),
                frames=number(frames, 1, 3600, "idle frames"),
                policy=policy,
                setup=setup,
            ),
        )

    def timing(self, name, inputs, *, vary, expect, minimum=1, setup=None):
        if not isinstance(vary, dict) or len(vary) != 1 or not expect:
            raise ValueError("Vary one timing parameter and specify the expected outcome")
        key, values = next(iter(vary.items()))
        values = [number(n, 0, 3600, ident(key)) for n in values]
        if not 1 <= len(values) <= 32 or sorted(set(values)) != values:
            raise ValueError("Supply 1–32 distinct, increasing frame counts")
        return self._add(
            name,
            dict(
                probe="timing",
                inputs=inputs,
                vary={key: values},
                expect=expect,
                minimum=number(minimum, 1, len(values), "minimum"),
                setup=setup,
            ),
        )

    def response(self, name, button, variable, *, hold=2, within=12, offsets=8, value=None):
        return self._add(
            name,
            dict(
                probe="response",
                button=button,
                variable=variable,
                value=value,
                hold=number(hold, 1, 8, "hold"),
                within=number(within, hold, 60, "within"),
                offsets=number(offsets, 1, 64, "offsets"),
            ),
        )

    def reboot(self, name, inputs, *, expect, after="-:12", corrupt=None, boot=120):
        if not expect:
            raise ValueError("Specify what should survive a reboot")
        if corrupt is not None:
            number(corrupt, 0, 131071, "save byte to corrupt")
        return self._add(
            name,
            dict(
                probe="reboot",
                inputs=inputs,
                after=after,
                expect=expect,
                corrupt=corrupt,
                boot=number(boot, 1, 3600, "boot frames"),
            ),
        )

    def measure(
        self,
        name,
        inputs,
        *,
        room=None,
        enemy=None,
        observe=None,
        expect=None,
        landing=None,
        max_late=None,
        max_damage=None,
        max_gap=None,
        setup=None,
    ):
        spec = dict(
            probe="measure",
            inputs=inputs,
            room=room,
            enemy=enemy,
            observe=observe or {},
            expect=expect or {},
            setup=setup,
        )
        if landing is not None:
            low, high = landing
            spec["landing"] = [
                number(low, -32768, 32767, "left edge"),
                number(high, low, 32767, "right edge"),
            ]
        for key, value in (("maxLate", max_late), ("maxDamage", max_damage), ("maxGap", max_gap)):
            if value is not None:
                spec[key] = number(value, 0, 65535, key)
        return self._add(name, spec)
