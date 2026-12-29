"""Read one plugin and expose its namespaced symbols to the cartridge."""

import json
import re
from dataclasses import dataclass
from hashlib import sha256
from itertools import islice
from pathlib import Path

from .contract import (
    API,
    FIELDS,
    PACKAGES,
    PHASES,
    SPEC,
    VERSION,
    dependency,
    ident,
    key,
    number,
    setting,
    string_list,
)
from ..events.signature import native_signatures
from .plugin_state import State, parse_state


def tree_hash(folder):
    h = sha256()
    rules = SPEC["files"]
    remaining = rules["bytes"]
    seen = set()
    for entry, path in enumerate(sorted(islice(folder.rglob("*"), 129)), 1):
        if path.is_symlink():
            raise ValueError(f"Linked file in plugin: {path}")
        relative = path.relative_to(folder)
        if (
            entry > 128
            or len(relative.parts) > rules["depth"]
            or not all(re.fullmatch(rules["name"], part) for part in relative.parts)
        ):
            raise ValueError(f"Use short package names in a shallow folder: {path}")
        if path.is_dir():
            continue
        name = relative.as_posix()
        if not path.is_file() or (name != "LICENSE" and path.suffix.lower() not in rules["suffixes"]):
            raise ValueError(f"Unsupported game plugin file {path}")
        remaining -= path.stat().st_size
        if name.lower() in seen or len(seen) >= rules["count"] or remaining < 0:
            raise ValueError(f"{folder}: use at most 64 distinct files and 2 MiB")
        seen.add(name.lower())
        h.update(name.encode() + b"\0" + sha256(path.read_bytes()).digest())
    return h.hexdigest()


@dataclass
class Package:
    name: str
    meta: dict
    values: dict
    digest: str
    folder: Path
    state: dict[str, State]
    events: dict

    @property
    def prefix(self):
        return "hrp_" + self.name.replace(".", "__") + "_"

    @property
    def hooks(self):
        return self.meta.get("hooks", [])

    def declaration(self):
        lines = [f"#define HR_USE_{self.name.replace('.', '__')} 1"]
        for name, value in self.values.items():
            lines.append(f"#define {self.prefix}{name} ({value})")
        for name, state in self.state.items():
            lines.append(state.declaration(self.prefix + name, extern=True))
        for hook in self.hooks:
            lines.append(f"void {self.prefix}{hook}(void) BANKED;")
        for label, event in self.events.items():
            lines.append(event.declare(self.prefix + label, native=True) + ";")
        return "\n".join(lines)


def load(name, options, target):
    folder = PACKAGES / key(name)
    path = folder / "plugin.json"
    if not path.is_file() or folder.is_symlink():
        raise ValueError(f"Missing {path}. Add {name} to this game before converting.")
    if path.is_symlink() or path.stat().st_size > SPEC["files"]["manifest"]:
        raise ValueError(f"{name}: keep plugin.json in a regular file up to 32 KiB")
    meta = json.loads(path.read_text(encoding="utf8"))
    if not isinstance(meta, dict) or meta.get("id") != name or type(meta.get("api")) is not int or meta["api"] != API:
        raise ValueError(f"{path}: expected id {name!r} and api {API}")
    if unknown := meta.keys() - FIELDS:
        raise ValueError(f"{path}: unknown fields {sorted(unknown)}")
    if not VERSION.fullmatch(str(meta.get("version", ""))):
        raise ValueError(f"{name}: use a version like 1.0.0")
    if "targets" in meta and target not in string_list(meta, "targets"):
        raise ValueError(f"{name} does not support {target}")
    if unsupported := set(meta.get("targets", [])) - set(SPEC["targets"]):
        raise ValueError(f"{name}: unknown targets {sorted(unsupported)}")
    for field in SPEC["lists"]:
        string_list(meta, field)
    for spec in meta.get("requires", []):
        dependency(spec)
    for other in meta.get("conflicts", []):
        key(other)
    for field, limit in SPEC["text"].items():
        if not isinstance(meta.get(field, ""), str) or len(meta.get(field, "")) > limit:
            raise ValueError(f"Use a short {field} in {name}.")
    checks = meta.get("checks", [])
    if (
        not isinstance(checks, list)
        or len(checks) > 12
        or not all(isinstance(s, str) and len(s) <= 512 for s in checks)
    ):
        raise ValueError(f"Use short example checks in {name}.")
    for field in ("cost", "settings", "state", "defaults", "data"):
        if not isinstance(meta.get(field, {}), dict):
            raise ValueError(f"{name}.{field} needs an object")
    number(meta.get("order", 0), -128, 127, name + ".order")
    version = number(meta.get("save_version", 1), 1, 255, name + ".save_version")
    hooks = string_list(meta, "hooks")
    if extra := set(hooks) - set(PHASES):
        raise ValueError(f"{name}: unknown hooks {sorted(extra)}. Choose from {', '.join(PHASES)}")
    settings = meta.get("settings", {})
    if unknown := options.keys() - settings.keys():
        raise ValueError(f"{name}: unknown settings {sorted(unknown)}. Available: {list(settings)}")
    values = {}
    for label, spec in settings.items():
        ident(label)
        if not isinstance(spec, dict) or "default" not in spec:
            raise ValueError(f"{name}.{label} needs a typed default")
        setting(name + "." + label, spec, spec["default"])
        values[label] = setting(name + "." + label, spec, options.get(label, spec.get("default")))
    state, storage = {}, set()
    for label, spec in meta.get("state", {}).items():
        if ident(label) in values or label in hooks:
            raise ValueError(f"{name}.{label}: use a distinct state name")
        field = state[label] = parse_state(name + "." + label, spec, settings, values, version)
        if field.save:
            slot = field.storage(version, label)
            if slot in storage:
                raise ValueError(f"{name}.{label}: duplicate saved identity {slot}")
            storage.add(slot)
    if set(hooks) & values.keys():
        raise ValueError(f"{name}: a setting shadows a hook")
    digest = tree_hash(folder)
    for label, source in meta.get("data", {}).items():
        if ident(label) in values or label in state or label in hooks:
            raise ValueError(f"{name}.{label}: use a distinct data name")
        if isinstance(source, str) and re.fullmatch(SPEC["files"]["binary"], source):
            file = folder / source
            if not file.is_file() or not file.stat().st_size:
                raise ValueError(f"{name}.{label}: include nonempty {source} in the plugin")
        elif not isinstance(source, list) or not source:
            raise ValueError(f"{name}.{label}: use a byte list or a file like assets/tiles.bin")
        else:
            for byte in source:
                number(byte, 0, 255, f"{name}.{label} byte")
    return Package(name, meta, values, digest, folder, state, native_signatures(meta))
