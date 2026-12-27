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
    for phase in SIMULATION:
        cases = []
        for actor in actors.types.values():
            if rules := actor.rules.get(phase):
                body = "\n        if (!other->enabled) break;\n        ".join(rules)
                cases.append(f"case KIND_{actor.name}:\n        {body}\n        break;")
        if not cases:
            continue
        # The phase sees a fixed number of slots, even when an action appends a new actor.
        dispatch = "\n    ".join(cases)
        out.after[phase] = f"""{{
    hr_actor_t *other = actors;
    const uint8_t hr_count = actor_count;
    for (uint8_t hr_i = 0; hr_i < hr_count; ++hr_i, ++other) {{
        if (!other->enabled || !other->awake) continue;
        switch (other->kind) {{
        {dispatch}
        }}
    }}
}}
""" + out.after.get(phase, "")
