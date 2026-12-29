"""Convert Studio's octal dialogue markers at the owning event, before pagination."""

import re

from ...interface.cues import TAG
from ...interface.positions import MOVE

KEYS = ("right", "left", "up", "down", "a", "b", "select", "start")


def button(match):
    bits = int(match[1], 8)
    if not 1 <= bits <= 255:
        raise ValueError("A Studio input stop needs a nonzero button mask")
    return "!I:" + "+".join(key for bit, key in enumerate(KEYS) if bits & (1 << bit)) + "!"


def cursor(match):
    x, y = int(match[2], 8), int(match[3], 8)
    if not (1 <= x <= 255 and 1 <= y <= 255):
        raise ValueError("Use nonzero byte coordinates in a Studio text cursor")
    if match[1] == "3":
        if x > 20 or y > 18:
            raise ValueError("Studio text cursor outside the 20 by 18 window")
        return f"!P:{x - 1},{y - 1}!"
    # GBVM reserves zero for end of string. Positive bytes are one-based.
    dx, dy = (value - 256 if value >= 128 else value - 1 for value in (x, y))
    return f"!R:{dx},{dy}!"


def controls(text):
    text = text.replace(r"\012", "\n")
    text = re.sub(r"\\00([34])\\([0-7]{3})\\([0-7]{3})", cursor, text)
    text = re.sub(r"\\006\\([0-7]{3})", button, text)
    return re.sub(r"\\001\\([0-7]{3})", lambda m: f"!S{(int(m[1], 8) - 1) & 7}!", text)


def check(text, dialogue):
    rest = MOVE.sub("", TAG.sub("", text)) if dialogue else text
    if re.search(r"\$[^ ]+\$|![A-Z][^!]*!|\\[0-9]{3}", rest):
        raise ValueError("Port dialogue control codes explicitly")
    return text
