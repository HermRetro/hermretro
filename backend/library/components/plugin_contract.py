"""Validate game package data against the shipped API before installing a byte."""

import json
import re
from functools import cache
from hashlib import sha256
from pathlib import Path

from ...system import paths
from .. import source_files
from . import plugin_events

API = "engine/examples/v3/assets/art/hermretro/compiler/api.json"
C_NAME = re.compile(r"[A-Za-z][A-Za-z0-9_]{0,38}")


@cache
def contract():
    """Only the installed contract defines what the studio may accept."""
    return json.loads(source_files.read(paths.PLUGIN_ROOT / API, 8192))


def tile_limits(targets, *, scenery):
    """The second GBC background bank is available only with room scenery."""
    limits = contract()["limits"].copy()
    if "gbc" in targets:
        limits["sprite_tiles"] *= 2
        if scenery:
            limits["tiles"] *= 2
    return limits


def tree_hash(files):
    """Same path order and byte framing as the portable compiler's lock."""
    digest = sha256()
    for name in sorted(files, key=Path):
        digest.update(name.encode() + b"\0" + sha256(files[name]).digest())
    return digest.hexdigest()


def _number(value, low, high, label):
    if type(value) is not int or not low <= value <= high:
        raise ValueError(f"{label} must be an integer from {low} to {high}.")
    return value


def _setting(label, spec, compiled=None):
    if not isinstance(spec, dict) or "default" not in spec:
        raise ValueError(f"{label} needs a typed default.")
    value = spec["default"]
    kind = spec.get("type", "integer")
    if kind == "boolean" and type(value) is bool:
        low, high = 0, 1
    elif kind == "enum":
        items = spec.get("values")
        if (
            not isinstance(items, list)
            or not 1 <= len(items) <= 256
            or not all(isinstance(v, str) and v for v in items)
            or len(set(items)) != len(items)
            or value not in items
        ):
            raise ValueError(f"{label} needs distinct enum names including its default.")
        low, high = 0, len(items) - 1
    elif kind == "integer":
        low = _number(spec.get("minimum", -32768), -32768, 65535, label)
        high = _number(spec.get("maximum", 32767), low, 65535, label)
        _number(value, low, high, label)
    else:
        raise ValueError(f"{label} needs a boolean, integer or enum default.")
    if compiled is not None:
        _number(compiled, low, high, label)


def state_bytes(meta, compiled=None, *, saved=None):
    """Check lifetimes and count the game's concrete plugin buffers, including configured lengths."""
    rules = contract()
    flags = rules["stateFlags"]
    options = {"type", "initial", "count", "save_as", *flags}
    slots = set()
    version = meta.get("save_version", 1)
    total = 0
    for field, raw in meta.get("state", {}).items():
        label = meta["id"] + "." + field
        spec = {"type": raw} if isinstance(raw, str) else raw
        if not isinstance(spec, dict) or spec.keys() - options:
            raise ValueError(f"{label} needs a state type or an object with {sorted(options)}.")
        kind = spec.get("type")
        if not isinstance(kind, str) or kind not in rules["types"]:
            raise ValueError(f"{label} must be one of {list(rules['types'])}.")
        if any(type(spec[key]) is not bool for key in flags if key in spec):
            raise ValueError(f"{label} needs true or false for {', '.join(flags)}.")
        initial = _number(spec.get("initial", 0), *rules["stateRange"][kind], label + ".initial")
        if "count" in spec and initial:
            raise ValueError(f"{label} arrays start at zero. Use the init hook.")
        count = spec.get("count", 1)
        if isinstance(count, str):
            setting = meta.get("settings", {}).get(count)
            if not setting or setting.get("type", "integer") != "integer":
                raise ValueError(f"{label}.count needs an integer setting.")
            count = (compiled or {}).get(count, setting["default"])
        total += rules["width"][kind] * _number(count, 1, rules["limits"]["wram"], label + ".count")
        slot = (version, field)
        if "save_as" in spec:
            alias = spec["save_as"]
            if (
                not spec.get("save", True)
                or not isinstance(alias, dict)
                or alias.keys() != {"version", "name"}
                or not isinstance(alias["name"], str)
                or not C_NAME.fullmatch(alias["name"])
            ):
                raise ValueError(f"{label}: save_as needs a saved field, version and name.")
            slot = _number(alias["version"], 1, version, label + ".save_as.version"), alias["name"]
        if spec.get("save", True):
            if slot in slots:
                raise ValueError(f"{label}: duplicate saved identity {slot}.")
            slots.add(slot)
            if saved is not None:
                saved[(*slot, kind, count if "count" in spec else 0)] = field
    return total


