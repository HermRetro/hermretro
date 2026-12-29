"""Compile the live control-flow graph while proving a fixed stack layout at each join."""

from collections import deque
from dataclasses import dataclass

from ...sequence.scheduling import rate_limit
from .assembly import NAME, STACK, integer, number, parse
from .expression import COMPARISONS, expression
from .saves import SaveAccess
from .slots import Slots


@dataclass
class Block:
    command: str
    code: str
    successors: list[tuple[int, int]]


class Frame:
    """Static stack slots become named task locals. No RAM address comes from the source."""

    def __init__(self, name, fields, variables, constants):
        self.task = "TASK_" + name
        self.gates = False
        self.breakpoint = False
        self.fields = fields
        self.variables = variables
        self.slots = Slots(variables)
        self.saves = SaveAccess()
        self.constants = constants
        self.depth = 0
        self.maximum = 0
        self.wait = False
        self.numbers = False
        self.players = 1
        self.used = set()

    def ref(self, cmd, name, base=None):
        base = self.depth if base is None else base
        if arg := STACK.fullmatch(name):
            name = str(-1 - int(arg[1]))
        if name.startswith("-"):
            index = base + number(cmd, name, {}, -16, -1)
            if not 0 <= index < base:
                raise cmd.error(f"stack reference {name} exceeds depth {base}")
            return f"hr_regs->s{index}"
        key = self.variables.get(name, name)
        if key not in self.fields or not NAME.fullmatch(key):
            raise cmd.error(f"map {name} to a declared game field with variables=")
        self.used.add(key)
        return key

    def push(self, cmd):
        index = self.depth
        self.depth += 1
        if self.depth > 15:
            raise cmd.error("stack exceeds 15 task slots")
        self.maximum = max(self.maximum, self.depth)
        return f"hr_regs->s{index}"

    def local(self, cmd, source):
        """Nonnegative thread offsets count from the base and negative ones from the top."""
        if STACK.fullmatch(source):
            return self.ref(cmd, source)
        offset = int(integer(cmd, source, self.constants))
        if offset < 0:
            offset += self.depth
        if not 0 <= offset < self.depth:
            raise cmd.error(f"thread local {source} exceeds depth {self.depth}")
        return f"hr_regs->s{offset}"

    def top(self, cmd):
        if not self.depth:
            raise cmd.error("stack underflow")
        return f"hr_regs->s{self.depth - 1}"

    def pop(self, cmd):
        slot = self.top(cmd)
        self.depth -= 1
        return slot

    def drop(self, cmd, count):
        n = number(cmd, count, self.constants, 0, 255)
        if n > self.depth:
            raise cmd.error(f"cannot pop {n} at depth {self.depth}")
        self.depth -= n

    def statement(self, cmd):
        args = cmd.args
        match cmd.op:
            case "VM_SET_CONST" | "VM_SET":
                dest, source = args
                value = integer(cmd, source, self.constants) if cmd.op == "VM_SET_CONST" else self.ref(cmd, source)
                return f"{self.ref(cmd, dest)} = {value};"
            case "VM_GET_TLOCAL":
                return f"{self.ref(cmd, args[0])} = {self.local(cmd, args[1])};"
            case "VM_SET_INDIRECT":
                return self.slots.access(cmd, self, self.ref(cmd, args[0]), self.ref(cmd, args[1]), write=True)
            case "VM_GET_INDIRECT":
                return self.slots.access(cmd, self, self.ref(cmd, args[1]), self.ref(cmd, args[0]))
            case "VM_PUSH_VALUE_IND":
                base = self.depth
                index = self.ref(cmd, args[0])
                return self.slots.access(cmd, self, index, self.push(cmd), base=base)
            case "VM_PUSH_REFERENCE":
                index = self.slots.reference(cmd, args[0], self)
                return f"{self.push(cmd)} = {index};"
            case "VM_MEMCPY" | "VM_MEMSET":
                return self.slots.transfer(cmd, self)
            case "VM_SAVE_PEEK" | "VM_SAVE_CLEAR" | "VM_POLL_LOADED":
                return self.saves.statement(cmd, self)
            case "VM_RAND":
                self.numbers = True
                low = integer(cmd, args[1], self.constants)
                limit = number(cmd, args[2], self.constants, 1, 65535)
                return f"{self.ref(cmd, args[0])} = (int16_t)((uint16_t)({low}) + hr_roll16({limit}u));"
            case "VM_PUSH_CONST" | "VM_PUSH_VALUE":
                value = integer(cmd, args[0], self.constants) if cmd.op == "VM_PUSH_CONST" else self.ref(cmd, args[0])
                return f"{self.push(cmd)} = {value};"
            case "VM_POP":
                self.drop(cmd, args[0])
            case "VM_RESERVE":
                size = number(cmd, args[0], self.constants, -128, 127)
                if size < 0:
                    self.drop(cmd, str(-size))
                else:
                    for _ in range(size):
                        self.push(cmd)
            case "VM_RPN":
                return expression(cmd, self)
            case "VM_INPUT_GET":
                label = args[1]
                pad = number(
                    cmd, label[4:] if label.startswith(".JOY") and label[4:].isdigit() else label, self.constants, 0, 3
                )
                self.players = max(self.players, pad + 1)
                source = "held" if pad == 0 else f"hr_pad_held[{pad - 1}]"
                return f"{self.ref(cmd, args[0])} = {source};"
            case "VM_INPUT_WAIT":
                mask = number(cmd, args[0], self.constants, 1, 255)
                return f"if (!(pressed | released) || !(held & {mask})) return 0;"
            case "VM_INVOKE":
                bank, fn, pop, ref = args
                if (bank, fn) != ("b_wait_frames", "_wait_frames"):
                    raise cmd.error("only b_wait_frames, _wait_frames is supported")
                value = self.ref(cmd, ref)
                self.drop(cmd, pop)
                self.wait = True
                return (
                    f"if (!hr_regs->delay) hr_regs->delay = {value};\n"
                    "else hr_regs->delay = (int16_t)((uint16_t)hr_regs->delay - 1u);\n"
                    "if (hr_regs->delay) return 0;"
                )
            case "VM_LOCK":
                self.gates = True
                return f"if (!hr_script_lock({self.task})) return 0;"
            case "VM_UNLOCK":
                self.gates = True
                return f"hr_script_unlock({self.task});"
            case "VM_TEST_TERMINATE":
                # GB Studio emits an emulator breakpoint. A normal cartridge
                # continues with the next instruction, including after a wait.
                self.breakpoint = True
                flags = 1 if args[0] == ".TEST_WAIT_VBL" else number(cmd, args[0], self.constants, 0, 255)
                return ("vsync();\n" if flags & 1 else "") + "EMU_BREAKPOINT;"
            case "VM_IDLE":
                pass
            case _:
                raise cmd.error("unsupported instruction")
        return ""


