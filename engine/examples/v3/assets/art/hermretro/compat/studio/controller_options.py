"""Bind Studio's per-controller feature switches without changing other rooms."""

from .field_table import DIRECT, MODES, SETTINGS, VELOCITY

ABILITIES = {
    "PLATFORM": ("RUN", "DOUBLE_JUMP", "WALL_JUMP", "FLOAT", "DASH", "LADDERS"),
    "ADVENTURE": ("RUN", "DASH", "PUSH"),
}
ROLES = {"PLATFORM": "plat", "ADVENTURE": "adv"}


def steering(fields, style):
    """Accumulate velocity in Studio words. Keep untouched settings out of RAM."""
    prefix = ROLES[style]
    fields.live.expressions["STUDIO_MOTION"] = 1
    fields.live.expressions["STUDIO_" + style] = 1
    fields.live.register(f"gs_{prefix}_vel_x", 0)
    fields.live.register(f"gs_{prefix}_vel_y", 0)
    for axis in ("x", "y"):
        fields.live.register(f"gs_half_{axis}", 0, "uint8_t")
    keys = ["walk_vel", "walk_acc", "turn_acc", "dec", "run_vel", "run_acc"]
    if style == "PLATFORM":
        fields.live.register("gs_jump_phase", 0, "uint8_t")
        fields.live.expressions["STUDIO_BUFFER"] = "HR_BUFFER" if fields.configured["FEAT_PLATFORM_COYOTE_TIME"] else 0
        if fields.configured["FEAT_PLATFORM_WALL_JUMP"]:
            fields.live.register("gs_wall_grace", 0, "uint8_t")
            fields.live.expressions["STUDIO_WALL_JUMP"] = 1
            keys.append("wall_kick")
        if "plat_run_boost" in fields.needed:
            fields.live.register("gs_jump_force", 0)
            keys.append("run_boost")
        keys.extend(
            (
                "min_vel",
                "air_dec",
                "grav",
                "max_fall_vel",
                "jump_vel",
                "jump_hold_vel",
                "hold_grav",
                "jump_reduction",
                "wall_slide_vel",
                "float_vel",
            )
        )
    for key in keys:
        name = f"{prefix}_{key}"
        value = f"(gs_{name}<0 ? 0 : gs_{name})" if name in fields.needed else SETTINGS[name]
        fields.live.expressions[name.upper()] = value


def defaults(fields, style):
    # Studio uses its engine rates even when the project omits the whole
    # settings file. Keep untouched defaults in ROM, never in the save state.
    prefix = ROLES[style]
    keys = ["walk_vel", "walk_acc", "turn_acc", "dec"]
    if fields.configured[f"FEAT_{style}_RUN"]:
        keys.extend(("run_vel", "run_acc"))
    if style == "PLATFORM":
        keys.extend(
            (
                "min_vel",
                "grav",
                "max_fall_vel",
                "air_dec",
                "jump_vel",
                "jump_hold_frames",
                "hold_grav",
                "jump_buffer_frames",
            )
        )
        if fields.configured["FEAT_PLATFORM_WALL_JUMP"]:
            keys.extend(("wall_jump_max", "wall_kick", "wall_slide_vel"))
    for key in keys:
        name = f"{prefix}_{key}"
        if name in fields.needed:
            continue
        value = SETTINGS[name]
        if key in VELOCITY:
            fields.live.override(VELOCITY[key], value >> 8, MODES[prefix])
        else:
            fields.live.override(DIRECT[key], value, MODES[prefix])


def shooter(fields, direction, speed):
    options = fields.configured
    group = options["SHOOTER_WALL_COLLISION_GROUP"]
    fields.live.expressions["STUDIO_SHIP_SPEED"] = speed
    fields.game.use(
        "shooter",
        direction=direction,
        aim="strafe",
        follow_arrival=True,
        movement="free" if options["SHOOTER_MOVEMENT_TYPE"] == "MOVEMENT_TYPE_FREE" else "rail",
        wall_group=0 if group == "COLLISION_GROUP_NONE" else int(group[-1]),
        scroll=SETTINGS["shooter_scroll_speed"] // 32,
    )


def interact(options, style):
    return options.get(f"INPUT_{style}_INTERACT", "INPUT_A").removeprefix("INPUT_").lower()


