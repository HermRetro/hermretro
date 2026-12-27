"""Validate data and emit direct, banked calls. No game plugin executes on the host."""

from dataclasses import dataclass
from hashlib import sha256
import json
from pathlib import Path
import re

API = 1
PACKAGES = Path("assets/plugins")
LOCK = Path("assets/plugins.lock.json")
PHASES = (
    "init", "enter", "input", "update", "before_movement", "after_collision",
    "events", "animate", "camera", "audio", "render", "leave", "save", "load",
)
LIMITS = dict(sprites=40, scanline=10, palettes=8, sprite_palettes=8, tiles=256,
              sprite_tiles=128, transfers=4, audio_channels=4, wram=7168, sram=8192, rom=8 << 20)
TYPES = {"bool": "uint8_t", "u8": "uint8_t", "i8": "int8_t", "u16": "uint16_t", "i16": "int16_t"}
WIDTH = {"bool": 1, "u8": 1, "i8": 1, "u16": 2, "i16": 2}
KEY = re.compile(r"[a-z][a-z0-9_]*(?:\.[a-z][a-z0-9_]*)*")
VERSION = re.compile(r"(?:0|[1-9]\d{0,4})(?:\.(?:0|[1-9]\d{0,4})){2}", re.ASCII)
C_NAME = re.compile(r"[A-Za-z][A-Za-z0-9_]{0,38}")
FIELDS = {"id", "version", "api", "description", "type", "requires", "hooks", "settings",
          "state", "exclusive", "cost", "order", "keywords", "example", "save_version",
          "checks", "targets", "license", "provides", "conflicts", "defaults"}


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
    if kind == "enum" and value in spec.get("values", []):
        return spec["values"].index(value)
    if kind == "integer":
        low = number(spec.get("minimum", -32768), -32768, 65535, label)
        high = number(spec.get("maximum", 32767), low, 65535, label)
        return number(value, low, high, label)
    raise ValueError(f"{label} expects {kind} {spec.get('values', '')}, got {value!r}")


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


def string_list(manifest, field):
    value = manifest.get(field, [])
    if not isinstance(value, list) or not all(isinstance(s, str) and 1 <= len(s) <= 64 for s in value):
        raise ValueError(f"{manifest['id']}.{field} needs a list of names")
    if len(set(value)) != len(value):
        raise ValueError(f"{manifest['id']}.{field} has duplicates")
    return value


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

    def compile(self):
        """Keep each package's implementation in its own translation unit."""
        file = self.folder / "src" / "plugin.c"
        if not file.is_file() and not self.hooks and not self.state:
            return {}
        code = file.read_text(encoding="utf8") if file.exists() else ""
        for hook in self.hooks:
            if not re.search(r"\bHR\(\s*" + hook + r"\s*\)\s*\(\s*void\s*\)\s*BANKED", code):
                raise ValueError(f"{file}: implement void HR({hook})(void) BANKED")
        lines = ["#pragma bank 255", '#include "art.h"', f"#define HR(name) {self.prefix}##name"]
        for field, kind in self.state.items():
            lines.append(f"{TYPES[kind]} {self.prefix}{field};")
        lines.append(code.rstrip())
        return {f"plugin_{self.prefix}impl.c": "\n".join(lines) + "\n"}


def load(name, options, target):
    folder = PACKAGES / key(name)
    path = folder / "plugin.json"
    if not path.is_file() or folder.is_symlink():
        raise ValueError(f"Missing {path}. Add {name} to this game before converting.")
    meta = json.loads(path.read_text(encoding="utf8"))
    if not isinstance(meta, dict) or meta.get("id") != name or type(meta.get("api")) is not int or meta["api"] != API:
        raise ValueError(f"{path}: expected id {name!r} and api {API}")
    if unknown := meta.keys() - FIELDS:
        raise ValueError(f"{path}: unknown fields {sorted(unknown)}")
    if not VERSION.fullmatch(str(meta.get("version", ""))):
        raise ValueError(f"{name}: use a version like 1.0.0")
    if "targets" in meta and target not in string_list(meta, "targets"):
        raise ValueError(f"{name} does not support {target}")
    for field in ("requires", "exclusive", "conflicts", "provides"):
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
        values[label] = setting(name + "." + label, spec, options.get(label, spec.get("default")))
    for label, kind in meta.get("state", {}).items():
        if ident(label) in values or label in hooks or kind not in TYPES:
            raise ValueError(f"{name}.{label}: use a distinct state name and one of {list(TYPES)}")
    if set(hooks) & values.keys():
        raise ValueError(f"{name}: a setting shadows a hook")
    return Package(name, meta, values, tree_hash(folder), folder)


