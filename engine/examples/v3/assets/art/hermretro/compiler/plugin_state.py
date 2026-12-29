"""Layout and lifetime of plugin-owned WRAM. Scalars keep the original save tags."""

from dataclasses import dataclass

from .contract import LIMITS, SPEC, TYPES, WIDTH, ident, number

FLAGS = SPEC["stateFlags"]
OPTIONS = {"type", "initial", "count", "save_as", *FLAGS}


@dataclass(frozen=True)
class State:
    kind: str
    initial: int = 0
    count: int = 0
    save: bool = True
    rewind: bool = True
    restart: bool = False
    save_as: tuple[int, str] | None = None

    def storage(self, version, label):
        return self.save_as or (version, label)

    @property
    def size(self):
        return (self.count or 1) * WIDTH[self.kind]

    @property
    def suffix(self):
        return f"[{self.count}]" if self.count else ""

    def declaration(self, symbol, *, extern=False):
        typed = f"{TYPES[self.kind]} {symbol}{self.suffix}"
        if extern:
            return f"extern {typed};"
        return typed + (f" = {self.initial};" if self.initial else ";")

    def reset(self, symbol):
        if self.count:
            return f"memset({symbol}, 0, sizeof({symbol}));"
        return f"{symbol} = {self.initial};"


def parse_state(label, spec, settings, values, version):
    if isinstance(spec, str):
        spec = {"type": spec}
    if not isinstance(spec, dict) or spec.keys() - OPTIONS:
        raise ValueError(f"{label}: use a state type or an object with {sorted(OPTIONS)}")
    kind = spec.get("type")
    if not isinstance(kind, str) or kind not in TYPES:
        raise ValueError(f"{label}: use a state type from {list(TYPES)}")
    flags = {key: spec[key] for key in FLAGS if key in spec}
    if not all(type(value) is bool for value in flags.values()):
        raise ValueError(f"{label}: use true or false for {', '.join(FLAGS)}")
    initial = number(spec.get("initial", 0), *SPEC["stateRange"][kind], label + ".initial")
    count = 0
    if "count" in spec:
        if initial:
            raise ValueError(f"{label}: arrays start at zero. Initialize them in the init hook.")
        size = spec["count"]
        if isinstance(size, str):
            if size not in settings or settings[size].get("type", "integer") != "integer":
                raise ValueError(f"{label}.count: choose an integer setting")
            number(settings[size]["default"], 1, LIMITS["wram"], label + ".count")
            size = values[size]
        count = number(size, 1, LIMITS["wram"], label + ".count")
    storage = None
    if "save_as" in spec:
        alias = spec["save_as"]
        if not flags.get("save", True) or not isinstance(alias, dict) or alias.keys() != {"version", "name"}:
            raise ValueError(f"{label}: save_as needs a saved field, version and name")
        storage = number(alias["version"], 1, version, label + ".save_as.version"), ident(alias["name"])
    return State(kind, initial, count, save_as=storage, **flags)
