"""Keep font switches local to each dialogue paragraph, including wrapped lines."""

import re

FACE = r"![FV]:[A-Za-z][A-Za-z0-9_]*!"
SWITCH = re.compile(FACE)
VARIABLE = re.compile(r"!V:([A-Za-z][A-Za-z0-9_]*)!")


def carry(line):
    """A generated line or page starts with the preceding line's last face."""
    return next(reversed(SWITCH.findall(line)), "")


def variants(font, text):
    """A variable font needs one measured layout per selectable sheet."""
    names = set(VARIABLE.findall(text))
    if not names:
        return None, [text]
    if len(names) > 1:
        raise ValueError("Use one font field per dialogue line")
    field = names.pop()
    if field not in font.ui.game.fields:
        raise ValueError(f"Text font needs a game field, got {field}")
    return field, [VARIABLE.sub(f"!F:{name}!", text) for name in font.ui.faces]


def select(field, lines):
    if field is None:
        return lines[0]
    cases = [f"case {i}: {code} break;" for i, code in enumerate(lines)]
    # Unknown indices still show the first sheet so a bad value cannot hide a prompt.
    cases[0] = "default: overflow|=64; " + cases[0]
    return f"switch ((uint8_t){field}) {{ " + " ".join(cases) + " }"
