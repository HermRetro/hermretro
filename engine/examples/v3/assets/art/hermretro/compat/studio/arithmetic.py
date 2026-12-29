"""Keep editor constant folding separate from the VM's 16-bit arithmetic."""

import math
import operator

COMPARE = {"eq": "==", "ne": "!=", "gt": ">", "lt": "<", "gte": ">=", "lte": "<="}
ARITHMETIC = {"add": "+", "sub": "-", "mul": "*", "bAND": "&", "bOR": "|", "bXOR": "^"}
LOGIC = {"and": "&&", "or": "||"}
SHIFTS = {"shl": "<<", "shr": ">>"}
FUNCTIONS = {"div": "hr_div16", "mod": "hr_mod16", "min": "hr_min16", "max": "hr_max16", "atan2": "hr_heading"}
BINARY = ARITHMETIC | LOGIC | SHIFTS | COMPARE | FUNCTIONS
UNARY = {
    "not": "(!({}))",
    "neg": "((int16_t)(0u-(uint16_t)({})))",
    "bNOT": "((int16_t)~(uint16_t)({}))",
    "abs": "hr_abs16({})",
    "isqrt": "hr_root16((uint16_t)({}))",
    "rnd": "((int16_t)hr_roll16((uint16_t)({})))",
}


def signed(value, bits):
    high = 1 << (bits - 1)
    return (value + high) % (high * 2) - high


# Studio folds numeric subtrees before lowering them to VM operations. A folded
# negative quotient rounds down. The VM divides signed words towards zero.
FOLD = {
    "add": operator.add,
    "sub": operator.sub,
    "mul": operator.mul,
    "div": operator.floordiv,
    "mod": lambda x, y: int(math.fmod(x, y)),
    "min": min,
    "max": max,
    "and": lambda x, y: x and y,
    "or": lambda x, y: x or y,
    "eq": operator.eq,
    "ne": operator.ne,
    "lt": operator.lt,
    "lte": operator.le,
    "gt": operator.gt,
    "gte": operator.ge,
    "bAND": lambda x, y: signed(x & y, 32),
    "bOR": lambda x, y: signed(x | y, 32),
    "bXOR": lambda x, y: signed(x ^ y, 32),
    "bNOT": lambda x: signed(~x, 32),
    "shr": lambda x, y: signed(x, 32) >> (y & 31),
    "shl": lambda x, y: signed(x << (y & 31), 32),
    "atan2": lambda y, x: math.floor(math.atan2(y, x) * 128 / math.pi + 64) % 256,
    "not": operator.not_,
    "neg": operator.neg,
    "abs": abs,
    "isqrt": math.isqrt,
}


def fold(kind, *args):
    if kind not in FOLD or not all(value.removeprefix("-").isdecimal() for value in args):
        return None
    try:
        result = int(FOLD[kind](*map(int, args)))
    except (ValueError, ArithmeticError):
        raise ValueError(f"Undefined constant {kind} operation on {args}") from None
    if abs(result) >= 2**53:
        raise ValueError(f"Reduce the magnitude of the constant {kind} expression")
    return str(result)


def unary(game, kind, value):
    if (constant := fold(kind, value)) is not None:
        return constant
    if kind in ("abs", "isqrt", "rnd"):
        game.use("numbers")
    return UNARY[kind].format(value)


def binary(game, kind, left, right):
    if (constant := fold(kind, left, right)) is not None:
        return constant
    if kind in FUNCTIONS:
        game.use("numbers")
        return f"{FUNCTIONS[kind]}({left}, {right})"
    if kind in COMPARE or kind in LOGIC:
        return f"(({left}) {BINARY[kind]} ({right}))"
    if kind in SHIFTS:
        return f"((int16_t)((uint16_t)({left}) {SHIFTS[kind]} (({right}) & 15)))"
    if kind in ARITHMETIC:
        return f"((int16_t)((uint16_t)({left}) {ARITHMETIC[kind]} (uint16_t)({right})))"
    raise ValueError(f"Unsupported numeric operation {kind!r}")
