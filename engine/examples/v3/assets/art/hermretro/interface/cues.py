"""Compile text pacing and input stops to page-local tile boundaries."""

import re
from dataclasses import replace

from ..compiler.contract import BUTTONS, number
from . import runs

TAG = re.compile(r"!(?:S[0-7]|W:[0-9]{1,5}[fs]|[KI]:[A-Za-z+]+|T:[A-Za-z][A-Za-z0-9_]*)!|" + runs.FACE)


def chunks(font, text):
    """Use identical boundaries for word wrapping and tile emission."""
    current, cursor = font, 0
    for match in TAG.finditer(text):
        token = match[0][1:-1]
        change = token.startswith("F:")
        yield current, text[cursor : match.start()], None if change else token
        if change:
            current = font.alternate(token[2:])
        cursor = match.end()
    yield current, text[cursor:], None


def width(font, text):
    _, lines = runs.variants(font, text)
    return max(sum(face.width(part) for face, part, _ in chunks(font, line)) for line in lines)


def action(tag, game):
    if tag[0] == "W":
        frames = int(tag[2:-1]) * (60 if tag[-1] == "s" else 1)
        return "HR_TEXT_DELAY", number(frames, 0, 65535, "text wait")
    if tag[0] in "KI":
        buttons = tag[2:].lower().split("+")
        if any(k not in BUTTONS for k in buttons):
            raise ValueError(f"Unknown text button in {tag}")
        mode = "HR_TEXT_KEY" if tag[0] == "K" else "HR_TEXT_INPUT"
        return mode, "|".join("J_" + k.upper() for k in buttons)
    if tag[0] == "T":
        variable = tag[2:]
        if variable not in game.fields:
            raise ValueError(f"Text speed needs a game field, got {variable}")
        return "HR_TEXT_TEMPO", variable
    speed = int(tag[1])
    return "HR_TEXT_RATE", 1 << (speed - 1) if speed else 0


class Cues:
    def __init__(self, modal):
        self.modal = modal
        self.count = 0
        self.code = []

    def draw(self, font, text, row, margin, width):
        field, lines = runs.variants(font, text)
        layouts = []
        for line in lines:
            self.code = []
            body = font.line(line, row, indent=margin, columns=width, cues=self)
            layouts.append(" ".join([body, *self.code]))
        # Substituting a face changes tile positions but never the cue sequence.
        self.count += len(self.code)
        return runs.select(field, layouts)

    def layout(self, font, text, offset):
        """Keep each field's position relative to the start of the complete line."""
        tiles = []
        fields = []
        for face, part, token in chunks(font, text):
            run, dynamic = face.layout(part)
            name = face.name if face is not font else None
            fields.extend(replace(item, column=item.column + len(tiles), face=name) for item in dynamic)
            tiles.extend(run)
            if token is None:
                continue
            mode, value = action(token, font.ui.game)
            if mode == "HR_TEXT_DELAY" and not value:
                continue
            if not self.modal and mode in ("HR_TEXT_KEY", "HR_TEXT_INPUT"):
                raise ValueError("Use a modal dialogue for button waits")
            position = str(offset + len(tiles))
            for item in fields:
                if item.flexible:
                    position += f"+hr_decimal_width({item.name})-1"
            index = number(self.count + len(self.code), 0, 31, "text cue index")
            self.code.append(f"hr_text_cue({index}, {position}, {mode}, {value});")
        return tiles, fields


def compile_cues(out, plan):
    plan.charge("interface", "wram", 4)
    out.remember(1, "hr_text_step", "hr_text_button")
    out.remember(2, "hr_text_wait")
    out.header += """
#define HR_TEXT_CUES 1
enum { HR_TEXT_RATE, HR_TEXT_TEMPO, HR_TEXT_DELAY, HR_TEXT_KEY, HR_TEXT_INPUT };
extern uint8_t hr_text_step, hr_text_button;
extern uint16_t hr_text_wait;
void hr_text_cue(uint8_t index, uint16_t at, uint8_t kind, uint16_t value) BANKED;
"""
