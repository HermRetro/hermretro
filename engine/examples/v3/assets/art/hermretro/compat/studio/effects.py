"""Translate Studio sprite visibility, emotes and transient visual effects."""

from math import ceil

from ...compiler.contract import number
from .catalog import symbol
from .maps import colors, image
from .sprites import tile_pixels
from .values import literal

COMMANDS = {"EVENT_ACTOR_EMOTE", "EVENT_ACTOR_EFFECTS", "EVENT_HIDE_SPRITES", "EVENT_SHOW_SPRITES"}


def flicker(args):
    unit = args.get("timeUnits", "time")
    if unit not in ("time", "frames"):
        raise ValueError("Use seconds or frames for flicker time")
    if unit == "time":
        frames = ceil(literal(args.get("time", 0.5), fraction=True) * 60)
    else:
        frames = args.get("frames", 30)
    number(frames, 0, 65528, "flicker duration")
    # The Studio loop runs its first four-frame cycle before VM_LOOP
    # tests the counter, then repeats once for each requested cycle.
    return ((frames + 3) // 4 + 1) * 4 if frames else 0


class Effects:
    def __init__(self, actors):
        self.actors = actors
        self.catalog = actors.catalog
        self.bubbles = {}

    def action(self, site, cmd, args, players):
        if cmd in ("EVENT_HIDE_SPRITES", "EVENT_SHOW_SPRITES"):
            return [("sprites", cmd == "EVENT_SHOW_SPRITES")]
        target = site.actor(args.get("actorId"))
        if cmd == "EVENT_ACTOR_EMOTE":
            return [self.bubble(site.scene, target, args.get("emoteId"), players)]
        effect = args.get("effect")
        if effect == "flicker":
            duration = flicker(args)
            return [("flicker", target.name, duration)] if duration else []
        if effect not in ("splitIn", "splitOut"):
            raise ValueError("Choose flicker, splitIn or splitOut")
        units = args.get("units", "pixels")
        if units not in ("pixels", "tiles"):
            raise ValueError("Use pixels or tiles for split distance")
        distance = number(args.get("distance", 20), 1, 256, "split distance") * (8 if units == "tiles" else 1)
        speed = number(args.get("speed", 2), 1, distance, "split speed")
        if distance % speed:
            self.catalog.diag.note("Split effects round the distance down to whole steps.")
        self.catalog.diag.note("Split and flicker affect drawing only. The collision box stays in place.")
        enter = effect == "splitIn"
        split = ("split", target.name, "in" if enter else "out", distance, speed)
        toggle = self.actors.action(site, "EVENT_ACTOR_ACTIVATE" if enter else "EVENT_ACTOR_DEACTIVATE", args)
        return [*toggle, split] if enter else [split, *toggle]

    def bubble(self, scene_id, target, uid, players):
        self.catalog.get("emote", uid)
        key = scene_id, uid
        if key not in self.bubbles:
            scene = self.catalog.get("scene", scene_id)
            picture = image(self.catalog, "emote", uid)
            if picture.size != (16, 16):
                raise ValueError("Use a single 16x16 emote PNG")
            palette = colors(self.catalog, scene, 7, sprite=True)
            columns = [tile_pixels(picture, x, 0, 16, flip_x=False, flip_y=False) for x in (0, 8)]
            rows = [a + b for a, b in zip(*columns, strict=True)]
            name = symbol("emote", scene_id + ":" + uid, "emote")
            self.bubbles[key] = self.actors.game.sprite(name, rows, palette)
        sheet = players[scene_id][0] if target.player else target.row.get("spriteSheetId")
        height = (
            number(self.catalog.get("sprite", sheet).get("canvasHeight"), 8, 64, "sprite canvas height") if sheet else 8
        )
        return ("emote", target.name, self.bubbles[key], 59, (-target.left, -height - 8 - target.top))
