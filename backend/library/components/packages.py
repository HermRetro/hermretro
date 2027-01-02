"""Data-only discovery of HermRetro Engine game packages. Never import code from a game or personal library."""

import base64
import json
import os
import re
from difflib import get_close_matches
from functools import cached_property
from pathlib import Path

from ...system import capture_staging, paths
from .. import source_files
from . import art_kits, plugin_events, recipes
from .guidance import Guidance, declarations
from .plugin_contract import C_NAME, check_metadata, check_native, contract
from .shipped import Component

ROOT = Path("assets/plugins")


def stock():
    return paths.ENGINE_ROOT / "examples/runtime" / ROOT


MAX_PACKAGES = 128
ID = re.compile(r"[a-z][a-z0-9_]*(?:\.[a-z][a-z0-9_]*)*")
VERSION = re.compile(r"(?:0|[1-9]\d{0,4})(?:\.(?:0|[1-9]\d{0,4})){2}", re.ASCII)


class PackageNotFound(ValueError):
    """A valid selector with no available version. Invalid packages must still fail inspection."""


def plugin_id(value):
    if not isinstance(value, str) or len(value) > 40 or not ID.fullmatch(value):
        raise ValueError("Use a lowercase plugin id, e.g. local.sand.")
    return value


def selector(value, *, dependency=False):
    if not isinstance(value, str):
        raise ValueError("Choose a plugin name.")
    name, sep, version = value.partition("@")
    if sep and not VERSION.fullmatch(version.removeprefix("^") if dependency else version):
        raise ValueError("Use a plugin id or id@1.2.3.")
    return plugin_id(name), version


def compatible(version, wanted):
    if not wanted or version == wanted:
        return True
    if not wanted.startswith("^"):
        return False
    have = tuple(map(int, version.split(".")))
    minimum = tuple(map(int, wanted[1:].split(".")))
    prefix = next((n + 1 for n, i in enumerate(minimum) if i), 3)
    return have >= minimum and have[:prefix] == minimum[:prefix]


def children(folder):
    try:
        with capture_staging.open_path(folder) as parent:
            readable = os.open(".", capture_staging.READ_DIRECTORY, dir_fd=parent)
            try:
                return sorted(os.listdir(readable))
            finally:
                os.close(readable)
    except FileNotFoundError:
        return []


def metadata(name, data):
    meta = json.loads(data)
    if (
        not isinstance(meta, dict)
        or meta.get("id") != plugin_id(name)
        or type(meta.get("api")) is not int
        or meta["api"] != contract()["api"]
    ):
        raise ValueError(f"{name}: check the plugin id and API version.")
    if not VERSION.fullmatch(str(meta.get("version", ""))):
        raise ValueError(f"{name}: use a version like 1.0.0.")
    for field in contract()["lists"]:
        entries = meta.get(field, [])
        if (
            not isinstance(entries, list)
            or len(entries) > 64
            or not all(isinstance(s, str) and 1 <= len(s) <= 64 for s in entries)
            or len(entries) != len(set(entries))
        ):
            raise ValueError(f"{name}.{field} must be a short list of names.")
    for spec in meta.get("requires", []):
        selector(spec, dependency=True)
    for other in meta.get("conflicts", []):
        plugin_id(other)
    check_metadata(meta)
    checks = meta.get("checks", [])
    if (
        not isinstance(checks, list)
        or len(checks) > 12
        or not all(isinstance(s, str) and len(s) <= 512 for s in checks)
    ):
        raise ValueError(f"Use short example checks in {name}.")
    for field, limit in contract()["text"].items():
        if not isinstance(meta.get(field, ""), str) or len(meta.get(field, "")) > limit:
            raise ValueError(f"Use a short {field} in {name}.")
    return meta


def relative(file):
    rules = contract()["files"]
    parts = file.split("/")
    if len(parts) > rules["depth"] or not all(re.fullmatch(rules["name"], part) for part in parts):
        raise ValueError("Use short relative paths inside the package.")
    if file != "LICENSE" and Path(file).suffix.lower() not in rules["suffixes"]:
        raise ValueError(f"Unsupported game plugin file {file}.")
    return file


