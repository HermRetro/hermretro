"""Compile text pacing and input stops to page-local tile boundaries."""

import re
from dataclasses import replace

from ..compiler.contract import BUTTONS, number

TAG = re.compile(r"!(?:S[0-7]|W:[0-9]{1,5}[fs]|[KI]:[A-Za-z+]+|T:[A-Za-z][A-Za-z0-9_]*)!")


def width(font, text):
    # Start a fresh tile at each boundary, including in proportional text.
    return sum(font.width(part) for part in TAG.split(text) if part)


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
        self.code = []

    def layout(self, font, text, offset):
        """Keep each field's position relative to the start of the complete line."""
        tiles = []
        fields = []
        cursor = 0
        for token in TAG.finditer(text):
            run, dynamic = font.layout(text[cursor : token.start()])
            fields.extend(replace(item, column=item.column + len(tiles)) for item in dynamic)
            tiles.extend(run)
            cursor = token.end()
            mode, value = action(token[0][1:-1], font.ui.game)
            if mode == "HR_TEXT_DELAY" and not value:
                continue
            if not self.modal and mode in ("HR_TEXT_KEY", "HR_TEXT_INPUT"):
                raise ValueError("Use a modal dialogue for button waits")
            position = str(offset + len(tiles))
            for item in fields:
                if item.flexible:
                    position += f"+hr_decimal_width({item.name})-1"
            index = number(len(self.code), 0, 31, "text cue index")
            self.code.append(f"hr_text_cue({index}, {position}, {mode}, {value});")
        run, dynamic = font.layout(text[cursor:])
        fields.extend(replace(item, column=item.column + len(tiles)) for item in dynamic)
        return tiles + run, fields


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
