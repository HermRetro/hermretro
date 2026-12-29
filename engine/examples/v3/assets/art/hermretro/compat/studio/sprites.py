"""Translate ordered Studio sprite layers and their anchors relative to each gameplay body."""

from dataclasses import dataclass

from ...compiler.contract import number
from .catalog import items, symbol
from .controller_animations import ControllerAnimations
from .maps import colors, image

DIRECTIONS = ("right", "left", "up", "down")
STATES = {
    "fixed",
    "fixed_movement",
    "multi",
    "multi_movement",
    "horizontal",
    "horizontal_movement",
    "platform_player",
    "cursor",
}


def animation_speed(value):
    return min(255, 1 + number(value, 0, 255, "animation speed"))


def shade(r, g, b, a):
    if a < 200 or (g > 249 and r < 180 and b < 20) or (b >= 200 and g < 20):
        return 0
    return 1 if g >= 205 else 2 if g >= 130 else 3


def tile_pixels(picture, sx, sy, height, *, flip_x, flip_y):
    columns = range(sx, sx + 8)
    rows = range(sy, sy + height)
    if flip_x:
        columns = columns[::-1]
    if flip_y:
        rows = rows[::-1]
    return tuple(bytes(shade(*picture.getpixel((x, y))) for x in columns) for y in rows)


def direction(value):
    if value not in DIRECTIONS:
        raise ValueError(f"Invalid facing direction {value!r}")
    return value


@dataclass
class Body:
    pose: str
    width: int
    height: int
    left: int = 0
    top: int = 0
    offset: tuple = (0, 0)

    def placement(self, x, y):
        return dict(sprite=self.pose, width=self.width, height=self.height, at=(x + self.left, y + self.top))