def validate(name, files):
    rules = contract()["files"]
    if (
        not 1 <= len(files) <= rules["count"]
        or "plugin.json" not in files
        or len(files["plugin.json"]) > rules["manifest"]
    ):
        raise ValueError(f"{name}: include plugin.json and up to 63 supporting files.")
    if len({relative(f).lower() for f in files}) != len(files) or sum(map(len, files.values())) > rules["bytes"]:
        raise ValueError("Use distinct package paths and at most 2 MiB.")
    meta = metadata(name, files["plugin.json"])
    if "exports" in meta:
        api = meta["exports"]
        if (
            not isinstance(api, str)
            or not re.fullmatch(r"[A-Za-z][A-Za-z0-9_]{0,38}\.h", api)
            or f"src/{api}" not in files
        ):
            raise ValueError(f"{name}: exports must name a header in src, for example api.h")
    check_native(meta, files)
    return meta


def contents(folder):
    """Walk pinned directories. Opening a file again still checks the whole path."""
    result = {}
    rules = contract()["files"]
    remaining = rules["bytes"]
    pending = [()]
    visited = 0
    while pending:
        prefix = pending.pop()
        directory = folder.joinpath(*prefix)
        for part in children(directory):
            visited += 1
            if visited > 128 or len(prefix) >= rules["depth"] or not re.fullmatch(rules["name"], part):
                raise ValueError("Use at most 128 entries in a shallow plugin folder.")
            file = directory / part
            try:
                data = source_files.read(file, remaining)
            except IsADirectoryError:
                pending.append((*prefix, part))
            else:
                result[relative("/".join((*prefix, part)))] = data
                remaining -= len(data)
    if result:
        validate(folder.name, result)
    return result


def encode(files):
    return json.dumps(
        {path: base64.b64encode(data).decode("ascii") for path, data in files.items()}, sort_keys=True
    ).encode()


def unpack(folder, name, version):
    file = folder / f"{plugin_id(name)}@{version}.json"
    data = json.loads(source_files.read(file, 3 << 20))
    if not isinstance(data, dict):
        raise ValueError("Invalid local package.")
    files = {relative(path): base64.b64decode(text, validate=True) for path, text in data.items()}
    if validate(name, files)["version"] != version:
        raise ValueError("The personal package version changed.")
    return files


def _meter(meta):
    """Keep the button bindings and display in the example, outside the reusable actions."""
    name = meta["id"]
    prefix = "hrp_" + name.replace(".", "__") + "_"
    meta.update(
        description="Capped resource meter. Gain charges or spend only when enough remain.",
        keywords=["stamina", "energy", "currency"],
        settings={"capacity": {"type": "integer", "default": 5, "minimum": 1, "maximum": 255}},
        state={"value": {"type": "u8", "restart": True}, "paid": {"type": "bool", "save": False, "restart": True}},
        events={"gain": ["amount:u8"], "spend": ["amount:u8"]},
        example=(
            f"g.controls(a=g.call('{name}:gain', amount=3), b=g.call('{name}:spend', amount=2))\n"
            f"g.ui.meter('{prefix}value', 5, width=5)"
        ),
    )
    source = """void HR(gain)(uint8_t amount) BANKED {
    uint16_t total = HR(value) + amount;
    HR(value) = total > HR(capacity) ? HR(capacity) : (uint8_t)total;
}

void HR(spend)(uint8_t amount) BANKED {
    HR(paid) = HR(value) >= amount;
    if (HR(paid)) HR(value) -= amount;
}
"""
    routes = {
        "fill": [["a:8", {"value": 3}], ["-:4 a:6", {"value": 5}]],
        "spend": [
            ["b:6", {"value": 0, "paid": 0}],
            ["-:4 a:6 -:4 b:6", {"value": 1, "paid": 1}],
            ["-:4 b:6", {"value": 1, "paid": 0}],
        ],
    }
    return source, routes


def starter(name, events=None, *, meter=False):
    meta = dict(
        id=plugin_id(name),
        api=contract()["api"],
        version="1.0.0",
        type="behavior",
        description="Custom game behavior",
        example=f"g.use('{name}')",
    )
    files = {}
    if meter:
        source, routes = _meter(meta)
        files["play-routes.json"] = (json.dumps(routes, indent=2) + "\n").encode()
    elif events is None:
        meta.update(state={"count": "u8"}, hooks=["update"])
        source = "void HR(update)(void) BANKED {\n    if (pressed & J_A) ++HR(count);\n}\n"
    else:
        meta["events"] = events
        example, source = plugin_events.scaffold(meta, contract()["event"], C_NAME)
        if len(example) <= contract()["text"]["example"]:
            meta["example"] = example
    return {
        "plugin.json": (json.dumps(meta, indent=2) + "\n").encode(),
        "src/plugin.c": source.encode(),
        **files,
    }


