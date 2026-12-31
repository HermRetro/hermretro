"""Canonical forms for V3 agent requests, before direct and deferred Hermes validation."""

from __future__ import annotations

import json
import re

from ..system import engines
from . import project_files, scope

_PATH_FIELDS = {"chromatic_graphics_analyze": "assetPath", "chromatic_project_script": "script"}
TOOLS = frozenset(
    {
        *_PATH_FIELDS,
        "chromatic_build_report",
        "chromatic_project_inspect",
        "chromatic_emulator_run",
        "chromatic_emulator_step",
        "chromatic_emulator_inspect",
        "chromatic_emulator_status",
        "chromatic_emulator_audio",
    }
)
_ROUTE_PROBES = {"feedback", "debug", "sampleCount", "watch"}
_ROUTE_OPTIONS = _ROUTE_PROBES | {"route", "includeImages", "imageLayout", "scale", "colorCorrection", "detail"}
_SYMBOL = re.compile(r"[a-zA-Z_][a-zA-Z_0-9]{0,255}")
SYMBOL_PAGE = 40
_MEMORY_WINDOWS = {
    "vram": (0x8000, 0xA000),
    "wram": (0xC000, 0xE000),
    "oam": (0xFE00, 0xFEA0),
    "hram": (0xFF80, 0xFFFF),
}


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
        and sum(map(len, values)) + len(values) - 1 <= 4096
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
        # A single asserted sequence uses the same checkpoint machinery as a longer route.
        if {"inputs", "expect"} <= args.keys() <= _ROUTE_OPTIONS | {"inputs", "expect"}:
            step = {"inputs": args["inputs"], "expect": args["expect"]}
            options = {key: value for key, value in args.items() if key not in step}
            return {**options, "route": [_expect(_inputs(step))]}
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


def _inspect(args):
    view = args.get("view")
    if args == {"view": "screen", "detail": "full"}:
        return {"view": "screen", "rect": [0, 0, 160, 144]}
    if "symbol" in args and args.keys() <= {"symbol", "length"}:
        return {"view": "memory", **args}
    # Symbols have a continuation offset. A byte range must never be silently shortened.
    limit = args.get("limit")
    if view == "symbols" and type(limit) is int and limit > SYMBOL_PAGE:
        return {**args, "limit": SYMBOL_PAGE}
    if view in ("vram", "wram", "hram"):
        if args.get("region", view) != view:
            return args
        args = {**args, "view": "vram" if view == "vram" else "memory", "region": view}
    if args.get("view") not in ("memory", "vram") or "offset" not in args or "symbol" in args:
        return args
    region, offset = args.get("region"), args["offset"]
    if not isinstance(region, str) or region not in _MEMORY_WINDOWS:
        return args
    # CPU addresses and relative offsets never overlap. Require the exact named
    # window and leave banked offsets and range validation to the engine.
    start, end = _MEMORY_WINDOWS[region]
    if "bank" not in args and type(offset) is int and start <= offset < end:
        args = {**args, "offset": offset - start}
    length = args.get("length", limit)
    if type(limit) is type(length) is int and length == limit:
        # In a raw byte query there is only one count. Normal length and bank checks still apply.
        return {**{k: v for k, v in args.items() if k != "limit"}, "length": limit}
    return args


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
    path_field = _PATH_FIELDS.get(name)
    if path_field and "path" in args and path_field not in args:
        return {**{k: v for k, v in args.items() if k != "path"}, path_field: args["path"]}
    if name == "chromatic_emulator_audio" and args == {"view": "channels"}:
        return {}
    if name == "chromatic_emulator_status" and args == {"action": "status"}:
        return {}
    if name == "chromatic_emulator_inspect":
        return _inspect(args)
    if name == "chromatic_emulator_step":
        # Some clients repeat the tool name inside its arguments. Never infer a different target.
        if args.get("name") == name and args.keys() & {"inputs", "frames", "route"}:
            args = {key: value for key, value in args.items() if key != "name"}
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
    if not isinstance(name, str) or name not in TOOLS or not isinstance(options, dict):
        return args
    effective = _canonical(name, options)
    boot = name == "chromatic_emulator_run" and not options
    if not boot and effective == options:
        return args
    access = scope.current(session_id, conversation_id)
    if not engines.of(access.engine).game_plugins or not access.visible(name) or access.refusal(name):
        return args
    if boot:
        rom = project_files.game_rom(access)
        if not rom:
            return args
        effective = {"romPath": str(rom)}
    if options is args:
        return effective
    return {**args, "calls": [{**args["calls"][0], "arguments": effective}]}
