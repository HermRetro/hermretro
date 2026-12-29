"""Resolve Studio palette slots before identical starting shades can be deduplicated."""

from ...compiler.contract import number
from ...graphics.pixels import palette
from .catalog import string
from .source_events import events
from .values import literal

BACKGROUND = {"EVENT_PALETTE_SET_BACKGROUND", "EVENT_PALETTE_SET_UI"}
SPRITE = {"EVENT_PALETTE_SET_SPRITE", "EVENT_PALETTE_SET_EMOTE"}
SGB = {"EVENT_SET_SGB_COLOR_AREA", "EVENT_PALETTE_SET_SGB"}
COMMANDS = BACKGROUND | SPRITE | SGB
DMG = ("FFFFFF", "AAAAAA", "555555", "000000")


def select(row, key, slot):
    ids = row.get(key, [])
    if not isinstance(ids, list):
        raise ValueError(f"{key} needs a list of palettes")
    return ids[slot] if slot < len(ids) else ""


def source(catalog, scene, slot, sprite=False, uid="restore", *, mono=False):
    if uid is None or uid == "restore":
        if not sprite and not mono:
            generated = catalog.palettes.automatic.get(scene["id"], ())
            if slot < len(generated):
                return generated[slot]
        uid = select(scene, "spritePaletteIds" if sprite else "paletteIds", slot)
    default = "defaultSpritePaletteIds" if sprite else "defaultBackgroundPaletteIds"
    uid = uid or select(catalog.options, default, slot) or "dmg"
    string(uid, "palette id")
    raw = DMG if mono or uid == "dmg" else catalog.get("palette", uid).get("colors")
    if not isinstance(raw, (list, tuple)) or len(raw) != 4 or not all(isinstance(c, str) for c in raw):
        raise ValueError(f"Invalid palette {uid}")
    try:
        rgb = palette(raw)
    except ValueError:
        raise ValueError(f"Invalid palette {uid}") from None
    return tuple(rgb[i] for i in ((0, 0, 1, 3) if sprite else range(4)))


def area(game, args):
    inks = {}
    for key in ("fill", "border", "outside"):
        value = args.get(key, "none")
        if value != "none":
            inks[key] = number(literal(value), 0, 3, "SGB " + key)
    if not inks:
        return []
    region = [literal(args.get(k, d)) for k, d in (("x", 0), ("y", 0), ("width", 4), ("height", 4))]
    return [("do", game.sgb.region(*region, **inks))]


def groups(slots):
    start = None
    colors = []
    for key, row in sorted(slots.items()):
        if start is None or key != start + len(colors):
            if colors:
                yield start, colors
            start = key
            colors = []
        colors.append(row)
    if colors:
        yield start, colors


class Palettes:
    def __init__(self, catalog, game):
        self.catalog = catalog
        self.game = game
        self.mono = catalog.options.get("colorMode", "mono") == "mono"
        if game.target != "gbc":
            # Studio's two monochrome sprite palettes differ in their middle shade.
            game.shades(sprites="0013", alternate="0023")
        commands = {e.node["command"] for e in events(catalog)}
        self.sgb = bool(game.sgb.enabled and commands & (SGB | BACKGROUND))
        self.active = {False: bool(commands & (BACKGROUND | SGB)), True: bool(commands & SPRITE)}
        self.slots = {False: {}, True: {}}
        self.automatic = {}

    def bind(self, scene, slot, sprite):
        colors = source(self.catalog, scene, slot, sprite, mono=self.mono)
        if self.mono or not self.active[sprite]:
            return colors
        # Allocate only slots actually used by artwork or text. Each binding
        # keeps the same hardware index when the player changes rooms.
        slots = self.slots[sprite]
        name = ("gs_obj" if sprite else "gs_bg") + str(slot)
        if slot not in slots:
            art = self.game.art
            self.game.palette(name, colors, independent=True)
            if not sprite and not slots and not art.default_used and len(art.bg) == 1:
                art.bg[0] = art.palettes[name]
            slots[slot] = art.color(name, sprite)
        return name

    def render(self, scene, changes, sprite):
        cgb = {}
        sgb = {}
        for slot, uid in changes.items():
            if uid == "keep":
                continue
            row = source(self.catalog, scene, slot, sprite, uid)
            if uid is not None:
                # The event compiler reserves blue=0 even for black.
                row = tuple((r, g, max(b, 8)) for r, g, b in row)
            if slot in self.slots[sprite]:
                cgb[self.slots[sprite][slot] + (8 if sprite else 0)] = row
            if self.sgb and not sprite and slot >= 4:
                sgb[slot - 4] = row
        result = [self.game.art.changes.write(self.game, slot, rows) for slot, rows in groups(cgb)]
        result.extend(self.game.sgb.recolor(slot, *rows) for slot, rows in groups(sgb))
        return result

    def action(self, site, cmd, args):
        if cmd == "EVENT_SET_SGB_COLOR_AREA":
            if not self.game.sgb.enabled:
                self.catalog.diag.note("SGB areas only display on an SGB-enabled cartridge.")
                return []
            return area(self.game, args)
        if cmd in ("EVENT_PALETTE_SET_UI", "EVENT_PALETTE_SET_EMOTE"):
            changes = {7: args.get("palette", "")}
        elif cmd == "EVENT_PALETTE_SET_SGB":
            changes = {4 + i: args.get(f"palette{i + 1}", "keep") for i in range(4)}
        else:
            changes = {i: args.get(f"palette{i}", "keep") for i in range(8)}
        for uid in changes.values():
            string(uid, "palette id", empty=True)
        scene = self.catalog.get("scene", site.scene)
        sprite = cmd in SPRITE
        for slot, uid in changes.items():
            if uid != "keep":
                self.bind(scene, slot, sprite)
        return [("do", call) for call in self.render(scene, changes, sprite)]

    def finish(self):
        if not any(self.slots.values()) and not self.sgb:
            return
        for scene in self.catalog.scenes():
            actions = []
            for sprite, slots in self.slots.items():
                used = set(slots)
                if self.sgb and not sprite:
                    used.update(range(4, 8))
                actions.extend(self.render(scene, {i: None for i in used}, sprite))
            if actions:
                name = self.catalog.name("scene", scene["id"])
                self.game.native(f"if(stage==ROOM_{name}) {{ {'; '.join(actions)}; }}", phase="enter")
