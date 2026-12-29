"""Bind Studio's per-controller feature switches without changing other rooms."""

from .field_table import MODES

FEATURES = {
    "PLATFORM": {"RUN": True, "DOUBLE_JUMP": False, "WALL_JUMP": False, "FLOAT": False, "DASH": False, "LADDERS": True},
    "ADVENTURE": {"RUN": False, "DASH": False, "PUSH": False},
}
ROLES = {"PLATFORM": "plat", "ADVENTURE": "adv"}
BUTTONS = {"INPUT_A": "a", "INPUT_B": "b", "INPUT_UP": "up", "INPUT_DOWN": "down"}


def button(options, key, default):
    source = options.get(key, default)
    if not isinstance(source, str) or source not in BUTTONS:
        raise ValueError(f"Unknown {key} button {source!r}")
    return BUTTONS[source]


def dash(fields, style, mode, prefix):
    options = fields.configured
    key = f"INPUT_{style}_DASH"
    binding = options.get(key, "DASH_INPUT_DOUBLE_TAP")
    if binding == "DASH_INPUT_DOUBLE_TAP":
        fields.live.override("DASH_TAP", 1, mode)
    elif binding == "DASH_INPUT_DOWN_JUMP" and style == "PLATFORM":
        fields.live.override("DASH_BUTTON", "((held & J_DOWN) ? HR_JUMP_BUTTON : 0)", mode)
    elif binding in ("DASH_INPUT_A", "DASH_INPUT_B", "DASH_INPUT_INTERACT"):
        key_name = (
            button(options, "INPUT_" + style + "_INTERACT", "INPUT_A")
            if binding == "DASH_INPUT_INTERACT"
            else binding[-1]
        )
        fields.live.override("DASH_BUTTON", "J_" + key_name.upper(), mode)
    else:
        raise ValueError(f"Unknown {key} binding {binding!r}")
    fields.needed.update(prefix + "_" + key for key in ("dash_frames", "dash_ready_frames", "dash_deadzone"))
    if style == "PLATFORM":
        fields.needed.update(("plat_dash_from", "plat_dash_jump_from"))


def configure(fields):
    game = fields.game
    player = game.actors.player
    if not player:
        return
    options = fields.configured
    for style, features in FEATURES.items():
        if style not in fields.scenes:
            continue
        prefix = ROLES[style]
        mode = MODES[prefix]
        known = []
        active = []
        for feature, default in features.items():
            macro = "ABILITY_" + ("CLIMB" if feature == "LADDERS" else feature)
            known.append(macro)
            if not options.get("FEAT_" + style + "_" + feature, default):
                continue
            active.append(macro)
            if feature == "DASH":
                dash(fields, style, mode, prefix)
            elif feature == "RUN":
                key = button(options, "INPUT_" + style + "_RUN", "INPUT_B")
                if key != "b":
                    fields.live.override("RUN_BUTTON", "J_" + key.upper(), mode)
            elif feature == "FLOAT":
                fields.needed.add("plat_float_vel")
            elif feature == "PUSH":
                fields.needed.add("adv_push_delay_frames")
        if style == "PLATFORM":
            jump = button(options, "INPUT_PLATFORM_JUMP", "INPUT_A") if options.get("FEAT_PLATFORM_JUMP", 1) else None
            drop = options.get("INPUT_PLATFORM_DROP_THROUGH", "DROP_THRU_INPUT_DOWN_JUMP_TAP")
            enabled = bool(options.get("FEAT_PLATFORM_DROP_THROUGH", 1))
            player.movement(
                jump_button=jump,
                drop_button="down" if enabled else None,
                drop_jump=bool(enabled and jump and drop == "DROP_THRU_INPUT_DOWN_JUMP_TAP"),
            )
            if "ABILITY_FLOAT" in active:
                hold = "up" if options.get("INPUT_PLATFORM_FLOAT") == "FLOAT_INPUT_HOLD_UP" else jump or "a"
                player.ability("float", button=hold, unlocked=False)
        mask = "|".join(known)
        bits = "|".join(active) or "0"
        game.native(f"if(hr_mode[stage]==CONTROL_{mode}) abilities=(abilities & ~({mask})) | ({bits});", phase="enter")
