"""Map simple conditions and atomic reward bundles to native expressions."""

from ..compiler.contract import ident, number


def fields(game, values):
    for name, value in values.items():
        if ident(name) not in game.fields:
            raise ValueError(f"Unknown field {name}. Declare it in Game(), g.state(), or g.inventory.add().")
        yield name, number(value, -32768, 32767, name)


def condition(game, rule):
    if isinstance(rule, str) and rule.strip():
        return rule
    if isinstance(rule, dict) and rule:
        return " && ".join(f"{k} >= {v}" for k, v in fields(game, rule))
    raise ValueError("Use a C condition or a mapping like {'keys': 2} for an objective")


def payment(game, reward):
    """Return a precondition and a commit. Keep the reward pending until all stacks fit."""
    if reward is None:
        return "1", ""
    if isinstance(reward, str):
        return "1", reward + ";"
    if not isinstance(reward, dict):
        raise ValueError("Use a C action or mapping like {'gold': 5} for a reward")
    guards = []
    commit = []
    for name, amount in fields(game, reward):
        item = game.inventory.items.get(name)
        maximum = item.maximum if item else 32767
        number(amount, 1, maximum, f"{name} reward")
        guards.append(f"{name} <= {maximum - amount}")
        commit.append(f"{name} += {amount};")
    return " && ".join(guards) or "1", " ".join(commit)
