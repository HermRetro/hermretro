"""Map Studio commands to the translators that actually handle them."""

from . import (
    camera,
    dialogue,
    effects,
    engine_fields,
    flow,
    legacy,
    link,
    listeners,
    looks,
    motion,
    music,
    paths,
    palettes,
    presentation,
    projectiles,
    tiles,
    timing,
)
from .actor_events import ACTOR_CONDITIONS, ACTOR_EVENTS
from .catalog import string
from .scripts import ACTIONS, ASSIGNMENTS, CONDITIONS, FLAGS, SAVES


def group(commands, component, verify):
    aliases = {old for old, current in legacy.ALIASES.items() if current in commands}
    return dict(commands=sorted(set(commands) | aliases), inspect=component, verify=verify, route="import")


def groups():
    # Use the dispatch sets. Do not count the presence of a V3 API as
    # automatic translation. A particular project still needs preflight.
    yield group(legacy.LABELS, "tasks", "Check both sides of the jump. One jump takes a task step.")
    yield group({"EVENT_ACTOR_INVOKE"}, "actors", "Check the named actor's interaction and its local variables.")
    yield group({"EVENT_ACTOR_SET_ANIMATE"}, "animation", "Ignored in Studio 4.3. Use animation speed instead.")
    yield group(paths.COMMANDS, "tasks", "Check body position, direction and collisions after the move.")
    yield group(
        ACTOR_EVENTS - paths.COMMANDS - looks.COMMANDS - {"EVENT_ACTOR_SET_COLLISION_BOX"} | ACTOR_CONDITIONS,
        "actors",
        "Check actor state and position by source ID, including the collision box offset.",
    )
    yield group(effects.COMMANDS, "tasks", "Check the visible effect, sprite pressure and body position at each end.")
    yield group(
        looks.COMMANDS,
        "animation",
        "Check the frame, animation speed, direction and collision box after a sheet change.",
    )
    yield group(camera.COMMANDS, "camera", "Check camera_x and camera_y after both forward and reverse movement.")
    yield group(presentation.FADES, "transition", "Check the covered screen and the restored palette.")
    yield group(
        presentation.COMMANDS - presentation.FADES,
        "overlay",
        "Check hr_window_left, hr_window_top and hr_window_bottom in pixels.",
    )
    devices = {"EVENT_IF_DEVICE_GBA", "EVENT_IF_DEVICE_SGB", "EVENT_IF_COLOR_SUPPORTED"}
    yield group(devices, "api:device", "Check both branches on the selected hardware profiles.")
    yield group(
        ASSIGNMENTS | FLAGS.keys() | (CONDITIONS - ACTOR_CONDITIONS - devices) | {"EVENT_DATA_TABLE"},
        "numbers",
        "Check the destination field with p.name('variable',id) on both branches.",
    )
    yield group(SAVES, "save", "Reboot with just the battery. Check the slot, fields and resume path.")
    yield group(ACTIONS.keys() | {"EVENT_SWITCH_SCENE"}, "world", "Check destination room, arrival and return.")
    yield group(
        flow.FLOW | {"EVENT_WAIT", "EVENT_AWAIT_INPUT", "EVENT_GROUP", "EVENT_COMMENT"},
        "tasks",
        "Check the next step after each wait, loop or branch.",
    )
    yield group(timing.COMMANDS, "tasks", "Check script locks, controller state and cancellation on room exit.")
    yield group(listeners.COMMANDS, "api:g.listen", "Check repeat input, cancellation and room entry.")
    yield group({"EVENT_CALL_CUSTOM_EVENT"}, "api:events", "Check caller variables and actor parameters.")
    yield group({"EVENT_GBVM_SCRIPT"}, "api:gbvm", "Preflight supported opcodes and test the final variables.")
    yield group(
        dialogue.COMMANDS, "interface", "Check window position, selected label, closing button and result field."
    )
    yield group(
        {"EVENT_SOUND_PLAY_EFFECT", "EVENT_TEXT_SET_SOUND_EFFECT"},
        "audio",
        "Check effect ownership, routing and audible response.",
    )

    yield group({"EVENT_ACTOR_SET_COLLISION_BOX"}, "bodies", "Check the resized box at a wall and a doorway.")
    yield group(
        music.COMMANDS,
        "audio",
        "Check channel routing and playback across room changes.",
    )
    yield group(
        palettes.BACKGROUND | palettes.SPRITE,
        "palettes",
        "Inspect the selected palette on the final ROM.",
    )
    yield group(
        palettes.SGB,
        "api:device",
        "Check the hardware branch and fallback on a second model.",
    )
    yield group(
        motion.COMMANDS,
        "api:controller",
        "Check the controller change during play and after reentry.",
    )
    yield group(
        engine_fields.COMMANDS, "api:controller", "Check script values, movement and restart with the new setting."
    )
    yield group(link.COMMANDS, "cable", "Start the host first. Test both endpoints and disconnection.")
    yield group({"EVENT_PRINT"}, "printer", "Check printed pixels, busy state and error recovery.")
    yield group(
        projectiles.COMMANDS,
        "projectiles",
        "Check firing direction, lifetime, hit and destruction.",
    )
    yield group(
        tiles.COMMANDS,
        "tile_stream",
        "Verify tile indices, screen pixels and collision behavior.",
    )


def support(command):
    command = string(command, "Studio event").strip().upper()
    if not command.startswith("EVENT_"):
        command = "EVENT_" + command
    for info in groups():
        if command in info.pop("commands"):
            return {"command": command, **info}
    return dict(
        command=command,
        route="unmapped",
        inspect="api:events",
        verify="Check the command ID. Bind a custom event with extensions or port its behavior.",
    )
