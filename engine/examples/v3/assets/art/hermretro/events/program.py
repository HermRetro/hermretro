"""Translate small synchronous event graphs to direct C. Waits live in named tasks."""

from textwrap import indent

from .arguments import Bindings

COMPARISONS = ("==", "!=", ">", ">=", "<", "<=")


class Program(Bindings):
    count = 0

    def block(self, steps, depth=0):
        if not isinstance(steps, (tuple, list)) or depth > 12:
            raise ValueError(f"{self.owner}: use a list of actions at most 12 branches deep")
        lines = []
        for step in steps:
            self.count += 1
            if self.count > 128:
                raise ValueError(f"{self.owner}: use at most 128 actions per event")
            lines.append(self.action(step, depth))
        return indent("\n".join(lines), "    ")

    def action(self, step, depth):
        match step:
            case ("set" | "add" | "sub" as op, target, amount):
                dest = self.target(target)
                value = self.operand("i16", amount)
                if op != "set":
                    sign = "+" if op == "add" else "-"
                    value = f"(int16_t)((uint16_t){dest} {sign} (uint16_t){value})"
                return f"{dest} = {value};"
            case ("toggle", target):
                dest = self.target(target)
                return f"{dest} = !{dest};"
            case ("if", (left, op, right), yes, *other) if op in COMPARISONS and len(other) <= 1:
                a = self.operand("i16", left)
                b = self.operand("i16", right)
                code = f"if ({a} {op} {b}) {{\n{self.block(yes, depth + 1)}\n}}"
                if other:
                    code += f" else {{\n{self.block(other[0], depth + 1)}\n}}"
                return code
            case ("call", name, *args) if len(args) <= 1:
                return self.call(name, args[0] if args else {}) + ";"
            case ("say", message):
                return f'hr_show({self.operand("dialogue", message)});'
            case ("start" | "stop" as op, task):
                return f'hr_task_{op}({self.operand("task", task)});'
            case ("sound", name):
                return f'sfx_play(&sfx_{self._resource("sound", name)});'
            case ("go", room, x, y):
                return f'hr_go({self.operand("room", room)}, {self.operand("i16", x)}, {self.operand("i16", y)});'
            case _:
                raise ValueError(
                    f"{self.owner}: invalid action {step!r}. Use set, add, sub, toggle, if, call, say, sound, go, start or stop. Use tasks for waits."
                )


def check_stack(events):
    """Recursion and long chains can exhaust the cartridge stack even with tiny scripts."""
    depths = {}

    def visit(name, path):
        if name in path:
            raise ValueError("Event cycle: " + " -> ".join((*path, name)))
        if len(path) >= 8:
            raise ValueError(f"{name}: keep nested event calls at most 8 deep")
        if name not in depths:
            children = sorted(link[6:] for link in events[name] if link.startswith("event:"))
            depths[name] = 1 + max((visit(child, (*path, name)) for child in children), default=0)
        if len(path) + depths[name] > 8:
            raise ValueError(f"{name}: keep nested event calls at most 8 deep")
        return depths[name]

    for name in events:
        visit(name, ())
