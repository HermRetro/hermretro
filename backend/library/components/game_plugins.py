"""Explicitly copy game-owned V3 plugins. The ROM build never consults the personal library."""

import hashlib
import json

from .. import source_files
from .packages import MAX_PACKAGES, ROOT, compatible, encode, plugin_id, selector, starter, validate


def _same_as_library(catalog, name, files):
    """A lock supplied by a project is insufficient authority to discard edits."""
    current = validate(name, files)
    if files == starter(name):
        return True
    try:
        return catalog.published(name, current["version"]) == files
    except (FileNotFoundError, ValueError):
        return False


def _apply(root, before, after, authorize):
    keys = sorted(set(before) | set(after))
    changed = [key for key in keys if before.get(key) != after.get(key)]
    authorize(changed, removed=before.keys() - after.keys())
    done = []
    try:
        for key in changed:
            path = root / key
            initial = before.get(key)
            if key in after:
                source_files.write(path, after[key], None if initial is None else hashlib.sha256(initial).digest())
            else:
                source_files.remove(path, initial)
            done.append(key)
    except Exception:
        for key in reversed(done):
            path = root / key
            if key in before:
                expected = hashlib.sha256(after[key]).digest() if key in after else None
                source_files.write(path, before[key], expected)
            else:
                source_files.remove(path, after[key])
        raise
    return changed


def _paths(name, files):
    return {(ROOT / plugin_id(name) / path).as_posix(): data for path, data in files.items()}


def _names(names):
    if not isinstance(names, list) or not 1 <= len(names) <= 16 or not all(isinstance(s, str) for s in names):
        raise ValueError("Choose 1 to 16 game plugin names.")
    return list(dict.fromkeys(names))


class GamePlugins:
    def __init__(self, catalog, authorize):
        self.catalog = catalog
        self.root = catalog.root
        self.authorize = authorize

    def active(self):
        try:
            lock = json.loads(source_files.read(self.root / "assets/plugins.lock.json", 256 << 10))
        except FileNotFoundError:
            return {}
        if not isinstance(lock, dict) or not isinstance(lock.get("plugins"), dict):
            raise ValueError("Repair the project's plugin lock.")
        return lock["plugins"]

    def install(self, names, *, preview):
        requests = {}
        for spec in _names(names):
            create = spec.startswith("new:")
            name, version = selector(spec.removeprefix("new:"))
            if name in requests or (version and create):
                raise ValueError(f"Choose a single source for {name}.")
            requests[name] = (version, create)
        before, after, selected, stack, claims = {}, {}, {}, [], {}

        def visit(name, wanted=""):
            if name in stack:
                raise ValueError("Dependency cycle: " + " -> ".join([*stack, name]))
            if len(stack) >= 32 or len(selected) >= MAX_PACKAGES:
                raise ValueError("Too many game plugins or dependency levels.")
            if name not in selected:
                existing = self.catalog.project(name)
                version, create = requests.get(name, ("", False))
                if create:
                    if existing or name in self.catalog.stock or name in self.catalog.versions:
                        raise ValueError(f"{name} already exists. Choose a new id.")
                    files = starter(name)
                elif existing and not version:
                    files = existing
                else:
                    files = self.catalog.published(name, version or wanted)
                meta = validate(name, files)
                if existing != files and existing and not _same_as_library(self.catalog, name, existing):
                    raise ValueError(f"{name} has local edits. Save them as a new version first.")
                stack.append(name)
                for spec in meta.get("requires", []):
                    visit(*selector(spec, dependency=True))
                stack.pop()
                for claim in meta.get("exclusive", []):
                    if claim in claims:
                        raise ValueError(f"{name} and {claims[claim]} both own {claim}.")
                    claims[claim] = name
                selected[name] = meta
                before.update(_paths(name, existing))
                after.update(_paths(name, files))
            if not compatible(selected[name]["version"], wanted):
                raise ValueError(f"{name} needs {wanted}. Preview a matching explicit version.")

        for name in requests:
            visit(name)
        for name, meta in selected.items():
            if both := set(meta.get("conflicts", [])) & selected.keys():
                raise ValueError(f"{name} conflicts with {sorted(both)}.")
        # Upgrades must also leave other installed dependants resolvable.
        for name in self.catalog.installed():
            if name in selected:
                continue
            meta = self.catalog.inspect(name)
            for spec in meta.get("requires", []):
                other, wanted = selector(spec, dependency=True)
                if other in selected and not compatible(selected[other]["version"], wanted):
                    raise ValueError(f"{name} needs {spec}.")
        result = {"plugins": {name: meta["version"] for name, meta in selected.items()}}
        if preview:
            return {**result, "files": sorted(after), "retired": sorted(before.keys() - after.keys())}
        return {**result, "changed": _apply(self.root, before, after, self.authorize)}

    def save(self, name):
        name = plugin_id(name)
        if not self.catalog.local:
            raise ValueError("Personal plugins are unavailable in benchmarks.")
        if name in self.catalog.stock:
            raise ValueError("Use a distinct id for your own variation.")
        if sum(map(len, self.catalog.versions.values())) >= MAX_PACKAGES:
            raise ValueError("The local library holds 128 versions.")
        files = self.catalog.project(name)
        meta = validate(name, files)
        self.authorize(_paths(name, files))
        label = f"{name}@{meta['version']}"
        if meta["version"] in self.catalog.versions.get(name, []):
            raise ValueError(f"{label} already exists. Set a new version in plugin.json.")
        source_files.write(self.catalog.local / (label + ".json"), encode(files))
        return {"local": label, "requires": meta.get("requires", [])}

    def remove(self, name):
        name = plugin_id(name)
        files = self.catalog.project(name)
        if not files or name in self.catalog.stock:
            raise ValueError("Choose an installed custom plugin. Built-ins cost nothing until used.")
        if name in self.active():
            raise ValueError(f"{name} is active. Stop using it and convert the game first.")
        for other in self.catalog.installed():
            if any(
                selector(spec, dependency=True)[0] == name for spec in self.catalog.inspect(other).get("requires", [])
            ):
                raise ValueError(f"{other} still needs {name}.")
        if not _same_as_library(self.catalog, name, files):
            raise ValueError(f"{name} has local edits. Save this version before removal.")
        _apply(self.root, _paths(name, files), {}, self.authorize)
        return {"removed": name}


def inspect_plugins(catalog, args):
    if "names" in args:
        if "name" in args:
            raise ValueError("Choose name or names.")
        return {"plugins": {key: catalog.inspect(key) for key in _names(args["names"])}}
    return catalog.inspect(args["name"])


def project_action(catalog, action, args, authorize):
    game = GamePlugins(catalog, authorize)
    if action == "list":
        return {"available": catalog.installed(), "active": list(game.active())}
    if action == "validate":
        names = args.get("names", list(game.active()))
        if not names:
            return {"plugins": {}}
        return game.install(names, preview=True)
    if action == "add":
        return game.install(args["names"], preview=False)
    if action == "remove":
        return game.remove(args["name"])
    if action == "save":
        return game.save(args["name"])
    raise ValueError("Unknown game plugin operation.")
