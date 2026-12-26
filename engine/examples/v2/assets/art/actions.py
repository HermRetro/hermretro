"""Effects for a single tick. The first transition stops the remaining actions."""

import ast
from dataclasses import dataclass

from expressions import Scope, binary, name


@dataclass(frozen=True)
class Effect:
    c: str
    run: object = None


def _spawn(scope, args):
    if not args or not isinstance(args[0], ast.Name) or args[0].id not in scope.game.pools:
        raise ValueError("Use spawn(group, fields...) with a declared group")
    group = args[0].id
    pool = scope.game.pools[group]
    values = [scope.value(a) for a in args[1:]]
    if len(pool.fields) != len(values):
        raise ValueError(f"spawn({group}, ...) needs {pool.fields}")

    def run(s):
        for row in s[group]:
            if not row["active"]:
                for field, v in zip(pool.fields, values, strict=True):
                    row[field] = v.read(s)
                row["active"] = 1
                break

    code = [f"{group}[hr_free].{k} = {v.c};" for k, v in zip(pool.fields, values, strict=True)]
    return Effect(
        f"{{ uint8_t hr_free;\nfor (hr_free = 0; hr_free < {pool.size}; ++hr_free) {{\n"
        f"    if (!{group}[hr_free].active) {{\n        "
        + "\n        ".join(code)
        + f"\n        {group}[hr_free].active = 1;\n        break;\n    }}\n}}\n}}",
        run,
    )


def effect(scope, node):
    if isinstance(node, (ast.Assign, ast.AugAssign)):
        if isinstance(node, ast.Assign) and len(node.targets) != 1:
            raise ValueError("Assign a single field at a time")
        update = isinstance(node, ast.AugAssign)
        target = scope.field(node.target if update else node.targets[0], write=True)
        v = scope.value(node.value)
        if update:
            v = binary(target, node.op, v)
        active = isinstance(node.target if update else node.targets[0], ast.Attribute) and target.c.endswith(
            ("->active", ".active")
        )

        def assign(s):
            n = v.read(s)
            target.write(s, int(bool(n)) if active else n)

        value = f"({v.c}) != 0" if active else v.c
        return Effect(f"{target.c} = {value};", assign)
    if not (
        isinstance(node, ast.Expr)
        and isinstance(node.value, ast.Call)
        and isinstance(node.value.func, ast.Name)
        and not node.value.keywords
    ):
        raise ValueError("Use assignments or actions in a rule. For arbitrary C use native().")
    key, args = node.value.func.id, node.value.args
    if key == "spawn":
        return _spawn(scope, args)
    if key == "burst" and len(args) in (3, 4) and isinstance(args[0], ast.Name):
        pose = name(args[0].id)
        scope.game.bursts.add(pose)
        x, y = map(scope.value, args[1:3])
        n = scope.value(args[3] if len(args) == 4 else 4)
        return Effect(f"burst({x.c}, {y.c}, {pose}, {n.c});")
    if key in ("music", "sound") and len(args) == 1 and isinstance(args[0], ast.Name):
        label = name(args[0].id)
        return Effect(f"sfx_play(&sfx_{label});" if key == "sound" else f"music_play(&song_{label});")
    if key in ("win", "lose") and not args:
        flag = "won" if key == "win" else "lost"

        def end(s):
            s[flag] = 1
            return True

        return Effect(f"{flag} = 1; return;", end)
    if key == "next" and not args:

        def advance(s):
            if s["stage"] + 1 < len(scope.game.layouts):
                scope.game.enter(s, s["stage"] + 1)
            else:
                s["won"] = 1
            return True

        return Effect("if (stage + 1 < HR_ROOMS) hr_enter(stage + 1, 0); else won = 1;\nreturn;", advance)
    if key == "go" and len(args) == 1 or key in ("retry", "restart") and not args:
        fresh = key == "restart"
        dest = scope.value(args[0] if args else (0 if fresh else "stage"))

        def change(s):
            scope.game.enter(s, dest.read(s), fresh)
            return True

        return Effect(f"hr_enter({dest.c}, {int(fresh)}); return;", change)
    raise ValueError(f"Unknown action or wrong arguments: {ast.unparse(node)}")


@dataclass(frozen=True)
class Rule:
    each: str | None
    when: object
    effects: list

    def run(self, s):
        for i, row in enumerate(s[self.each] if self.each else (None,)):
            if self.each and not row["active"]:
                continue
            s["i"] = i
            if self.when.read(s):
                for action in self.effects:
                    if action.run and action.run(s):
                        return True
        return False


def rule(game, when, actions, each):
    scope = Scope(game, each)
    try:
        nodes = ast.parse(actions.strip(), mode="exec").body
        if not nodes:
            raise ValueError("Give this rule an action")
        effects = [effect(scope, x) for x in nodes]
        for node in nodes[:-1]:
            if isinstance(node, ast.Expr) and node.value.func.id in ("go", "next", "win", "lose", "retry", "restart"):
                raise ValueError("Put a transition last")
    except (ValueError, SyntaxError) as exc:
        raise ValueError(f"Rule {when!r} → {actions!r}: {exc}") from exc
    return Rule(each, scope.value(when), effects)
