"""Resolve GBVM variable numbers to game fields and live stack slots, never raw addresses."""

from .assembly import LITERAL, STACK, integer, number


class Slots:
    def __init__(self, variables):
        # A project id like "007" is still a valid symbol. It must not alias slot 7.
        self.globals = {
            int(key): name
            for key, name in variables.items()
            if key.isdecimal() and key == str(int(key)) and int(key) <= 32767
        }
        self.indirect = False

    def index(self, cmd, name, frame):
        """A symbolic field has an address only when it names one numbered slot."""
        if arg := STACK.fullmatch(name):
            return -1 - int(arg[1])
        if LITERAL.fullmatch(name) and (not name.isdecimal() or name == str(int(name))):
            return number(cmd, name, {}, -15, 32767)
        field = frame.ref(cmd, name)
        matches = [slot for slot, value in self.globals.items() if value == field]
        if len(matches) != 1:
            raise cmd.error(f"map {name} to one numeric slot with variables=")
        return matches[0]

    def reference(self, cmd, name, frame):
        slot = self.index(cmd, name, frame)
        if slot < 0:
            raise cmd.error("VM_PUSH_REFERENCE needs a numbered global, not a stack address")
        frame.ref(cmd, str(slot))
        return slot

    def span(self, cmd, name, length, frame):
        start = self.index(cmd, name, frame)
        if start < 0 and start + length > 0:
            raise cmd.error("range extends beyond the live stack")
        refs = [frame.ref(cmd, str(start + i)) for i in range(length)]
        if len(set(refs)) != length:
            raise cmd.error("range aliases a field more than once")
        return refs

    def transfer(self, cmd, frame):
        dest, source, count = cmd.args
        length = number(cmd, count, frame.constants, 0, 32)
        targets = self.span(cmd, dest, length, frame)
        if cmd.op == "VM_MEMSET":
            # vm_memset fills each word with the immediate operand.
            values = [integer(cmd, source, frame.constants)] * length
        else:
            values = self.span(cmd, source, length, frame)
            if targets == values:
                return ""
            if set(targets) & set(values):
                raise cmd.error("VM_MEMCPY needs nonoverlapping ranges")
        return "\n".join(f"{dst} = {value};" for dst, value in zip(targets, values, strict=True))

    def access(self, cmd, frame, index, value, *, write=False, base=None):
        base = frame.depth if base is None else base
        if not self.globals and base == 0:
            raise cmd.error("indirect access needs a numbered global or a live stack slot")
        self.indirect = True
        frame.used.update(self.globals.values())
        assignment = f"*hr_slot = {value};" if write else f"{value} = *hr_slot;"
        # As with direct operands, references in an RPN block use its entry depth.
        blocked = " || ".join(f"{index} == {slot - base}" for slot in frame.protected)
        guard = f"if ({blocked}) goto hr_bad_slot;\n" if blocked else ""
        return f"{guard}hr_slot = hr_vm_slot({index}, {base});\nif (!hr_slot) goto hr_bad_slot;\n{assignment}"

    def resolver(self, name, maximum):
        """Address only declared globals or locals below the instruction's entry stack pointer."""
        cases = "\n".join(f"        case {i}: return &{field};" for i, field in sorted(self.globals.items()))
        stack = "\n".join(f"        case {i}: return &task_{name}.s{i};" for i in range(maximum))
        return f"""static int16_t *hr_vm_slot(int16_t index, int16_t base) {{
    if (index >= 0) {{
        switch (index) {{
{cases}
            default: return 0;
        }}
    }}
    switch (base + index) {{
{stack}
        default: return 0;
    }}
}}
"""
