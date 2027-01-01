"""Reject broken button recipes at conversion, before an expensive ROM build.

The studio repeats these checks on untrusted projects and also budgets any
separate play-routes file. Keep the examples in tests in step with both.
"""

import re

from ..compiler.contract import BUTTONS

INPUT = re.compile(r"(-|[a-z]+(?:\+[a-z]+)*):(0|[1-9]\d{0,3}|\$\w+)", re.ASCII)
MAX_STEP = 3600


def frames(label, text, parameters=None, *, empty=False):
    if not isinstance(text, str) or not text.strip() or len(text) > 1500:
        raise ValueError(f"{label}: use a short sequence such as 'right:20 right+a:6 -:10'")
    count = total = 0
    for i, part in enumerate(text.split(), 1):
        location = f"{label} input {i} ({part!r})"
        match = INPUT.fullmatch(part)
        if not match:
            raise ValueError(f"{location}: separate buttons:frames with spaces, e.g. 'a:3 -:6 right+b:10'")
        held, duration = match.groups()
        if duration == "0":
            raise ValueError(f"{location}: omit zero-frame inputs or hold for at least one frame")
        if duration.startswith("$"):
            if not parameters or duration[1:] not in parameters:
                raise ValueError(f"{location}: undeclared timing parameter")
            length = parameters[duration[1:]]
            if not length:
                continue
        else:
            length = int(duration)
        buttons = [] if held == "-" else held.split("+")
        pressed = set(buttons)
        if pressed - BUTTONS or len(pressed) != len(buttons):
            raise ValueError(f"{location}: choose distinct buttons from {', '.join(sorted(BUTTONS))}")
        if {"left", "right"} <= pressed or {"up", "down"} <= pressed:
            raise ValueError(f"{location}: cannot hold opposite directions")
        total += length
        count += 1
    if total > MAX_STEP or count > 64:
        raise ValueError(
            f"{label}: {total} frames in {count} inputs. Split into steps of at most 3600 frames and 64 inputs"
        )
    if not total and not empty:
        raise ValueError(f"{label}: keep at least one frame in each variation")
    return total


def sweep(name, item):
    key, values = next(iter(item["vary"].items()))
    parts = [item.get("setup"), item["inputs"]]
    total = 0
    for value in values:
        for location, text in zip(("setup", "inputs"), parts, strict=True):
            if location == "setup" and text is None:
                continue
            total += frames(f"{name} {key}={value} {location}", text, {key: value}, empty=location == "setup")
    if not any(f":${key}" in text for text in parts if text):
        raise ValueError(f"{name}: use ${key} as a duration in the inputs or setup")
    if total > 12000:
        raise ValueError(f"{name}: sweep uses {total} frames. Reduce variations to fit 12000")
    return total


def budget(name, item):
    if "steps" in item:
        prefix = comparisons = 0
        for n, step in enumerate(item["steps"], 1):
            prefix += frames(f"{name} step {n}", step["inputs"])
            if "without" in step.get("proof", {}):
                comparisons += prefix
        return prefix + comparisons
    if "vary" in item:
        return sweep(name, item)
    setup = frames(name + " setup", item["setup"]) if item.get("setup") is not None else 0
    if "moves" in item:
        count = sum(frames(f"{name} move {i}", move) for i, move in enumerate(item["moves"], 1))
        if count > 12000:
            raise ValueError(f"{name}: moves use {count} frames. Use up to 12000")
        return setup + MAX_STEP
    if item["probe"] == "response":
        if not isinstance(item["button"], str) or item["button"] not in BUTTONS:
            raise ValueError(f"{name}: choose one button from {', '.join(sorted(BUTTONS))}")
        n = item["offsets"]
        return (n + 1) * (item["within"] + 1) + n * (n - 1) // 2 + n
    if item["probe"] == "idle":
        return setup + item["frames"]
    total = setup + frames(name, item["inputs"])
    if item["probe"] == "reboot":
        total += item["boot"] + frames(name + " after reboot", item["after"])
    return total


def validate(checks):
    total = 0
    for name, item in checks.items():
        total += budget(name, item)
        if total > 14400:
            raise ValueError(
                f"{name} brings these checks to {total} frames. Fit 14400, including 3600 reserved per goal"
            )
