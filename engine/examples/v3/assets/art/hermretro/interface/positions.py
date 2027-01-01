"""Place dialogue runs in tile coordinates without changing their reading order."""

import re
from dataclasses import dataclass
from itertools import pairwise
from string import Formatter

from ..compiler.contract import number
from . import cues, runs

MOVE = re.compile(r"!([PR]):(-?[0-9]{1,3}),(-?[0-9]{1,3})!")
BREAK = re.compile(MOVE.pattern + r"|\n")


@dataclass(frozen=True)
class Span:
    text: str
    row: int
    column: int
    width: int

    @property
    def offset(self):
        return self.row * 20 + self.column


def fixed_width(font, text):
    """A compile-time cursor cannot follow a runtime-dependent advance."""
    _, variants = runs.variants(font, text)
    if (
        any(spec == "d" for _, _, spec, _ in Formatter().parse(text))
        or len({cues.width(font, line) for line in variants}) > 1
    ):
        raise ValueError("Use a fixed-width field or an absolute !P:x,y! after variable-width text")
    return cues.width(font, text)


def positioned(text, font, origin, bounds):
    """An explicit cursor changes the next newline's left edge as well."""
    x, y = origin
    left, top, right, bottom = bounds
    anchor, active, start = x, "", 0
    parts = []
    for match in [*BREAK.finditer(text), None]:
        piece = text[start : match.start() if match else None]
        if "!P:" in piece or "!R:" in piece:
            raise ValueError("Use !P:x,y! or !R:dx,dy! with integer tile coordinates")
        if piece:
            parts.append((active + piece, x, y))
        if not match:
            break
        start = match.end()
        if match[0] == "\n":
            x, y = anchor, y + 1
        else:
            dx, dy = int(match[2]), int(match[3])
            if match[1] == "R":
                x += fixed_width(font, active + piece) + dx
                y += dy
            else:
                x, y = dx, dy
            anchor = x
        number(x, left, right - 1, "dialogue cursor column")
        number(y, top, bottom - 1, "dialogue cursor row")
        active = runs.carry(piece) or active
    number(len(parts), 1, 64, "positioned text runs")
    # A growing number may use the space before the next label, never overwrite it.
    result = []
    for line, x, y in parts:
        if sum(px == x and py == y for _, px, py in parts) != 1:
            raise ValueError("Positioned dialogue runs overlap. Use a retained page to replace text.")
        stop = min((px for _, px, py in parts if py == y and px > x), default=right)
        width = cues.width(font, line)
        if width > stop - x:
            raise ValueError(f"Text at ({x},{y}) needs {width} tiles, only {stop - x} available before the next edge")
        extra = 5 * sum(spec == "d" for _, _, spec, _ in Formatter().parse(line))
        result.append(Span(line, y, x, min(stop - x, width + extra)))
    return result, max(span.row for span in result) + 1


def draw(font, stops, spans):
    """Only backward jumps need temporary tiles. Reveal a packed line in script
    order, then scatter its visible cells before the border or portrait is drawn.
    """
    reorder = any(a.offset > b.offset for a, b in pairwise(spans))
    body, copies, used = [], [], 0
    for span in spans:
        at = used if reorder else span.offset
        row, col = divmod(at, 20)
        body.append(stops.draw(font, span.text, row, col, span.width))
        if reorder and span.width:
            copies.append(f"memcpy(hr_panel+{span.offset},hr_reading_order+{used},{span.width});")
            used += span.width
    if not used:
        return body, ""
    font.scratch = max(font.scratch, used)
    prefix = f"memcpy(hr_reading_order,hr_panel,{used}); memset(hr_panel,0,{used});"
    return body, " ".join([prefix, *copies])