def lower(cmd, frame, index, labels):
    def target(name):
        if name not in labels:
            raise cmd.error(f"unknown label {name}")
        return labels[name]

    def edge(dest):
        return dest, frame.depth

    after = index + 1
    match cmd.op:
        case "VM_STOP":
            return Block(cmd.op, "return 1;", [])
        case "VM_JUMP":
            return Block(cmd.op, "", [edge(target(cmd.args[0]))])
        case "VM_RATE_LIMIT_CONST":
            ticks, slot, name = cmd.args
            interval = number(cmd, ticks, frame.constants, 0, 65535)
            deadline = frame.ref(cmd, slot)
            dest = target(name)
            code = rate_limit(deadline, interval, f"hr_regs->pc = {dest}; break;")
            return Block(cmd.op, code, [edge(after), edge(dest)])
        case "VM_SWITCH":
            selector = frame.ref(cmd, cmd.args[0])
            frame.drop(cmd, cmd.args[2])
            edges = [edge(after)]
            rows = []
            for row in cmd.cases:
                value = integer(row, row.args[0], frame.constants)
                name = row.args[1]
                if name not in labels:
                    raise row.error(f"unknown label {name}")
                dest = labels[name]
                rows.append(f"if ({selector} == {value}) {{ hr_regs->pc = {dest}; break; }}")
                edges.append(edge(dest))
            return Block(cmd.op, "\n".join(rows), edges)
        case "VM_LOOP":
            slot, name, count = cmd.args
            counter = frame.ref(cmd, slot)
            dest = target(name)
            repeat = edge(dest)
            frame.drop(cmd, count)
            code = f"if ({counter}) {{ {counter} = (int16_t)((uint16_t){counter} - 1u); hr_regs->pc = {dest}; break; }}"
            return Block(cmd.op, code, [edge(after), repeat])
        case "VM_IF" | "VM_IF_CONST":
            test, left, right, name, count = cmd.args
            if test not in COMPARISONS:
                raise cmd.error(f"unknown comparison {test}")
            a = frame.ref(cmd, left)
            b = frame.ref(cmd, right) if cmd.op == "VM_IF" else integer(cmd, right, frame.constants)
            dest = target(name)
            frame.drop(cmd, count)
            code = f"if ({a} {COMPARISONS[test]} {b}) {{ hr_regs->pc = {dest}; break; }}"
            return Block(cmd.op, code, [edge(after), edge(dest)])
        case _:
            code = frame.statement(cmd)
            return Block(cmd.op, code, [edge(after)])


def translate(name, source, fields, variables, constants):
    instructions, labels = parse(source, constants)
    frame = Frame(name, fields, variables, constants)
    blocks = {}
    depth = {0: 0}
    pending = deque([0])
    while pending:
        index = pending.popleft()
        cmd = instructions[index]
        frame.depth = depth[index]
        block = lower(cmd, frame, index, labels)
        blocks[index] = block
        for dest, height in block.successors:
            if dest == len(instructions):
                continue
            if dest not in depth:
                depth[dest] = height
                pending.append(dest)
            elif depth[dest] != height:
                raise cmd.error(f"stack depth at line {instructions[dest].line} differs: {height} vs {depth[dest]}")
    for index, cmd in enumerate(instructions):
        if index not in blocks and cmd.op != "VM_STOP":
            raise cmd.error("unreachable instruction")
    if frame.maximum + int(frame.wait) > 15:
        raise ValueError("GBVM frame waits need one of 15 stack slots")
    return frame, instructions, blocks
