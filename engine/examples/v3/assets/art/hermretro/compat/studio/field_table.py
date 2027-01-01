"""Writable GB Studio 4.3.2 settings in script units. Compilation flags are separate."""

# Studio positions use 32 subpixels per pixel. A velocity contributes twice
# its signed high byte in subpixels, i.e. the high byte in V3 sixteenths.
VELOCITY = {
    "walk_vel": "SPEED",
    "walk_acc": "ACCEL",
    "turn_acc": "TURN_RATE",
    "dec": "STOP_RATE",
    "run_vel": "RUN_TOP",
    "run_acc": "RUN_ACCEL",
    "min_vel": "MIN_SPEED",
    "grav": "GRAVITY",
    "max_fall_vel": "TERMINAL",
    "air_dec": "AIR_STOP_RATE",
    "jump_vel": "JUMP",
    "jump_hold_vel": "HOLD_SPEED",
    "hold_grav": "HOLD_GRAVITY",
    "run_boost": "RUN_BOOST",
    "wall_kick": "WALL_KICK",
    "wall_slide_vel": "SLIDE_SPEED",
    "float_vel": "FLOAT_SPEED",
    "climb_vel": "CLIMB_SPEED",
    "knockback_vel_x": "KNOCK_X",
    "knockback_vel_y": "KNOCK_Y",
    "blank_grav": "BLANK_GRAVITY",
    "jump_reduction": "JUMP_REDUCTION",
}
DIRECT = {
    "air_control": "AIR_CONTROL",
    "turn_control": "AIR_TURN",
    "camera_block": "CAMERA_BLOCK",
    "jump_hold_frames": "JUMP_HOLD",
    "coyote_frames": "COYOTE",
    "jump_buffer_frames": "BUFFER",
    "extra_jumps": "EXTRA_JUMPS",
    "wall_jump_max": "WALL_LIMIT",
    "wall_slide": "WALL_SLIDE",
    "drop_through_active": "DROP_ENABLED",
    "float_active": "FLOAT_ENABLED",
    "dash_active": "DASH_ENABLED",
    "dash_from": "DASH_STATES",
    "dash_mask": "DASH_MASK",
    "dash_frames": "DASH_TIME",
    "dash_ready_frames": "DASH_WAIT",
    "dash_deadzone": "DASH_ZONE",
    "dash_jump_from": "DASH_CANCEL",
    "knockback_frames": "KNOCK_TIME",
    "push_delay_frames": "PUSH_DELAY",
}

PLATFORM = dict(
    walk_vel=6400,
    walk_acc=152,
    min_vel=304,
    turn_acc=712,
    dec=208,
    grav=1792,
    max_fall_vel=20000,
    air_dec=208,
    air_control=1,
    turn_control=1,
    camera_block=0,
    run_vel=10496,
    run_acc=228,
    jump_vel=16384,
    jump_hold_vel=0,
    jump_hold_frames=1,
    hold_grav=512,
    run_boost=0,
    coyote_frames=2,
    jump_buffer_frames=2,
    extra_jumps=1,
    jump_reduction=0,
    wall_jump_max=1,
    wall_kick=600,
    wall_slide=0,
    wall_slide_vel=1792,
    drop_through_active=1,
    float_active=1,
    float_vel=912,
    climb_vel=4000,
    dash_active=1,
    dash_from=3,
    dash_mask=255,
    dash_dist=2048,
    dash_frames=15,
    dash_ready_frames=10,
    dash_deadzone=32,
    dash_jump_from=1,
    knockback_vel_x=8192,
    knockback_vel_y=16384,
    knockback_frames=30,
    blank_grav=0,
)
ADVENTURE = dict(
    walk_vel=4096,
    walk_acc=1024,
    dec=1024,
    turn_acc=712,
    run_vel=6144,
    run_acc=512,
    dash_active=1,
    dash_mask=255,
    dash_dist=2048,
    dash_frames=15,
    dash_ready_frames=10,
    dash_deadzone=32,
    push_delay_frames=5,
    knockback_vel_x=6144,
    knockback_vel_y=6144,
    knockback_frames=10,
)

SETTINGS = {
    **{"plat_" + k: v for k, v in PLATFORM.items()},
    **{"adv_" + k: v for k, v in ADVENTURE.items()},
    "topdown_grid": 8,
    "fade_style": 0,
    "shooter_scroll_speed": 32,
}
REGISTERS = {
    "plat_vel_x",
    "plat_vel_y",
    "adv_vel_x",
    "adv_vel_y",
    "plat_grounded",
    "plat_is_actor_attached",
    "plat_run_stage",
    "plat_jump_type",
    "plat_extra_jumps_counter",
    "plat_wall_jump_counter",
    "plat_wall_col",
    "plat_next_state",
    "adv_next_state",
}

LOCK = {"PLATFORM_CAMERA_LOCK_SCREEN_" + name: i for i, name in enumerate(("NONE", "LEFT", "RIGHT", "BOTH"))}
MODES = {"plat": "PLATFORMER", "adv": "TOPDOWN"}


def shape(key):
    if key.endswith("_deadzone"):
        return "int8_t"
    if key.endswith(("vel_x", "vel_y", "_dist")) or key.partition("_")[2] in VELOCITY:
        return "int16_t"
    return "uint8_t"


def initial(key, value):
    if key == "plat_camera_block" and isinstance(value, str) and value in LOCK:
        return LOCK[value]
    if type(value) is bool:
        return int(value)
    if type(value) is not int or not -32768 <= value <= 65535:
        raise ValueError(f"Expected an integer engine field value for {key}")
    size = shape(key)
    if size == "uint8_t":
        return value & 255
    if size == "int8_t":
        return (value + 128) % 256 - 128
    return (value + 32768) % 65536 - 32768
