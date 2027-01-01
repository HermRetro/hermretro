"""Names for ordinary game fields. Stable numeric values keep old saves usable."""

from ..compiler.contract import ident, number


class States:
    def __init__(self, name, labels):
        self.name = ident(name)
        if isinstance(labels, str):
            labels = labels.split()
        if not isinstance(labels, (list, tuple, dict)) or not 1 <= len(labels) <= 256:
            raise ValueError(f"{name}: give 1 to 256 named states, e.g. 'pick play lost won'")
        pairs = labels.items() if isinstance(labels, dict) else ((label, i) for i, label in enumerate(labels))
        self.values = {ident(label): number(value, 0, 32767, name) for label, value in pairs}
        if len(labels) != len(set(self.values.values())):
            raise ValueError(f"{name}: give each state a distinct name and number")

    def value(self, label):
        if not isinstance(label, str) or label not in self.values:
            raise ValueError(f"{self.name}: unknown state {label!r}. Choose from {', '.join(self.values)}")
        return self.values[label]

    def _symbol(self, label):
        self.value(label)
        return f"HR_STATE_{self.name}_{label}"

    def is_(self, label):
        return f"{self.name} == {self._symbol(label)}"

    def set(self, label):
        return f"{self.name} = {self._symbol(label)}"

    def declarations(self):
        return {self._symbol(label): value for label, value in self.values.items()}


def state_header(groups):
    macros = {}
    for group in groups.values():
        symbols = group.declarations()
        if shared := symbols.keys() & macros.keys():
            raise ValueError(f"Ambiguous state constant {min(shared)}. Rename a field or label.")
        macros.update(symbols)
    return "\n".join(f"#define {name} {value}" for name, value in macros.items())
