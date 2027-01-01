"""Translate runtime button and timer attachment, including rebinds inside branches."""

import math

from ...sequence.listeners import alarm_id
from .catalog import symbol
from .values import buttons, literal, mask

COMMANDS = {
    "EVENT_SET_INPUT_SCRIPT",
    "EVENT_REMOVE_INPUT_SCRIPT",
    "EVENT_SET_TIMER_SCRIPT",
    "EVENT_TIMER_RESTART",
    "EVENT_TIMER_DISABLE",
}


def period(args):
    if args.get("units") == "frames":
        frames = literal(args.get("frames", 30))
    else:
        frames = math.ceil(literal(args.get("duration", 10), fraction=True) * 60)
    # Studio timers count 16-frame ticks. V3 measures the interval from attachment.
    return 16 * min(255, max(1, (frames + 8) // 16))


def lower(game, catalog, site, cmd, args, branch):
    if cmd == "EVENT_REMOVE_INPUT_SCRIPT":
        game.tasks.listeners.buttons = True
        return [("write", f"hr_unlisten({mask(args.get('input'))})")]
    room = catalog.name("scene", site.scene)
    if cmd == "EVENT_SET_INPUT_SCRIPT":
        keys = buttons(args.get("input"))
        steps = branch("true") or [("wait", 1)]
        name = symbol("key", site.path, "input")
        bind = game.listen(
            name,
            *steps,
            button=keys,
            consume=args.get("override", True),
            room=room,
            start=False,
        )
        # Studio consumes overrides before moving, then executes the input
        # script against the completed controller update.
        game.tasks.listeners.after_movement(name)
        catalog.diag.note("A new input script replaces only the selected buttons. It runs on the next press.")
        return [("write", bind)]
    timer = alarm_id(args.get("timer", 1))
    if cmd == "EVENT_SET_TIMER_SCRIPT":
        steps = branch("script") or [("wait", 1)]
        bind = game.listen(
            symbol("timer", site.path, "timer"), *steps, timer=(timer, period(args)), room=room, start=False
        )
        catalog.diag.note("Timer intervals round to 16 frames as in Studio. The first interval starts on attachment.")
        return [("write", bind)]
    game.tasks.listeners.timers = True
    fn = "hr_reset_timer" if cmd == "EVENT_TIMER_RESTART" else "hr_cancel_timer"
    return [("write", f"{fn}({timer})")]
