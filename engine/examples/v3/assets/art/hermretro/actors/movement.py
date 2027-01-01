"""Translate desired game feel to bounded fixed-point constants."""

from pathlib import Path

from ..compiler.contract import number
from ..compiler.emit import array
from . import handling
from .clips import motion_clips
from .prefabs import ALIASES, CONTROLS, index


def arc(height, apex):
    """Match an ascent under discrete gravity. First frame subtracts the full impulse."""
    speed = round(32 * height / (apex + 1))
    gravity = max(1, round(speed / apex))
    return speed, gravity


MOVEMENT = dict(
    speed=2,
    jump_height=28,
    time_to_apex=14,
    acceleration_frames=1,
    coyote_frames=5,
    jump_buffer=5,
    jump_distance=0,
    gravity=0,
    terminal=6,
    friction=4,
    grid=8,
    grid_delay=0,
    turn_buffer=0,
    reverse=False,
    auto_retry=False,
    restart=True,
    directions=8,
    steering=4,
    grip=10,
    fast_grip=0,
    gravity_direction="down",
    **handling.STEERING,
)


RANGES = (
    *handling.RANGES,
    ("speed", 1, 12),
    ("jump_height", 1, 96),
    ("time_to_apex", 4, 48),
    ("acceleration_frames", 1, 60),
    ("coyote_frames", 0, 60),
    ("jump_buffer", 0, 60),
    ("jump_distance", 0, 240),
    ("terminal", 1, 16),
    ("friction", 1, 128),
    ("gravity", 0, 64),
    ("grid", 1, 32),
    ("grid_delay", 0, 60),
    ("turn_buffer", 0, 32),
    ("steering", 1, 32),
    ("grip", 1, 128),
    ("fast_grip", 0, 128),
)


ABILITIES = dict(
    dash=dict(
        distance=24,
        frames=6,
        cooldown=24,
        button="b",
        from_state="any",
        axis="free",
        require_input=False,
        gravity=False,
        jump_after=0,
    ),
    double_jump=dict(extra=1, strength=100),
    wall_jump=dict(limit=0, kick=0, frames=4),
    push=dict(delay=0),
    carry={},
    float=dict(button="a", terminal=12),
    climb=dict(speed=0, jump=True, walk_off=True, drop=False, hop=0),
    stomp={},
    invert=dict(button="select"),
    run=dict(button="b", speed=0, acceleration_frames=0, style="hold", ramp="default"),
    ledge_grab={},
    slide=dict(speed=1),
    pull={},
    throw={"speed": 4, "distance": 32},
    dive=dict(button="a"),
)


def settings(actor):
    options = {**MOVEMENT, "speed": actor.values.get("speed", 2)}
    if extra := actor.tuning.keys() - options.keys():
        raise ValueError(f"Unknown movement settings {sorted(extra)}. Choose from {sorted(options)}")
    options.update(actor.tuning)
    for name, minimum, maximum in RANGES:
        number(options[name], minimum, maximum, name)
    if options["directions"] not in (4, 8):
        raise ValueError("Choose directions=4 or 8 for topdown movement")
    index(("up", "down", "left", "right"), options["gravity_direction"], "gravity direction")
    return options


def velocity(options):
    if options["jump_distance"]:
        return round(8 * options["jump_distance"] / options["time_to_apex"])
    return 16 * options["speed"]


def grid_timing(actor, controller, speed):
    """Use the same pixel rounding as grid.h when planning controller input."""
    options = MOVEMENT
    if actor and (controller or actor.values.get("controller")) == "grid":
        options = settings(actor)
    if speed is None:
        speed = (number(velocity(options), 1, 256, "speed in sixteenths") + 15) >> 4
    return number(speed, 1, 16, "grid speed"), options["grid"], options["grid_delay"]


