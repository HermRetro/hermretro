"""Canonical forms for V3 agent requests, before direct and deferred Hermes validation."""

from __future__ import annotations

import json
import re

from ..system import engines
from . import scope

TOOLS = frozenset(
    {
        "chromatic_build_report",
        "chromatic_project_inspect",
        "chromatic_emulator_step",
        "chromatic_emulator_inspect",
        "chromatic_emulator_audio",
    }
)
_ROUTE_PROBES = {"feedback", "debug", "sampleCount", "watch"}
_ROUTE_OPTIONS = _ROUTE_PROBES | {"route", "includeImages", "imageLayout", "scale", "colorCorrection", "detail"}
_SYMBOL = re.compile(r"[a-zA-Z_][a-zA-Z_0-9]{0,255}")
SYMBOL_PAGE = 40


def _input_object(pairs):
    """Do not let JSON decoding choose between duplicate actions or pass nested data to the broker."""
    action = dict(pairs)
    buttons = action.get("buttons")
    if (
        len(action) != len(pairs)
        or action.keys() - {"buttons", "frames", "sample"}
        or not isinstance(buttons, list)
        or not all(isinstance(button, str) for button in buttons)
        or type(action.get("frames")) is not int
        or type(action.get("sample", False)) is not bool
    ):
        raise ValueError("Invalid encoded input")
    return action


def _inputs(step):
    """Join recipe tokens. The engine owns button names, durations and budgets."""
    values = step.get("inputs")
    if isinstance(values, str) and len(values) <= 4096 and values.lstrip().startswith("["):
        try:
            values = json.loads(values, object_pairs_hook=_input_object)
        except (ValueError, RecursionError):
            return step
        if (
            not isinstance(values, list)
            or not 1 <= len(values) <= 64
            or not all(isinstance(v, (dict, str)) for v in values)
        ):
            return step
        step = {**step, "inputs": values}
    elif isinstance(values, str) and len(values) <= 4096 and "," in values:
        parts = values.split(",")
        if len(parts) <= 64 and all(part.strip() for part in parts):
            return {**step, "inputs": " ".join(parts)}
    if (
        isinstance(values, list)
        and 1 <= len(values) <= 64
        and all(isinstance(item, str) and 0 < len(item) <= 4096 and len(item.split()) == 1 for item in values)
    ):
        return {**step, "inputs": " ".join(values)}
    return step


def _expect(step):
    expected = step.get("expect")
    if (
        isinstance(expected, dict)
        and 1 <= len(expected) <= 16
        and not expected.keys() & {"scene", "variables", "__proto__", "constructor", "prototype"}
        and all(isinstance(k, str) and _SYMBOL.fullmatch(k) and type(v) is int for k, v in expected.items())
    ):
        return {**step, "expect": {"variables": expected}}
    return step


def _step(args):
    if args.keys() & {"find", "savedRoute", "trialPath", "routePath", "routeSteps"}:
        return args
    if "route" not in args:
        return _inputs(args)
    steps = args["route"]
    if (
        args.keys() - _ROUTE_OPTIONS
        or not isinstance(steps, list)
        or not 1 <= len(steps) <= 16
        or not all(isinstance(step, dict) for step in steps)
    ):
        return args
    # Only a single unconditional segment has identical watch timing to a normal step.
    first = steps[0]
    if not args.keys() & _ROUTE_PROBES and len(steps) == 1 and first.keys() == {"inputs", "watch"}:
        watch = first["watch"]
        if isinstance(watch, dict) and watch.keys() == {"variableNames"}:
            return {**{k: v for k, v in args.items() if k != "route"}, **_inputs(first)}
    return {**args, "route": [_expect(_inputs(step)) for step in steps]}


def _canonical(name, args):
    if name == "chromatic_build_report":
        changes = args.get("changes")
        if isinstance(changes, list) and len(changes) <= 8 and all(isinstance(item, dict) for item in changes):
            # Fixes are a subset of changes. Preserve the author's wording and evidence.
            return {
                **args,
                "changes": [{**item, "kind": "changed"} if item.get("kind") == "fixed" else item for item in changes],
            }
        return args
    if name == "chromatic_project_inspect" and not args:
        return {"summary": True}
    if name == "chromatic_emulator_audio" and args == {"view": "channels"}:
        return {}
    if name == "chromatic_emulator_inspect":
        if args.get("view") == "vram" and "region" not in args:
            return {**args, "region": "vram"}
        if args == {"view": "screen", "detail": "full"}:
            return {"view": "screen", "rect": [0, 0, 160, 144]}
        if "symbol" in args and args.keys() <= {"symbol", "length"}:
            return {"view": "memory", **args}
        # Symbol results always give the continuation offset. Other views have no such cursor.
        limit = args.get("limit")
        if args.get("view") == "symbols" and type(limit) is int and limit > SYMBOL_PAGE:
            return {**args, "limit": SYMBOL_PAGE}
    if name == "chromatic_emulator_step":
        return _step(args)
    return args


def request(name, args, session_id, conversation_id):
    """Keep the single-call envelope intact. Every effective call still goes through the normal guards."""
    if name == "tool_call":
        target = scope.wrapped(args)
        if not target:
            return args
        name, options = target
    else:
        options = args
    if name not in TOOLS or not isinstance(options, dict):
        return args
    effective = _canonical(name, options)
    if effective == options:
        return args
    access = scope.current(session_id, conversation_id)
    if not engines.of(access.engine).game_plugins or not access.visible(name) or access.refusal(name):
        return args
    if options is args:
        return effective
    return {**args, "calls": [{**args["calls"][0], "arguments": effective}]}
