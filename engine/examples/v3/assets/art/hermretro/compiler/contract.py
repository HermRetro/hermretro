"""Validate data and emit direct, banked calls. No game plugin executes on the host."""

import json
import re
from pathlib import Path

SPEC = json.loads(Path(__file__).with_name("api.json").read_text(encoding="utf-8"))
API = SPEC["api"]
PACKAGES = Path("assets/plugins")
LOCK = Path("assets/plugins.lock.json")
PHASES = tuple(SPEC["phases"])
BUTTONS = frozenset(["a", "b", "select", "start", "up", "down", "left", "right"])
LIMITS = SPEC["limits"]
TYPES = SPEC["types"]
WIDTH = SPEC["width"]
FIELDS = frozenset(SPEC["fields"])
HOOK = re.compile(SPEC["hook"])
KEY = re.compile(r"[a-z][a-z0-9_]*(?:\.[a-z][a-z0-9_]*)*")
VERSION = re.compile(r"(?:0|[1-9]\d{0,4})(?:\.(?:0|[1-9]\d{0,4})){2}", re.ASCII)
C_NAME = re.compile(r"[A-Za-z][A-Za-z0-9_]{0,38}")


def key(value):
    if not isinstance(value, str) or len(value) > 40 or not KEY.fullmatch(value):
        raise ValueError(f"Use a lowercase plugin id such as local.wind, got {value!r}")
    return value


def ident(value):
    if not isinstance(value, str) or not C_NAME.fullmatch(value):
        raise ValueError(f"Use a short C name, got {value!r}")
    return value


def number(value, low, high, label):
    if type(value) is not int or not low <= value <= high:
        raise ValueError(f"{label} needs an integer from {low} to {high}, got {value!r}")
    return value


def dependency(spec):
    if not isinstance(spec, str):
        raise ValueError("Use a plugin name, optionally followed by @version")
    name, _, constraint = spec.partition("@")
    if "@" in spec and not VERSION.fullmatch(constraint.removeprefix("^")):
        raise ValueError(f"{spec}: use name, name@1.2.3 or name@^1.2.3")
    return key(name), constraint


def satisfies(version, constraint):
    if not constraint:
        return True
    if not constraint.startswith("^"):
        return constraint == version
    want = tuple(map(int, constraint[1:].split(".")))
    have = tuple(map(int, version.split(".")))
    significant = next((i + 1 for i, value in enumerate(want) if value), 3)
    return want <= have and want[:significant] == have[:significant]


def setting(label, spec, value):
    if not isinstance(spec, dict) or "default" not in spec:
        raise ValueError(f"{label} needs a typed default")
    kind = spec.get("type", "integer")
    if kind == "boolean" and type(value) is bool:
        return int(value)
    if kind == "enum":
        values = spec.get("values")
        if (
            not isinstance(values, list)
            or not 1 <= len(values) <= 256
            or not all(isinstance(s, str) and s for s in values)
            or len(set(values)) != len(values)
        ):
            raise ValueError(f"{label} needs a list of distinct names")
        if value in values:
            return values.index(value)
    if kind == "integer":
        low = number(spec.get("minimum", -32768), -32768, 65535, label)
        high = number(spec.get("maximum", 32767), low, 65535, label)
        return number(value, low, high, label)
    raise ValueError(f"{label} expects {kind} {spec.get('values', '')}, got {value!r}")


def string_list(manifest, field):
    value = manifest.get(field, [])
    if (
        not isinstance(value, list)
        or len(value) > 64
        or not all(isinstance(s, str) and 1 <= len(s) <= 64 for s in value)
    ):
        raise ValueError(f"{manifest['id']}.{field} needs a list of names")
    if len(set(value)) != len(value):
        raise ValueError(f"{manifest['id']}.{field} has duplicates")
    return value
