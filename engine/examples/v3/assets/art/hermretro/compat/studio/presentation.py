"""Convert Studio window operations and blocking screen fades to cartridge tasks."""

from ...compiler.contract import number
from .catalog import items
from .maps import colors
from .values import literal

FADES = {"EVENT_FADE_IN", "EVENT_FADE_OUT"}
COMMANDS = FADES | {
    "EVENT_OVERLAY_SHOW",
    "EVENT_OVERLAY_HIDE",
    "EVENT_OVERLAY_MOVE_TO",
    "EVENT_OVERLAY_SET_SCANLINE_CUTOFF",
}


def point(args, default_y):
    x = number(literal(args.get("x", 0)), 0, 20, "overlay x")
    y = number(literal(args.get("y", default_y)), 0, 18, "overlay y")
    return x * 8, y * 8


def fade_color(catalog):
    doc = catalog.singles.get("engineFieldValues", {})
    for row in items(doc.get("engineFieldValues", []), "engine fields"):
        if row.get("id") == "fade_style":
            return "HR_FADE_BLACK" if number(row.get("value"), 0, 1, "fade style") else "HR_FADE_WHITE"
    return "HR_FADE_WHITE"


class Presentation:
    def __init__(self, catalog, game, values):
        self.catalog = catalog
        self.game = game
        self.values = values
        self.initialized = False
        self.reveal = set()

    def fade(self, site, cmd, args):
        self.game.transition(automatic=False)
        speed = number(literal(args.get("speed", 1)), 0, 6, "fade speed")
        color = fade_color(self.catalog)
        if cmd == "EVENT_FADE_IN":
            color = "HR_FADE_CLEAR"
            if site.scene not in self.reveal and site.path.startswith(
                self.catalog.paths["scene", site.scene] + ".script"
            ):
                self.reveal.add(site.scene)
                scene = self.catalog.get("scene", site.scene)
                if scene.get("autoFadeSpeed", 1) is None:
                    room = self.catalog.name("scene", site.scene)
                    self.game.native(
                        f"if(stage==ROOM_{room}) hr_screen_fade({fade_color(self.catalog)},255);", phase="enter"
                    )
        return [("until", f"hr_screen_fade({color},{speed})"), ("until", "!HR_FADING")]

    def window(self):
        if self.initialized:
            return
        self.game.state(gs_panel=0)
        self.game.ui.style(palette=colors(self.catalog, self.catalog.scenes()[0], 7))
        self.game.ui.overlay(y=144)
        self.game.ui.fill(0, when="gs_panel==1").fill(3, when="gs_panel==2")
        self.game.native("gs_panel=0; hr_overlay(0,144); hr_overlay_cutoff(144);", phase="enter")
        self.catalog.diag.note("Window fills use the first scene's UI palette and extend to the screen edge.")
        self.initialized = True

    def action(self, site, cmd, args):
        if cmd in FADES:
            return self.fade(site, cmd, args)
        self.window()
        if cmd == "EVENT_OVERLAY_SET_SCANLINE_CUTOFF":
            units = args.get("units", "pixels")
            if units not in ("pixels", "tiles"):
                raise ValueError("Overlay cutoff uses pixels or tiles")
            scale = 8 if units == "tiles" else 1
            value = self.values.value(args.get("y", 144), site)
            return [("write", f"hr_overlay_cutoff((uint8_t)((uint16_t)({value})*{scale}u))")]
        if cmd == "EVENT_OVERLAY_HIDE":
            return [("write", "hr_overlay(0,144)")]
        if cmd == "EVENT_OVERLAY_SHOW":
            x, y = point(args, 0)
            color = args.get("color", "white")
            if color not in ("white", "black"):
                raise ValueError("Choose a white or black window")
            return [("write", f"gs_panel={1 if color == 'white' else 2}; hr_overlay({x},{y})")]
        x, y = point(args, 18)
        speed = literal(args.get("speed", 0))
        if speed == -3:
            return [("write", f"hr_overlay({x},{y})")]
        number(speed, 0, 7, "window speed")
        return [("write", f"hr_overlay_move({x},{y},{speed})"), ("until", "!HR_OVERLAY_MOVING")]
