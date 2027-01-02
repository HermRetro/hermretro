"""Canonical forms for HermRetro Engine agent requests, before direct and deferred Hermes validation."""

from __future__ import annotations

import json
import re

from ..system import engines
from . import project_files, scope
from .deferred_forms import PATH_FIELDS

TOOLS = frozenset(
    {
        *PATH_FIELDS,
        "chromatic_component_add",
        "chromatic_build_report",
        "chromatic_project_inspect",
        "chromatic_rom_inspect",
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
_RESERVED = {"scene", "variables", "__proto__", "constructor", "prototype"}
_WAIT_KEYS = _RESERVED | {"player", "dialogue", "variable", "equals", "notEquals", "below", "above", "changes"}
SYMBOL_PAGE = 40
_MEMORY_WINDOWS = {
    "vram": (0x8000, 0xA000),
    "wram": (0xC000, 0xE000),
    "oam": (0xFE00, 0xFEA0),
    "hram": (0xFF80, 0xFFFF),
}


def _unique(pairs):
    obj = dict(pairs)
    if len(obj) != len(pairs):
        raise ValueError("Duplicate JSON field")
    return obj


def _encoded_step(args):
    """Recover a single compact controller request before authorization. Never dispatch or retry it here."""
    raw = args.get("calls") if isinstance(args, dict) else None
    if not isinstance(raw, str) or len(raw) > 8192 or args.keys() != {"calls"}:
        return None
    text = raw.strip()
    try:
        calls, end = json.JSONDecoder(object_pairs_hook=_unique).raw_decode(text)
    except (ValueError, RecursionError):
        return None
    # Some providers put the enclosing object's final brace inside the string.
    if text[end:].strip() not in ("", "}") or not isinstance(calls, list) or len(calls) != 1:
        return None
    call = calls[0]
    if not isinstance(call, dict) or call.keys() != {"name", "arguments"} or call["name"] != "chromatic_emulator_step":
        return None
    options = call["arguments"]
    if not isinstance(options, dict) or options.keys() - {"inputs", "debug", "includeImages"}:
        return None
    inputs = options.get("inputs")
    if not isinstance(inputs, str) or not re.fullmatch(r"[a-z0-9+: -]{1,4096}", inputs):
        return None
    if type(options.get("includeImages", False)) is not bool:
        return None
    if "debug" in options:
        debug = options["debug"]
        if not isinstance(debug, dict) or debug.keys() != {"variableNames"}:
            return None
        names = debug["variableNames"]
        if not isinstance(names, list) or not 1 <= len(names) <= 32:
            return None
        if not all(isinstance(key, str) and _SYMBOL.fullmatch(key) and key not in _RESERVED for key in names):
            return None
    return {"calls": calls}


def _input_object(pairs):
    """Do not let JSON decoding choose between duplicate actions or pass nested data to the broker."""
    action = _unique(pairs)
    buttons = action.get("buttons")
    if (
        action.keys() - {"buttons", "frames", "sample"}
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


def _checkpoint(step):
    stop = step.get("until")
    if isinstance(stop, dict) and len(stop) == 1:
        key, value = next(iter(stop.items()))
        if (
            isinstance(key, str)
            and _SYMBOL.fullmatch(key)
            and key not in _WAIT_KEYS
            and type(value) is int
            and -32768 <= value <= 32767
        ):
            step = {**step, "until": {"variable": key, "equals": value}}
    expected = step.get("expect")
    if (
        isinstance(expected, dict)
        and 1 <= len(expected) <= 16
        and not expected.keys() & _RESERVED
        and all(isinstance(k, str) and _SYMBOL.fullmatch(k) and type(v) is int for k, v in expected.items())
    ):
        return {**step, "expect": {"variables": expected}}
    return step


def _step(args):
    # Only true enables feedback. Explicit opt-out means the default, even on a route.
    if args.get("feedback") is False:
        args = {k: v for k, v in args.items() if k != "feedback"}
    if args.keys() & {"find", "savedRoute", "trialPath", "routePath", "routeSteps"}:
        return args
    if "route" not in args:
        # A single asserted sequence uses the same checkpoint machinery as a longer route.
        if {"inputs", "expect"} <= args.keys() <= _ROUTE_OPTIONS | {"inputs", "expect"}:
            step = {"inputs": args["inputs"], "expect": args["expect"]}
            options = {key: value for key, value in args.items() if key not in step}
            return {**options, "route": [_checkpoint(_inputs(step))]}
        return _inputs(args)
    steps = args["route"]
    if args.get("expect") == {}:
        # Some clients also send an empty top-level expectation with per-leg assertions.
        args = {k: v for k, v in args.items() if k != "expect"}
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
    return {**args, "route": [_checkpoint(_inputs(step)) for step in steps]}


def _inspect(args):
    view = args.get("view")
    if args.keys() == {"sprites"} and args["sprites"] is True:
        return {"view": "oam"}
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
    if name == "chromatic_component_add" and args.keys() == {"name", "arguments"} and args["name"] == name:
        # One redundant envelope, never a second target. The component schema still validates names and events.
        inner = args["arguments"]
        if isinstance(inner, dict) and {"names"} <= inner.keys() <= {"names", "events"}:
            return inner
    if (
        name == "chromatic_emulator_run"
        and not args.keys() & {"includeImages", "testStart", "verify"}
        and type(args.get("scale")) is int
        and 1 <= args["scale"] <= 6
    ):
        return {**args, "includeImages": True}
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
    path_field = PATH_FIELDS.get(name)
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


def _standard_boot(options):
    """Select only the current game's unique default ROM. Never infer a recording destination or force restart."""
    frames = options.get("initialFrames", 0)
    scale = options.get("scale", 1)
    recording = options.get("recording", False)
    return (
        options.keys() <= {"restart", "initialFrames", "includeImages", "scale", "cgb", "debugMode", "recording"}
        and ("restart" not in options or options["restart"] is True)
        and type(options.get("cgb", False)) is bool
        and options.get("debugMode", "rom") == "rom"
        and (recording is False or recording == {})
        and type(options.get("includeImages", False)) is bool
        and type(frames) is int
        and 0 <= frames <= 3600
        and type(scale) is int
        and 1 <= scale <= 6
        and ("scale" not in options or options.get("includeImages") is True)
    )


def request(name, args, session_id, conversation_id):
    """Keep the single-call envelope intact. Every effective call still goes through the normal guards."""
    if name == "tool_call":
        target = scope.wrapped(args)
        if not target:
            if decoded := _encoded_step(args):
                access = scope.current(session_id, conversation_id)
                if (
                    access.root
                    and not access.child
                    and engines.of(access.engine).game_plugins
                    and scope.permitted(access, name, decoded, session_id)
                ):
                    return decoded
            return args
        name, options = target
        if args.keys() != {"calls"} or args["calls"][0].keys() - {"name", "arguments"}:
            return args
    else:
        options = args
    if not isinstance(name, str) or name not in TOOLS or not isinstance(options, dict):
        return args
    effective = _canonical(name, options)
    use_build = (name == "chromatic_emulator_run" and _standard_boot(effective)) or (
        name == "chromatic_rom_inspect" and not options
    )
    if not use_build and effective == options:
        return args
    access = scope.current(session_id, conversation_id)
    if not engines.of(access.engine).game_plugins or not access.visible(name) or access.refusal(name):
        return args
    if use_build:
        rom = project_files.game_rom(access)
        if not rom:
            return args
        effective = {**effective, "romPath": str(rom)}
    if options is args:
        return effective
    return {**args, "calls": [{**args["calls"][0], "arguments": effective}]}