def dash(fields, style, mode, prefix):
    options = fields.configured
    fields.live.expressions["STUDIO_DASH"] = 1
    fields.live.expressions["STUDIO_" + style + "_DASH"] = 1
    fields.live.register("gs_dash_pending", 0, "uint8_t")
    fields.live.register("gs_dash_stride", 0)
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


def adventure(fields, player):
    options = fields.configured
    grid = options["INPUT_ADVENTURE_MOVE_TYPE"] == "MOVE_TYPE_4_WAY"
    player.movement(
        directions=4 if grid else 8, axis_priority="recent" if grid else "first", normalize_diagonal=not grid
    )
    if options["INPUT_ADVENTURE_DIRECTION_TYPE"] == "DIRECTION_TYPE_HORIZONTAL":
        fields.live.override("FACING_POLICY", 1, "TOPDOWN")


def platform(fields, player):
    options = fields.configured
    fields.live.override("BRAKE_TURN", 1, "PLATFORMER")
    jump = options["INPUT_PLATFORM_JUMP"].removeprefix("INPUT_").lower()
    drop = options["INPUT_PLATFORM_DROP_THROUGH"]
    chord = "JUMP" in drop
    enabled = bool(options["FEAT_PLATFORM_DROP_THROUGH"])
    can_jump = bool(options["FEAT_PLATFORM_JUMP"])
    player.movement(
        jump_button=jump if can_jump else None,
        drop_button="down" if enabled else None,
        drop_edge="hold" if drop.endswith("_HOLD") else "tap",
        drop_jump=bool(enabled and can_jump and chord),
    )
    if enabled and chord and not can_jump:
        # The configured button still participates in a drop chord with jumping disabled.
        fields.live.expressions["DROP_CHORD"] = "J_" + jump.upper()
    if options["FEAT_PLATFORM_COYOTE_TIME"]:
        fields.needed.add("plat_coyote_frames")
    else:
        player.movement(coyote_frames=0)
    if not options["FEAT_PLATFORM_SLOPES"]:
        fields.live.expressions["DISABLE_PLATFORM_SLOPES"] = 1
    if options["FEAT_PLATFORM_RUN"]:
        ramp = options["PLATFORM_RUN_STYLE"]
        if ramp != "RUN_STYLE_DEFAULT":
            fields.live.override("RUN_RAMP", 1 if ramp == "RUN_STYLE_SMOOTH" else 2, "PLATFORMER")
    if options["FEAT_PLATFORM_FLOAT"]:
        hold = "up" if options["INPUT_PLATFORM_FLOAT"] == "FLOAT_INPUT_HOLD_UP" else jump
        player.ability("float", button=hold, unlocked=False)
    if options["FEAT_PLATFORM_DASH"] and options["FEAT_PLATFORM_DASH_USE_GRAVITY"]:
        fields.live.override("DASH_GRAVITY", 1, "PLATFORMER")
    if options["FEAT_PLATFORM_LADDERS"]:
        player.ability(
            "climb",
            jump=bool(can_jump and options["FEAT_PLATFORM_LADDERS_JUMP"]),
            drop=bool(options["FEAT_PLATFORM_LADDERS_DROP"]),
            walk_off=bool(options["FEAT_PLATFORM_LADDERS_WALK_OFF"]),
            unlocked=False,
        )
        fields.needed.add("plat_climb_vel")
        if can_jump and options["FEAT_PLATFORM_LADDERS_HOP"]:
            fields.live.expressions["CLIMB_USES_JUMP"] = 1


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
        defaults(fields, style)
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
                fields.live.expressions[f"STUDIO_{style}_RUN"] = 1
                key = options[f"INPUT_{style}_RUN"].removeprefix("INPUT_")
                if key != "B":
                    fields.live.override("RUN_BUTTON", "J_" + key, mode)
            elif feature == "FLOAT":
                fields.needed.add("plat_float_vel")
            elif feature == "PUSH":
                fields.needed.add("adv_push_delay_frames")
        if not options[f"FEAT_{style}_KNOCKBACK"]:
            fields.live.override("KNOCK_ENABLED", 0, mode)
        if not options[f"FEAT_{style}_BLANK"]:
            fields.live.override("BLANK_ENABLED", 0, mode)
        if style == "PLATFORM":
            platform(fields, player)
        else:
            adventure(fields, player)
        steering(fields, style)
        mask = "|".join(known)
        bits = "|".join(active) or "0"
        game.native(f"if(hr_mode[stage]==CONTROL_{mode}) abilities=(abilities & ~({mask})) | ({bits});", phase="enter")
