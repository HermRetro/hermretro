"""Compile ordered press actions to ordinary branches in the chosen game phase."""

import re
from textwrap import indent

from ..compiler.contract import BUTTONS
from ..compiler.flow import PER_FRAME

PRESS = re.compile(r"\s*pressed\s*&\s*J_([A-Z]+)\s*")


def code(value, label):
    if not isinstance(value, str) or not value.strip():
        raise ValueError(f"{label} needs nonempty C code")
    return value.strip()


def _block(test, body):
    return "if (" + test + ") {\n" + indent(body, "    ") + "\n}"


def _branches(actions, when):
    guarded, branches = [], []
    for button, action in actions.items():
        test = f"pressed & J_{button.upper()}"
        if len(actions) == 1 and when != "1":
            test = f"({test}) && ({code(when, 'when')})"
        if isinstance(action, tuple) and len(action) == 2:
            condition, action = action
            test = f"({test}) && ({code(condition, button)})"
            guarded.append(button)
        branches.append((test, code(action, button) + ";"))
    return guarded, branches


def _dispatch(branches, suffix):
    # Test each press once. Repeating the same button test around a
    # boolean toggle can also trigger an SDCC stack error on GBDK 4.6.
    if len(branches) == 1:
        test, action = branches[0]
        return _block(test, action + "\n" + suffix if suffix else action)

    choices = " else ".join(_block(test, action) for test, action in branches)
    if not suffix:
        return choices
    # No press or all guards declined. Leave the input for later bindings.
    lines = ["uint8_t hr_handled = 1;", choices + " else hr_handled = 0;", _block("hr_handled", suffix)]
    return "{\n" + indent("\n".join(lines), "    ") + "\n}"


def _condition(game, when):
    for group in game.state_sets.values():
        for label in group.values:
            if when == group.is_(label):
                return f"{group.name}={label}"
    return "conditional"


def bind(game, when, phase, consume, after, actions):
    if phase not in PER_FRAME or type(consume) is not bool:
        raise ValueError(f"Choose a frame phase from {PER_FRAME} and a boolean consume")
    if not actions or actions.keys() - BUTTONS:
        raise ValueError(f"Give one or more button actions from {', '.join(sorted(BUTTONS))}")
    mask = " | ".join(f"J_{name.upper()}" for name in actions)
    guarded, branches = _branches(actions, when)
    # A guard may reject every pressed button. Only a handled action owns
    # simultaneous presses and runs the shared suffix (for example, end turn).
    label = _condition(game, when) if when != "1" else None
    then = []
    if after != "":
        then.append(code(after, "after") + ";")
    if consume:
        taken = f"pressed & ({mask})"
        # A press used on a menu can otherwise take a turn in the next state.
        # Only re-evaluate a named comparison, never an arbitrary condition.
        if label and label != "conditional":
            taken = f"({when}) ? ({taken}) : pressed"
        then.append(f"hr_consume({taken});")
    dispatch = _dispatch(branches, "\n".join(then))
    if len(branches) > 1 and when != "1":
        # Check a shared condition only once, and only on relevant input.
        dispatch = _block(f"(pressed & ({mask})) && ({code(when, 'when')})", dispatch)
    game.native(dispatch, phase=phase)
    info = dict(phase=phase, priority=list(actions), consume=consume)
    if guarded:
        info["guarded"] = guarded
    if label:
        info["when"] = label
    game.bindings.append(info)


def note_press(game, when, phase):
    # Only describe direct, unconditional presses. Never expose source text.
    if phase not in PER_FRAME or not isinstance(when, str):
        return
    if (match := PRESS.fullmatch(when)) and (button := match[1].lower()) in BUTTONS:
        game.bindings.append(dict(phase=phase, priority=[button]))


def active(game, plan, system, phase):
    if system not in plan.hooks[phase]:
        return False
    if (phase, None) in game.flow.replacements or (phase, system) in game.flow.replacements:
        return False
    return not any(
        name == system and (phases is None or phase in phases) for name, _, phases in game.flow.gates
    )


def restart_button(game, plan):
    player = game.actors.player
    return bool(
        player and player.tuning.get("restart", True) and active(game, plan, "contact", "after_collision")
    )


def pause_button(game, plan):
    if active(game, plan, "pause", "input"):
        pause = plan.packages["pause"]
        buttons = pause.meta.get("settings", {}).get("button", {}).get("values", [])
        index = pause.values.get("button", -1)
        if isinstance(buttons, list) and 0 <= index < len(buttons) and buttons[index] in BUTTONS:
            return buttons[index]
    return None


def conflicts(game, plan):
    pause = pause_button(game, plan)
    restart = pause != "start" and restart_button(game, plan)
    for item in game.bindings:
        phase, buttons = item["phase"], item["priority"]
        if pause in buttons:
            yield f"{phase}: {pause} is consumed by pause. Pick another action button or change g.pause."
        if restart and "start" in buttons and PER_FRAME.index(phase) >= PER_FRAME.index("after_collision"):
            yield f"{phase}: Start is consumed by restart. Use g.player(restart=False) for a custom Start action."
    if not active(game, plan, "contact", "after_collision"):
        return
    reserved = {}
    for binding in game.bindings:
        if PER_FRAME.index(binding["phase"]) >= PER_FRAME.index("after_collision"):
            continue
        if binding.get("consume") and "when" not in binding:
            for key in binding["priority"]:
                if key not in binding.get("guarded", []):
                    reserved.setdefault(key, "a binding in " + binding["phase"])
    if restart:
        reserved.setdefault("start", "restart")
    if pause:
        reserved[pause] = "pause"
    for name, policy in game.actors.interactions.items():
        key = policy.button
        if key in reserved:
            yield f"{name}: {reserved[key]} consumes {key.upper()} before interaction. Pick another button or guard the binding."
