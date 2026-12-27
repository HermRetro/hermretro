"""Read the same small, pure expressions for the host preview and the generated C.
The preview has no interpreter for project C. Native rules are tested on the ROM.
"""

import ast
import keyword
import operator
import re
from dataclasses import dataclass

BUTTONS = {"Right": 1, "Left": 2, "Up": 4, "Down": 8, "A": 16, "B": 32, "Select": 64, "Start": 128}
PADS = {prefix + name for name in BUTTONS for prefix in ("", "tap")} | {"dx", "dy"}
C_WORDS = frozenset(
    [
        "auto",
        "break",
        "case",
        "char",
        "const",
        "continue",
        "default",
        "do",
        "double",
        "else",
        "enum",
        "extern",
        "float",
        "for",
        "goto",
        "if",
        "inline",
        "int",
        "long",
        "register",
        "restrict",
        "return",
        "short",
        "signed",
        "sizeof",
        "static",
        "struct",
        "switch",
        "typedef",
        "union",
        "unsigned",
        "void",
        "volatile",
        "while",
        "bool",
        "true",
        "false",
        "NULL",
        "BANKED",
        "NONBANKED",
        "BANKREF",
        "J_UP",
        "J_DOWN",
        "J_LEFT",
        "J_RIGHT",
        "J_A",
        "J_B",
        "J_SELECT",
        "J_START",
        # Object-like macros also expand in the middle of a struct declaration.
        "CORE_H",
        "BAND_H",
        "SAVE_H",
        "SAVE_CAPACITY",
        "ART_H",
        "MUSIC_H",
        "FREE_TILE",
        "FREE_AT",
        "FREE_PALETTE",
        "HR_GAME_H",
        "HR_ROOMS",
        "HR_NO_ART",
        "HR_STUDIO",
        "SOLID",
        "LEDGE",
        "FLIP",
        "FLIP_Y",
        "BEHIND",
        "WIN",
        "HIT_LEFT",
        "HIT_RIGHT",
        "HIT_UP",
        "HIT_DOWN",
    ]
)
SIGNED = (-32768, 32767)
COMPARISONS = {
    ast.Eq: ("==", operator.eq),
    ast.NotEq: ("!=", operator.ne),
    ast.Gt: (">", operator.gt),
    ast.Lt: ("<", operator.lt),
    ast.GtE: (">=", operator.ge),
    ast.LtE: ("<=", operator.le),
}
BINARY = {
    ast.Add: ("+", operator.add),
    ast.Sub: ("-", operator.sub),
    ast.Mult: ("*", operator.mul),
    ast.BitAnd: ("&", operator.and_),
    ast.BitOr: ("|", operator.or_),
    ast.BitXor: ("^", operator.xor),
}
BUILTINS = {
    "abs": (1, abs),
    "sign": (1, lambda a: (a > 0) - (a < 0)),
    "min": (2, min),
    "max": (2, max),
    "clamp": (3, lambda a, lo, hi: min(max(a, lo), hi)),
    "near": (5, lambda x, y, u, v, r: abs(x - u) < r and abs(y - v) < r),
}


def name(value, *, member=False):
    if (
        not isinstance(value, str)
        or not re.fullmatch(r"[a-zA-Z][a-zA-Z0-9_]{0,39}", value)
        or value in C_WORDS
        or keyword.iskeyword(value)
        or (not member and value in PADS | {"it", "i"})
        or value.startswith("hr_")
    ):
        raise ValueError(f"Choose an unused C name for {value!r}")
    return value


def integer(value):
    if type(value) is not int or not SIGNED[0] <= value <= SIGNED[1]:
        raise ValueError(f"Use an integer in -32768..32767, got {value!r}")
    return value


def wrap(n):
    return ((n + 32768) & 65535) - 32768


def constant(n):
    integer(n)
    return "(-32767 - 1)" if n == -32768 else str(n)


@dataclass(frozen=True)
class Value:
    c: str
    read: object


@dataclass(frozen=True)
class Field(Value):
    write: object


def binary(left, op, right):
    if type(op) not in BINARY:
        raise ValueError("Use + - * & | ^ or a positive constant divisor for % or //")
    sign, fn = BINARY[type(op)]
    # SDCC has 16-bit ints. Make wrap explicit, including multiplication.
    expr = f"((int16_t)((uint16_t)({left.c}) {sign} (uint16_t)({right.c})))"
    return Value(expr, lambda s: wrap(fn(left.read(s), right.read(s))))


def literal(node):
    if isinstance(node, ast.UnaryOp) and isinstance(node.op, ast.USub) and isinstance(node.operand, ast.Constant):
        return integer(-integer_literal(node.operand))
    return integer(integer_literal(node))


def integer_literal(node):
    if not isinstance(node, ast.Constant) or type(node.value) is not int:
        raise ValueError("Expected a constant integer")
    return node.value


