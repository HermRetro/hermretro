"""Translate Studio view rectangles, player anchors and camera script values."""

import math

from ...compiler.contract import number
from ...sequence.destinations import motion_rate
from .values import literal, mask

COMMANDS = {
    "EVENT_CAMERA_LOCK",
    "EVENT_CAMERA_SET_LOCK",
    "EVENT_CAMERA_MOVE_TO",
    "EVENT_CAMERA_SET_POSITION",
    "EVENT_CAMERA_PROPERTY_SET",
    "EVENT_CAMERA_SET_BOUNDS",
    "EVENT_CAMERA_SHAKE",
}
SHAKE = {"horizontal": "HR_CAMERA_X", "vertical": "HR_CAMERA_Y", "diagonal": "HR_CAMERA_XY"}


def flags(raw, allowed):
    if isinstance(raw, str):
        raw = [raw]
    if not isinstance(raw, list) or any(value not in allowed for value in raw):
        raise ValueError(f"Choose camera axes or directions from {allowed}")
    return raw


def coordinates(values, site, args, fields):
    units = args.get("units", "tiles")
    if units not in ("tiles", "pixels"):
        raise ValueError("Camera coordinates use tiles or pixels")
    scale = 8 if units == "tiles" else 1
    for key, offset in fields:
        value = values.value(args.get(key, 0), site)
        if value.removeprefix("-").isdecimal():
            yield number(int(value) * scale + offset, 0, 32767, "camera " + key)
        else:
            yield f"((int16_t)((uint16_t)({value})*{scale}u+{offset}u))"


def speed(cmd, args):
    if cmd in ("EVENT_CAMERA_SET_POSITION", "EVENT_CAMERA_SET_LOCK"):
        return 0
    rate = literal(args.get("speed", 1), fraction=True)
    motion_rate(rate)
    return rate


class CameraEvents:
    def __init__(self, catalog, game, values):
        self.catalog = catalog
        self.game = game
        self.values = values
        self.anchors = {}

    def tracking(self, site, players):
        if site.scene not in players:
            raise ValueError("Set a player before using a camera lock")
        if site.scene not in self.anchors:
            _, body, _ = players[site.scene]
            room = self.catalog.name("scene", site.scene)
            x = 8 - body.left - body.width // 2
            y = 8 - body.top - body.height // 2
            self.game.camera.follow(runtime=True)
            self.game.native(
                f"if (stage==ROOM_{room}) {{ hr_tracking.offset_x={x}; hr_tracking.offset_y={y}; }}", phase="enter"
            )
            self.anchors[site.scene] = (x, y)
        return self.anchors[site.scene]

    def property(self, site, args, players):
        prop = args.get("property", "camera_deadzone_x")
        value = self.values.value(args.get("value", 0), site)
        anchors = self.tracking(site, players)
        for i, axis in enumerate("xy"):
            if prop == "camera_deadzone_" + axis:
                return [("write", f"{{ int16_t d=({value}); hr_tracking.dead_{axis}=d<0?0:d>40?40:d; }}")]
            if prop == "camera_offset_" + axis:
                return [("write", f"hr_tracking.offset_{axis}=({anchors[i]})-(int8_t)({value})")]
        raise ValueError("Choose camera_deadzone_x, camera_deadzone_y, camera_offset_x or camera_offset_y")

    def shake(self, site, args):
        raw = args.get("frames", 30) if args.get("units") == "frames" else args.get("time", 0.5)
        duration = literal(raw, fraction=True)
        if args.get("units") != "frames":
            duration = math.ceil(duration * 60)
        if not duration:
            return []
        number(duration, 1, 65535, "camera shake frames")
        direction = args.get("shakeDirection", "horizontal")
        if not isinstance(direction, str) or direction not in SHAKE:
            raise ValueError("Choose a horizontal, vertical or diagonal shake")
        amount = self.values.value(args.get("magnitude", 1), site)
        self.catalog.diag.note("V3 shakes use separate cosmetic randomness and a maximum of 24 pixels per axis.")
        return [("write", f"hr_shake_axes({duration}u,({amount}),{SHAKE[direction]})"), ("wait", duration)]

    def action(self, site, cmd, args, players):
        if cmd == "EVENT_CAMERA_SHAKE":
            return self.shake(site, args)
        if cmd == "EVENT_CAMERA_PROPERTY_SET":
            return self.property(site, args, players)
        if cmd == "EVENT_CAMERA_SET_BOUNDS":
            self.game.camera.bounds(self.catalog.name("scene", site.scene))
            fields = [("x", 0), ("y", 0), ("width", 0), ("height", 0)]
            values = coordinates(self.values, site, args, fields)
            return [("require", f"hr_bound_view({','.join(map(str, values))})")]
        rate = speed(cmd, args)
        if cmd in ("EVENT_CAMERA_SET_POSITION", "EVENT_CAMERA_MOVE_TO"):
            x, y = coordinates(self.values, site, args, [("x", 80), ("y", 72)])
            return [("focus", x, y, rate)]
        self.tracking(site, players)
        player = site.actor("player")
        axes = flags(args.get("axis", ["x", "y"]), ("x", "y"))
        follow = (1 if "x" in axes else 0) | (2 if "y" in axes else 0)
        prevent = flags(args.get("preventScroll", []), ("left", "right", "up", "down"))
        block = mask(prevent) if prevent else "0"
        x, y = (player.axis(axis, "pixels") + "+8" for axis in "xy")
        return [("focus", x, y, rate), ("write", f"hr_track_axes({follow},{block})")]
