"""Each step returns its successor. Step zero exits, returning the current step waits."""

from ..compiler.contract import number


class Script:
    def __init__(self, game, name):
        self.game = game
        self.name = name
        self.signature = f"uint8_t hr_cue_{name}(uint8_t step) BANKED"
        self.cases = []
        self.lanes = 0

    def case(self, code):
        n = number(len(self.cases) + 1, 1, 254, f"{self.name} sequence steps")
        self.cases.append(f"case {n}: {{ {code} }}")
        return n

    def block(self, steps, after=0):
        for step in reversed(steps):
            match step:
                case ("if", condition, yes, no):
                    a = self.block(yes, after)
                    b = self.block(no, after)
                    after = self.case(f"return ({condition}) ? {a} : {b};")
                case ("say", name):
                    if name not in self.game.ui.messages:
                        raise ValueError(f"{self.name}: define dialogue {name} before using say")
                    after = self.case(
                        f"if (scene_frame==1) {{ hr_show(MSG_{name}); return step; }} return {after};"
                    )
                case ("do", action):
                    after = self.case(f"{action}; return {after};")
                case ("until", condition):
                    after = self.case(f"return ({condition}) ? {after} : step;")
                case ("track",) if "camera" in self.game.requested:
                    after = self.case(f"hr_track(); return {after};")
                case ("parallel", *actions):
                    after = self.together(actions, after)
                case _:
                    after = self.together([step], after)
        return after

    def together(self, actions, after):
        number(len(actions), 1, 8, "parallel actions")
        longest = 0
        lines = []
        targets = set()
        for action in actions:
            lane = len(targets)
            match action:
                case ("wait", duration):
                    target = None
                case ("pan", x, y, duration):
                    target = "camera"
                    lines.append(f"hr_pan({lane},{x},{y},{duration}u);")
                case ("walk", name, x, y, duration):
                    if name not in self.game.actors.types:
                        raise ValueError(f"{self.name}: unknown actor {name}")
                    target = "actor:" + name
                    lines.append(f"hr_walk({lane},KIND_{name},{x},{y},{duration}u);")
                case _:
                    raise ValueError(
                        f"{self.name}: bad scene action {action!r}. Use wait, pan, walk, say, track, do, until, parallel or if."
                    )
            if target:
                number(x, 0, 32767, "destination x")
                number(y, 0, 32767, "destination y")
                if target in targets:
                    raise ValueError(f"{self.name}: multiple moves for {target} at the same time")
                targets.add(target)
            longest = max(longest, number(duration, 1, 65535, "duration"))
        self.lanes = max(self.lanes, len(targets))
        return self.case(f"{' '.join(lines)} return scene_frame >= {longest}u ? {after} : step;")

    def emit(self):
        return f"""{self.signature} {{
    switch (step) {{
        {chr(10).join(self.cases)}
        default: return 0;
    }}
}}
"""
