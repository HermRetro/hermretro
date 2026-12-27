"""One named field per goal or unlock. A completed stage is never paid twice."""

from dataclasses import dataclass

from ..compiler.contract import ident, number
from .rewards import condition, payment


@dataclass(frozen=True)
class Goal:
    steps: list
    start: str | dict | None
    reward: str | dict | None
    on_complete: str


class Progression:
    def __init__(self, game):
        self.game = game
        self.goals = {}
        self.skills = {}
        self.curve = []
        self.on_level = ""
        self.points = 1

    def levels(self, thresholds, *, points=1, on_level=""):
        self.game.use("progression")
        self.curve = [number(x, 1, 32767, "level XP") for x in thresholds]
        number(len(self.curve), 1, 254, "level thresholds")
        if sorted(set(self.curve)) != self.curve:
            raise ValueError("Use strictly increasing cumulative XP thresholds")
        self.points = number(points, 0, 255, "points per level")
        self.on_level = on_level
        for name, value in [("xp", 0), ("level", 1), ("points", 0)]:
            if name not in self.game.fields:
                self.game.state(**{name: value})
            number(self.game.fields[name], int(name == "level"), 32767, name)
        return self

    def skill(self, name, *, requires=None, cost=1, unlock=""):
        self.game.use("progression")
        self.game.state(**{ident(name): 0})
        if "points" not in self.game.fields:
            self.game.state(points=0)
        self.skills[name] = (requires, number(cost, 0, 32767, "skill price"), unlock)
        return f"hr_learn(SKILL_{name})"

    def quest(self, name, objectives, *, start=None, reward=None, on_complete=""):
        self.game.use("progression")
        self.game.state(**{ident(name): -1 if start is not None else 0})
        steps = list(objectives) if isinstance(objectives, (tuple, list)) else [objectives]
        number(len(steps), 1, 255, "quest objectives")
        self.goals[name] = Goal(steps, start, reward, on_complete)
        return self

    def _goal(self, name, goal):
        steps = []
        if goal.start is not None:
            steps.append(f"if ({name} < 0 && ({condition(self.game, goal.start)})) {name}=0;")
        ready, give = payment(self.game, goal.reward)
        last = len(goal.steps) - 1
        for n, rule in enumerate(goal.steps):
            check = condition(self.game, rule)
            action = ""
            if n == last:
                check = f"({check}) && ({ready})"
                action = f"{give} {goal.on_complete};"
            steps.append(f"if ({name} == {n} && ({check})) {{ ++{name}; {action} }}")
        return "\n    ".join(steps)

    def compile(self, out, plan):
        if "progression" not in plan.packages:
            return
        number(len(self.skills), 0, 255, "skills")
        cases = []
        for i, (name, (needs, cost, action)) in enumerate(self.skills.items()):
            check = condition(self.game, needs) if needs is not None else "1"
            out.header += f"\n#define SKILL_{name} {i}"
            cases.append(f"""case SKILL_{name}:
            if ({name} || points < {cost} || !({check})) return 0;
            points -= {cost}; {name}=1; {action};
            return 1;""")
        if cases:
            out.header += "\nuint8_t hr_learn(uint8_t id) BANKED;"
        goals = []
        for name, goal in self.goals.items():
            out.header += f"\n#define DONE_{name} {len(goal.steps)}"
            goals.append(self._goal(name, goal))
        rewards = "\n    ".join(goals)
        learn = "\n        ".join(cases)
        out.files["game_progress.h"] = f"""#include "game_fields.h"
#define HR_LEVELS {len(self.curve)}
#define HR_SKILLS {len(cases)}
#define HR_POINTS {self.points}
#if HR_LEVELS
static const int16_t hr_xp_thresholds[] = {{{", ".join(map(str, self.curve))}}};
static void hr_xp_level_up(void) {{ {self.on_level}; }}
#endif
#if HR_SKILLS
uint8_t hr_learn(uint8_t id) BANKED {{
    switch (id) {{
        {learn}
        default: return 0;
    }}
}}
#endif
static void hr_xp_objectives(void) {{
    {rewards}
}}
"""