def tuning(actors, out, plan, *, solid=False):
    actor = actors.player
    options = settings(actor)
    modes = []
    for room in actors.game.world.rooms:
        mode = room.controller or actor.values.get("controller", "topdown")
        modes.append(index(CONTROLS, ALIASES.get(mode, mode), "controller"))
    apex = options["time_to_apex"]
    speed = velocity(options)
    jump, gravity = arc(options["jump_height"], apex)
    acceleration = max(1, round(speed / options["acceleration_frames"]))
    abilities = {key: value.copy() for key, value in ABILITIES.items()}
    if unknown := actor.abilities.keys() - abilities.keys():
        raise ValueError(f"Unknown abilities {sorted(unknown)}. Use g.use for custom plugins.")
    defaults = 0
    constants = [f"#define HR_MODE_{CONTROLS[i].upper()} 1" for i in sorted(set(modes))]
    for i, (name, args) in enumerate(abilities.items()):
        bit = 1 << i
        constants.append(f"#define ABILITY_{name.upper()} {bit}u")
        if name in actor.abilities:
            given = actor.abilities[name]
            if extra := given.keys() - args.keys() - {"unlocked"}:
                raise ValueError(f"Unknown {name} options {sorted(extra)}")
            if given.get("unlocked", True):
                defaults |= bit
            args.update(given)
    actors.initial_abilities = defaults
    dash = abilities["dash"]
    frames = number(dash["frames"], 1, 60, "dash frames")
    if "throw" in actor.abilities and "carry" not in actor.abilities:
        raise ValueError("Add ability('carry') before throwing an object")
    buffered = options["grid_delay"] or options["turn_buffer"]
    if buffered and CONTROLS.index("grid") not in modes:
        raise ValueError("Use grid_delay and turn_buffer with a grid controller")
    live = actors.game.motion.tuning
    push_wait = abilities["push"]["delay"] or "PUSH_DELAY" in live.overrides
    dash_sample = bool(live.overrides.keys() & {"DASH_ZONE", "DASH_MASK"})
    tap = dash["button"] == "double_tap" or "DASH_TAP" in live.overrides
    # A grid repeat pause needs the crate identity even for immediate pushes.
    push_bytes = 4 if push_wait else int(bool(options["grid_delay"]))
    extra_controls = 6 + (2 if tap else 0) + int(dash_sample) + (4 if buffered else 0) + push_bytes
    extra_controls += int(options["axis_priority"] != "horizontal")
    extra_controls += int("STUDIO_GRID_SPEED" in live.expressions)
    extra_controls += 2 * int("STUDIO_POINTER_SPEED" in live.expressions)
    if solid and "STUDIO_ADVENTURE" in live.expressions:
        constants.append("#define HR_STUDIO_SOLID_CONTACT 1")
        extra_controls += 4
    plan.charge("motion", "wram", 48 + extra_controls)
    if "shooter" in plan.packages:
        out.remember(2, "scroll_x", "scroll_y")
        out.remember(1, "scroll_wait", "scroll_end", "scroll_paused", "scroll_wall")
        if plan.packages["shooter"].values["follow_arrival"]:
            out.remember(1, "scroll_heading")
            plan.charge("shooter", "wram", 1)
        if "STUDIO_SHIP_SPEED" in live.expressions:
            out.header += "\nextern uint8_t scroll_half_x, scroll_half_y;\n"
            out.remember(1, "scroll_half_x", "scroll_half_y")
            plan.charge("shooter", "wram", 2)
    values = dict(
        THROW_SPEED=number(abilities["throw"]["speed"], 1, 12, "throw speed"),
        THROW_DISTANCE=number(abilities["throw"]["distance"], 1, 192, "throw distance"),
        DIRECTIONS=options["directions"],
        STEERING=options["steering"],
        GRIP=options["grip"],
        FAST_GRIP=options["fast_grip"],
        FALL_DIRECTION="J_" + options["gravity_direction"].upper(),
        SPEED=number(speed, 1, 256, "speed in sixteenths"),
        JUMP=number(jump, 1, 384, "jump impulse"),
        GRAVITY=options["gravity"] or gravity,
        TERMINAL=options["terminal"] * 16,
        ACCEL=acceleration,
        COYOTE=options["coyote_frames"],
        BUFFER=options["jump_buffer"],
        RESTART=int(bool(options["restart"])),
        AUTO_RETRY=int(bool(options["auto_retry"])),
        FRICTION=options["friction"],
        GRID=options["grid"],
        GRID_DELAY=options["grid_delay"],
        TURN_BUFFER=options["turn_buffer"],
        INVERTED=int(bool(options["reverse"])),
        ABILITIES=defaults,
        KNOCK_X="(HR_PLATFORM_MODE ? 64 : 48)",
        KNOCK_Y="(HR_PLATFORM_MODE ? 128 : 48)",
        KNOCK_TIME="(HR_PLATFORM_MODE ? 30 : 10)",
        BLANK_GRAVITY=0,
        KNOCK_ENABLED=1,
        BLANK_ENABLED=1,
        JUMP_REDUCTION=0,
        CAMERA_BLOCK=0,
        DROP_ENABLED=1,
        WALL_SLIDE=0,
        FLOAT_ENABLED=1,
        DASH_ENABLED=1,
        DASH_STATES=7,
        DASH_MASK=255,
        DASH_ZONE=0,
        DASH_CANCEL=0,
        DASH_SAMPLE=int(dash_sample),
        HAS_DASH_TAP=int(tap),
        DASH=round(number(dash["distance"], 1, 128, "dash distance") * 16 / frames),
        DASH_TIME=frames,
        DASH_WAIT=number(dash["cooldown"], 0, 255, "dash cooldown"),
        **handling.steering(options, abilities, speed, acceleration),
        **handling.dash_policy(dash, frames),
        **handling.jumping(options, abilities, jump),
    )
    dynamic_jump = live.compile(values, out, plan)
    if "JUMP" in live.overrides:
        values["JUMP_RELEASE"] = f"((uint16_t)HR_JUMP * {options['jump_cut']}u / 100u)"
    constants.extend(f"#define HR_{key} {value}" for key, value in values.items())
    out.remember(19 + extra_controls, "hr_controls")
    out.remember(2, "abilities", "throttle")
    out.remember(
        1,
        "grounded",
        "facing",
        "jumps",
        "inverted",
        "carrying",
        "dashing",
        "on_ladder",
        "in_water",
        "hanging",
        "sliding",
        "diving",
        "gravity_dir",
        "heading",
        "thrown",
    )
    constants += [
        Path(__file__).with_name("controls.h").read_text(),
        "extern const uint8_t hr_mode[];",
        "extern uint16_t abilities;",
        "extern uint8_t grounded, facing, jumps, inverted;",
        "extern uint8_t carrying, dashing, on_ladder, in_water;",
        "extern uint8_t hanging, sliding, diving, gravity_dir, heading;",
        "extern int16_t throttle;",
        "extern uint8_t thrown;",
    ]
    constants.extend(motion_clips(actor))
    out.files["game_motion.c"] = '#include "art.h"\n'
    if not dynamic_jump and not options["gravity"] and any(CONTROLS[i] in ("platformer", "climb") for i in modes):
        # Round cumulative height, then difference. This preserves the requested
        # apex even for a long, shallow jump below one gravity unit per tick.
        height = options["jump_height"] * 16
        heights = [round(height * i * (2 * apex + 1 - i) / (apex * (apex + 1))) for i in range(apex + 1)]
        ascent = [b - a for a, b in zip(heights[:-1], heights[1:], strict=True)]
        constants += [f"#define HR_APEX {apex}", "extern const int16_t hr_ascent[];"]
        out.files["game_motion.c"] += array("hr_ascent", ascent, "int16_t")
    out.public("game_motion.h", "\n".join(constants))
    out.files["game_motion.c"] += array("hr_mode", modes)
