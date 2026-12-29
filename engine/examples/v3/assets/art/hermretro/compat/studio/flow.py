"""Structured branches and loops reuse the same bounded V3 program counter."""

from ...compiler.contract import number
from .arithmetic import COMPARE, binary
from .catalog import string

LOOPS = {"EVENT_LOOP", "EVENT_LOOP_WHILE", "EVENT_LOOP_FOR"}
FLOW = LOOPS | {"EVENT_SWITCH", "EVENT_IDLE", "EVENT_STOP"}
OPERATIONS = {"+=": "add", "-=": "sub", "*=": "mul", "/=": "div", "%=": "mod"}


def switch_keys(args):
    count = number(args.get("choices", 2), 1, 16, "switch choices")
    return [f"true{i}" for i in range(count)]


def choose(variables, site, args, branch):
    selector = variables.field(args.get("variable"), site)
    cases = {}
    for i, name in enumerate(switch_keys(args)):
        raw = args.get(f"value{i}")
        if isinstance(raw, dict) and raw.get("type") in ("number", "constant"):
            key = int(variables.value(raw, site))
        else:
            key = i + 1
            if raw is not None:
                variables.catalog.diag.note(f"{site.path}: Studio defaults case {i} to {key} without a constant.")
        if key in cases:
            raise ValueError(f"Duplicate switch value {key}")
        cases[key] = branch(name)
    fallback = [] if args.get("__disableElse") else branch("false")
    return [("switch", selector, cases, fallback)]


def lower(variables, site, cmd, args, branch):
    if cmd == "EVENT_STOP":
        return [("stop",)]
    if cmd == "EVENT_IDLE":
        return [("wait", 1)]
    if cmd == "EVENT_SWITCH":
        return choose(variables, site, args, branch)
    variables.catalog.diag.note("Loop tests and bodies yield between steps so other V3 tasks can run.")
    body = branch("true")
    if cmd == "EVENT_LOOP_FOR":
        counter = variables.field(args.get("variable"), site)
        start, limit, delta = (variables.value(args.get(k), site) for k in ("from", "to", "value"))
        compare = args.get("comparison")
        operation = string(args.get("operation"), "loop operation")
        if compare not in COMPARE.values() or operation not in OPERATIONS:
            raise ValueError("For loops need a comparison and +=, -=, *=, /= or %=")
        if operation in ("/=", "%=") and delta == "0":
            raise ValueError("For loop divisor cannot be zero")
        change = binary(variables.game, OPERATIONS[operation], counter, delta)
        body.append(("do", f"{counter}={change}"))
        return [("write", f"{counter}={start}"), ("while", f"{counter} {compare} ({limit})", body)]
    test = "1" if cmd == "EVENT_LOOP" else variables.value(args.get("condition"), site)
    return [("while", test, body or [("wait", 1)])]


def group_writes(steps):
    """Set up a banner and its counters before drawing, in bounded batches."""
    result, pending = [], []
    for step in steps:
        if step[0] == "write":
            pending.append(step[1])
            if len(pending) < 32:
                continue
        if pending:
            result.append(("do", "; ".join(pending)))
            pending.clear()
        if step[0] != "write":
            result.append(step)
    if pending:
        result.append(("do", "; ".join(pending)))
    return result
