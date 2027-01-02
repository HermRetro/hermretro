"""Explicitly copy game-owned HermRetro Engine plugins. The ROM build never consults the personal library."""

import json
from hashlib import sha256

from .. import source_files
from . import art_kits, plugin_events, recipes
from .guidance import INDEX
from .packages import MAX_PACKAGES, PackageNotFound, encode, plugin_id, selector, validate
from .plugin_contract import contract, tile_limits
from .plugin_plan import PluginPlan, paths, unmodified


def _apply(root, before, after, authorize):
    keys = sorted(set(before) | set(after))
    changed = [key for key in keys if before.get(key) != after.get(key)]
    authorize(changed, removed=before.keys() - after.keys())
    source_files.apply_changes((root / key, before.get(key), after.get(key)) for key in changed)
    return changed


def _names(names):
    if not isinstance(names, list) or not 1 <= len(names) <= 16 or not all(isinstance(s, str) for s in names):
        raise ValueError("Choose 1 to 16 game plugin names.")
    return list(dict.fromkeys(names))


def _uses_scenery(index):
    # Only recognize the converter's two-bank layout. The game index cannot
    # supply arbitrary resource ceilings.
    limits = index
    for key in ("manual", "api:game", "limits"):
        if not isinstance(limits, dict):
            return False
        limits = limits.get(key)
    return isinstance(limits, dict) and limits.get("tiles") == tile_limits(["gbc"], scenery=True)["tiles"]


class GamePlugins:
    def __init__(self, catalog, authorize):
        self.catalog = catalog
        self.root = catalog.root
        self.authorize = authorize
        self.target = None
        self.scenery = False

    def active(self):
        try:
            raw = source_files.read(self.root / INDEX, 2 << 20)
        except FileNotFoundError:
            raw = None
        try:
            index = json.loads(raw) if raw and raw.strip() else {}
        except (ValueError, RecursionError):
            raise ValueError("Repair the game's conversion index.") from None
        placeholder = raw is not None and index in ([], {})
        if placeholder:
            index = {}
        if not isinstance(index, dict) or not isinstance(index.get("inputs", {}), dict):
            raise ValueError("Repair the game's conversion index.")
        profile = index.get("profile")
        if isinstance(profile, dict) and profile.get("target") in contract()["targets"]:
            self.target = profile["target"]
            self.scenery = self.target == "gbc" and _uses_scenery(index)
        key = "assets/plugins.lock.json"
        locked = index.get("inputs", {}).get(key)
        try:
            data = source_files.read(self.root / key, 256 << 10)
        except FileNotFoundError:
            if locked:
                raise ValueError("Restore the missing plugin lock from the last conversion.") from None
            return {}
        if placeholder:
            raise ValueError("Repair the game's conversion index before using the plugin lock.")
        if locked and sha256(data).hexdigest() != locked:
            raise ValueError("The plugin lock changed outside conversion. Restore it before proceeding.")
        lock = json.loads(data)
        if (
            not isinstance(lock, dict)
            or type(lock.get("api")) is not int
            or lock.get("api") != contract()["api"]
            or not isinstance(lock.get("plugins"), dict)
            or len(lock["plugins"]) > MAX_PACKAGES
        ):
            raise ValueError("Repair the project's plugin lock.")
        return {plugin_id(name): info for name, info in lock["plugins"].items()}

    def install(self, names, *, preview, events=None):
        plan = PluginPlan(self.catalog)
        active = self.active()
        result = plan.prepare(names, locked=active, target=self.target, scenery=self.scenery, events=events)
        if preview:
            return {**result, "files": sorted(plan.after), "retired": sorted(plan.before.keys() - plan.after.keys())}
        return {**result, "changed": _apply(self.root, plan.before, plan.after, self.authorize)}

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
        plugin_events.check_complete(meta, files, contract()["event"])
        self.authorize(paths(name, files))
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
                selector(spec, dependency=True)[0] == name
                for spec in self.catalog.installed_metadata(other).get("requires", [])
            ):
                raise ValueError(f"{other} still needs {name}.")
        if not unmodified(self.catalog, name, files):
            raise ValueError(f"{name} has local edits. Save this version before removal.")
        _apply(self.root, paths(name, files), {}, self.authorize)
        return {"removed": name}


def inspect_plugins(catalog, args):
    if "names" in args:
        if "name" in args:
            raise ValueError("Choose name or names.")
        plugins = {}
        methods = []
        missing = {}
        for key in _names(args["names"]):
            if key.startswith("api:") and not catalog.guidance.topic(key):
                methods.append(key)
            else:
                try:
                    plugins[key] = catalog.describe(key, short=True)
                except PackageNotFound as exc:
                    missing[key] = str(exc)
        result = catalog.guidance.methods(methods, required=not plugins) if methods else {}
        if missing:
            if not (plugins or result.get("calls")):
                raise PackageNotFound(next(iter(missing.values())))
            result.setdefault("not_found", {}).update(missing)
        if plugins:
            result["plugins"] = plugins
        return result
    return catalog.describe(args["name"])


def project_action(catalog, action, args, authorize):
    game = GamePlugins(catalog, authorize)
    if action == "list":
        return {"available": catalog.installed(), "active": list(game.active())}
    if action == "validate" and "names" not in args:
        active = game.active()
        return PluginPlan(catalog).check(active, target=game.target, scenery=game.scenery)
    if action in ("add", "validate"):
        names = _names(args["names"])
        if kit := next((name for name in names if name in art_kits.SUMMARIES), None):
            if args != {"names": [kit]}:
                raise ValueError(f"Add {kit} separately.")
            return art_kits.install(kit, game.root, authorize, preview=action == "validate")
        if any(name.startswith("recipe:") for name in names):
            if len(args["names"]) != 1 or set(args) != {"names"}:
                raise ValueError("Start with just one recipe. Add plugins separately.")
            before, after = recipes.prepare(catalog, names[0])
            if action == "validate":
                return {"recipe": names[0], "files": sorted(after), "retired": []}
            changed = _apply(game.root, before, after, authorize)
            return {"recipe": names[0], "changed": changed, "next": 'chromatic_rom_build {"convert":true}'}
        return game.install(names, preview=action == "validate", events=args.get("events"))
    if action == "remove":
        return game.remove(args["name"])
    if action == "save":
        return game.save(args["name"])
    raise ValueError("Unknown game plugin operation.")
