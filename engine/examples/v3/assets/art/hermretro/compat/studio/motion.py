"""Map Studio controller edges to room-local, interruptible V3 tasks."""

from ...actors.state_events import ADVENTURE, PLATFORM
from .catalog import string, symbol
from .registers import register

ATTACH = {"EVENT_SET_ADVENTURE_CALLBACK_SCRIPT", "EVENT_SET_PLATFORMER_CALLBACK_SCRIPT"}
REMOVE = {"EVENT_REMOVE_ADVENTURE_CALLBACK_SCRIPT", "EVENT_REMOVE_PLATFORMER_CALLBACK_SCRIPT"}
COMMANDS = ATTACH | REMOVE | {"EVENT_ADVENTURE_STATE_SET", "EVENT_PLATFORMER_STATE_SET", "EVENT_PLAYER_BOUNCE"}


def lower(game, catalog, site, cmd, args, branch):
    scene_type = catalog.get("scene", site.scene)["type"]
    if cmd == "EVENT_PLAYER_BOUNCE":
        if scene_type != "PLATFORM":
            return []
        key = string(args.get("height", "medium"), "bounce height")
        if key not in ("low", "medium", "high"):
            raise ValueError("Choose low, medium or high for a bounce")
        # Studio writes a velocity word immediately. A jump request would
        # replace the next state and hide the impulse from this script.
        velocity = {"low": -8192, "medium": -16384, "high": -24576}[key]
        return [("do", register(game, "plat_vel_y", str(velocity)))]
    platform = "PLATFORMER" in cmd
    expected = "PLATFORM" if platform else "ADVENTURE"
    if scene_type != expected:
        raise ValueError(f"{cmd} needs a {expected} scene")
    states = PLATFORM if platform else ADVENTURE
    if cmd not in ATTACH | REMOVE:
        state = string(args.get("state", states[0]), "controller state")
        if state not in states:
            raise ValueError(f"{scene_type} states are {', '.join(states)}")
        return [("do", game.motion.set(state))]
    key = string(args.get("event", states[0] + "Start"), "controller event")
    if key != "dashReady" and key not in {s + suffix for s in states for suffix in ("Start", "End")}:
        raise ValueError(f"Unknown {scene_type} callback {key!r}")
    steps = branch("script") if cmd in ATTACH else []
    if not steps:
        return [("do", game.motion.off(key))]
    room = catalog.name("scene", site.scene)
    launch = game.task(symbol("move", site.path, key), *steps, room=room, start=False)
    return [("do", game.motion.on(key, launch, room=room, start=False))]
