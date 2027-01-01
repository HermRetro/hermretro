"""Resolve event operands only against declared parameters and actual project resources."""

from ..compiler.contract import SPEC, ident, number

PREFIXES = {"room": "ROOM_", "dialogue": "MSG_", "actor": "KIND_", "task": "TASK_"}


class Bindings:
    def __init__(self, game, signatures, owner, params=None):
        self.game = game
        self.signatures = signatures
        self.owner = owner
        self.params = params or {}
        self.uses = set()

    def _resource(self, kind, value):
        game = self.game
        match kind:
            case "field":
                names = game.fields
            case "actor":
                names = game.actors.types
            case "room":
                names = (room.name for room in game.world.rooms)
            case "dialogue":
                names = game.ui.messages
            case "task":
                names = game.tasks.items
            case "sound":
                names = game.audio.effects
            case _:
                raise ValueError(f"{self.owner}: unsupported operand {kind}")
        if not isinstance(value, str) or value not in names:
            raise ValueError(f"{self.owner}: unknown {kind} {value!r}")
        self.uses.add(f"{kind}:{value}")
        return ident(value)

    def operand(self, kind, value):
        if isinstance(value, str) and value.startswith("$"):
            label = value[1:]
            declared = self.params.get(label)
            if not declared:
                raise ValueError(f"{self.owner}: unknown event parameter {value}")
            symbol = "_hr_arg_" + label
            if kind == declared:
                return symbol
            if kind == "i16":
                if declared == "field":
                    return f"(*{symbol})"
                if declared in {"bool", "u8", "i8"}:
                    return symbol
            raise ValueError(f"{self.owner}: parameter {value} is {declared}, expected {kind}")
        if kind == "field":
            return "&" + self._resource("field", value)
        if kind in PREFIXES:
            return PREFIXES[kind] + self._resource(kind, value)
        if kind == "i16" and isinstance(value, str):
            return self._resource("field", value)
        if kind == "bool" and type(value) is bool:
            return str(int(value))
        low, high = SPEC["stateRange"][kind]
        value = number(value, low, high, self.owner + " " + kind)
        return str(value) + ("u" if kind == "u16" else "")

    def target(self, value):
        address = self.operand("field", value)
        return address[1:] if address.startswith("&") else f"(*{address})"

    def call(self, name, args):
        if not isinstance(name, str) or name not in self.signatures:
            raise ValueError(f"{self.owner}: unknown event {name!r}")
        symbol, signature = self.signatures[name]
        if not isinstance(args, dict) or args.keys() != signature.params.keys():
            expected = ", ".join(f"{label}:{kind}" for label, kind in signature.params.items())
            raise ValueError(f"{self.owner}: {name} expects ({expected})")
        refs = []
        for label, kind in signature.params.items():
            try:
                refs.append(self.operand(kind, args[label]))
            except ValueError as exc:
                raise ValueError(f"{name}.{label}: {exc}") from None
        self.uses.add("plugin:" + name.split(":")[0] if ":" in name else "event:" + name)
        return f"{symbol}({', '.join(refs)})"
