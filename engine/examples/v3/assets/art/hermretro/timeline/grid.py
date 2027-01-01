"""Turn a board into ordinary directional bindings, with no extra RAM or frame loop."""

from ..compiler.contract import number
from .controls import code
from .cursor import cursor


def _cells(values, count, label):
    if values is None:
        return {}
    if not isinstance(values, dict):
        raise ValueError(f"Give {label} as a mapping from cell index to C expression")
    return {number(i, 0, count - 1, label): code(value, label) for i, value in values.items()}


def grid(game, name, cols, rows, *, start, walls, gates, enter, after, when, sprite, at, step):
    """Apply gates before moving, then run just the destination's action, even if it teleports."""
    count = number(cols, 1, 160, "grid columns") * number(rows, 1, 144, "grid rows")
    if not isinstance(walls, (list, tuple, set, frozenset)):
        raise ValueError("Give walls as a sequence of cell indices")
    solid = {number(i, 0, count - 1, "wall") for i in walls}
    gates = _cells(gates, count, "gates")
    enter = _cells(enter, count, "enter")
    start = number(start, 0, count - 1, "grid start")
    unreachable = solid.intersection(gates.keys() | enter.keys() | {start})
    if unreachable:
        raise ValueError(f"Cell {min(unreachable)} is a wall. Move the start, gate or entry action.")

    def allowed(destination):
        tests = [f"{destination}!={cell}" for cell in sorted(solid)]
        tests.extend(f"({destination}!={cell} || ({test}))" for cell, test in sorted(gates.items()))
        return " && ".join(tests)

    suffix = ""
    if enter:
        cases = [f"case {cell}: {{ {action}; }} break;" for cell, action in sorted(enter.items())]
        suffix = f"switch ({name}) {{\n" + "\n".join(cases) + "\n}"
    if after != "":
        suffix += "\n" + code(after, "after")
    return cursor(game, name, cols, rows, start, when, False, suffix, sprite, at, step, allowed=allowed)
