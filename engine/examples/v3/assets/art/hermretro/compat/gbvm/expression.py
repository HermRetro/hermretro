"""Lower signed and bitwise GBVM RPN instructions to explicit 16-bit operations."""

from .assembly import integer

COMPARISONS = {".EQ": "==", ".NE": "!=", ".LT": "<", ".LTE": "<=", ".GT": ">", ".GTE": ">="}
LOGIC = {**COMPARISONS, ".AND": "&&", ".OR": "||", ".B_AND": "&", ".B_OR": "|", ".B_XOR": "^"}
WRAP = {".ADD": "+", ".SUB": "-", ".MUL": "*", ".SHL": "<<", ".SHR": ">>"}
UNARY = {
    ".NOT": "!{x}",
    ".B_NOT": "~{x}",
    ".NEG": "(int16_t)(0u-(uint16_t){x})",
    ".ABS": "hr_vm_abs({x})",
    ".ISQRT": "hr_vm_root((uint16_t){x})",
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
        fn = "hr_vm_div" if op == ".DIV" else "hr_vm_mod"
        return f"if (!{fn}(&{a}, {b})) goto bad_value;"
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
        match token.op:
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
                lines.append(f"{top} = " + UNARY[arg].format(x=top) + ";")
            case ".R_OPERATOR":
                b = frame.pop(token)
                lines.append(binary(token, arg, frame.top(token), b))
    return "\n".join(lines)


# Emit only the helpers used by this script. Signed INT_MIN / -1 must
# wrap without evaluating the undefined expression, even with literals.
HELPERS = {
    "hr_vm_abs": """static int16_t hr_vm_abs(int16_t x) {
    return x < 0 ? (int16_t)(0u - (uint16_t)x) : x;
}
""",
    "hr_vm_div": """static uint8_t hr_vm_div(int16_t *a, int16_t b) {
    if (!b) return 0;
    if (b == -1) *a = (int16_t)(0u - (uint16_t)*a);
    else *a /= b;
    return 1;
}
""",
    "hr_vm_mod": """static uint8_t hr_vm_mod(int16_t *a, int16_t b) {
    if (!b) return 0;
    if (b == -1) *a = 0;
    else *a %= b;
    return 1;
}
""",
    "hr_vm_root": """static uint8_t hr_vm_root(uint16_t value) {
    uint8_t root = 0;
    for (uint8_t bit = 128; bit; bit >>= 1) {
        uint16_t cand = root | bit;
        if (cand * cand <= value) root |= bit;
    }
    return root;
}
""",
}
