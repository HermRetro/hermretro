"""Apply per-game clock gates and explicit overrides to the resolved hook order."""

from .contract import PHASES, key, number

SIMULATION = ("update", "before_movement", "after_collision", "events", "animate")
PER_FRAME = ("input", *SIMULATION, "camera", "audio", "render")


class Flow:
    def __init__(self):
        self.gates = []
        self.replacements = {}
        self.edge_count = 0

    def event(self, when, action, phase, edge):
        action = action.rstrip().rstrip(";") + ";"
        if edge is None:
            return f"if ({when}) {{ {action} }}"
        if edge not in ("rise", "fall"):
            raise ValueError(f"Invalid edge {edge!r}. Use edge='rise' or 'fall', or omit it for every match")
        if phase not in PER_FRAME:
            raise ValueError(f"Edges cannot run in {phase!r}. Use a per-frame phase such as 'events'")
        # Each handler samples its own condition once in declaration order.
        slot = number(self.edge_count, 0, 254, "previous edge handlers")
        self.edge_count += 1
        wanted = "hr_now" if edge == "rise" else "!hr_now"
        return f"""{{
    uint8_t hr_now = !!({when});
    if (hr_now != hr_edges[{slot}]) {{
        hr_edges[{slot}] = hr_now;
        if ({wanted}) {{ {action} }}
    }}
}}"""

    def reserve(self, out, plan):
        if self.edge_count:
            plan.charge("event edges", "wram", self.edge_count)
            out.remember(self.edge_count, "hr_edges")
            out.header += f"\nextern uint8_t hr_edges[{self.edge_count}];"

    def freeze(self, system, when, phases):
        if not isinstance(when, str) or not when.strip():
            raise ValueError("Give a condition for freezing a system")
        if isinstance(phases, str):
            phases = (phases,)
        self.gates.append((key(system), when, tuple(phases) if phases else None))

    def replace(self, phase, code, system):
        if phase not in PER_FRAME or not isinstance(code, str):
            raise ValueError(f"Override a frame phase from {', '.join(PER_FRAME)} with a C statement")
        pair = (phase, key(system) if system else None)
        if pair in self.replacements:
            raise ValueError(f"Already replaced {phase} for {system or 'all systems'}")
        self.replacements[pair] = code

    def compile(self, plan):
        lines = {phase: [] for phase in PHASES}
        gates = {}
        for system, when, phases in self.gates:
            if system not in plan.packages:
                raise ValueError(f"Cannot freeze inactive system {system}")
            available = plan.packages[system].hooks
            chosen = phases if phases is not None else [p for p in SIMULATION if p in available]
            if not chosen or any(p not in available or p not in PER_FRAME for p in chosen):
                raise ValueError(f"{system}: choose active frame hooks from {available}")
            for phase in chosen:
                gates.setdefault((phase, system), []).append(f"({when})")
        for phase, system in self.replacements:
            if system and system not in plan.hooks[phase]:
                raise ValueError(f"Cannot replace missing {phase} hook on {system}")
            if system and (phase, None) in self.replacements:
                raise ValueError(f"Replace all of {phase} or individual hooks")
        for phase, systems in plan.hooks.items():
            if (phase, None) in self.replacements:
                lines[phase].append(self.replacements[phase, None])
                continue
            for system in systems:
                pair = (phase, system)
                statement = self.replacements.get(pair, plan.packages[system].prefix + phase + "();")
                if pair in gates:
                    statement = "if (!(" + " || ".join(gates[pair]) + ")) { " + statement + " }"
                lines[phase].append(statement)
        return {phase: "\n".join(code) for phase, code in lines.items()}
