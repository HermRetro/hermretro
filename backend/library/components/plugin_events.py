"""Inspect typed event declarations as data, before a plugin is copied into a game."""

import re


def signatures(meta, rules, identifier):
    name = meta["id"]
    events = meta.get("events", {})
    if not isinstance(events, dict) or len(events) > rules["limit"]:
        raise ValueError(f"{name}: use an object of at most {rules['limit']} events.")
    symbols = set(meta.get("hooks", []))
    for group in ("settings", "state", "data"):
        symbols.update(meta.get(group, {}))
    result = {}
    for label, fields in events.items():
        event = f"{name}:{label}"
        if not identifier.fullmatch(label) or label in symbols:
            raise ValueError(f"{event}: use a distinct short C name.")
        if not isinstance(fields, list) or len(fields) > rules["parameters"]:
            raise ValueError(f"{event}: use at most {rules['parameters']} name:type arguments.")
        params = {}
        for item in fields:
            field, _, kind = item.partition(":") if isinstance(item, str) else ("", "", "")
            if not identifier.fullmatch(field) or field in params or kind not in rules["types"]:
                raise ValueError(f"{event}: use distinct name:type arguments from {', '.join(rules['types'])}.")
            params[field] = rules["types"][kind]
        args = ", ".join(f"{kind} {field}" for field, kind in params.items())
        result[event] = f"void HR({label})({args or 'void'}) BANKED"
    return result


def check_implementations(declared, source, rules):
    if not declared:
        return
    code = re.sub(rules["comments"], " ", source)
    tokens = " " + " ".join(re.findall(rules["lexemes"], code)) + " "
    for event, prototype in declared.items():
        expected = " " + " ".join(re.findall(rules["lexemes"], prototype)) + " { "
        if tokens.count(expected) != 1:
            raise ValueError(f"{event}: implement {prototype} once in src/plugin.c.")
