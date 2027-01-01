"""Inspect typed event declarations as data, before a plugin is copied into a game."""

import keyword
import re


def signatures(meta, rules, identifier):
    name = meta["id"]
    events = meta.get("events", {})
    if not isinstance(events, dict) or len(events) > rules["limit"]:
        raise ValueError(f"{name}: use an object of at most {rules['limit']} events.")
    symbols = set(meta.get("hooks", []))
    reserved = set(rules["reserved"].split())
    for group in ("settings", "state", "data"):
        symbols.update(meta.get(group, {}))
    result = {}
    for label, fields in events.items():
        event = f"{name}:{label}"
        if not isinstance(label, str) or not identifier.fullmatch(label) or label in symbols:
            raise ValueError(f"{event}: use a distinct short C name.")
        if not isinstance(fields, list) or len(fields) > rules["parameters"]:
            raise ValueError(f"{event}: use at most {rules['parameters']} name:type arguments.")
        params = {}
        for item in fields:
            field, _, kind = item.partition(":") if isinstance(item, str) else ("", "", "")
            if not identifier.fullmatch(field) or field in params or kind not in rules["types"]:
                raise ValueError(f"{event}: use distinct name:type arguments from {', '.join(rules['types'])}.")
            if field in reserved:
                raise ValueError(f"{event}: rename reserved C argument {field} to {field}Value.")
            params[field] = rules["types"][kind]
        args = ", ".join(f"{kind} {field}" for field, kind in params.items())
        result[event] = f"void HR({label})({args or 'void'}) BANKED"
    return result


def example(event, fields):
    """Give one short call. Use the argument's own name for a game resource."""
    values = {}
    for item in fields:
        field, kind = item.split(":")
        if kind in ("field", "actor", "room", "dialogue", "task"):
            values[field] = field
        else:
            values[field] = True if kind == "bool" else 1
    args = "".join(f", {key}={value!r}" for key, value in values.items())
    if any(keyword.iskeyword(key) for key in values):
        args = f", **{values!r}"
    return f"g.call({event!r}{args})"


def scaffold(meta, rules, identifier):
    declared = signatures(meta, rules, identifier)
    if not declared:
        raise ValueError("Include at least one named event.")
    event = next(iter(declared))
    call = example(event, next(iter(meta["events"].values())))
    return call, "\n".join(f"{prototype} {{\n    {rules['stub']}{name}\n}}\n" for name, prototype in declared.items())


def check_complete(meta, files, rules):
    if not meta.get("events"):
        return
    source = re.sub(rules["comments"], " ", files["src/plugin.c"].decode())
    lines = {line.strip() for line in source.splitlines()}
    for label in meta["events"]:
        event = f"{meta['id']}:{label}"
        if rules["stub"] + event in lines:
            raise ValueError(f"{event}: replace the #error in src/plugin.c before saving.")


def check_implementations(declared, source, rules):
    if not declared:
        return
    code = re.sub(rules["comments"], " ", source)
    tokens = " " + " ".join(re.findall(rules["lexemes"], code)) + " "
    for event, prototype in declared.items():
        expected = " " + " ".join(re.findall(rules["lexemes"], prototype)) + " { "
        if tokens.count(expected) != 1:
            raise ValueError(f"{event}: implement {prototype} once in src/plugin.c.")
