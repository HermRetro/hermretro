"""Validate data and emit direct, banked calls. No game plugin executes on the host."""

import re
from pathlib import Path

API = 1
PACKAGES = Path("assets/plugins")
LOCK = Path("assets/plugins.lock.json")
PHASES = (
    "init",
    "enter",
    "input",
    "update",
    "before_movement",
    "after_collision",
    "events",
    "animate",
    "camera",
    "audio",
    "render",
    "leave",
    "restart",
    "save",
    "load",
)
LIMITS = dict(
    sprites=40,
    scanline=10,
    palettes=8,
    sprite_palettes=8,
    tiles=256,
    sprite_tiles=128,
    transfers=4,
    audio_channels=4,
    wram=7168,
    sram=8192,
    rom=8 << 20,
)
TYPES = {"bool": "uint8_t", "u8": "uint8_t", "i8": "int8_t", "u16": "uint16_t", "i16": "int16_t"}
WIDTH = {"bool": 1, "u8": 1, "i8": 1, "u16": 2, "i16": 2}
KEY = re.compile(r"[a-z][a-z0-9_]*(?:\.[a-z][a-z0-9_]*)*")
VERSION = re.compile(r"(?:0|[1-9]\d{0,4})(?:\.(?:0|[1-9]\d{0,4})){2}", re.ASCII)
C_NAME = re.compile(r"[A-Za-z][A-Za-z0-9_]{0,38}")
FIELDS = {
    "id",
    "version",
    "api",
    "description",
    "type",
    "requires",
    "hooks",
    "settings",
    "state",
    "exclusive",
    "cost",
    "order",
    "keywords",
    "example",
    "save_version",
    "checks",
    "targets",
    "license",
    "provides",
    "exports",
    "conflicts",
    "defaults",
}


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
    if not isinstance(value, list) or not all(isinstance(s, str) and 1 <= len(s) <= 64 for s in value):
        raise ValueError(f"{manifest['id']}.{field} needs a list of names")
    if len(set(value)) != len(value):
        raise ValueError(f"{manifest['id']}.{field} has duplicates")
    return value
