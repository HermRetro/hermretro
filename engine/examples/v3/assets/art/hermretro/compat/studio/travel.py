"""Translate destination tile expressions against the receiving player's hitbox."""

from .catalog import string
from .sprites import direction


def arrival(variables, players, site, args):
    target = string(args.get("sceneId"), "target scene")
    room = variables.catalog.name("scene", target)
    if target not in players:
        raise ValueError(f"Unavailable scene {room}")
    _, body, floor = players[target]
    face = "J_" + direction(args["direction"]).upper() if args.get("direction") else "facing"
    axes = [variables.value(args.get(axis, 0), site) for axis in "xy"]
    if all(value.removeprefix("-").isdecimal() for value in axes):
        x = int(axes[0]) * 8 + body.left
        y = int(axes[1]) * 8 + body.top
        if not floor.clear(body, x, y):
            raise ValueError(f"Arrival at {(x, y)} in {room} overlaps a wall or boundary")
        return f"hr_go(ROOM_{room},{x},{y}); hr_arrival_face={face}"

    # Read both expressions once, after the departure fade. Check raw tile
    # indices before scaling so a large signed word cannot wrap into the room.
    limits = []
    for axis, size, extent, offset in (
        ("x", floor.width, body.width, body.left),
        ("y", floor.height, body.height, body.top),
    ):
        low = -(offset // 8)
        high = (size * 8 - extent - offset) // 8
        limits.append(f"gs_tile_{axis}>={low} && gs_tile_{axis}<={high}")
    x = f"gs_tile_x*8+({body.left})"
    y = f"gs_tile_y*8+({body.top})"
    if not floor.stationary:
        limits.append(variables.game.world.clear(room, x, y, body.width, body.height))
    variables.catalog.diag.note(
        "A calculated arrival outside the map or inside solid terrain stays in the current room and sets overflow bit 8."
    )
    return (
        f"{{ int16_t gs_tile_x=({axes[0]}); int16_t gs_tile_y=({axes[1]}); "
        f"if ({' && '.join(limits)}) {{ hr_go(ROOM_{room},{x},{y}); hr_arrival_face={face}; }} "
        "else { overflow|=8; hr_screen_fade(HR_FADE_CLEAR,255); return 0; } }"
    )
