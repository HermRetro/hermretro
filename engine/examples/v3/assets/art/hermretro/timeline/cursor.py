"""Turn an ordinary game field into a press-driven menu or puzzle selection."""

from ..compiler.contract import ident, number
from .controls import code


def _pair(value, label, low):
    if not isinstance(value, (tuple, list)) or len(value) != 2:
        raise ValueError(f"Give cursor {label} as a pixel pair")
    return tuple(number(v, low, limit, "cursor " + label) for v, limit in zip(value, (159, 143), strict=True))


def _move(name, at_edge, delta, span, wrap):
    def shift(distance):
        op = "+=" if distance > 0 else "-="
        return f"{name}{op}{abs(distance)}"

    if not wrap:
        return f"!({at_edge})", shift(delta)
    return f"if ({at_edge}) {{ {shift(delta * (1 - span))}; }} else {{ {shift(delta)}; }}"


def cursor(game, name, cols, rows, start, when, wrap, after, sprite, at, step, *, allowed=None):
    name = ident(name)
    cols = number(cols, 1, 160, "cursor columns")
    rows = number(rows, 1, 144, "cursor rows")
    count = number(cols * rows, 2, 160 * 144, "cursor cells")
    start = number(start, 0, count - 1, "cursor start")
    if type(wrap) is not bool:
        raise ValueError("Choose wrap=True or False")
    when = code(when, "cursor condition")
    if after != "":
        after = code(after, "cursor after")
    x, y = _pair(at, "at", 0)
    dx, dy = _pair((step, step) if type(step) is int else step, "step", 1)
    if sprite is not None:
        ident(sprite)
        if x + (cols - 1) * dx >= 160 or y + (rows - 1) * dy >= 144:
            raise ValueError("Cursor anchors must fit on screen. Reduce step or change at.")

    # One signed word doubles as the selection index for saves, undo and tests.
    buttons = {}
    if cols > 1:
        buttons["left"] = _move(name, f"{name}%{cols}==0", -1, cols, wrap)
        buttons["right"] = _move(name, f"{name}%{cols}=={cols - 1}", 1, cols, wrap)
    if rows > 1:
        buttons["up"] = _move(name, f"{name}<{cols}", -cols, rows, wrap)
        buttons["down"] = _move(name, f"{name}>={count - cols}", cols, rows, wrap)
    if allowed:
        offsets = {"left": -1, "right": 1, "up": -cols, "down": cols}
        for key, (inside, action) in buttons.items():
            guard = allowed(f"({name}{offsets[key]:+d})")
            if guard:
                buttons[key] = (f"{inside} && {guard}", action)
    game.state(**{name: start})
    game.controls(when, after=after, **buttons)
    if sprite is not None:
        game.draw(sprite, f"{x}+({name}%{cols})*{dx}", f"{y}+({name}/{cols})*{dy}", when=when)
    return game