class Sprites:
    def __init__(self, catalog, game):
        self.catalog = catalog
        self.game = game
        self.controller = ControllerAnimations(self)
        self.packed = {}
        self.frames = {}

    def blank(self):
        if "gsBlank" not in self.game.art.poses:
            clear = (
                colors(self.catalog, self.catalog.scenes()[0], 0, sprite=True)
                if self.catalog.palettes.active[True]
                else "default"
            )
            self.game.sprite("gsBlank", ["........"] * 8, clear)
        return Body("gsBlank", 8, 8)

    def _frame(self, scene, sheet, picture, frame, mirror):
        stamp = scene["id"], sheet["id"], id(frame), mirror
        if stamp in self.frames:
            return self.frames[stamp]
        if len(self.frames) >= 4096:
            raise ValueError("Use at most 4096 active animation frames")
        w = number(sheet.get("canvasWidth"), 8, 64, "sprite canvas width")
        h = number(sheet.get("canvasHeight"), 8, 64, "sprite canvas height")
        mode = sheet.get("spriteMode") or self.catalog.options.get("spriteMode", "8x16")
        if mode not in ("8x8", "8x16"):
            raise ValueError("Unknown sprite tile size")
        step = 8 if mode == "8x8" else 16
        # Studio draws the last editor tile in front. Preserve its individual
        # palette, priority and offset even when pieces overlap by one pixel.
        pieces = []
        key = []
        for tile in reversed(items(frame.get("tiles"), "metasprite tiles", limit=40)):
            x = number(tile.get("x"), 0, w - 8, "sprite x")
            y = h - step - number(tile.get("y"), 0, h - step, "sprite y")
            sx = number(tile.get("sliceX"), 0, picture.width - 8, "slice x")
            sy = number(tile.get("sliceY"), 0, picture.height - step, "slice y")
            slot = number(tile.get("paletteIndex", 0), 0, 7, "sprite palette")
            palette = colors(self.catalog, scene, slot, sprite=True)
            obp = tile.get("objPalette", "OBP0")
            if obp not in ("OBP0", "OBP1"):
                raise ValueError("Choose OBP0 or OBP1 for the monochrome sprite palette")
            dmg = int(obp == "OBP1")
            behind = tile.get("priority", False)
            if any(type(tile.get(k, False)) is not bool for k in ("flipX", "flipY", "priority")):
                raise ValueError("Use booleans for tile flips and priority")
            if mirror:
                x = w - 8 - x
            flip = bool(tile.get("flipX")) != mirror
            rows = tile_pixels(picture, sx, sy, step, flip_x=flip, flip_y=tile.get("flipY", False))
            pieces.append(dict(x=x, y=y, pixels=rows, colors=palette, behind=behind, dmg=dmg))
            key.append((x, y, rows, palette, behind, dmg))
        key = w, h, tuple(key)
        if key not in self.packed:
            pose = symbol("pose", repr(key), sheet.get("name"))
            if pieces:
                self.game.art.metasprite(pose, (w, h), pieces)
            else:
                self.game.sprite(pose, ["." * w] * h, colors(self.catalog, scene, 0, sprite=True))
            self.packed[key] = pose
        self.frames[stamp] = self.packed[key]
        return self.frames[stamp]

    def load(self, scene, uid, facing, *, player=False, state_name=""):
        facing = direction(facing)
        if not uid:
            self.catalog.diag.note("Actors without a sprite are transparent and keep an 8x8 interaction body.")
            return self.blank(), {}
        sheet = self.catalog.get("sprite", uid)
        states = items(sheet.get("states"), "sprite states", limit=64)
        if not states:
            raise ValueError(f"{uid}: missing default animation state")
        state = states[0]
        if state_name:
            matches = [item for item in states if item.get("name") == state_name]
            if len(matches) != 1:
                raise ValueError(f"{uid}: expected one animation state named {state_name!r}")
            state = matches[0]
        kind = state.get("animationType")
        if not isinstance(kind, str) or kind not in STATES:
            raise ValueError(f"{uid}: unknown animation type {kind}")
        animations = items(state.get("animations"), "sprite animations", limit=8)
        picture = image(self.catalog, "sprite", uid)
        clips = {}

        def frames(index, mirror=False):
            if index >= len(animations):
                return []
            frames = items(animations[index].get("frames"), "frames", limit=64)
            return [self._frame(scene, sheet, picture, frame, mirror) for frame in frames if frame.get("tiles")]

        for d in DIRECTIONS if player else (facing,):
            fixed = kind in ("fixed", "fixed_movement", "cursor")
            horizontal = kind in ("horizontal", "horizontal_movement", "platform_player")
            mirror = bool(not fixed and d == "left" and state.get("flipLeft"))
            index = 0 if fixed or mirror or horizontal and d in ("up", "down") else DIRECTIONS.index(d)
            idle = frames(index, mirror)
            if not idle:
                idle = frames(0)
            if not idle:
                raise ValueError(f"{uid}: default sprite frame has no tiles")
            clips.setdefault("idle", {})[d] = idle
            if player and (kind.endswith("_movement") or kind == "platform_player"):
                clips.setdefault("run", {})[d] = frames(index + 4, mirror) or idle
        if player and kind == "platform_player":
            for group, index in (("jump", 2), ("fall", 3), ("climb", 6)):
                if poses := frames(index):
                    clips[group] = poses
        w = number(sheet.get("boundsWidth", 16), 0, 128, "bounds width")
        h = number(sheet.get("boundsHeight", 16), 0, 128, "bounds height")
        if not w or not h:
            # Studio defaults each zero dimension independently.
            w, h = w or 16, h or 16
            self.catalog.diag.note(f"Sprite {sheet['id']!r} uses default collision dimensions ({w} by {h}).")
        x = number(sheet.get("boundsX", 0), -128, 127, "bounds x")
        y = number(sheet.get("boundsY", 0), -128, 127, "bounds y")
        dx = -x - number(sheet.get("canvasOriginX", 0), -128, 127, "origin x")
        dy = 8 - sheet["canvasHeight"] - y - number(sheet.get("canvasOriginY", 0), -128, 127, "origin y")
        return Body(clips["idle"][facing][0], w, h, x, y, (dx, dy)), clips
