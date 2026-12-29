"""Read a bounded subset of a GBVM event. Never treat source text as C or assembly."""

import re
from dataclasses import dataclass, field

# Counts include the number of values to pop after a branch or invocation.
ARITY = {
    "VM_SET": 2,
    "VM_SET_CONST": 2,
    "VM_GET_TLOCAL": 2,
    "VM_GET_INDIRECT": 2,
    "VM_SET_INDIRECT": 2,
    "VM_MEMCPY": 3,
    "VM_MEMSET": 3,
    "VM_SAVE_PEEK": 5,
    "VM_SAVE_CLEAR": 1,
    "VM_POLL_LOADED": 1,
    "VM_RAND": 3,
    "VM_PUSH_VALUE": 1,
    "VM_PUSH_VALUE_IND": 1,
    "VM_PUSH_REFERENCE": 1,
    "VM_PUSH_CONST": 1,
    "VM_POP": 1,
    "VM_RESERVE": 1,
    "VM_LOOP": 3,
    "VM_JUMP": 1,
    "VM_CALL": 1,
    "VM_RET": 0,
    "VM_RET_N": 1,
    "VM_SWITCH": 3,
    "VM_RATE_LIMIT_CONST": 3,
    "VM_IF": 5,
    "VM_IF_CONST": 5,
    "VM_RPN": 0,
    "VM_IDLE": 0,
    "VM_LOCK": 0,
    "VM_UNLOCK": 0,
    "VM_TEST_TERMINATE": 1,
    "VM_STOP": 0,
    "VM_INPUT_GET": 2,
    "VM_INPUT_WAIT": 1,
    "VM_INVOKE": 4,
}
POSTFIX = {
    ".R_INT8": 1,
    ".R_INT16": 1,
    ".R_REF": 1,
    ".R_REF_IND": 1,
    ".R_REF_SET": 1,
    ".R_REF_SET_IND": 1,
    ".R_OPERATOR": 1,
    ".R_STOP": 0,
}
NAME = re.compile(r"[A-Za-z_]\w{0,62}", re.ASCII)
LABEL = re.compile(r"([A-Za-z_]\w{0,62}|[0-9]{1,5}\$):\s*", re.ASCII)
LITERAL = re.compile(r"-?(?:[0-9]{1,5}|0[xX][\da-fA-F]{1,4}|\$[\da-fA-F]{1,4})", re.ASCII)
STACK = re.compile(r"\.ARG([0-9]{1,2})", re.ASCII)


@dataclass
class Instruction:
    op: str
    args: list[str]
    line: int
    expression: list = field(default_factory=list)
    cases: list = field(default_factory=list)

    def error(self, detail):
        return ValueError(f"GBVM line {self.line} ({self.op}): {detail}")


def parse(script, constants):
    if not isinstance(script, str) or not script.strip() or len(script) > 32768:
        raise ValueError("Give a nonempty GBVM event of up to 32768 characters")
    program, labels = [], {}
    rpn = False
    rows = 0
    count = 0
    for line, row in enumerate(script.splitlines(), 1):
        text = row.partition(";")[0].strip()
        if match := LABEL.match(text):
            name = match[1]
            if rpn or rows or name in labels:
                raise ValueError(f"GBVM line {line}: duplicated or misplaced label {name}")
            labels[name] = len(program)
            text = text[match.end() :]
        if not text:
            continue
        op, *rest = text.split(None, 1)
        args = [a.strip() for a in rest[0].split(",")] if rest else []
        cmd = Instruction(op, args, line)
        count += 1
        if count > 256 or (not rpn and not rows and len(program) >= 128):
            raise cmd.error("split the event into smaller scripts (128 instructions, 256 including RPN and tables)")
        if rows:
            if op != ".dw" or len(args) != 2 or not all(args):
                raise cmd.error("expected a .dw value, label row for VM_SWITCH")
            program[-1].cases.append(cmd)
            rows -= 1
            continue
        table = POSTFIX if rpn else ARITY
        if op not in table:
            raise cmd.error("unsupported instruction. Keep this script in GB Studio or use a native action")
        if len(args) != table[op] or not all(args):
            raise cmd.error(f"expected {table[op]} comma-separated arguments")
        if rpn:
            if op == ".R_STOP":
                rpn = False
            else:
                program[-1].expression.append(cmd)
        else:
            rpn = op == "VM_RPN"
            if op == "VM_SWITCH":
                rows = number(cmd, args[1], constants, 0, 255)
            program.append(cmd)
    if rows:
        raise program[-1].error(f"missing {rows} .dw rows")
    if rpn:
        raise program[-1].error("missing .R_STOP")
    if not program:
        raise ValueError("GBVM script contains no instructions")
    return program, labels


def number(cmd, text, constants, low, high):
    if LITERAL.fullmatch(text):
        literal = text.replace("$", "0x")
        value = int(literal, 16 if "x" in literal.lower() else 10)
    elif text in constants:
        value = constants[text]
    else:
        raise cmd.error(f"expected an integer or a mapped constant, got {text!r}")
    if type(value) is not int or not low <= value <= high:
        raise cmd.error(f"{text} must be an integer from {low} to {high}")
    return value


def integer(cmd, text, constants, bits=16):
    sign = 1 << (bits - 1)
    value = number(cmd, text, constants, -sign, sign * 2 - 1)
    return str(value if value < sign else value - sign * 2)
