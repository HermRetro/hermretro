"""Bind Studio's per-controller feature switches without changing other rooms."""

from .field_table import MODES

ABILITIES = {
    "PLATFORM": ("RUN", "DOUBLE_JUMP", "WALL_JUMP", "FLOAT", "DASH", "LADDERS"),
    "ADVENTURE": ("RUN", "DASH", "PUSH"),
}
ROLES = {"PLATFORM": "plat", "ADVENTURE": "adv"}


def interact(options, style):
    return options.get(f"INPUT_{style}_INTERACT", "INPUT_A").removeprefix("INPUT_").lower()


def dash(fields, style, mode, prefix):
    options = fields.configured
    key = f"INPUT_{style}_DASH"
    binding = options[key]
    if binding == "DASH_INPUT_DOUBLE_TAP":
        fields.live.override("DASH_TAP", 1, mode)
    elif binding == "DASH_INPUT_DOWN_JUMP" and style == "PLATFORM":
        fields.live.override("DASH_BUTTON", "((held & J_DOWN) ? HR_JUMP_BUTTON : 0)", mode)
    elif binding in ("DASH_INPUT_A", "DASH_INPUT_B", "DASH_INPUT_INTERACT"):
        key_name = interact(options, style) if binding == "DASH_INPUT_INTERACT" else binding[-1]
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
    for style, features in ABILITIES.items():
        if style not in fields.scenes:
            continue
        prefix = ROLES[style]
        mode = MODES[prefix]
        known = []
        active = []
        for feature in features:
            macro = "ABILITY_" + ("CLIMB" if feature == "LADDERS" else feature)
            known.append(macro)
            if not options["FEAT_" + style + "_" + feature]:
                continue
            active.append(macro)
            if feature == "DASH":
                dash(fields, style, mode, prefix)
            elif feature == "RUN":
                key = options[f"INPUT_{style}_RUN"].removeprefix("INPUT_").lower()
                if key != "b":
                    fields.live.override("RUN_BUTTON", "J_" + key.upper(), mode)
            elif feature == "FLOAT":
                fields.needed.add("plat_float_vel")
            elif feature == "PUSH":
                fields.needed.add("adv_push_delay_frames")
        if style == "PLATFORM":
            jump = (
                options["INPUT_PLATFORM_JUMP"].removeprefix("INPUT_").lower() if options["FEAT_PLATFORM_JUMP"] else None
            )
            drop = options["INPUT_PLATFORM_DROP_THROUGH"]
            enabled = bool(options["FEAT_PLATFORM_DROP_THROUGH"])
            player.movement(
                jump_button=jump,
                drop_button="down" if enabled else None,
                drop_jump=bool(enabled and jump and drop == "DROP_THRU_INPUT_DOWN_JUMP_TAP"),
            )
            if "ABILITY_FLOAT" in active:
                hold = "up" if options["INPUT_PLATFORM_FLOAT"] == "FLOAT_INPUT_HOLD_UP" else jump or "a"
                player.ability("float", button=hold, unlocked=False)
        mask = "|".join(known)
        bits = "|".join(active) or "0"
        game.native(f"if(hr_mode[stage]==CONTROL_{mode}) abilities=(abilities & ~({mask})) | ({bits});", phase="enter")
