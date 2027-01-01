"""Resolve references and lower the numeric subset without passing source text to C."""

import re

from ...compiler.contract import BUTTONS, number
from . import fonts, text_controls
from .arithmetic import BINARY, COMPARE, UNARY, binary, signed, unary
from .catalog import items, string, symbol
from .engine_fields import EngineFields
from .expressions import Expression
from .targets import DIRECTIONS


def literal(value, *, fraction=False):
    if isinstance(value, dict) and value.get("type") == "number":
        value = value.get("value")
    if isinstance(value, str) and re.fullmatch(r"-?[0-9]{1,5}(?:\.[0-9]{1,6})?", value):
        value = float(value) if "." in value else int(value)
    if fraction and type(value) in (int, float) and 0 <= value <= 65535:
        return value
    return number(value, -32768, 32767, "literal")


def coordinate(value, units="tiles"):
    if units not in ("tiles", "pixels"):
        raise ValueError(f"Unsupported coordinate units {units!r}")
    return literal(value) * (8 if units == "tiles" else 1)


def mask(value):
    return "(" + " | ".join("J_" + b.upper() for b in buttons(value)) + ")"


def buttons(value):
    data = [value] if isinstance(value, str) else value
    if not isinstance(data, list) or not data or not all(isinstance(b, str) and b.lower() in BUTTONS for b in data):
        raise ValueError("Use Game Boy button names")
    return list(dict.fromkeys(b.lower() for b in data))


