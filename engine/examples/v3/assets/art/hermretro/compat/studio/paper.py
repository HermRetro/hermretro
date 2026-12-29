"""Route a screen print to its success or failure branch."""

from ...compiler.contract import number
from .values import literal


def lower(game, catalog, args, branch):
    source = args.get("source", "background")
    feed = number(literal(args.get("margin", 2)), 0, 20, "printer margin") & 15
    y, height = 0, 18
    if source == "overlay":
        y = literal(args.get("y", 0))
        height = number(literal(args.get("height", 18)), 2, 18, "printer height")
        if height & 1:
            catalog.diag.note("The printer takes pairs of tile rows. An odd final row is omitted.")
            height -= 1
    action = game.printer.capture(source, y=y, height=height, margin=feed)
    idle = ("until", "print_state!=PRINT_BUSY")
    failure = [] if args.get("__disableElse") else branch("false")
    return [idle, ("do", action), idle, ("if", "print_state==PRINT_DONE", branch("true"), failure)]
