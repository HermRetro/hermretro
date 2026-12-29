"""Route a Studio command to its built-in translator or to a small, named port."""

from . import camera, dialogue, flow, listeners, paths, presentation
from .actor_events import ACTOR_CONDITIONS, ACTOR_EVENTS
from .catalog import string
from .scripts import ACTIONS, ASSIGNMENTS, CONDITIONS, FLAGS, SAVES


def group(commands, component, verify, route="import"):
    return dict(commands=sorted(commands), inspect=component, verify=verify, route=route)


def port(names, component, verify):
    return group({"EVENT_" + key for key in names.split()}, component, verify, "port")


def groups():
    # Use the dispatch sets. Do not count the presence of a V3 API as
    # automatic translation. A particular project still needs preflight.
    yield group(paths.COMMANDS, "tasks", "Check body position, direction and collisions after the move.")
    yield group(
        ACTOR_EVENTS - paths.COMMANDS | ACTOR_CONDITIONS,
        "actors",
        "Check actor state and position by source ID, including the collision box offset.",
    )
    yield group({"EVENT_PLAYER_SET_SPRITE"}, "animation", "Check all directions and the original collision box.")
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
    yield group(listeners.COMMANDS, "api:g.listen", "Check repeat input, cancellation and room entry.")
    yield group({"EVENT_CALL_CUSTOM_EVENT"}, "api:events", "Check caller variables and actor parameters.")
    yield group({"EVENT_GBVM_SCRIPT"}, "api:gbvm", "Preflight supported opcodes and test the final variables.")
    yield group(
        dialogue.COMMANDS, "interface", "Check window position, selected label, closing button and result field."
    )
    yield group({"EVENT_SOUND_PLAY_EFFECT"}, "audio", "Check effect ownership, routing and audible response.")

    yield port("ACTOR_SET_COLLISION_BOX", "bodies", "Check the resized box at a wall and a doorway.")
    yield port(
        "ACTOR_EFFECTS ACTOR_EMOTE ACTOR_SET_ANIMATION_SPEED ACTOR_SET_FRAME ACTOR_SET_SPRITE ACTOR_SET_STATE HIDE_SPRITES SHOW_SPRITES",
        "animation",
        "Check the visible frame, facing and sprite pressure.",
    )
    yield port(
        "MUSIC_PLAY MUSIC_STOP MUTE_CHANNEL SET_MUSIC_ROUTINE TEXT_SET_SOUND_EFFECT",
        "audio",
        "Check channel routing and playback across room changes.",
    )
    yield port(
        "PALETTE_SET_BACKGROUND PALETTE_SET_SPRITE PALETTE_SET_UI PALETTE_SET_EMOTE",
        "palettes",
        "Inspect the selected palette on the final ROM.",
    )
    yield port(
        "SET_SGB_COLOR_AREA PALETTE_SET_SGB",
        "api:device",
        "Check the hardware branch and fallback on a second model.",
    )
    yield port(
        "ADVENTURE_STATE_SET PLATFORMER_STATE_SET PLAYER_BOUNCE REMOVE_ADVENTURE_CALLBACK_SCRIPT REMOVE_PLATFORMER_CALLBACK_SCRIPT SET_ADVENTURE_CALLBACK_SCRIPT SET_PLATFORMER_CALLBACK_SCRIPT",
        "motion",
        "Check the controller change during play and after reentry.",
    )
    yield port("ENGINE_FIELD_SET ENGINE_FIELD_STORE", "api:game", "Map the setting to the matching V3 system.")
    yield port("LINK_CLOSE LINK_HOST LINK_JOIN LINK_TRANSFER", "link", "Test both endpoints and disconnection.")
    yield port("PRINT", "printer", "Check printed pixels, busy state and error recovery.")
    yield port(
        "SET_FONT TEXT_DRAW TEXT_SET_ANIMATION_SPEED",
        "interface",
        "Check rendered labels, user input and the result field.",
    )
    yield port(
        "RATE_LIMIT SCENE_UPDATE_PAUSE SCENE_UPDATE_RESUME SCRIPT_LOCK SCRIPT_UNLOCK THREAD_START THREAD_STOP",
        "tasks",
        "Check task ownership and cleanup on room exit.",
    )
    yield port(
        "LAUNCH_PROJECTILE LAUNCH_PROJECTILE_SLOT LOAD_PROJECTILE_SLOT",
        "combat",
        "Check firing direction, lifetime, hit and destruction.",
    )
    yield port(
        "REPLACE_TILE_XY REPLACE_TILE_XY_SEQUENCE",
        "tile_stream",
        "Verify tile indices, screen pixels and collision behavior.",
    )
    yield port("SCENE_PUSH_STATE", "world", "Return through two rooms and check the player position.")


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
