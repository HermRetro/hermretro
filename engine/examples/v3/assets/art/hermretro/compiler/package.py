"""Read one plugin and expose its namespaced symbols to the cartridge."""

import json
from dataclasses import dataclass
from hashlib import sha256
from pathlib import Path

from .contract import API, FIELDS, PACKAGES, PHASES, TYPES, VERSION, ident, key, number, setting, string_list


def tree_hash(folder):
    h = sha256()
    for path in sorted(folder.rglob("*")):
        if path.is_symlink():
            raise ValueError(f"Linked file in plugin: {path}")
        if path.is_file():
            name = path.relative_to(folder).as_posix()
            if any(part.startswith(".") or part == "__pycache__" for part in path.relative_to(folder).parts):
                raise ValueError(f"Unexpected hidden file in plugin: {path}")
            h.update(name.encode() + b"\0" + sha256(path.read_bytes()).digest())
    return h.hexdigest()


@dataclass
class Package:
    name: str
    meta: dict
    values: dict
    digest: str
    folder: Path

    @property
    def prefix(self):
        return "hrp_" + self.name.replace(".", "__") + "_"

    @property
    def hooks(self):
        return self.meta.get("hooks", [])

    @property
    def state(self):
        return self.meta.get("state", {})

    def declaration(self):
        lines = [f"#define HR_USE_{self.name.replace('.', '__')} 1"]
        for name, value in self.values.items():
            lines.append(f"#define {self.prefix}{name} ({value})")
        for name, kind in self.state.items():
            lines.append(f"extern {TYPES[kind]} {self.prefix}{name};")
        for hook in self.hooks:
            lines.append(f"void {self.prefix}{hook}(void) BANKED;")
        return "\n".join(lines)


def load(name, options, target):
    folder = PACKAGES / key(name)
    path = folder / "plugin.json"
    if not path.is_file() or folder.is_symlink():
        raise ValueError(f"Missing {path}. Add {name} to this game before converting.")
    meta = json.loads(path.read_text(encoding="utf8"))
    if (
        not isinstance(meta, dict)
        or meta.get("id") != name
        or type(meta.get("api")) is not int
        or meta["api"] != API
    ):
        raise ValueError(f"{path}: expected id {name!r} and api {API}")
    if unknown := meta.keys() - FIELDS:
        raise ValueError(f"{path}: unknown fields {sorted(unknown)}")
    if not VERSION.fullmatch(str(meta.get("version", ""))):
        raise ValueError(f"{name}: use a version like 1.0.0")
    if "targets" in meta and target not in string_list(meta, "targets"):
        raise ValueError(f"{name} does not support {target}")
    for field in ("requires", "exclusive", "conflicts", "provides", "keywords"):
        string_list(meta, field)
    for field in ("cost", "settings", "state"):
        if not isinstance(meta.get(field, {}), dict):
            raise ValueError(f"{name}.{field} needs an object")
    number(meta.get("order", 0), -128, 127, name + ".order")
    number(meta.get("save_version", 1), 1, 255, name + ".save_version")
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
    for label, kind in meta.get("state", {}).items():
        if ident(label) in values or label in hooks or not isinstance(kind, str) or kind not in TYPES:
            raise ValueError(f"{name}.{label}: use a distinct state name and one of {list(TYPES)}")
    if set(hooks) & values.keys():
        raise ValueError(f"{name}: a setting shadows a hook")
    return Package(name, meta, values, tree_hash(folder), folder)
