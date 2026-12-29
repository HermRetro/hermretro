"""Project-only GB Studio options. Keep their values separate from writable VM fields."""

from .catalog import string

# The first choice is the default. These are source identifiers, never C snippets.
AB = ("INPUT_A", "INPUT_B")
DASH = ("DASH_INPUT_DOUBLE_TAP", "DASH_INPUT_INTERACT", "DASH_INPUT_A", "DASH_INPUT_B")
CHOICES = {
    "INPUT_TOPDOWN_INTERACT": AB,
    "INPUT_ADVENTURE_INTERACT": AB,
    "INPUT_PLATFORM_INTERACT": (*AB, "INPUT_UP", "INPUT_DOWN"),
    "INPUT_PLATFORM_FORCE_TRIGGER": ("INPUT_UP_PRESSED", "INPUT_A_PRESSED", "INPUT_B_PRESSED", "FALSE"),
    "INPUT_PLATFORM_JUMP": (*AB, "INPUT_UP"),
    "INPUT_PLATFORM_RUN": ("INPUT_B", "INPUT_A"),
    "INPUT_ADVENTURE_RUN": ("INPUT_B", "INPUT_A"),
    "PLATFORM_RUN_STYLE": ("RUN_STYLE_DEFAULT", "RUN_STYLE_SMOOTH", "RUN_STYLE_INSTANT"),
    "INPUT_PLATFORM_DROP_THROUGH": (
        "DROP_THRU_INPUT_DOWN_JUMP_TAP",
        "DROP_THRU_INPUT_DOWN_HOLD",
        "DROP_THRU_INPUT_DOWN_TAP",
        "DROP_THRU_INPUT_DOWN_JUMP_HOLD",
    ),
    "INPUT_PLATFORM_FLOAT": ("FLOAT_INPUT_HOLD_JUMP", "FLOAT_INPUT_HOLD_UP"),
    "INPUT_PLATFORM_DASH": (*DASH, "DASH_INPUT_DOWN_JUMP"),
    "INPUT_ADVENTURE_DASH": DASH,
    "INPUT_ADVENTURE_MOVE_TYPE": ("MOVE_TYPE_8_WAY", "MOVE_TYPE_4_WAY"),
    "INPUT_ADVENTURE_DIRECTION_TYPE": ("DIRECTION_TYPE_4_WAY", "DIRECTION_TYPE_HORIZONTAL"),
    "SHOOTER_MOVEMENT_TYPE": ("MOVEMENT_TYPE_FREE", "MOVEMENT_TYPE_LOCK_PERPENDICULAR"),
    "SHOOTER_TRIGGER_ACTIVATION": ("ON_PLAYER_COLLISION", "ON_SCREEN_ENTER"),
    "SHOOTER_WALL_COLLISION_GROUP": (
        "COLLISION_GROUP_NONE",
        "COLLISION_GROUP_1",
        "COLLISION_GROUP_2",
        "COLLISION_GROUP_3",
    ),
    "PROJECTILES_COLLISION_SPREAD": ("SPREAD_4", "SPREAD_2", "EVERY_FRAME"),
}

FEATURES = {
    "PLATFORM": {
        "RUN": 1,
        "JUMP": 1,
        "COYOTE_TIME": 1,
        "DOUBLE_JUMP": 0,
        "WALL_JUMP": 0,
        "DROP_THROUGH": 1,
        "FLOAT": 0,
        "LADDERS": 1,
        "LADDERS_HOP": 1,
        "LADDERS_JUMP": 0,
        "LADDERS_DROP": 1,
        "LADDERS_WALK_OFF": 1,
        "DASH": 0,
        "DASH_USE_GRAVITY": 0,
        "SLOPES": 1,
        "KNOCKBACK": 1,
        "BLANK": 1,
    },
    "ADVENTURE": {"RUN": 0, "DASH": 0, "PUSH": 0, "KNOCKBACK": 1, "BLANK": 1},
}

ANIMATIONS = {
    "PLATFORM": ("FALL", "RUN", "JUMP", "WALL_SLIDE", "FLOAT", "LADDERS", "DASH", "KNOCKBACK", "BLANK"),
    "ADVENTURE": ("RUN", "DASH", "PUSH", "KNOCKBACK", "BLANK"),
}
SWITCHES = {f"FEAT_{mode}_{key}": value for mode, keys in FEATURES.items() for key, value in keys.items()}
STATES = {f"{mode}_{key}_ANIM" for mode, keys in ANIMATIONS.items() for key in keys}
DEFAULTS = {**SWITCHES, **{key: "" for key in STATES}, **{key: group[0] for key, group in CHOICES.items()}}


def option(key, value):
    if key in STATES:
        return string(value, key + " animation name", empty=True)
    if key in SWITCHES:
        if type(value) not in (bool, int) or value not in (0, 1):
            raise ValueError(f"Use 0 or 1 for {key}")
        return int(value)
    if key not in CHOICES:
        raise ValueError(f"Unknown engine setting {key}. Map custom fields in the game or plugin.")
    if value not in CHOICES[key]:
        raise ValueError(f"Choose {key} from {', '.join(CHOICES[key])}")
    return value
