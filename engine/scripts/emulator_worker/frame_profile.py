"""Count fixed-bank GBDK calls by frame in a disposable PyBoy instance."""

from __future__ import annotations

import io
from collections import Counter
from itertools import pairwise

from .protocol import RequestValidationError, SessionCancelled, bounded_integer


def validate(frames, hooks):
    try:
        bounded_integer(frames, "frames", 1, 600)
    except ValueError as error:
        raise RequestValidationError(str(error)) from error
    if not isinstance(hooks, dict) or len(hooks) > 24:
        raise RequestValidationError("Invalid frame probes")
    seen = set()
    for name, address in hooks.items():
        if (not isinstance(name, str) or not name.isidentifier() or len(name) > 48
                or type(address) is not int or not 0x150 <= address < 0x4000 or address in seen):
            raise RequestValidationError("Expected distinct fixed-bank routine addresses")
        seen.add(address)


def measure(game, snapshot, cancel, frames, hooks, inputs=(), held=None):
    snapshot.seek(0)
    game.load_state(snapshot)
    hits = Counter()

    def record(name):
        hits[name] += 1

    for name, address in hooks.items():
        game.hook_register(0, address, record, name)
    counts = []
    transition = 0
    index = 0
    held = held or set()
    for frame in range(frames):
        if inputs and frame == transition:
            item = inputs[index]
            buttons = item["buttons"]
            for button in sorted(held - buttons):
                game.button_release(button)
            for button in sorted(buttons - held):
                game.button_press(button)
            held = buttons
            index += 1
            transition += item["frames"]
        if cancel.is_set():
            raise SessionCancelled("Frame profile cancelled")
        hits.clear()
        if not game.tick(1, True, False):
            raise RuntimeError("Emulator stopped during frame profile")
        counts.append(hits.copy())
    return summarize(counts, hooks)


def summarize(counts, hooks):
    result = {"frames": len(counts)}
    gaps = set()
    for name in ("joypad", "vsync"):
        if name not in hooks:
            continue
        missed = [i for i, row in enumerate(counts) if not row[name]]
        ends = [-1, *(i for i, row in enumerate(counts) if row[name]), len(counts)]
        result[name] = {
            "activeFrames": len(counts) - len(missed),
            "longestGap": max(b - a - 1 for a, b in pairwise(ends)),
        }
        if missed:
            result[name]["firstGaps"] = missed[:4]
        if len(missed) < len(counts):
            gaps.update(missed)
    rendering = []
    for name in hooks.keys() - {"joypad", "vsync"}:
        calls = [row[name] for row in counts]
        if any(calls):
            rendering.append({"routine": name, "calls": sum(calls), "peak": max(calls),
                              "gapFrames": sum(bool(calls[i]) for i in gaps)})
    if rendering:
        result["render"] = sorted(rendering, key=lambda r: (-r["gapFrames"], -r["peak"], r["routine"]))[:3]
    if not result.get("joypad", {}).get("activeFrames"):
        result["hint"] = "No joypad() calls observed. Custom input may bypass it. Test a button against a game variable."
    elif gaps:
        result["hint"] = "Check input and frame waits around gap offsets. Render calls on those frames are leads, not timings."
    return result


def capture(worker, frames, address):
    """Snapshot before a substantial step. Never patch the running ROM or its recording."""
    if address is None or frames < 12 or worker.controller_dirty:
        return None

    try:
        snapshot = io.BytesIO()
        worker.require_emulator().save_state(snapshot)
        return snapshot, set(worker.sampled_buttons)
    except Exception:
        return None


def step_gaps(worker, snapshot, inputs, start, address):
    """Replay only the executed prefix on a copy, including transitions between held buttons."""
    frames = min(120, worker.frame - start)
    if snapshot is None or frames < 12:
        return {}
    from .watch import create_pyboy

    try:
        game = create_pyboy(worker.rom_bytes, worker.cgb, worker.runtime["soundEmulated"])
        try:
            game.set_emulation_speed(0)
            profile = measure(game, snapshot[0], worker.cancel_event, frames, {"joypad": address}, inputs, snapshot[1])
        finally:
            game.stop(save=False)
    except Exception:
        # Optional diagnostics must never turn delivered input into a retry.
        return {}
    pad = profile["joypad"]
    if not 0 < pad["activeFrames"] < frames:
        return {}
    return {"inputGaps": {"startFrame": start, "frames": frames, "skipped": frames - pad["activeFrames"],
                          "longestGap": pad["longestGap"], "firstGap": pad["firstGaps"][0]}}
