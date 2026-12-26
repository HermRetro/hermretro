"""Play the same course in each server's own blank game, with its own art and physics defaults."""

from tests.support import encode_png

GAME_TYPES = ("TOPDOWN", "PLATFORM", "ADVENTURE", "SHMUP", "POINTNCLICK")


def door(call, scene, goal, **area):
    # 1.0.35 derives the script symbol from the name even across scenes.
    trigger = call("trigger_create", sceneId=scene["id"], name=f"To {goal['name']}", **area)["trigger"]
    call(
        "script_transition",
        target={"sceneId": scene["id"], "triggerId": trigger["id"]},
        destinationSceneId=goal["id"],
        x=6,
        y=6,
        direction="down",
    )


def course(call, game, kind):
    (start,) = call("project_inventory")["scenes"]
    if start["type"] != kind:
        raise ValueError(f"{kind}: expected a fresh {kind} start scene")
    finish = call("scene_create", name="Exit", type="TOPDOWN", backgroundId=start["backgroundId"])["scene"]
    destination = finish
    if kind == "SHMUP":
        # The template fits on one screen. A tall second level makes auto-scroll observable
        # through its own trigger, twenty tiles below the point where the ship spawns.
        strip = encode_png(160, 384, lambda x, y: (7, 24, 33, 255) if y % 32 < 8 else (224, 248, 207, 255))
        (game / "strip.png").write_bytes(strip)
        bg = call("asset_import", kind="background", sourcePath="strip.png", assetPath="assets/backgrounds/strip.png")
        destination = call("scene_create", name="Flight", type=kind, backgroundId=bg["id"], width=20, height=48)[
            "scene"
        ]
        door(call, destination, finish, x=1, y=26, width=18, height=2)
    door(call, start, destination, x=1, y=1, width=4, height=16)
    call(
        "collision_edit",
        sceneId=start["id"],
        edits=[
            {"shape": "rectangle", "x": 15, "y": 1, "width": 1, "height": 16, "value": 15},
            {"shape": "rectangle", "x": 1, "y": 15, "width": 18, "height": 1, "value": 15},
        ],
    )
    return start, destination, finish


def controls(kind, observe):
    x, y = observe("ready", 80 if kind == "PLATFORM" else 20)
    if kind == "TOPDOWN":
        tap = observe("tap", 3, "right")
        rest = observe("release", 14)
        if not x < tap[0] < x + 8 or rest != (x + 8, y):
            raise ValueError("TOPDOWN: releasing the button did not complete one grid step")
    elif kind == "PLATFORM":
        jump = observe("jump", 13, "a")
        landing = observe("land", 68)
        if y != 104 or jump[1] >= y or landing != (x, y):
            raise ValueError("PLATFORM: A did not jump from and return to the raised floor")
    elif kind == "SHMUP":
        up = observe("up", 16, "up")
        down = observe("down", 16, "down")
        if up != (x, y) or down != (x, y):
            raise ValueError("SHMUP: vertical input moved a ship locked to horizontal steering")
    elif kind in {"ADVENTURE", "POINTNCLICK"}:
        dx, dy = observe("diagonal", 16, "right", "up")
        if dx <= x or dy >= y:
            raise ValueError(f"{kind}: diagonal input did not move along both axes")
    else:
        raise ValueError(f"Unknown game type {kind}")


def route(kind, observe, hold, destination, finish):
    controls(kind, observe)
    stop = observe("stop", 92, "right")
    pressed = observe("hold", 30, "right")
    turn = observe("turn", 18, "left")
    # A 16px player stops against tile 15. The cursor ignores tile collisions
    # but cannot cross the screen edge. Neither may drift through its limit.
    limit = 144 if kind == "POINTNCLICK" else 104
    if stop[0] != limit or pressed != stop or turn[0] >= limit:
        raise ValueError(f"{kind}: expected to stop at x={limit}, hold, then turn left")

    if kind == "POINTNCLICK":
        hold(112, "left")
        hover = observe("hover", 124)
        if not 8 <= hover[0] < 40:
            raise ValueError("POINTNCLICK: the cursor missed the door")
        end = observe("click", 90, "a", scene=finish)
    else:
        hold(62, "left")
        end = observe("door", 124, scene=destination)
        if kind == "SHMUP":
            end = observe("auto-scroll", 280, scene=finish)
    if end != (48, 40):
        raise ValueError(f"{kind}: wrong player position in the exit scene")


def gameplay(call, game, kind):
    start, destination, finish = course(call, game, kind)
    build = call("rom_build", captureDebugArtifacts=True)
    call("emulator_run", romPath=build["outputPath"], debugMode="source")
    trace = {}

    def hold(frames, *buttons):
        step = call("emulator_step", buttons=list(buttons), frames=frames, includeImages=False)
        if step["romSha256"] != build["rom"]["sha256"] or set(step["sampledButtons"]) != set(buttons):
            raise ValueError(f"{kind}: wrong cartridge or input during {buttons}")
        return step["frame"]

    def observe(label, frames, *buttons, scene=start):
        frame = hold(frames, *buttons)
        debug = call("emulator_debug", variableIds=[], includeScene=True, referenceLimit=0)
        if debug["scene"]["sceneId"] != scene["id"]:
            raise ValueError(f"{kind}: expected scene {scene['name']} after {label}, got {debug['scene']['name']}")
        # Only the player is visible. The order of its two halves depends on
        # facing direction. Keep both coordinates without hashing the artwork.
        objects = call("emulator_inspect", view="oam", visibleOnly=True)["objects"]
        parts = [(obj["x"], obj["y"]) for obj in objects]
        if len(parts) != 2:
            raise ValueError(f"{kind}: expected a two-part player after {label}, got {parts}")
        trace[label] = {"frame": frame, "scene": scene["name"], "player": parts}
        return min(parts)

    try:
        route(kind, observe, hold, destination, finish)
    finally:
        call("emulator_close")
    return trace
