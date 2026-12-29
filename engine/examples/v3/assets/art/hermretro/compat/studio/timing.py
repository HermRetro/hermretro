"""Studio timing, script ownership and named background tasks."""

from math import ceil

from ...compiler.contract import number
from .catalog import symbol
from .values import literal

ACTIONS = {
    "EVENT_SCRIPT_LOCK": ("lock",),
    "EVENT_SCRIPT_UNLOCK": ("unlock",),
    "EVENT_SCENE_UPDATE_PAUSE": ("controller", False),
    "EVENT_SCENE_UPDATE_RESUME": ("controller", True),
}
BRANCHES = {"EVENT_RATE_LIMIT", "EVENT_THREAD_START"}
COMMANDS = ACTIONS.keys() | BRANCHES | {"EVENT_THREAD_STOP"}


def period(values, site, args):
    unit = args.get("units", "time")
    if unit not in ("frames", "time"):
        raise ValueError("Use frames or time for rate limits")
    raw = args.get(unit)
    if isinstance(raw, dict) and raw.get("type") == "constant":
        raw = int(values.value(raw, site))
    amount = literal(raw, fraction=unit == "time")
    return number(ceil(amount * 60) if unit == "time" else amount, 0, 32767, "rate limit in ticks")


def lower(game, catalog, values, site, cmd, args, branch):
    if cmd in ACTIONS:
        return [ACTIONS[cmd]]
    field = values.field(args.get("variable"), site)
    if cmd == "EVENT_THREAD_STOP":
        return [("terminate", field)]
    if cmd == "EVENT_RATE_LIMIT":
        frames = period(values, site, args)
        return [("rate", field, frames, branch("true"))]
    child = symbol("thread", site.path, "thread")
    room = catalog.name("scene", site.scene)
    steps = branch("true") or [("wait", 1)]
    launch = game.task(child, *steps, room=room, start=False, handle=field)
    catalog.diag.note("Each thread start site has one handle. A second start while busy keeps the current task.")
    # GB Studio releases one level of the calling script's lock on a fork.
    return [("unlock",), ("do", launch)]
