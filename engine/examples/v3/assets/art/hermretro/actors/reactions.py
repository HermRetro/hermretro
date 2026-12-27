"""Compile ordered prefab rules into a single typed switch when a game requests them."""

from dataclasses import dataclass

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


def compile_reactions(actors, out):
    cases = []
    for actor in actors.types.values():
        if not actor.reactions:
            continue
        cases.append(f"case KIND_{actor.name}:")
        for rule in actor.reactions:
            condition = rule.condition(actor.name, actors.player)
            cases.append(f"    if ({condition}) return AI_{rule.behavior.upper()};")
        cases.append("    return a->base_ai;")
    if not cases:
        return []
    out.files["game_reactions.c"] = module(f"""
#include <stdlib.h>

uint8_t hr_reaction(hr_actor_t *a) BANKED {{
    switch (a->kind) {{
        {chr(10).join(cases)}
        default: return a->ai;
    }}
}}
""")
    return ["uint8_t hr_reaction(hr_actor_t *a) BANKED;"]
