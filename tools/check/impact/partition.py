"""Coverage is selected first. Only PRs share runner setup across acceptance groups."""

PARTS = ("author", "compiler", "repeat", "play")
PAIRS = (("author", "play"), ("compiler", "repeat"))


def batches(parts, *, pr):
    if list(parts) != [p for p in PARTS if p in parts]:
        raise ValueError("unknown, duplicate or unordered acceptance groups")
    if not pr or tuple(parts) != PARTS:
        return list(parts)
    return ["+".join(pair) for pair in PAIRS]
