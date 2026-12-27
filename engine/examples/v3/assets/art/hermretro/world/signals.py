"""Compile a small acyclic network to direct assignments in dependency order."""

from dataclasses import dataclass

from ..compiler.contract import number


@dataclass
class Signal:
    name: str
    expression: str
    inputs: tuple
    delay: int
    hold: int
    latch: bool

    def assignment(self, timers):
        value = self.expression
        if self.delay or self.hold:
            value = f"hr_debounce({len(timers)},!!({value}),{self.delay},{self.hold})"
            timers.append(self.name)
        if self.latch:
            value = f"({value}) || {self.name}"
        return f"{self.name}=!!({value});"


def combine(inputs, how):
    number(len(inputs), 1, 16, "input signals")
    if len(set(inputs)) != len(inputs):
        raise ValueError("Choose distinct input signals")
    if how == "not" and len(inputs) == 1:
        return "!" + inputs[0]
    if how == "one":
        return "(" + "+".join(f"!!{key}" for key in inputs) + ")==1"
    if how in ("all", "any"):
        return (" && " if how == "all" else " || ").join(inputs)
    raise ValueError("Use all, any, one or not (one input)")


def ordered(nodes):
    """Resolve forward references and identify cycles before generating any code."""
    result = {}
    stack = []

    def visit(name):
        if name in result:
            return
        if name in stack:
            raise ValueError("Puzzle cycle: " + " -> ".join([*stack, name]))
        if name not in nodes:
            raise ValueError(f"Unknown puzzle signal {name}. Choose from {list(nodes)}")
        stack.append(name)
        node = nodes[name]
        for other in node.inputs:
            visit(other)
        stack.pop()
        result[name] = node

    for name in nodes:
        visit(name)
    return result.values()
