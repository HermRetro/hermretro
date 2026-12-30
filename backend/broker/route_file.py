"""Expand a game-local route after selection, before the engine's ordinary step preflight."""

from __future__ import annotations

import json
from pathlib import Path

from .. import library
from ..system import engines
from .lane import Denied

_OPTIONS = {"routePath", "routeSteps", "includeImages", "imageLayout", "scale", "colorCorrection", "detail"}


def step_arguments(root: str | None, access: library.Access | None, arguments: dict) -> dict:
    if "routePath" not in arguments:
        if "routeSteps" in arguments:
            raise Denied("ROUTE_FILE", "Use routeSteps only with routePath.")
        return arguments
    if not access or not access.root or not root or Path(root) != access.root or not access.engine:
        raise Denied("ROUTE_FILE", "Select this chat's game before using routePath.")
    extra = {"sampleCount", "debug", "feedback"} if engines.of(access.engine).game_plugins else set()
    if arguments.keys() - _OPTIONS - extra:
        raise Denied(
            "ROUTE_FILE", "Use routePath with only routeSteps, image options or detail. Put checks in the file."
        )
    options = dict(arguments)
    path = options.pop("routePath")
    try:
        raw = library.workspace.read_route(access.root, access.engine, path)
    except (OSError, ValueError):
        raise Denied("ROUTE_FILE", "Use an ordinary JSON file under this game's scratch/, up to 64 KiB.") from None
    try:
        steps = json.loads(raw.decode("utf-8"))
        # Reject non-finite numbers and unpaired surrogates before serializing to the worker.
        json.dumps(steps, allow_nan=False, ensure_ascii=False).encode()
    except (ValueError, RecursionError):
        raise Denied("ROUTE_FILE", "Save the route array as valid UTF-8 JSON.") from None
    if not isinstance(steps, list) or not 1 <= len(steps) <= 8 or not all(isinstance(s, dict) for s in steps):
        raise Denied("ROUTE_FILE", 'Expected 1–8 route steps, e.g. [{"inputs":"start:2 -:8"}].')
    count = options.pop("routeSteps", len(steps))
    if type(count) is not int or not 1 <= count <= len(steps):
        raise Denied("ROUTE_FILE", f"Use routeSteps from 1 to {len(steps)} or omit for the whole route.")
    options["route"] = steps[:count]
    if not engines.permits(access.engine, "emulator_step", options):
        raise Denied("ENGINE_MISMATCH", engines.REFUSAL)
    return options
