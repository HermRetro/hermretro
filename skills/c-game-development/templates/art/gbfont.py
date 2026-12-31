"""Turn custom compact bit rows into indexed glyphs for HUDs, tiles or title art."""

from collections.abc import Mapping

from .gbart import blank, blit


# Optional 5×7 starting alphabet from the HUD. Edit or replace individual glyphs.
HUD = {
    " ": [0, 0, 0, 0, 0, 0, 0],
    "0": [14, 17, 19, 21, 25, 17, 14],
    "1": [4, 12, 4, 4, 4, 4, 14],
    "2": [14, 17, 1, 2, 4, 8, 31],
    "3": [31, 2, 4, 2, 1, 17, 14],
    "4": [2, 6, 10, 18, 31, 2, 2],
    "5": [31, 16, 30, 1, 1, 17, 14],
    "6": [6, 8, 16, 30, 17, 17, 14],
    "7": [31, 1, 2, 4, 8, 8, 8],
    "8": [14, 17, 17, 14, 17, 17, 14],
    "9": [14, 17, 17, 15, 1, 2, 12],
    "A": [14, 17, 17, 31, 17, 17, 17],
    "B": [30, 17, 17, 30, 17, 17, 30],
    "C": [14, 17, 16, 16, 16, 17, 14],
    "D": [28, 18, 17, 17, 17, 18, 28],
    "E": [31, 16, 16, 30, 16, 16, 31],
    "F": [31, 16, 16, 30, 16, 16, 16],
    "G": [14, 17, 16, 23, 17, 17, 15],
    "H": [17, 17, 17, 31, 17, 17, 17],
    "I": [14, 4, 4, 4, 4, 4, 14],
    "J": [7, 2, 2, 2, 2, 18, 12],
    "K": [17, 18, 20, 24, 20, 18, 17],
    "L": [16, 16, 16, 16, 16, 16, 31],
    "M": [17, 27, 21, 21, 17, 17, 17],
    "N": [17, 17, 25, 21, 19, 17, 17],
    "O": [14, 17, 17, 17, 17, 17, 14],
    "P": [30, 17, 17, 30, 16, 16, 16],
    "Q": [14, 17, 17, 17, 21, 18, 13],
    "R": [30, 17, 17, 30, 20, 18, 17],
    "S": [15, 16, 16, 14, 1, 1, 30],
    "T": [31, 4, 4, 4, 4, 4, 4],
    "U": [17, 17, 17, 17, 17, 17, 14],
    "V": [17, 17, 17, 17, 17, 10, 4],
    "W": [17, 17, 17, 21, 21, 21, 10],
    "X": [17, 17, 10, 4, 10, 17, 17],
    "Y": [17, 17, 10, 4, 4, 4, 4],
    "Z": [31, 1, 2, 4, 8, 16, 31],
    "!": [4, 4, 4, 4, 4, 0, 4],
    "?": [14, 17, 1, 2, 4, 0, 4],
    ":": [0, 4, 4, 0, 4, 4, 0],
    "+": [0, 4, 4, 31, 4, 4, 0],
    "-": [0, 0, 0, 31, 0, 0, 0],
    ".": [0, 0, 0, 0, 0, 12, 12],
    "/": [1, 1, 2, 4, 8, 16, 16],
}


def glyphs(rows=None, width=5, *, ink=1, paper=0, scale=1):
    """Map each character to integer rows, leftmost pixel in the high bit of width."""
    if width < 1 or scale < 1:
        raise ValueError("Width and scale must be positive.")
    if rows is None:
        rows = HUD
    font = {}
    for char, bits in rows.items():
        image = []
        for row in bits:
            if not 0 <= row < (1 << width):
                raise ValueError(f"Check {char!r} against width {width}.")
            pixels = [ink if row & (1 << i) else paper for i in reversed(range(width)) for _ in range(scale)]
            image.extend(pixels.copy() for _ in range(scale))
        if not image:
            raise ValueError(f"Supply at least one row for {char!r}.")
        font[char] = image
    return font


def missing_glyphs(messages, font=None):
    """Return unsupported characters once each, in reading order."""
    if font is None:
        font = HUD
    if not isinstance(font, Mapping):
        raise ValueError("Supply a mapping from characters to glyphs.")
    if isinstance(messages, str):
        messages = [messages]
    if not isinstance(messages, (tuple, list)) or not all(isinstance(line, str) for line in messages):
        raise ValueError("Supply a string or list of strings to check glyphs.")
    return "".join(dict.fromkeys(c for line in messages for c in line if c not in font))


def text(font, message, *, gap=1, leading=1, paper=0):
    """Render a new grid. Supply your own glyphs for spaces and punctuation."""
    lines = message.split("\n")
    if gap < 0 or leading < 0 or not font:
        raise ValueError("Supply a font and nonnegative spacing.")
    if missing := missing_glyphs(lines, font):
        raise ValueError(f"Missing glyphs {missing!r}. Use capitals or extend the font.")
    height = max(map(len, font.values()))
    widths = [sum(len(font[c][0]) + gap for c in row) - gap for row in lines]
    image = blank(max(1, max(widths)), (height + leading) * len(lines) - leading, paper)
    for j, row in enumerate(lines):
        x = 0
        for c in row:
            blit(image, font[c], x, j * (height + leading))
            x += len(font[c][0]) + gap
    return image
