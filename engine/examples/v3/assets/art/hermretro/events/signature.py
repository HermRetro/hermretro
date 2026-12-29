"""Event ABI. Keep parameter order explicit in JSON and in every banked declaration."""

from dataclasses import dataclass
import re

from ..compiler.contract import SPEC, ident

ABI = SPEC["event"]
TYPES = ABI["types"]
RESERVED = frozenset(ABI["reserved"].split())


@dataclass(frozen=True)
class Signature:
    name: str
    params: dict

    def __post_init__(self):
        if not isinstance(self.params, dict) or len(self.params) > ABI["parameters"]:
            raise ValueError(f"{self.name}: give at most {ABI['parameters']} named event parameters")
        for name, kind in self.params.items():
            ident(name)
            if not isinstance(kind, str) or kind not in TYPES:
                raise ValueError(f"{self.name}.{name}: choose from {', '.join(TYPES)}")

    def declare(self, symbol, *, native=False):
        prefix = "" if native else "_hr_arg_"
        args = ", ".join(f"{TYPES[kind]} {prefix}{label}" for label, kind in self.params.items())
        return f"void {symbol}({args or 'void'}) BANKED"


def native_signatures(meta):
    events = meta.get("events", {})
    name = meta["id"]
    if not isinstance(events, dict) or len(events) > ABI["limit"]:
        raise ValueError(f"{name}: use an object of at most {ABI['limit']} events")
    symbols = set(meta.get("hooks", []))
    for group in ("settings", "state", "data"):
        symbols.update(meta.get(group, {}))
    result = {}
    for label, fields in events.items():
        event = f"{name}:{ident(label)}"
        if label in symbols or not isinstance(fields, list):
            raise ValueError(f"{event}: use a distinct event name and a list of name:type arguments")
        params = {}
        for item in fields:
            key, _, kind = item.partition(":") if isinstance(item, str) else ("", "", "")
            if not key or not kind or key in params:
                raise ValueError(f"{event}: use distinct name:type arguments")
            if key in RESERVED:
                raise ValueError(f"{event}: rename reserved C argument {key} to {key}Value")
            params[key] = kind
        result[label] = Signature(event, params)
    return result


def check_implementations(signatures, source):
    if not signatures:
        return
    text = re.sub(ABI["comments"], " ", source)
    lines = {line.strip() for line in text.splitlines()}
    tokens = " " + " ".join(re.findall(ABI["lexemes"], text)) + " "
    for label, signature in signatures.items():
        if ABI["stub"] + signature.name in lines:
            package, _ = signature.name.split(":", 1)
            raise ValueError(
                f"{signature.name}: replace the #error with the handler body in assets/plugins/{package}/src/plugin.c"
            )
        prototype = signature.declare(f"HR({label})", native=True)
        expected = " " + " ".join(re.findall(ABI["lexemes"], prototype)) + " { "
        if tokens.count(expected) != 1:
            raise ValueError(f"{signature.name}: implement {prototype} once in src/plugin.c")
