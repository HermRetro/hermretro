"""Convert Studio's octal dialogue markers at the owning event, before pagination."""

import re

from ...interface.cues import TAG

KEYS = ("right", "left", "up", "down", "a", "b", "select", "start")


def button(match):
    bits = int(match[1], 8)
    if not 1 <= bits <= 255:
        raise ValueError("A Studio input stop needs a nonzero button mask")
    return "!I:" + "+".join(key for bit, key in enumerate(KEYS) if bits & (1 << bit)) + "!"


def controls(text):
    text = text.replace(r"\012", "\n")
    text = re.sub(r"\\006\\([0-7]{3})", button, text)
    return re.sub(r"\\001\\([0-7]{3})", lambda m: f"!S{(int(m[1], 8) - 1) & 7}!", text)


def check(text, dialogue):
    rest = TAG.sub("", text) if dialogue else text
    if re.search(r"\$[^ ]+\$|![A-Z][^!]*!|\\[0-9]{3}", rest):
        raise ValueError("Port dialogue control codes explicitly")
    return text
