"""Precompiled text and meters for the hardware window."""

from ..compiler.contract import ident, number
from .dialogue import Message
from .layout import emit_interface
from .widgets import Label, Meter


class Interface:
    def __init__(self, game):
        self.game = game
        self.labels = []
        self.messages = {}
        self.shortcuts = {}
        self.glyphs = {}
        self.translations = {}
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

    def localize(self, text):
        return self.translations.get(text, text)

    def glyph(self, char, rows):
        if len(char) != 1 or len(rows) not in (7, 8):
            raise ValueError("Use one character and seven or eight rows of five bits")
        self.glyphs[char] = [number(row, 0, 31, "glyph row") for row in rows]
        return self

    def label(self, text, *, row=0, when="1", align="left"):
        self.game.use("interface")
        self.labels.append(Label(text, row, when, align))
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
        choices=None,
        speed=1,
        columns=1,
        cancel=False,
        on_close="",
        button=None,
    ):
        self.game.use("interface")
        if ident(name) in self.messages:
            raise ValueError(f"Duplicate message {name}")
        if choices is not None and not isinstance(choices, dict):
            raise ValueError("Use a mapping of choice labels to actions, e.g. {'Yes':'ok=1','No':'ok=0'}")
        self.messages[name] = Message(
            name, text, speaker, portrait, choices or {}, speed, columns, cancel, on_close
        )
        if button:
            button = button.upper()
            if button not in ("START", "SELECT", "A", "B") or button in self.shortcuts:
                raise ValueError("Choose an unused menu key from start, select, A, B")
            self.shortcuts[button] = name
        return f"hr_show(MSG_{name})"

    def menu(self, name, options, *, title="", button=None, columns=1, cancel=True, on_close=""):
        return self.dialogue(
            name,
            title,
            choices=options,
            button=button,
            columns=columns,
            cancel=cancel,
            speed=0,
            on_close=on_close,
        )

    def compile(self, out, plan):
        if "interface" in plan.packages:
            emit_interface(self, out, plan)