class Packages:
    def __init__(self, root, local):
        self.root = root
        self.local = local / "plugins" if local else None
        self.stock = [name for name in children(stock()) if ID.fullmatch(name)]
        self.versions = {}
        for file in children(self.local) if self.local else []:
            if file.endswith(".json") and "@" in file:
                try:
                    name, version = selector(file[:-5])
                except ValueError:
                    continue
                self.versions.setdefault(name, []).append(version)
        if sum(map(len, self.versions.values())) > MAX_PACKAGES:
            raise ValueError("Personal library exceeds 128 plugin versions.")

    @cached_property
    def guidance(self):
        return Guidance(self.root, stock().parents[1])

    def installed(self):
        if not self.root:
            return []
        return [
            name
            for name in children(self.root / ROOT)
            if ID.fullmatch(name) and "plugin.json" in children(self.root / ROOT / name)
        ]

    def project(self, name):
        if self.root:
            return contents(self.root / ROOT / plugin_id(name))
        return {}

    def published(self, name, version=""):
        if name in self.stock:
            files = contents(stock() / name)
            if compatible(validate(name, files)["version"], version):
                return files
        available = [v for v in self.versions.get(name, []) if compatible(v, version)]
        if not available:
            matches = get_close_matches(name, self.stock, n=2, cutoff=0.75)
            hint = " Try " + " or ".join(matches) + "." if matches else ""
            raise PackageNotFound(f"No matching library package for {name}{'@' + version if version else ''}.{hint}")
        latest = max(available, key=lambda v: tuple(map(int, v.split("."))))
        return unpack(self.local, name, latest)

    def inspect(self, spec):
        name, version = selector(spec)
        files = self.project(name)
        source = "project"
        if not files or version and validate(name, files)["version"] != version:
            files = self.published(name, version)
            source = "built-in" if name in self.stock else "personal"
        meta = validate(name, files)
        if meta.get("data"):
            meta["data"] = {
                label: len(files[source]) if isinstance(source, str) else len(source)
                for label, source in meta["data"].items()
            }
        if "play-routes.json" in files:
            meta["replay"] = f"g.plugin_checks('{name}')"
        if native := declarations(name, files, meta):
            meta["native"] = native
        return {**meta, "source": source, "files": sorted(files), "versions": self.versions.get(name, [])}

    def describe(self, spec, *, short=False):
        if spec in art_kits.SUMMARIES:
            return art_kits.describe(spec)
        if isinstance(spec, str) and re.fullmatch(r"kit:[a-z][a-z0-9_]*", spec):
            available = ", ".join(sorted(art_kits.SUMMARIES))
            hint = " For sound inspect audio." if spec in ("kit:sfx", "kit:audio") else ""
            raise PackageNotFound(f"Available kits: {available}.{hint}")
        if isinstance(spec, str) and spec.startswith("recipe:"):
            return recipes.describe(spec, self.guidance)
        if isinstance(spec, str) and spec.startswith(("api:", "studio:")):
            return self.guidance.inspect(spec, short=short)
        return self.guidance.detail(self.inspect(spec), short=short)

    def suggestions(self, text):
        """Only advertise recipes that match the selected project's last conversion."""
        return [tip for tip in recipes.suggestions(text) if tip.available(self.guidance)]

    def installed_metadata(self, name):
        return metadata(name, source_files.read(self.root / ROOT / plugin_id(name) / "plugin.json", 32768))

    def _summary(self, name, installed):
        # Search may touch every package. Only an explicit inspect, validation
        # or installation needs to read each source and embedded asset.
        if name in installed:
            return self.installed_metadata(name)
        if name in self.stock:
            return metadata(name, source_files.read(stock() / name / "plugin.json", 32768))
        return self.inspect(name)

    def summaries(self):
        yield from self.guidance.summaries()
        yield from art_kits.SUMMARIES.items()
        installed = self.installed()
        for name in dict.fromkeys([*self.stock, *installed, *self.versions]):
            try:
                meta = self._summary(name, installed)
                yield (
                    name,
                    Component(
                        meta.get("description", name)[:128],
                        meta.get("example", ""),
                        "",
                        keywords=self.guidance.keywords(meta),
                        topics=" ".join(meta.get("keywords", [])),
                    ),
                )
            except (OSError, ValueError, TypeError, RecursionError):
                continue
