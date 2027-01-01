"""Plan a game-owned dependency graph, without changing the game or the personal library."""

from .packages import MAX_PACKAGES, ROOT, compatible, plugin_id, selector, starter, validate
from .plugin_contract import check_locked, contract, state_bytes, tile_limits, tree_hash
from .upgrade import impact, retained_settings


def unmodified(catalog, name, files):
    """A lock supplied by a project is insufficient authority to discard edits."""
    current = validate(name, files)
    if files == starter(name) or files == starter(name, meter=True):
        return True
    try:
        return catalog.published(name, current["version"]) == files
    except (FileNotFoundError, ValueError):
        return False


def paths(name, files):
    return {(ROOT / plugin_id(name) / path).as_posix(): data for path, data in files.items()}


def requests(names, events):
    meter = any(spec.startswith("new:meter:") for spec in names)
    if meter and (len(names) != 1 or events is not None):
        raise ValueError("Use one new:meter: plugin without custom events, e.g. new:meter:local.energy.")
    if events is not None and (len(names) != 1 or not names[0].startswith("new:")):
        raise ValueError("Use events with one new: plugin, for example new:local.shop.")
    prefix = "new:meter:" if meter else "new:"
    result = {}
    for spec in names:
        create = spec.startswith(prefix)
        name, version = selector(spec.removeprefix(prefix))
        if name in result or (version and create):
            raise ValueError(f"Choose a single source for {name}.")
        result[name] = (version, create)
    return result, meter


