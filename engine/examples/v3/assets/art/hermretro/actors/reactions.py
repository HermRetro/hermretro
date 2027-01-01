"""Compile ordered prefab rules into a single typed switch when a game requests them."""

from dataclasses import dataclass
from textwrap import indent

from ..compiler.contract import number
from ..compiler.emit import module


@dataclass(frozen=True)
class Reaction:
    behavior: str
    health: int | None
    near: int | None
    seen: bool | None
    alerted: bool | None
    when: str | None
    after: int = 1
    linger: int = 0
    enter: str | None = None
    leave: str | None = None

    @property
    def timed(self):
        return self.after > 1 or self.linger > 0

    @property
    def tracked(self):
        return self.timed or self.enter is not None or self.leave is not None

    def condition(self, owner, player):
        terms = []
        if self.health is not None:
            hp = number(self.health, 1, 255, owner + " reaction health")
            terms.append(f"a->health <= {hp}")
        if (self.near is not None or self.seen is not None) and not player:
            raise ValueError(f"{owner} needs a player to react to distance or sight")
        if self.near is not None:
            radius = number(self.near, 0, 255, owner + " reaction distance")
            terms += [f"abs(a->{axis} - hero.{axis}) <= {radius}" for axis in ("x", "y")]
        for key, value, condition in [
            ("seen", self.seen, "hr_sees(a,hero.x,hero.y)"),
            ("alerted", self.alerted, "a->alert"),
        ]:
            if value is not None:
                if type(value) is not bool:
                    raise ValueError(f"{owner} needs a boolean for {key}")
                terms.append(condition if value else "!" + condition)
        if self.when is not None:
            if not isinstance(self.when, str) or not self.when.strip():
                raise ValueError(f"{owner} needs a C condition for when")
            terms.append(f"({self.when})")
        if not terms:
            raise ValueError(f"{owner} needs a reaction condition. Try health=1.")
        return " && ".join(terms)


def reserve_reactions(actors, out, plan):
    """The largest prefab sets the clock count. Spawning and rewind already cover whole slots."""
    groups = [a.reactions for a in actors.types.values() if a.reactions]
    if not groups:
        return 0
    size = 1  # base_ai
    out.header += "\n#define HR_REACTIONS 1\n"
    if any(rule.tracked for rules in groups for rule in rules):
        clocks = max(sum(rule.timed for rule in rules) for rules in groups)
        out.header += f"#define HR_REACTION_TIMERS {clocks}\n"
        size += 1 + clocks
    plan.charge("encounters", "wram", actors.capacity * size)
    return size


# Before selection the clock counts consecutive matches. While selected
# it holds the remaining grace period, renewed on every fresh match.
TIMING = """
static uint8_t hr_reaction_ready(uint8_t *clock, uint8_t active, uint8_t match, uint8_t after, uint8_t linger) {
    if (match) {
        if (!active && ++*clock < after) return 0;
        *clock = linger;
        return 1;
    }
    if (active && *clock) {
        --*clock;
        return 1;
    }
    *clock = 0;
    return 0;
}
"""


def _tracked(actor, player):
    number(len(actor.reactions), 1, 255, actor.name + " tracked reaction count")
    lines = ["uint8_t hr_choice = 0, hr_next_ai = a->base_ai;"]
    leave, enter = [], []
    slot = 0
    for index, rule in enumerate(actor.reactions, 1):
        test = rule.condition(actor.name, player)
        prefix = ""
        if rule.timed:
            clock = f"a->reaction_ticks[{slot}]"
            slot += 1
            # A higher priority response cancels both pending and lingering
            # reactions below it without sampling their conditions.
            if index > 1:
                prefix = f"if (hr_choice) {clock} = 0;\nelse "
            test = f"hr_reaction_ready(&{clock}, a->reaction == {index}, !!({test}), {rule.after}, {rule.linger})"
        elif index > 1:
            test = f"!hr_choice && ({test})"
        lines.append(f"{prefix}if ({test}) {{ hr_choice = {index}; hr_next_ai = AI_{rule.behavior.upper()}; }}")
        if rule.leave:
            leave.append(f"if (a->reaction == {index}) {{ {rule.leave}; }}")
        if rule.enter:
            enter.append(f"if (hr_choice == {index}) {{ {rule.enter}; }}")

    if leave or enter:
        lines.append("if (a->reaction != hr_choice) {")
        lines.append("    hr_actor_t *other = a;")
        lines.append("    (void)other;")
        lines.extend("    " + statement for statement in leave + enter)
        lines.append("}")
    lines += ["a->reaction = hr_choice;", "return hr_next_ai;"]
    return "{\n" + indent("\n".join(lines), "    ") + "\n}"


def compile_reactions(actors, out):
    cases = []
    timing = ""
    tracked = False
    for actor in actors.types.values():
        if not actor.reactions:
            continue
        cases.append(f"case KIND_{actor.name}:")
        if any(rule.tracked for rule in actor.reactions):
            tracked = True
            if any(rule.timed for rule in actor.reactions):
                timing = TIMING
            cases.append(_tracked(actor, actors.player))
            continue
        for rule in actor.reactions:
            condition = rule.condition(actor.name, actors.player)
            cases.append(f"    if ({condition}) return AI_{rule.behavior.upper()};")
        cases.append("    return a->base_ai;")
    if not cases:
        return []
    dispatch = indent("\n".join(cases), "        ")
    source = f"""
#include <stdlib.h>
{timing}
uint8_t hr_reaction(hr_actor_t *a) BANKED {{
    switch (a->kind) {{
{dispatch}
        default: return a->ai;
    }}
}}
"""
    if tracked:
        out.actions(actors.game, "game_reactions.c", source)
    else:
        out.files["game_reactions.c"] = module(source)
    return ["uint8_t hr_reaction(hr_actor_t *a) BANKED;"]
