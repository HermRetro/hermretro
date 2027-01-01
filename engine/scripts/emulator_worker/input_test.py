"""Measure tap responses in a private emulator. Never step the live recording."""

from __future__ import annotations

import io
from typing import Any

from . import frame_profile
from .quality import Sprites
from .protocol import BUTTONS, RequestValidationError, SessionCancelled, bounded_integer
from .watch import StepWatch, create_pyboy, read_probe


def validate(params: dict[str, Any]) -> None:
    if set(params) != {"button", "probe", "expected", "offsets", "hold", "within"}:
        raise RequestValidationError("Invalid input test fields")
    button = params["button"]
    if not isinstance(button, str) or button not in BUTTONS:
        raise RequestValidationError("Choose one Game Boy button")
    probe = StepWatch.probe(params["probe"], 0)
    if probe["length"] > 2:
        raise RequestValidationError("Use a byte or word in work RAM")
    try:
        offsets = bounded_integer(params["offsets"], "offsets", 1, 64)
        hold = bounded_integer(params["hold"], "hold", 1, 8)
        # A single boot probe can cover a longer animation without multiplying the sweep budget.
        bounded_integer(params["within"], "within", hold, 240 if offsets == 1 else 60)
        if params["expected"] is not None:
            limit = 1 << (8 * probe["length"] - int(probe["signed"]))
            bounded_integer(params["expected"], "expected", -limit if probe["signed"] else 0, limit - 1)
    except ValueError as error:
        raise RequestValidationError(str(error)) from error


def test_input(worker: Any, params: dict[str, Any]) -> dict[str, Any]:
    profile_only = set(params) == {"frames", "hooks"}
    params = params.copy()
    hooks = params.pop("hooks", {})
    frames = None
    if "frames" in params:
        frames = params.pop("frames")
        frame_profile.validate(frames, hooks)
    neutralize = params.pop("neutralizeHeld", False)
    if type(neutralize) is not bool:
        raise RequestValidationError("Invalid held button option")
    if not profile_only:
        monitor = params.pop("monitorSprites", False)
        if (type(monitor) is not bool and monitor != "spriteRows") or (monitor and params.get("offsets") != 1):
            raise RequestValidationError("Monitor one input at a time")
        validate(params)
        if frames is None:
            frame_profile.validate(params["offsets"], hooks)
    held = worker.active_buttons | worker.sampled_buttons
    if worker.controller_dirty or (held and not (profile_only or neutralize)):
        raise RequestValidationError("Step one frame with buttons:[] before testing taps")
    snapshot = io.BytesIO()
    worker.require_emulator().save_state(snapshot)
    candidate = create_pyboy(worker.rom_bytes, worker.cgb, worker.runtime["soundEmulated"])
    try:
        candidate.set_emulation_speed(0)
        result = {}
        if not profile_only:
            sprites = Sprites(sprite_rows=monitor == "spriteRows") if monitor else None
            start = worker.frame + int(bool(held)) if monitor else 0
            result, baseline = measure(candidate, snapshot, worker.cancel_event, held=held, cgb=worker.cgb,
                                       sprites=sprites, start=start, **params)
            if held:
                result["tapSetup"] = {"releasedButtons": sorted(held), "neutralFrames": 1}
            if sprites and sprites.over:
                result["sprites"] = sprites.report()
        # Install breakpoints only after all tap trials. Never instrument the measured button response.
        if frames is not None:
            # An explicit profile always starts at the live snapshot, even alongside a tap test.
            neutral = [{"buttons": set(), "frames": frames}]
            result["profile"] = frame_profile.measure(candidate, snapshot, worker.cancel_event, frames, hooks,
                                                      inputs=neutral, held=held)
        elif hooks and result["missedOffsets"]:
            try:
                result["profile"] = frame_profile.measure(candidate, baseline, worker.cancel_event, params["offsets"], hooks)
            except SessionCancelled:
                raise
            except Exception:
                result["profileError"] = "Frame probes unavailable. Tap results stand."
        return result
    finally:
        candidate.stop(save=False)


def measure(game, snapshot, cancel, *, button, probe, expected, offsets, hold, within, held, cgb=False, sprites=None, start=0):
    def rewind():
        snapshot.seek(0)
        game.load_state(snapshot)

    def advance():
        if cancel.is_set():
            raise SessionCancelled("Input test cancelled")
        if not game.tick(1, True, False):
            raise RuntimeError("Emulator stopped during the input test")

    def sample():
        return read_probe(game.memory, probe, cgb)

    # PyBoy 2.7 omits the window line counter. Prime the renderer as for checkpoint restore.
    rewind()
    advance()
    rewind()
    if held:
        # Consume the release once. Every offset and its idle control rewind to this same frame.
        for key in sorted(held):
            game.button_release(key)
        advance()
        snapshot = io.BytesIO()
        game.save_state(snapshot)
    neutral = [sample()]
    for _ in range(offsets - 1 + within):
        advance()
        neutral.append(sample())

    misses, ambiguous, latency = [], [], []
    comparison = None
    for offset in range(offsets):
        if expected is not None and expected in neutral[offset:offset + within + 1]:
            ambiguous.append(offset)
            continue
        rewind()
        for _ in range(offset):
            advance()
        game.button_press(button)
        response = None
        for frame in range(1, within + 1):
            advance()
            if sprites is not None:
                sprites.sample(game.memory, start + frame)
            value = sample()
            if frame == hold:
                game.button_release(button)
            if response is None and value != neutral[offset + frame] and (expected is None or value == expected):
                response = frame
                if offsets == 1:
                    comparison = {"neutral": neutral[frame], "pressed": value}
            if response and frame >= hold:
                break
        # A queued release survives load_state. Consume it before the next rewind.
        if frame == hold:
            advance()
        if response is None:
            misses.append(offset)
        else:
            latency.append(response)

    result = {
        "offsets": offsets,
        "responded": len(latency),
        "missedOffsets": misses,
        "passed": len(latency) == offsets,
    }
    if comparison is not None:
        result["values"] = comparison
    if latency:
        result["responseFrames"] = {"min": min(latency), "max": max(latency)}
    if ambiguous:
        result["inconclusiveOffsets"] = ambiguous
        result["reason"] = "Expected value already present or reached without input. Choose a different state or variable."
    return result, snapshot
