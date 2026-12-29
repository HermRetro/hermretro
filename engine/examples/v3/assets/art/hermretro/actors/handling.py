"""Validated movement policies compiled into constants. Speeds use pixels per update."""

from ..compiler.contract import BUTTONS, number
from .prefabs import index

CURVE = dict(
    turn_frames=0,
    stop_frames=0,
    air_acceleration_frames=0,
    air_turn_frames=0,
    air_stop_frames=0,
    air_control=True,
    air_turn=True,
    brake_turn=False,
    start_speed=0,
)
STEERING = dict(
    **CURVE,
    face="move",
    axis_priority="horizontal",
    normalize_diagonal=False,
    jump_button="a",
    drop_button="down",
    object_button="b",
    drop_jump=False,
    drop_edge="auto",
    jump_hold=0,
    hold_gravity=0,
    hold_speed=0,
    jump_cut=50,
    run_boost=0,
)

RANGES = (
    ("turn_frames", 0, 60),
    ("stop_frames", 0, 60),
    ("air_acceleration_frames", 0, 60),
    ("air_turn_frames", 0, 60),
    ("air_stop_frames", 0, 60),
    ("start_speed", 0, 12),
    ("jump_hold", 0, 60),
    ("hold_gravity", 0, 64),
    ("hold_speed", 0, 24),
    ("jump_cut", 0, 100),
    ("run_boost", 0, 12),
)


def button(value, label, *, optional=False):
    if value is None and optional:
        return "0"
    if not isinstance(value, str) or value not in BUTTONS:
        raise ValueError(f"{label} needs a controller button, got {value!r}")
    return "J_" + value.upper()


def switch(value, label):
    if type(value) is not bool:
        raise ValueError(f"{label} needs True or False")
    return int(value)


def steering(options, abilities, speed, acceleration):
    def rate(key, default=acceleration):
        frames = options[key]
        return max(1, round(speed / frames)) if frames else default

    if options["start_speed"] * 16 > speed:
        raise ValueError("start_speed cannot exceed the horizontal speed")
    run = abilities["run"]
    top = number(run["speed"], 0, 16, "run speed") * 16
    frames = number(run["acceleration_frames"], 0, 60, "run acceleration_frames")
    if top and top < speed:
        raise ValueError("run speed cannot be slower than the walk speed")
    stop = rate("stop_frames")
    turn = rate("turn_frames")
    return dict(
        STEERING_TUNED=int(any(options[k] != value for k, value in CURVE.items()) or frames > 0),
        MIN_SPEED=options["start_speed"] * 16,
        TURN_RATE=turn,
        STOP_RATE=stop,
        AIR_ACCEL=rate("air_acceleration_frames"),
        AIR_TURN_RATE=rate("air_turn_frames", turn),
        AIR_STOP_RATE=rate("air_stop_frames", stop),
        AIR_CONTROL=switch(options["air_control"], "air_control"),
        AIR_TURN=switch(options["air_turn"], "air_turn"),
        BRAKE_TURN=switch(options["brake_turn"], "brake_turn"),
        FACING_POLICY=index(("move", "horizontal", "fixed"), options["face"], "facing policy"),
        AXIS_PRIORITY=index(("horizontal", "first", "recent"), options["axis_priority"], "axis priority"),
        NORMALIZE_DIAGONAL=switch(options["normalize_diagonal"], "normalize_diagonal"),
        RUN_BUTTON=button(run["button"], "run"),
        RUN_TOGGLE=index(("hold", "toggle"), run["style"], "run style"),
        RUN_RAMP=index(("default", "smooth", "instant"), run["ramp"], "run ramp"),
        RUN_TOP=top,
        RUN_ACCEL=max(1, round((top or speed * 1.5) / frames)) if frames else 0,
        OBJECT_BUTTON=button(options["object_button"], "carry and pull", optional=True),
        DIVE_BUTTON=button(abilities["dive"]["button"], "dive"),
        INVERT_BUTTON=button(abilities["invert"]["button"], "invert"),
    )


def dash_policy(dash, frames):
    grace = number(dash["jump_after"], 0, frames, "dash jump_after")
    return dict(
        DASH_TAP=int(dash["button"] == "double_tap"),
        DASH_BUTTON=0 if dash["button"] == "double_tap" else button(dash["button"], "dash"),
        DASH_FROM=index(("any", "ground", "air"), dash["from_state"], "dash from_state"),
        DASH_AXIS=index(("free", "horizontal", "vertical"), dash["axis"], "dash axis"),
        DASH_INPUT=switch(dash["require_input"], "dash require_input"),
        DASH_GRAVITY=switch(dash["gravity"], "dash gravity"),
        DASH_JUMP=grace,
    )


def jumping(options, abilities, impulse):
    extra = abilities["double_jump"]
    wall = abilities["wall_jump"]
    climb = abilities["climb"]
    if options["drop_jump"] and (not options["drop_button"] or not options["jump_button"]):
        raise ValueError("drop_jump requires both drop_button and jump_button")
    if (options["hold_gravity"] or options["hold_speed"]) and not options["jump_hold"]:
        raise ValueError("Set jump_hold to the number of updates affected by hold_gravity or hold_speed")
    return dict(
        JUMP_BUTTON=button(options["jump_button"], "jump_button", optional=True),
        DROP_BUTTON=button(options["drop_button"], "drop_button", optional=True),
        DROP_JUMP=switch(options["drop_jump"], "drop_jump"),
        DROP_EDGE=index(("auto", "hold", "tap"), options["drop_edge"], "drop edge"),
        JUMP_HOLD=options["jump_hold"],
        HOLD_GRAVITY=options["hold_gravity"],
        HOLD_SPEED=options["hold_speed"] * 16,
        JUMP_RELEASE=impulse * options["jump_cut"] // 100,
        RUN_BOOST=options["run_boost"] * 16,
        EXTRA_JUMPS=number(extra["extra"], 1, 32, "extra jumps"),
        EXTRA_IMPULSE=max(1, round(impulse * number(extra["strength"], 1, 100, "extra jump strength") / 100)),
        WALL_LIMIT=number(wall["limit"], 0, 255, "wall jump limit"),
        WALL_KICK=number(wall["kick"], 0, 12, "wall kick speed") * 16,
        WALL_FRAMES=number(wall["frames"], 0, 60, "wall kick frames"),
        SLIDE_SPEED=number(abilities["slide"]["speed"], 1, 16, "wall slide speed") * 16,
        FLOAT_BUTTON=button(abilities["float"]["button"], "float"),
        FLOAT_SPEED=number(abilities["float"]["terminal"], 0, 256, "float terminal"),
        CLIMB_SPEED=number(climb["speed"], 0, 12, "climb speed") * 16,
        CLIMB_JUMP=switch(climb["jump"], "ladder jump"),
        CLIMB_WALK=switch(climb["walk_off"], "ladder walk_off"),
        CLIMB_HOP=number(climb["hop"], 0, 12, "ladder hop") * 16,
        CLIMB_DROP=switch(climb["drop"], "ladder drop"),
        PUSH_DELAY=number(abilities["push"]["delay"], 0, 120, "push delay"),
    )