class Variables:
    def __init__(self, catalog, game):
        self.catalog = catalog
        self.game = game
        self.engine_fields = EngineFields(catalog, game)
        self.refs = {}
        self.referenced = set()
        self.constants = {}
        self.reset_used = False
        group = catalog.singles.get("variables", {})
        for row in items(group.get("variables", []), "variables", limit=512):
            self.declare(row)
        for row in items(group.get("constants", []), "constants"):
            identifier = string(row.get("id"), "constant id")
            if identifier in self.constants:
                raise ValueError(f"Duplicate constant {identifier}")
            self.constants[identifier] = literal(row.get("value"))

    def declare(self, row):
        uid = string(row.get("id"), "variable id")
        self.catalog.add("variable", row, "project/variables.gbsres")
        name = self.catalog.name("variable", uid)
        self.game.state(**{name: 0})
        for label in (uid, row.get("symbol")):
            if label:
                label = string(label, "variable symbol")
                if self.refs.setdefault(label, name) != name:
                    raise ValueError(f"Ambiguous variable {label}")

    def field(self, raw, site):
        if isinstance(raw, dict) and raw.get("type") == "variable":
            raw = raw.get("value")
        if type(raw) is int:
            raw = str(raw)
        key = string(raw, "variable reference")
        if key in site.bindings:
            field = site.bindings[key]
            self.referenced.add(field)
            return field
        if re.fullmatch(r"L[0-5]", key):
            scoped = f"{site.entity_id}__{key}"
            if scoped not in self.refs:
                self.declare({"id": scoped, "name": f"{key}_{site.entity_id}"})
            key = scoped
        elif key not in self.refs:
            if key in ("T0", "T1"):
                self.declare({"id": key, "name": key})
            elif re.fullmatch(r"0|[1-9][0-9]{0,2}", key) and int(key) < 512:
                self.declare({"id": key, "name": f"v{key}"})
        if key not in self.refs:
            raise ValueError(f"Unknown variable {key!r}")
        self.referenced.add(self.refs[key])
        return self.refs[key]

    def value(self, raw, site):
        value = self._expression(raw, site, 0)
        if value.removeprefix("-").isdecimal():
            return str(signed(int(value), 16))
        return value

    def _expression(self, raw, site, depth):
        if depth > 12:
            raise ValueError("Expression nesting exceeds 12")
        if type(raw) is bool:
            return str(int(raw))
        if not isinstance(raw, dict) or raw.get("type") == "number":
            return str(literal(raw))
        kind = string(raw.get("type"), "expression type")
        if kind == "expression":
            return Expression(self, site, raw.get("value"), fold=True).evaluate()
        if kind == "engineField":
            return self.engine_fields.read(raw.get("value"))
        if kind == "property":
            return site.actor(raw.get("target")).read(raw.get("property"))
        if kind == "direction":
            if raw.get("value") not in DIRECTIONS:
                raise ValueError("Choose an actor direction")
            return str(DIRECTIONS.index(raw["value"]))
        if kind == "variable":
            return self.field(raw, site)
        if kind in ("true", "false"):
            return str(int(kind == "true"))
        if kind == "constant":
            key = string(raw.get("value"), "constant reference")
            if key in self.constants:
                return str(self.constants[key])
            raise ValueError(f"Unknown constant {key!r}")
        if kind in UNARY:
            if kind == "rnd":
                self.random_note()
            return unary(self.game, kind, self._expression(raw.get("value", 0), site, depth + 1))
        if kind in BINARY:
            if kind in ("div", "mod"):
                self.catalog.diag.note("Division or modulo by a zero runtime operand returns zero in V3 expressions.")
            return binary(
                self.game,
                kind,
                self._expression(raw.get("valueA", 0), site, depth + 1),
                self._expression(raw.get("valueB", 0), site, depth + 1),
            )
        raise ValueError(f"Unsupported expression type {kind!r}")

    def random_note(self):
        self.catalog.diag.note("V3 random values follow the game seed. Individual draws can differ from GB Studio.")

    def math(self, args, site):
        field = self.field(args.get("vectorX"), site)
        source = args.get("other", "val")
        if source == "var":
            amount = self.field(args.get("vectorY"), site)
        elif source in ("true", "false"):
            amount = str(int(source == "true"))
        elif source == "rnd":
            self.random_note()
            low = literal(args.get("minValue", 0))
            high = literal(args.get("maxValue", 0))
            count = min(32767, max(0, high - low)) + 1
            self.game.use("numbers")
            amount = f"((int16_t)((uint16_t)({low}) + hr_roll16({count}u)))"
        elif source in ("val", "value"):
            amount = self.value(args.get("value", 0), site)
        else:
            raise ValueError(f"Unsupported math operand {source!r}")
        op = string(args.get("operation") or "set", "operation")
        if op != "set":
            if amount == "0":
                return f"{field}={field}"
            amount = binary(self.game, op, field, amount)
            if args.get("clamp"):
                self.game.use("numbers")
                amount = f"hr_byte({amount})"
        return f"{field}={amount}"

    def predicate(self, command, args, site):
        if command == "EVENT_IF_EXPRESSION":
            source = args.get("expression")
            value = Expression(self, site, "0" if source is None else source).evaluate()
            return f"((int16_t)({value}) > 0)"
        if command == "EVENT_IF":
            return self.value(args.get("condition"), site)
        if command == "EVENT_IF_INPUT":
            return "held & " + mask(args.get("input"))
        if command == "EVENT_IF_COLOR_SUPPORTED":
            return "HR_CGB"
        if command == "EVENT_IF_DEVICE_GBA":
            return "HR_GBA"
        if command == "EVENT_IF_DEVICE_SGB":
            return self.game.sgb.detect() if self.game.sgb.enabled else "0"
        if command == "EVENT_IF_CURRENT_SCENE_IS":
            return "stage==ROOM_" + self.catalog.name("scene", args.get("sceneId"))
        if command == "EVENT_IF_VALUE_COMPARE":
            left = self.field(args.get("vectorX"), site)
            right = self.field(args.get("vectorY"), site)
        else:
            left = self.field(args.get("variable"), site)
            if command == "EVENT_IF_TRUE":
                return left
            if command == "EVENT_IF_FALSE":
                return "!" + left
            if "value" in args and "comparator" not in args:
                self.catalog.diag.note(
                    f"{site.path}: EVENT_IF_VALUE uses comparator. GB Studio 4.3 ignores value and compares with zero."
                )
            right = self.value(args.get("comparator", 0), site)
        operation = args.get("operator")
        if operation not in COMPARE.values():
            raise ValueError(f"Use a comparison operator, got {operation!r}")
        return f"({left} {operation} {right})"

    def table(self, args, site):
        table = args.get("data")
        if not isinstance(table, dict) or not isinstance(table.get("variables"), list):
            raise ValueError("Use a data table with variables and rows")
        columns = table["variables"]
        rows = items(table.get("rows"), "table rows", limit=32768)
        if not columns or not rows:
            return []
        index = self.field(args.get("indexVariable"), site)
        fields = [self.field(key, site) for key in columns]
        resolved = []
        for i, row in enumerate(rows):
            values = row.get("values")
            if not isinstance(values, list) or len(values) > len(fields):
                raise ValueError(f"Give up to {len(fields)} values for table row {i}")
            data = []
            for value in values:
                if value is None:
                    data.append(0)
                elif isinstance(value, dict) and value.get("type") in ("constant", "number"):
                    data.append(int(self.value(value, site)))
                else:
                    raise ValueError(f"Use numbers or constants in table row {i}")
            resolved.append(data + [0] * (len(fields) - len(data)))
        self.catalog.diag.note("Table indices start at zero. A missing row leaves all destinations unchanged.")
        call = self.game.lookup(symbol("table", site.path, "table"), index, fields, resolved)
        return [("write", call)]

    def finish(self):
        if self.reset_used:
            # Later scenes can introduce globals. Keep engine and plugin fields out of the reset.
            writes = " ".join(f"{field}=0;" for field in sorted(set(self.refs.values())))
            self.game.headers.append("#define GS_RESET_VARIABLES() do { " + writes + " } while (0)")

    def assignment(self, command, args, site):
        if command == "EVENT_RESET_VARIABLES":
            self.reset_used = True
            return "GS_RESET_VARIABLES()"
        if command == "EVENT_RNG_SEED":
            self.random_note()
            return "hr_seed(((uint16_t)DIV_REG << 8) ^ ticks)"
        if command == "EVENT_VARIABLE_MATH":
            return self.math(args, site)
        field = self.field(args.get("variable"), site)
        if command == "EVENT_VARIABLE_MATH_EVALUATE":
            value = Expression(self, site, args.get("expression", "0")).evaluate()
        elif command == "EVENT_SET_VALUE":
            value = self.value(args.get("value"), site)
        elif command in ("EVENT_INC_VALUE", "EVENT_DEC_VALUE"):
            value = binary(self.game, "add" if command == "EVENT_INC_VALUE" else "sub", field, "1")
        else:
            value = int(command == "EVENT_SET_TRUE")
        return f"{field}={value}"

    def text(self, raw, site, *, dialogue=False):
        if not isinstance(raw, str) or len(raw) > 4096 or any(c in raw for c in "{}"):
            raise ValueError("Use plain dialogue text up to 4096 characters")

        def insert(match):
            spec, key, code = match.groups()
            if code:
                key, spec = code, "%c"
            if spec in ("%f", "%t") and not dialogue:
                raise ValueError(f"Port dialogue control codes explicitly: {spec}")
            field = self.field(str(int(key)) if key.isdecimal() else key, site)
            if spec == "%f":
                self.catalog.diag.note(
                    "Font fields count from zero in V3 registration order, default first. Check font indices in the ROM."
                )
                return f"!V:{field}!"
            if spec == "%t":
                return f"!T:{field}!"
            width = "c" if spec == "%c" else "d"
            if spec and spec.startswith("%D") and spec[-1] != "0":
                width = "0" + spec[-1]
            return f"{{{field}:{width}}}"

        variable = r"([0-9]{1,3}|[LTV][0-9])"
        if dialogue:
            raw = fonts.inline(self.catalog, self.game.ui, raw)
        text = re.sub(rf"(%D[0-9]|%[dfct])?\${variable}\$|#{variable}#", insert, raw)
        return text_controls.check(text_controls.controls(text) if dialogue else text, dialogue)
