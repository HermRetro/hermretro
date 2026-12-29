"""Normalize known distributed Studio formats before interpreting their data.

4.1.0 release 1 precedes the 4.2.0 revisions. Studio 4.3.2 still writes
4.2.0 release 10. Never infer an older coordinate system from a missing tag.
"""

from dataclasses import dataclass
import re

from ...compiler.contract import number


def integer(value, label):
    if isinstance(value, str) and re.fullmatch(r"-?[0-9]{1,5}", value):
        value = int(value)
    return number(value, -32768, 32767, label)


@dataclass(frozen=True)
class Revision:
    release: int

    @classmethod
    def read(cls, version, release):
        if version == "4.1.0" and release == "1":
            return cls(0)
        if version == "4.2.0" and isinstance(release, str) and re.fullmatch("[1-9]", release):
            return cls(int(release))
        return cls(10)

    def normalize(self, catalog):
        """Only change parsed copies, after applying source-format overrides."""
        if self.release == 10:
            return
        label = "4.1.0 release 1" if self.release == 0 else f"4.2.0 release {self.release}"
        catalog.diag.note(f"Applied Studio's {label} project conversions in memory.")
        if self.release < 4:
            for key, sprite in catalog.by_type["sprite"].items():
                try:
                    height = number(sprite.get("boundsHeight", 16), 0, 128, "bounds height") or 16
                    y = number(sprite.get("boundsY", 0), -128, 127, "bounds y")
                    sprite["boundsY"] = 8 - y - height
                except ValueError as exc:
                    catalog.diag.block(catalog.paths["sprite", key], exc)
        if self.release < 8:
            for scene in catalog.by_type["scene"].values():
                key = scene.get("backgroundId")
                palettes = scene.get("paletteIds")
                background = catalog.by_type["background"].get(key) if isinstance(key, str) else None
                if background and background.get("autoColor") and isinstance(palettes, list) and len(palettes) >= 8:
                    palettes[7] = "auto"
        if self.release < 9:
            catalog.options["autoTileFlipEnabled"] = False

    def defaults(self):
        result = {}
        if self.release < 3:
            result.update(FEAT_PLATFORM_COYOTE_TIME=0, FEAT_PLATFORM_DROP_THROUGH=0)
        if self.release < 6:
            result.update(
                SHOOTER_MOVEMENT_TYPE="MOVEMENT_TYPE_LOCK_PERPENDICULAR",
                SHOOTER_TRIGGER_ACTIVATION="ON_PLAYER_COLLISION",
                SHOOTER_WALL_COLLISION_GROUP="COLLISION_GROUP_NONE",
            )
        return result

    def event(self, command, args):
        """Resolve old event data without changing what source searches see."""
        if self.release == 10:
            return args
        if self.release == 0 and command == "EVENT_SWITCH":
            return {
                **args,
                **{f"value{i}": dict(type="number", value=args.get(f"value{i}", i + 1)) for i in range(16)},
            }
        if self.release < 2 and command == "EVENT_WAIT":
            return {"frames": 30, "time": 0.5, **args}
        if self.release < 3 and command in ("EVENT_ACTOR_MOVE_TO", "EVENT_ACTOR_MOVE_RELATIVE"):
            return {**args, "collideWith": ["walls", "actors"] if args.get("useCollisions") else []}
        if self.release < 7 and command == "EVENT_ACTOR_SET_COLLISION_BOX":
            defaults = dict(x=0, y=0 if self.release < 4 else -8, width=16, height=16)
            box = {key: integer(args.get(key, default), key) for key, default in defaults.items()}
            if self.release < 4:
                box["y"] = 8 - box["y"] - box["height"]
            return {**args, **{k: dict(type="number", value=v) for k, v in box.items()}}
        if (
            self.release < 5
            and command in ("EVENT_DIALOGUE_CLOSE_NONMODAL", "EVENT_OVERLAY_MOVE_TO")
            and "speed" in args
        ):
            return {**args, "speed": integer(args["speed"], "overlay speed") or -3}
        if self.release < 5 and command in ("EVENT_TEXT", "EVENT_TEXT_SET_ANIMATION_SPEED"):
            args = dict(args)
            for key in ("speedIn", "speedOut"):
                if key in args:
                    speed = integer(args[key], key)
                    args[key] = -3 if speed == 0 else speed - 1 if speed > 0 else speed
        if command == "EVENT_ENGINE_FIELD_SET":
            value = args.get("value")
            if isinstance(value, dict) and "type" not in value and type(value.get("value")) is int:
                return {**args, "value": dict(type="number", value=value["value"])}
        return args