def check_metadata(meta):
    rules = contract()
    name = meta["id"]
    if unknown := meta.keys() - set(rules["fields"]):
        raise ValueError(f"{name} has unknown fields {sorted(unknown)}.")
    for field, choices in (("hooks", "phases"), ("targets", "targets")):
        if unknown := set(meta.get(field, [])) - set(rules[choices]):
            raise ValueError(f"{name} has unknown {field} {sorted(unknown)}.")
    _number(meta.get("order", 0), -128, 127, name + ".order")
    _number(meta.get("save_version", 1), 1, 255, name + ".save_version")
    for field in ("cost", "state", "settings", "data"):
        if not isinstance(meta.get(field, {}), dict):
            raise ValueError(f"{name}.{field} must be an object.")
    if not isinstance(meta.get("defaults", {}), dict):
        raise ValueError(f"{name}.defaults must be an object.")
    symbols = set(meta.get("hooks", []))
    for field in ("state", "settings", "data"):
        for label, value in meta.get(field, {}).items():
            if not C_NAME.fullmatch(label) or label in symbols:
                raise ValueError(f"Choose a distinct short C name for {name}.{label}.")
            symbols.add(label)
            if field == "settings":
                _setting(name + "." + label, value)
            elif field == "data":
                if isinstance(value, list) and value:
                    for byte in value:
                        _number(byte, 0, 255, f"{name}.{label} byte")
                elif not isinstance(value, str) or not re.fullmatch(rules["files"]["binary"], value):
                    raise ValueError(f"{name}.{label}: use a byte list or a file like assets/tiles.bin.")
    state_bytes(meta)
    plugin_events.signatures(meta, rules["event"], C_NAME)
    # A library package can run on any of its supported targets. Activation
    # checks the combined cost against the game's specific bank layout.
    limits = tile_limits(meta.get("targets", rules["targets"]), scenery=True)
    for resource, value in meta.get("cost", {}).items():
        if resource not in limits:
            raise ValueError(f"{name} has unknown resource {resource}.")
        _number(value, 0, limits[resource], name + "." + resource)


def check_native(meta, files):
    for label, source in meta.get("data", {}).items():
        if isinstance(source, str) and not files.get(source):
            raise ValueError(f"{meta['id']}.{label}: include nonempty {source} in the plugin.")
    for path in files:
        if path.startswith("src/") and not re.fullmatch(r"src/[A-Za-z][A-Za-z0-9_]{0,38}\.[ch]", path):
            raise ValueError(f"{path} needs a flat C or header file name.")
    hooks = meta.get("hooks", [])
    if hooks or meta.get("events"):
        code = files.get("src/plugin.c", b"").decode()
        abi = contract()["event"]
        plugin_events.check_implementations(plugin_events.signatures(meta, abi, C_NAME), code, abi)
        implemented = set(re.findall(contract()["hook"], code))
        if missing := set(hooks) - implemented:
            raise ValueError(f"{meta['id']}/src/plugin.c needs void HR({min(missing)})(void) BANKED.")


def check_locked(meta, files, record):
    name = meta["id"]
    if (
        not isinstance(record, dict)
        or record.get("version") != meta["version"]
        or record.get("sha256") != tree_hash(files)
        or record.get("requires") != meta.get("requires", [])
        or record.get("saveVersion") != meta.get("save_version", 1)
    ):
        raise ValueError(f"{name} differs from its lock. Review the package and convert again.")
    settings = meta.get("settings", {})
    compiled = record.get("settings")
    if not isinstance(compiled, dict) or compiled.keys() != settings.keys():
        raise ValueError(f"{name} needs its settings converted again.")
    for label, spec in settings.items():
        if type(compiled[label]) is not int:
            raise ValueError(f"Invalid locked value for {name}.{label}.")
        _setting(name + "." + label, spec, compiled[label])
