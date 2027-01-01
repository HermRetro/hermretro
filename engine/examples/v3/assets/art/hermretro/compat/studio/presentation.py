"""Convert Studio window operations and blocking screen fades to cartridge tasks."""

from ...compiler.contract import number
from .maps import colors
from .reveal import Reveal, fade_steps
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


FADE_COLOR = "(HR_STUDIO_FADE ? HR_FADE_BLACK : HR_FADE_WHITE)"


class Presentation:
    def __init__(self, catalog, game, values):
        self.catalog = catalog
        self.game = game
        self.values = values
        self.initialized = False

    def opening(self, scene):
        speed = scene.get("autoFadeSpeed", 1)
        if speed is not None:
            speed = number(literal(speed), 0, 6, "autoFadeSpeed")
        if scene["id"] == self.catalog.options["startSceneId"]:
            self.game.transition(automatic=False)
            self.game.native(f"hr_screen_fade({FADE_COLOR},255);", phase="init")
        return Reveal(speed)

    def departure(self, args, *, returning=False):
        speed = number(literal(args.get("fadeSpeed", 2)), 0, 6, "fadeSpeed")
        if not speed:
            return []
        self.game.transition(automatic=False)
        steps = fade_steps(FADE_COLOR, speed)
        # An empty stack should report the normal world error in the
        # current room without leaving the screen covered.
        return [("if", "hr_progress.depth", steps, [])] if returning else steps

    def fade(self, cmd, args):
        self.game.transition(automatic=False)
        speed = number(literal(args.get("speed", 1)), 0, 6, "fade speed")
        color = "HR_FADE_CLEAR" if cmd == "EVENT_FADE_IN" else FADE_COLOR
        return fade_steps(color, speed)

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
            return self.fade(cmd, args)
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
            clear = self.game.ui.erase("overlay")
            return [("write", f"{clear}; gs_panel={1 if color == 'white' else 2}; hr_overlay({x},{y})")]
        x, y = point(args, 18)
        speed = literal(args.get("speed", 0))
        if speed == -3:
            return [("write", f"hr_overlay({x},{y})")]
        number(speed, 0, 7, "window speed")
        return [("write", f"hr_overlay_move({x},{y},{speed})"), ("until", "!HR_OVERLAY_MOVING")]