class Scope:
    """Resolve names and field accesses now, before handing any files to the compiler."""

    def __init__(self, game, each=None):
        self.game = game
        if each is not None and each not in game.pools:
            raise ValueError(f"Unknown group {each!r}")
        self.each = each

    def field(self, node, write=False):
        if isinstance(node, ast.Name):
            key = node.id
            if key in self.game.initial or (not write and key in ("stage", "age", "won", "lost")):
                return Field(key, lambda s: s[key], lambda s, v: s.__setitem__(key, v))
        if isinstance(node, ast.Attribute):
            ref, key = node.value, node.attr
            if self.each and isinstance(ref, ast.Name) and ref.id == "it":
                group, index, c = self.each, None, f"hr_it->{key}"
            elif isinstance(ref, ast.Subscript) and isinstance(ref.value, ast.Name):
                group, index = ref.value.id, literal(ref.slice)
                if group not in self.game.pools or not 0 <= index < self.game.pools[group].size:
                    raise ValueError(f"Invalid group index {group}[{index}]")
                c = f"{group}[{index}].{key}"
            else:
                raise ValueError("Use it.field inside each, or group[0].field")
            if key not in (*self.game.pools[group].fields, "active"):
                raise ValueError(f"Unknown field {group}.{key}")

            def row(s):
                return s[group][index if index is not None else s["i"]]

            return Field(c, lambda s: row(s)[key], lambda s, v: row(s).__setitem__(key, v))
        raise ValueError(f"Unknown or read-only field {ast.unparse(node)!r}")

    def value(self, source):
        if isinstance(source, ast.AST):
            return self._read(source)
        if type(source) in (int, bool):
            return Value(constant(int(source)), lambda s: int(source))
        try:
            return self._read(ast.parse(source.strip(), mode="eval").body)
        except (SyntaxError, ValueError) as error:
            raise ValueError(f"In {source!r}: {error}") from error

    def _read(self, node):
        if isinstance(node, ast.Constant) or (
            isinstance(node, ast.UnaryOp) and isinstance(node.op, ast.USub) and isinstance(node.operand, ast.Constant)
        ):
            return self.value(literal(node))
        if isinstance(node, ast.Name):
            key = node.id
            if key == "i" and self.each:
                return Value("((int16_t)hr_i)", lambda s: s["i"])
            if key in ("dx", "dy"):
                return Value(f"hr_{key}", lambda s: s[key])
            if key in PADS:
                button = key.removeprefix("tap")
                source = "pressed" if key.startswith("tap") else "held"
                mask = BUTTONS[button]
                return Value(f"(({source} & J_{button.upper()}) != 0)", lambda s: int(bool(s[source] & mask)))
        if isinstance(node, (ast.Name, ast.Attribute)):
            return self.field(node)
        if isinstance(node, ast.UnaryOp):
            a = self._read(node.operand)
            if isinstance(node.op, ast.Not):
                return Value(f"(!({a.c}))", lambda s: int(not a.read(s)))
            if isinstance(node.op, ast.USub):
                return binary(self.value(0), ast.Sub(), a)
            if isinstance(node.op, ast.Invert):
                return Value(f"((int16_t)~({a.c}))", lambda s: wrap(~a.read(s)))
        if isinstance(node, ast.BinOp):
            a = self._read(node.left)
            if isinstance(node.op, (ast.Mod, ast.FloorDiv)):
                d = literal(node.right)
                if d <= 0:
                    raise ValueError("Use a positive divisor")
                if isinstance(node.op, ast.Mod):
                    return Value(f"hr_mod({a.c}, {d})", lambda s: a.read(s) % d)
                return Value(f"hr_div({a.c}, {d})", lambda s: a.read(s) // d)
            return binary(a, node.op, self._read(node.right))
        if isinstance(node, ast.Compare) and len(node.ops) == 1 and type(node.ops[0]) in COMPARISONS:
            a, b = self._read(node.left), self._read(node.comparators[0])
            op, fn = COMPARISONS[type(node.ops[0])]
            return Value(f"({a.c} {op} {b.c})", lambda s: int(fn(a.read(s), b.read(s))))
        if isinstance(node, ast.BoolOp):
            values = [self._read(v) for v in node.values]
            op, fn = (" && ", all) if isinstance(node.op, ast.And) else (" || ", any)
            return Value("(" + op.join(v.c for v in values) + ")", lambda s: int(fn(v.read(s) for v in values)))
        if isinstance(node, ast.IfExp):
            test, yes, no = map(self._read, (node.test, node.body, node.orelse))
            return Value(f"({test.c} ? ({yes.c}) : ({no.c}))", lambda s: (yes if test.read(s) else no).read(s))
        if isinstance(node, ast.Call) and isinstance(node.func, ast.Name) and not node.keywords:
            key = node.func.id
            if key == "released":
                if len(node.args) != 1 or not isinstance(node.args[0], ast.Name) or node.args[0].id not in BUTTONS:
                    raise ValueError("Use released(A) or another button name")
                button = node.args[0].id
                mask = BUTTONS[button]
                return Value(f"((hr_released & J_{button.upper()}) != 0)", lambda s: int(bool(s["hr_released"] & mask)))
            if key in BUILTINS:
                n, fn = BUILTINS[key]
                if len(node.args) != n:
                    raise ValueError(f"{key} takes {n} arguments")
                args = list(map(self._read, node.args))
                c = f"hr_{key}({', '.join(v.c for v in args)})"
                return Value(c, lambda s: wrap(fn(*(v.read(s) for v in args))))
        raise ValueError(f"Unsupported rule {ast.unparse(node)!r}. Use an ordinary C hook for custom logic.")
