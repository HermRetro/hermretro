"""Run a phase's per-instance rules in one pass, independent of placement order."""

from ..compiler.flow import SIMULATION


def add_rule(actor, when, action, phase):
    if phase not in SIMULATION:
        raise ValueError(f"{actor.name}: use an actor phase from {', '.join(SIMULATION)}")
    if not all(isinstance(part, str) and part.strip() for part in (when, action)):
        raise ValueError(f"{actor.name}: give a condition and action for each instance")
    rule = actor.game.flow.event(when, action, phase, None)
    actor.rules.setdefault(phase, []).append(rule)


def compile_rules(actors, out):
    # Moving platforms run in the encounters update. Apply the switches first,
    # including for actors waking this tick, before any system can carry a rider.
    filters = {a.name: a.collision_action for a in actors.types.values() if a.collision_action}
    if filters:
        out.before["update"] = _dispatch(filters, awake=False) + out.before.get("update", "")
    for phase in SIMULATION:
        cases = {}
        for actor in actors.types.values():
            if rules := actor.rules.get(phase):
                cases[actor.name] = "\n        if (!other->enabled) break;\n        ".join(rules)
        if cases:
            out.after[phase] = _dispatch(cases, awake=True) + out.after.get(phase, "")


def _dispatch(cases, *, awake):
    # The phase sees a fixed number of slots, even when an action appends a new actor.
    dispatch = "\n    ".join(f"case KIND_{name}:\n        {code}\n        break;" for name, code in cases.items())
    skip = "!other->enabled || !other->awake" if awake else "!other->enabled"
    return f"""{{
    hr_actor_t *other = actors;
    const uint8_t hr_count = actor_count;
    for (uint8_t hr_i = 0; hr_i < hr_count; ++hr_i, ++other) {{
        if ({skip}) continue;
        switch (other->kind) {{
        {dispatch}
        }}
    }}
}}
"""