class Plan:
    def __init__(self, requested, *, target="gbc", limits=None):
        self.packages = {}
        self.claims = {}
        self.used = {}
        self.limit = {**LIMITS, **(limits or {})}
        self.hooks = {phase: [] for phase in PHASES}
        self.requested = {}
        self.constraints = {}
        for spec, options in requested.items():
            name, constraint = dependency(spec)
            if name in self.requested:
                raise ValueError(f"{name}: choose one version and configuration")
            self.requested[name] = options
            self.constraints[name] = constraint
        self.target = target
        self._loaded = {}
        self._visiting = []
        for name in self._ordered(self.requested):
            self._visit(name, self.constraints[name])
        self._validate()

    def _package(self, name):
        if name not in self._loaded:
            self._loaded[name] = load(name, self.requested.get(name, {}), self.target)
        return self._loaded[name]

    def _ordered(self, names):
        return sorted(names, key=lambda n: (self._package(n).meta.get("order", 0), n))

    def _visit(self, name, constraint):
        if name in self._visiting:
            raise ValueError("Plugin cycle: " + " -> ".join([*self._visiting, name]))
        item = self._package(name)
        if not satisfies(item.meta["version"], constraint):
            raise ValueError(f"{name} {item.meta['version']} cannot satisfy {constraint}")
        if name in self.packages:
            return
        if len(self._visiting) >= 32 or len(self._loaded) > 128:
            raise ValueError("Use at most 128 plugins and 32 dependency levels")
        self._visiting.append(name)
        needs = [dependency(spec) for spec in item.meta.get("requires", [])]
        for child, wanted in sorted(needs, key=lambda v: (self._package(v[0]).meta.get("order", 0), v[0])):
            self._visit(child, wanted)
        self._visiting.pop()
        self.packages[name] = item
        for phase in item.hooks:
            self.hooks[phase].append(item.prefix + phase + "();")

    def _validate(self):
        symbols = set()
        for name, package in self.packages.items():
            if package.prefix in symbols:
                raise ValueError(f"{name}: plugin C namespace collision")
            symbols.add(package.prefix)
            if both := set(package.meta.get("conflicts", [])) & self.packages.keys():
                raise ValueError(f"{name} conflicts with {sorted(both)}")
            for claim in package.meta.get("exclusive", []):
                if claim in self.claims:
                    raise ValueError(f"{name} and {self.claims[claim]} both own {claim}. Choose one.")
                self.claims[claim] = name
            for resource, value in package.meta.get("cost", {}).items():
                self.charge(name, resource, value)
            if package.state:
                self.charge(name, "wram", sum(WIDTH[kind] for kind in package.state.values()))

    def charge(self, name, resource, value):
        if resource not in self.limit:
            raise ValueError(f"{name}: unknown resource {resource}")
        limit = self.limit[resource]
        used = self.used.get(resource, 0)
        number(value, 0, limit, name + "." + resource)
        if used + value > limit:
            raise ValueError(f"{name} adds {value} {resource} to {used}, above {limit}. Disable or reduce it.")
        self.used[resource] = used + value

    def emit(self, phase):
        return "\n".join(self.hooks[phase])

    def lock(self):
        return {
            "api": API,
            "plugins": {
                p.name: dict(version=p.meta["version"], sha256=p.digest, settings=p.values,
                             requires=p.meta.get("requires", []), saveVersion=p.meta.get("save_version", 1))
                for p in self.packages.values()
            },
        }
