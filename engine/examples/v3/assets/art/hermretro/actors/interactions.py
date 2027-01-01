"""Compile interaction policy once per prefab. Actor slots keep their own contact edge."""

from dataclasses import dataclass

from ..compiler.contract import number
from ..timeline.controls import code
from .handling import button as button_mask, switch
from .prefabs import index


@dataclass(frozen=True)
class Interaction:
    button: str | None
    reach: int
    facing: bool
    priority: int
    consume: bool
    edge: str
    guard: str | None


EDGES = ("stay", "enter", "leave", "enter_or_press", "view_enter", "view_leave")
VIEW = frozenset(("view_enter", "view_leave"))
CONTINUOUS = Interaction(None, 0, False, 0, False, "stay", None)


def register(actors, name, action, *, button, reach, facing, priority, consume, edge, when):
    label = f"{name} interaction"
    button_mask(button, label, optional=True)
    number(reach, 0, 64, f"{label} reach")
    number(priority, 0, 255, f"{label} priority")
    switch(facing, f"{label} facing")
    if edge == "enter_or_press":
        if not button or priority or consume:
            raise ValueError(f"{label}: enter_or_press needs a button and nonexclusive contact")
        if consume is None:
            consume = False
    if edge in ("view_enter", "view_leave") and (button or reach or facing):
        raise ValueError(f"{label}: view edges use camera overlap, without button, reach or facing")
    if consume is None:
        consume = button is not None or priority > 0
    switch(consume, f"{label} consume")
    if priority and not consume:
        raise ValueError(f"{label}: priority needs consume=True to select a winner")
    index(EDGES, edge, f"{label} edge")
    guard = code(when, f"{label} when") if when is not None else None
    actors.on_contact[name] = code(action, label)
    actors.interactions[name] = Interaction(button, reach, facing, priority, consume, edge, guard)


def compile_interactions(actors, out, plan):
    """Only exclusive groups need a choice slot. Ordinary tile triggers stay on the fast path."""
    if not actors.interactions or not actors.player:
        return
    groups = {}
    rows = []
    guards = []
    for name in actors.types:
        policy = actors.interactions.get(name)
        if not policy or policy == CONTINUOUS:
            rows.append("{0}")
            continue
        key = button_mask(policy.button, name, optional=True)
        group = groups.setdefault(key, len(groups) + 1) if policy.consume else 0
        edge = EDGES.index(policy.edge) + 1
        if policy.guard:
            guards.append(f"case KIND_{name}: return !!({policy.guard});")
        rows.append(
            f"{{{edge}, {key}, {group}, {policy.priority}, {policy.reach}, {int(policy.facing)}, {int(bool(policy.guard))}}}"
        )
    if not any(row != "{0}" for row in rows):
        return
    plan.charge("contact", "wram", len(groups))
    plan.charge("contact", "rom", 7 * len(rows))
    out.header += f"""
#define HR_INTERACTIONS 1
#define HR_CHOICE_GROUPS {len(groups)}
"""
    if any(rule.reach or rule.facing for rule in actors.interactions.values()):
        out.header += """
#define HR_REACH 1
uint8_t hr_near(hr_actor_t *other, uint8_t reach, uint8_t direction) BANKED;
"""
    if any(rule.edge in VIEW for rule in actors.interactions.values()):
        out.header += "#define HR_VIEW_TRIGGERS 1\n"
    if any(rule.edge == "enter_or_press" for rule in actors.interactions.values()):
        out.header += "#define HR_REPEAT_PRESS 1\n"
    out.files["game_interactions.h"] = (
        "static const hr_interaction_t hr_interactions[] = {\n    " + ",\n    ".join(rows) + "\n};\n"
    )
    if guards:
        out.header += """
#define HR_INTERACTION_GUARD 1
uint8_t hr_allowed(hr_actor_t *other) BANKED;
"""
        out.callbacks.append(f"""
uint8_t hr_allowed(hr_actor_t *other) BANKED {{
    switch (other->kind) {{
        {chr(10).join(guards)}
        default: return 1;
    }}
}}
""")


def overlaps(records, actors, room):
    """Advisories for initial overlaps only. A deliberate priority resolves shared inputs."""
    names = list(actors.types)
    candidates = []
    for actor in records:
        name = names[actor.kind]
        policy = actors.interactions.get(name)
        if not policy or not policy.consume or actor.wave:
            continue
        for previous, other, rule in candidates:
            if rule.button != policy.button or rule.priority != policy.priority:
                continue
            if {rule.edge, policy.edge} == {"enter", "leave"}:
                continue
            reach = rule.reach + policy.reach
            if (
                actor.x < previous.x + previous.width + reach
                and previous.x < actor.x + actor.width + reach
                and actor.y < previous.y + previous.height + reach
                and previous.y < actor.y + actor.height + reach
            ):
                key = policy.button.upper() if policy.button else "contact"
                yield (
                    f"{room}: {other} and {name} overlap on {key} with equal priority. "
                    "First placement wins. Set priority, add a guard or separate them."
                )
        candidates.append((actor, name, policy))
