"""Lower signed and bitwise GBVM RPN instructions to explicit 16-bit operations."""

from .assembly import integer

COMPARISONS = {".EQ": "==", ".NE": "!=", ".LT": "<", ".LTE": "<=", ".GT": ">", ".GTE": ">="}
LOGIC = {**COMPARISONS, ".AND": "&&", ".OR": "||", ".B_AND": "&", ".B_OR": "|", ".B_XOR": "^"}
WRAP = {".ADD": "+", ".SUB": "-", ".MUL": "*", ".SHL": "<<", ".SHR": ">>"}
UNARY = {
    ".NOT": "!{x}",
    ".B_NOT": "~{x}",
    ".NEG": "(int16_t)(0u-(uint16_t){x})",
    ".ABS": "hr_abs16({x})",
    ".ISQRT": "hr_root16((uint16_t){x})",
    ".RND": "(int16_t)hr_roll16((uint16_t){x})",
}


def binary(cmd, op, a, b):
    if op in LOGIC:
        return f"{a} = {a} {LOGIC[op]} {b};"
    if op in WRAP:
        right = f"({b} & 15)" if op in (".SHL", ".SHR") else f"(uint16_t){b}"
        return f"{a} = (int16_t)((uint16_t){a} {WRAP[op]} {right});"
    if op in (".MAX", ".MIN"):
        test = "<" if op == ".MAX" else ">"
        return f"if ({a} {test} {b}) {a} = {b};"
    if op in (".DIV", ".MOD"):
        fn = "hr_div16" if op == ".DIV" else "hr_mod16"
        return f"if (!hr_vm_divisor({b})) return 0; {a} = {fn}({a}, {b});"
    if op == ".ATAN2":
        return f"{a} = hr_heading({a}, {b});"
    raise cmd.error(f"unsupported RPN operator {op}")


def expression(cmd, frame):
    # GBVM resolves .ARGn relative to the stack pointer on entry to the RPN
    # block. Operands pushed by later instructions never change that base.
    base = frame.depth
    lines = []
    if not cmd.expression:
        raise cmd.error("empty calculation")
    for token in cmd.expression:
        arg = token.args[0]
        if token.op == ".R_OPERATOR" and arg in (".ABS", ".ISQRT", ".DIV", ".MOD", ".ATAN2", ".RND"):
            frame.numbers = True
        match token.op:
            case ".R_REF_IND":
                index = frame.ref(token, arg, base)
                lines.append(frame.slots.access(token, frame, index, frame.push(token), base=base))
            case ".R_REF_SET_IND":
                index = frame.ref(token, arg, base)
                lines.append(frame.slots.access(token, frame, index, frame.pop(token), write=True, base=base))
            case ".R_REF_SET":
                dest = frame.ref(token, arg, base)
                lines.append(f"{dest} = {frame.pop(token)};")
            case ".R_REF":
                value = frame.ref(token, arg, base)
                lines.append(f"{frame.push(token)} = {value};")
            case ".R_INT8" | ".R_INT16":
                value = integer(token, arg, frame.constants, 8 if token.op == ".R_INT8" else 16)
                lines.append(f"{frame.push(token)} = {value};")
            case ".R_OPERATOR" if arg in UNARY:
                top = frame.top(token)
                if arg == ".RND":
                    lines.append(f"if (!hr_vm_divisor({top})) return 0;")
                lines.append(f"{top} = " + UNARY[arg].format(x=top) + ";")
            case ".R_OPERATOR":
                b = frame.pop(token)
                lines.append(binary(token, arg, frame.top(token), b))
    return "\n".join(lines)
