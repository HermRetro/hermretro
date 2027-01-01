"""Opt-in plugin replays. Read data only from an active, validated package."""

import json
import re

from ..compiler.contract import SPEC, number
from .proofs import MAX_STEP_FIELDS, MAX_STEPS

ROUTES = "play-routes.json"
FIELD = re.compile(r"([A-Za-z]\w*)(?:\[(0|[1-9]\d{0,3})\])?", re.ASCII)


def state_values(package, label, fields):
    if not isinstance(fields, dict) or not 1 <= len(fields) <= MAX_STEP_FIELDS:
        raise ValueError(f"{label}: expect 1 to {MAX_STEP_FIELDS} plugin state fields")
    result = {}
    for selector, value in fields.items():
        match = FIELD.fullmatch(selector)
        field = package.state.get(match[1]) if match else None
        if field is None:
            raise ValueError(f"{label}: unknown state {selector!r} in {package.name}")
        index = match[2]
        if field.count and (index is None or int(index) >= field.count):
            raise ValueError(f"{label}: use {match[1]}[0] through {match[1]}[{field.count - 1}]")
        if not field.count and index is not None:
            raise ValueError(f"{label}: use {match[1]} without an index for this configuration")
        symbol = package.prefix + selector
        if len(symbol) > 80:
            raise ValueError(f"{label}: shorten the plugin or state name for {selector}")
        result[symbol] = number(value, *SPEC["stateRange"][field.kind], f"{label}.{selector}")
    return result


def recipes(package):
    path = package.folder / ROUTES
    if path.is_symlink() or not path.is_file() or path.stat().st_size > 32768:
        raise ValueError(f"Give {package.name} a {path} file up to 32768 bytes")
    try:
        data = json.loads(path.read_bytes())
    except (ValueError, RecursionError) as error:
        raise ValueError(f"{path}: invalid JSON ({error})") from error
    if not isinstance(data, dict) or not data:
        raise ValueError(f"{path}: use an object of named routes")
    return data


def plugin_routes(plan, requests, name_pattern):
    for plugin, names, prefix in requests:
        package = plan.packages.get(plugin)
        if not package:
            raise ValueError(f"Activate {plugin} with g.use before importing its checks")
        routes = recipes(package)
        for name in names or routes:
            if name not in routes:
                raise ValueError(f"{plugin}: no route {name!r}. Choose from {list(routes)[:16]}")
            label = f"{plugin}/{ROUTES} {name}"
            if not name_pattern.fullmatch(name) or not name_pattern.fullmatch(prefix + name):
                raise ValueError(f"{label}: use a short check name, at most 32 characters including prefix")
            pairs = routes[name]
            if not isinstance(pairs, list) or not 1 <= len(pairs) <= MAX_STEPS:
                raise ValueError(f"{label}: use 1 to {MAX_STEPS} steps")
            steps = []
            for i, pair in enumerate(pairs, 1):
                location = f"{label} step {i}"
                if not isinstance(pair, list) or len(pair) != 2:
                    raise ValueError(f"{location}: use [inputs, expected state]")
                values = state_values(package, location, pair[1])
                steps.append(dict(inputs=pair[0], expect=values))
            yield prefix + name, dict(steps=steps, screen=False, covers=[plugin])
