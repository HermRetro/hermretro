"""Resolve just the requested features, dependencies and hardware claims."""

from .budgets import excess
from .contract import API, LIMITS, PHASES, dependency, number, satisfies
from .package import load


def limits_for(game):
    """Report the same VRAM budgets to the game manual and the compiler."""
    limits = LIMITS.copy()
    if game.target == "gbc":
        limits["sprite_tiles"] *= 2
        if game.world.scenery:
            limits["tiles"] *= 2
    return limits


class Plan:
    def __init__(self, requested, *, target="gbc", limits=None):
        self.packages = {}
        self.claims = {}
        self.data = {}
        self.used = {}
        self.costs = {}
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
            self.hooks[phase].append(item.name)

    def _validate(self):
        symbols = {}
        for name, package in self.packages.items():
            for label in (
                "",
                *package.hooks,
                *package.values,
                *package.state,
                *package.events,
                *package.meta.get("data", {}),
            ):
                symbol = package.prefix + label
                if other := symbols.get(symbol):
                    raise ValueError(f"{other} and {name}: plugin C namespace collision at {symbol}")
                symbols[symbol] = name
            if both := set(package.meta.get("conflicts", [])) & self.packages.keys():
                raise ValueError(f"{name} conflicts with {sorted(both)}")
            for claim in package.meta.get("exclusive", []):
                if claim in self.claims:
                    raise ValueError(f"{name} and {self.claims[claim]} both own {claim}. Choose one.")
                self.claims[claim] = name
            for resource, value in package.meta.get("cost", {}).items():
                self.charge(name, resource, value)
            if package.state:
                self.charge(name, "wram", sum(field.size for field in package.state.values()))

    def charge(self, name, resource, value):
        if resource not in self.limit:
            raise ValueError(f"{name}: unknown resource {resource}")
        limit = self.limit[resource]
        used = self.used.get(resource, 0)
        number(value, 0, 1 << 30, name + "." + resource)
        if used + value > limit:
            raise ValueError(excess(name, resource, value, used, limit, self.costs))
        self.used[resource] = used + value
        costs = self.costs.setdefault(name, {})
        costs[resource] = costs.get(resource, 0) + value

    def lock(self):
        return {
            "api": API,
            "plugins": {
                p.name: dict(
                    version=p.meta["version"],
                    sha256=p.digest,
                    settings=p.values,
                    requires=p.meta.get("requires", []),
                    saveVersion=p.meta.get("save_version", 1),
                )
                for p in self.packages.values()
            },
        }
