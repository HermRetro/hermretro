"""Live engine fields read and update V3 controller storage, in Studio script units."""

from ...actors.state_events import ADVENTURE, PLATFORM, STATES
from .field_table import MODES


def state_register(game, prefix, value):
    game.motion.enabled = True
    source = "(hr_motion_next==255 ? motion_state : hr_motion_next)"
    order = PLATFORM if prefix == "plat" else ADVENTURE
    if value is None:
        if prefix == "plat":
            return source
        # Adventure uses a dense six-state enumeration in a different order.
        expr = "0"
        for i, state in enumerate(order[1:], 1):
            expr = f"({source}==HR_MOTION_{state.upper()} ? {i} : {expr})"
        return expr
    if value.removeprefix("-").isdecimal():
        index = int(value) & 255
        if index >= len(order):
            raise ValueError(f"Unknown {prefix} state number {index}")
        return game.motion.set(order[index])
    cases = "".join(f"case {i}: hr_motion_next={STATES.index(state)}; break;" for i, state in enumerate(order))
    return f"switch ((uint8_t)({value})) {{ {cases} }}"


def velocity(game, key, axis, value):
    word = game.motion.tuning.register("gs_" + key, 0)
    target = f"hero.v{axis}"
    if value is None:
        # Preserve low bits through set/store, then report live changes once
        # the controller or a collision has replaced the velocity.
        return f"(({word}>>7)=={target} ? {word} : (int16_t)((uint16_t){target}<<7))"
    return f"{word}=(int16_t)({value}); {target}=({word}>>7)"


def counter(wall, value):
    limit = "HR_WALL_LIMIT" if wall else "HR_EXTRA_JUMPS"
    used = "hr_controls.wall_jumps" if wall else "jumps"
    base = 0 if wall else 1
    if value is None:
        spent = used if wall else "(jumps>1 ? jumps-1 : 0)"
        return f"({limit}>{spent} ? {limit}-{spent} : 0)"
    return f"{{ uint8_t left=(uint8_t)({value}); {used}=left>={limit} ? {base} : {limit}-left+{base}; }}"


def status(game, key, value):
    # These two script-visible classifications are reports from the end of
    # the movement step. An explicit write holds until the next step.
    dst = "gs_" + key
    live = game.motion.tuning
    if dst not in live.values:
        live.register(dst, 0, "uint8_t")
        if key == "plat_run_stage":
            expression = (
                "(hero.vx==0 ? 0 : "
                "((hero.vx<0 && (held&J_RIGHT)) || (hero.vx>0 && (held&J_LEFT))) ? 255 : "
                "!hr_controls.running ? 1 : (hero.vx>=HR_RUN_TOP || hero.vx<=-HR_RUN_TOP) ? 3 : 2)"
            )
        else:
            expression = (
                "(grounded ? 0 : hr_controls.floating ? 4 : hr_controls.kick ? 3 : "
                "jumps>1 ? 2 : (jumps || hero.vy<0) ? 1 : 0)"
            )
        game.native(f"if(hr_mode[stage]==CONTROL_PLATFORMER) {dst}={expression};", phase="after_collision")
        game.native(f"{dst}=0;", phase="enter")
    return dst if value is None else f"{dst}=(uint8_t)({value})"


def register(game, key, value):
    prefix, _, field = key.partition("_")
    if prefix not in MODES:
        raise ValueError(f"Unknown controller register {key}")
    if field == "next_state":
        return state_register(game, prefix, value)
    if field in ("vel_x", "vel_y"):
        return velocity(game, key, field[-1], value)
    if field in ("run_stage", "jump_type"):
        return status(game, key, value)
    if field in ("grounded", "is_actor_attached"):
        actual = "grounded" if field == "grounded" else "hr_controls.on_platform"
        return actual if value is None else f"{actual}=(uint8_t)({value})"
    if field in ("extra_jumps_counter", "wall_jump_counter"):
        return counter(field == "wall_jump_counter", value)
    if field == "wall_col":
        if value is None:
            return "((hero.hits&HR_LEFT) ? 255 : !!(hero.hits&HR_RIGHT))"
        return (
            f"{{ int8_t side=(int8_t)({value}); "
            "hero.hits=(hero.hits&~(HR_LEFT|HR_RIGHT))|(side<0 ? HR_LEFT : side>0 ? HR_RIGHT : 0); }"
        )
    raise ValueError(f"Unsupported controller register {key}")
