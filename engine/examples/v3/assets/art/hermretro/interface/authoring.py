"""Precompiled text and meters for the hardware window."""

from ..compiler.contract import ident, number
from ..graphics.pixels import pixels
from . import pacing, stamps, typefaces
from .characters import alphabet
from .boxes import Box
from .dialogue import Message
from .layout import emit_interface
from .widgets import Label, Meter, Panel


class Interface:
    box = Box

    def __init__(self, game):
        self.game = game
        self.labels = []
        self.draws = {}
        self.eraser = False
        self.paced = self.animate = self.mute = False
        self.voices = {}
        self.messages = {}
        self.shortcuts = {}
        self.diagrams = {}
        self.glyphs = {}
        self.alphabet = None
        self.faces = {"base": None}
        self.face = None
        self.translations = {}
        self.locales = {}
        self.frames = {}
        self.portraits = {}
        self.auto_overlay = False
        self.can_dismiss = False
        self.replace_notices = False
        self.cursor = ">"
        self.rows = 0
        self.lines = 3
        self.proportional = False
        self.colors = "default"

    def style(self, *, palette="default", proportional=False, lines=3, cursor=">"):
        self.colors = palette
        self.lines = number(lines, 1, 16, "lines per page")
        self.proportional = proportional
        self.cursor = cursor
        return self

    def translate(self, translations):
        """Supply replacements for the desired locale at build time."""
        self.translations.update(translations)
        return self

    def locale(self, name, translations):
        """Add a selectable language. Untranslated text falls back to the base language."""
        if ident(name) in self.locales or name == "base":
            raise ValueError(f"Duplicate or reserved locale {name}")
        if not isinstance(translations, dict) or not all(
            isinstance(key, str) and isinstance(text, str) for key, text in translations.items()
        ):
            raise ValueError("Use a mapping of original text to translated text")
        self.locales[name] = dict(translations)
        self.game.use("interface")
        return f"hr_language(LANG_{name})"

    def frame(self, name, source=None, *, color=3):
        """Use a built-in border or the outer eight tiles of a 24×24 image."""
        if ident(name) in self.frames:
            raise ValueError(f"Duplicate dialogue frame {name}")
        self.frames[name] = source, number(color, 1, 3, "frame ink")
        self.game.use("interface")
        return f"hr_set_frame(FRAME_{name})"

    def localize(self, text):
        return self.translations.get(text, text)

    def portrait(self, name, source):
        """Use a window-only portrait without reserving sprite patterns or OAM."""
        if ident(name) in self.portraits:
            raise ValueError(f"Duplicate window portrait {name}")
        rows = pixels(source, self.game.art.colors(self.colors))
        if len(rows) > 128 or len(rows[0]) > 128:
            raise ValueError("Use a portrait at most 128 pixels wide and tall")
        self.portraits[name] = rows
        return name

    def font(self, name, source, *, first=32, mapping=None, table=None, default=False):
        """Register an 8px font sheet and return its run-time selection action."""
        return typefaces.add(self, name, source, first, mapping, table, default)

    def glyph(self, char, rows):
        if len(char) != 1 or len(rows) not in (7, 8):
            raise ValueError("Use one character and seven or eight rows of five bits")
        self.glyphs[char] = [number(row, 0, 31, "glyph row") for row in rows]
        return self

    def charset(self, characters):
        """Restrict :c fields to the supplied byte characters, saving tile slots."""
        self.alphabet = alphabet(characters)
        return self

    def label(self, text, *, row=0, when="1", align="left"):
        self.game.use("interface")
        self.labels.append(Label(text, row, when, align))
        return self

    def overlay(self, *, x=0, y=0, cutoff=144, messages=False):
        """Position and clip the hardware window in screen pixels. Keep dialogues at the bottom by default."""
        self.auto_overlay = False
        self.game.use("overlay", x=x, y=y, cutoff=cutoff, messages=messages)
        return self

    def pacing(self, ticks=1, *, enter=None, exit=None, fast=True):
        """Set ticks per glyph and optional panel speeds (0 fastest, 7 slowest)."""
        return pacing.pace(self, ticks, enter, exit, fast)

    def voice(self, name=None):
        """Use a named effect while letters appear. Omit the name for silent dialogue."""
        return pacing.voice(self, name)

    def draw(self, text, x, y, *, layer="background"):
        """Return an action that draws a snapshot at a tile coordinate until erased or the room changes."""
        return stamps.add(self, text, x, y, layer)

    def erase(self, layer="background"):
        """Remove the drawn text on one layer without changing the HUD or terrain."""
        self.game.use("interface")
        self.eraser = True
        return f"hr_erase_text({int(stamps.layer(layer))})"

    def fill(self, shade=0, *, rows=18, when="1"):
        """Fill the first rows of the hardware window before drawing subsequent widgets."""
        self.game.use("interface")
        self.labels.append(Panel(number(shade, 0, 3, "window shade"), number(rows, 1, 18, "rows") - 1, when))
        return self

    def meter(self, field, maximum, *, row=0, x=0, width=8, full="|", empty=".", when="1"):
        self.game.use("interface")
        self.labels.append(Meter(field, maximum, row, when, width, x, full, empty))
        return self

    def hearts(self, maximum, field="hero.health", **options):
        return self.meter(field, maximum, width=maximum, full="♥", **options)

    def dialogue(
        self,
        name,
        text,
        *,
        speaker="",
        portrait=None,
        box=None,
        frame=None,
        modal=True,
        duration=0,
        choices=None,
        speed=1,
        columns=1,
        cancel=False,
        on_close="",
        button=None,
        marks=None,
        marker="*",
        stay=False,
    ):
        self.game.use("interface")
        if ident(name) in self.messages:
            raise ValueError(f"Duplicate message {name}")
        if choices is not None and not isinstance(choices, dict):
            raise ValueError("Use a mapping of choice labels to actions, e.g. {'Yes':'ok=1','No':'ok=0'}")
        choices = choices or {}
        if box is None:
            box = Box()
        if not isinstance(box, Box):
            raise ValueError("Create a dialogue box with g.ui.box()")
        box.validate(self.game, modal, choices)
        if box.slide or box.studio_timing:
            pacing.window(self)
        if (box.position == "top" or box.width < 20) and "overlay" not in self.game.requested:
            self.game.use("overlay")
            self.auto_overlay = True
        number(duration, 0, 65534, "message duration")
        if type(modal) is not bool or (modal and duration):
            raise ValueError("Set modal=False for a timed message")
        if not modal and (choices or stay or cancel):
            raise ValueError("A nonmodal message cannot accept choices or cancel input")
        if not all(isinstance(label, str) and isinstance(code, str) for label, code in choices.items()):
            raise ValueError("Use strings for menu labels and actions")
        if marks is not None and (
            not isinstance(marks, dict)
            or marks.keys() - choices.keys()
            or not all(isinstance(v, str) and v.strip() for v in marks.values())
        ):
            raise ValueError("Menu marks need a condition for an existing option")
        if not isinstance(marker, str) or len(marker) != 1:
            raise ValueError("Use one character for the option marker")
        self.messages[name] = Message(
            name,
            text,
            speaker,
            portrait,
            choices,
            speed,
            columns,
            cancel,
            on_close,
            marks or {},
            marker,
            stay,
            frame,
            modal,
            duration,
            box,
        )
        if button:
            button = button.upper()
            if button not in ("START", "SELECT", "A", "B") or button in self.shortcuts:
                raise ValueError("Choose an unused menu key from start, select, A, B")
            self.shortcuts[button] = name
        return f"hr_show(MSG_{name})"

    def menu(
        self,
        name,
        options,
        *,
        title="",
        result=None,
        box=None,
        frame=None,
        button=None,
        columns=1,
        cancel=True,
        on_close="",
        marks=None,
        marker="*",
        stay=False,
    ):
        if result is not None:
            if not (
                isinstance(options, (tuple, list))
                and options
                and all(isinstance(label, str) and label.strip() for label in options)
                and len(set(options)) == len(options)
            ):
                raise ValueError("A result menu needs a list of distinct labels")
            if ident(result) not in self.game.fields:
                self.game.state(**{result: 0})
            options = {label: f"{result}={i}" for i, label in enumerate(options, 1)}
            on_close = f"if (selection == 255) {result}=0; {on_close}"
        return self.dialogue(
            name,
            title,
            choices=options,
            frame=frame,
            box=box,
            button=button,
            columns=columns,
            cancel=cancel,
            speed=0,
            on_close=on_close,
            marks=marks,
            marker=marker,
            stay=stay,
        )

    def pause(self, options, *, name="pause_menu", button="start", title="", columns=1):
        """A menu owns the gameplay lock until the selected action finishes or closes it."""
        return self.menu(name, options, title=title, button=button, columns=columns)

    def settings(self, name, switches, *, button=None, title="", marker="*", on_change=""):
        if not isinstance(switches, dict) or not switches:
            raise ValueError("Map each settings label to its own toggle field")
        actions = {}
        for label, key in switches.items():
            if ident(key) not in self.game.fields:
                self.game.state(**{key: 0})
            number(self.game.fields[key], 0, 1, key)
            actions[label] = f"{key} = !{key}; {on_change}"
        return self.menu(name, actions, button=button, title=title, marks=switches, marker=marker, stay=True)

    def compile(self, out, plan):
        if "interface" in plan.packages:
            emit_interface(self, out, plan)
