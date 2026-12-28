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
        self.diagrams = {}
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
