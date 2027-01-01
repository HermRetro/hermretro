"""Parse Studio's legacy math field. Only known operators and resolved identifiers enter C."""

import re

from .arithmetic import BINARY, binary, signed, unary

OPERATORS = {value: key for key, value in BINARY.items()}
OPERATORS.update({"/": "div", "%": "mod"})
PRECEDENCE = {
    op: rank
    for rank, group in enumerate(("||", "&&", "|", "^", "&", "== !=", "< > <= >=", "<< >>", "+ -", "* / %"), 1)
    for op in group.split()
}
PREFIX = {"-": "neg", "~": "bNOT", "!": "not"}
FUNCTIONS = {"min": 2, "max": 2, "atan2": 2, "isqrt": 1, "rnd": 1, "abs": 1, "neg": 1}
TOKEN = re.compile(
    r"\$[a-zA-Z0-9_]+\$|@[a-zA-Z0-9:-]+@|0[xX][0-9a-fA-F]+|[0-9]+|[A-Za-z_][A-Za-z_0-9]*|"
    r"<<|>>|==|!=|>=|<=|&&|\|\||[+\-*/^%&|~!(),<>]"
)


def tokens(source):
    if not isinstance(source, str) or len(source) > 1024:
        raise ValueError("Use a math expression up to 1024 characters")
    clean = re.sub(r"\s+", "", source) or "0"
    result = TOKEN.findall(clean)
    if "".join(result) != clean or len(result) > 128:
        raise ValueError("Use Studio math symbols and at most 128 tokens")
    return result


def word(value):
    # The string editor emits VM word instructions, without the script-value
    # optimizer that folds whole constant subtrees before emitting bytecode.
    return f"((int16_t){signed(value, 16)})"


class Expression:
    def __init__(self, values, site, source, *, fold=False):
        self.values = values
        self.site = site
        # Embedded expressions pass through Studio's constant optimizer.
        # The legacy expression events emit a VM word for each number.
        self.literal = str if fold else word
        self.stream = iter(tokens(source))
        self.next = next(self.stream)

    def take(self, expected=None):
        value = self.next
        if not value or (expected and value != expected):
            raise ValueError(f"Expected {expected or 'an operand'} in math expression, got {value or 'end'}")
        self.next = next(self.stream, "")
        return value

    def evaluate(self):
        result = self.expression(1, 0)
        if self.next:
            raise ValueError(f"Unexpected math token {self.next!r}")
        return result

    def expression(self, minimum, depth):
        if depth > 16:
            raise ValueError("Reduce math nesting to 16 levels")
        left = self.operand(depth + 1)
        while (power := PRECEDENCE.get(self.next, 0)) >= minimum:
            operator = OPERATORS[self.take()]
            right = self.expression(power + 1, depth + 1)
            left = binary(self.values.game, operator, left, right)
        return left

    def operand(self, depth):
        token = self.take()
        if token == "(":
            value = self.expression(1, depth)
            self.take(")")
            return value
        if token in PREFIX:
            return unary(self.values.game, PREFIX[token], self.expression(11, depth))
        if token in FUNCTIONS:
            self.take("(")
            first = self.expression(1, depth)
            if FUNCTIONS[token] == 2:
                self.take(",")
                second = self.expression(1, depth)
                result = binary(self.values.game, token, first, second)
            else:
                if token == "rnd":
                    self.values.random_note()
                result = unary(self.values.game, token, first)
            self.take(")")
            return result
        if token.lower() in ("true", "false"):
            return self.literal(int(token.lower() == "true"))
        if token.startswith("@"):
            key = token[1:-1]
            if key not in self.values.constants:
                raise ValueError(f"Unknown constant {key!r}")
            return word(self.values.constants[key])
        if token[0].isdigit():
            value = int(token, 16 if token.lower().startswith("0x") else 10)
            if value > 65535:
                raise ValueError("Use 16-bit math literals")
            return self.literal(value)
        key = token.strip("$")
        return self.values.field(str(int(key)) if key.isdecimal() else key, self.site)