class PluginPlan:
    def __init__(self, catalog):
        self.catalog = catalog
        self.before = {}
        self.after = {}
        self._selected = {}
        self._incoming = {}
        self._stack = []

    def check(self, locked, *, target=None, scenery=False):
        """Validate exactly what this game holds. Never fetch a missing file from a library."""
        settings = {}

        def local(name, _wanted):
            files = self.catalog.project(name)
            if name not in locked or not files:
                raise ValueError(f"{name} is missing from the project or its lock. Restore it before building.")
            meta = validate(name, files)
            check_locked(meta, files, locked[name])
            settings[name] = locked[name]["settings"]
            return meta

        return self._resolve(locked, local, settings=settings, target=target, scenery=scenery)

    def prepare(self, names, *, locked=None, target=None, scenery=False, events=None):
        choices, meter = requests(names, events)
        if meter:
            calls = {"api:g.controls", "api:g.call", "api:g.ui.meter", "api:g.plugin_checks"}
            if missing := calls - self.catalog.guidance.signatures.keys():
                raise ValueError(f"This game's converter lacks {min(missing)}. Use new: with a plain id instead.")
        replaced = {}

        def candidate(name, wanted):
            existing = self.catalog.project(name)
            version, create = choices.get(name, ("", False))
            if create:
                if existing or name in self.catalog.stock or name in self.catalog.versions:
                    raise ValueError(f"{name} already exists. Choose a new id.")
                files = starter(name, events, meter=meter)
            elif existing and not version:
                files = existing
            else:
                files = self.catalog.published(name, version or wanted)
            if existing and existing != files and not unmodified(self.catalog, name, existing):
                raise ValueError(f"{name} has local edits. Save them as a new version first.")
            if existing and existing != files:
                replaced[name] = validate(name, existing)
            self._incoming[name] = files
            self.before.update(paths(name, existing))
            self.after.update(paths(name, files))
            return validate(name, files)

        result = self._resolve(choices, candidate)
        if meter or events is not None:
            name = next(iter(choices))
            example = self._selected[name]["example"]
            if meter:
                example = f"from hermretro import Game\ng = Game()\n{example}\ng.plugin_checks('{name}')\ng.build()\n"
            result.update(edit=(ROOT / name / "src/plugin.c").as_posix(), example=example)
        # Upgrades must also leave other installed dependants resolvable.
        for name in self.catalog.installed():
            if name in self._selected:
                continue
            for spec in self.catalog.installed_metadata(name).get("requires", []):
                other, wanted = selector(spec, dependency=True)
                if other in self._selected and not compatible(self._selected[other]["version"], wanted):
                    raise ValueError(f"{name} needs {spec}.")
        locked = locked or {}
        if locked or target:
            self._activation(locked, target, scenery, replaced, result)
        result.update(impact(replaced, self._selected, locked, self._incoming))
        return result

    def _activation(self, locked, target, scenery, replaced, result):
        """Installing a dormant alternative is legal. Replacing a live dependency must keep working."""
        settings = {}

        def local(name, _wanted):
            record = locked.get(name)
            if name in self._selected:
                candidate = self._selected[name]
                if name in locked:
                    # The replacement itself can restore the last accepted
                    # bytes after an upgrade that failed during conversion.
                    incoming = self._incoming[name]
                    if name not in replaced or isinstance(record, dict) and record.get("sha256") == tree_hash(incoming):
                        check_locked(candidate, incoming, record)
                        settings[name] = record["settings"]
                    else:
                        before = replaced[name]
                        check_locked(before, self.catalog.project(name), record)
                        settings[name] = retained_settings(before, candidate, record["settings"])
                return candidate
            files = self.catalog.project(name)
            if not files or name not in locked:
                raise ValueError(f"Restore active dependency {name} before replacing it.")
            meta = validate(name, files)
            check_locked(meta, files, record)
            settings[name] = record["settings"]
            return meta

        def combined(names):
            return PluginPlan(self.catalog)._resolve(names, local, settings=settings, target=target, scenery=scenery)

        if replaced.keys() & locked.keys():
            combined(locked)
        try:
            together = combined([*locked, *self._selected])
        except ValueError as exc:
            result["activationIssue"] = str(exc)
        else:
            if locked and "declared" in together:
                result["combinedDeclared"] = together["declared"]

    def _visit(self, get, name, wanted=""):
        if name in self._stack:
            raise ValueError("Dependency cycle: " + " -> ".join([*self._stack, name]))
        if name not in self._selected:
            if len(self._stack) >= 32 or len(self._selected) + len(self._stack) >= MAX_PACKAGES:
                raise ValueError("Too many game plugins or dependency levels.")
            meta = get(name, wanted)
            self._stack.append(name)
            for spec in meta.get("requires", []):
                self._visit(get, *selector(spec, dependency=True))
            self._stack.pop()
            self._selected[name] = meta
        if not compatible(self._selected[name]["version"], wanted):
            raise ValueError(f"{name} needs {wanted}. Preview a matching explicit version.")

    def _resolve(self, names, get, *, settings=None, target=None, scenery=False):
        for name in names:
            self._visit(get, name)
        claims, symbols, cost = {}, {}, {}
        rules = contract()
        targets = set(rules["targets"])
        for name, meta in self._selected.items():
            if both := set(meta.get("conflicts", [])) & self._selected.keys():
                raise ValueError(f"{name} conflicts with {sorted(both)}.")
            prefix = name.replace(".", "__") + "_"
            for label in (
                "",
                *meta.get("hooks", []),
                *meta.get("state", {}),
                *meta.get("settings", {}),
                *meta.get("data", {}),
                *meta.get("events", {}),
            ):
                symbol = prefix + label
                if symbol in symbols:
                    raise ValueError(f"{name} and {symbols[symbol]} have the same C namespace at hrp_{symbol}.")
                symbols[symbol] = name
            for claim in meta.get("exclusive", []):
                if claim in claims:
                    raise ValueError(f"{name} and {claims[claim]} both own {claim}.")
                claims[claim] = name
            targets.intersection_update(meta.get("targets", rules["targets"]))
            if not targets:
                raise ValueError(f"{name} leaves no compatible hardware target.")
            for resource, size in meta.get("cost", {}).items():
                cost[resource] = cost.get(resource, 0) + size
            if meta.get("state"):
                compiled = settings.get(name) if settings is not None else None
                cost["wram"] = cost.get("wram", 0) + state_bytes(meta, compiled)
        if target and target not in targets:
            raise ValueError(f"The proposed plugins do not support the game's {target} target.")
        limits = tile_limits([target] if target else targets, scenery=target is None or scenery)
        for resource, total in cost.items():
            if total > limits[resource]:
                raise ValueError(f"Declared {resource} cost {total} exceeds {limits[resource]}.")
        result = {"plugins": {name: meta["version"] for name, meta in self._selected.items()}}
        if cost:
            result["declared"] = cost
        if targets and len(targets) != len(rules["targets"]):
            result["targets"] = sorted(targets)
        return result
