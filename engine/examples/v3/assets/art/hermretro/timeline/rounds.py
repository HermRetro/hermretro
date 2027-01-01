"""Field-based restart and single-use actions for custom games."""

from ..compiler.contract import BUTTONS
from .controls import code


def _button(button):
    if not isinstance(button, str) or button not in BUTTONS:
        raise ValueError(f"Choose a button from {', '.join(sorted(BUTTONS))}")
    return button


def once(game, name, button, action, when):
    button = _button(button)
    action = code(action, "action")
    when = code(when, "when")
    game.state(**{name: 1})
    return game.controls(f"{name} && ({when})", **{button: f"{name}=0; {action}"})


def retry(game, button):
    button = _button(button)
    if game.retry_button:
        raise ValueError(f"Retry already bound to {game.retry_button}")
    game.retry_button = button
    return game.controls(phase="input", **{button: "hr_consume(pressed); hr_restart_fields()"})
