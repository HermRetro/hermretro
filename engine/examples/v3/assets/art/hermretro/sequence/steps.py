"""Each step returns its successor. Step zero exits, returning the current step waits."""

from ..compiler.contract import number


class Program:
    """Compile shared control flow to a bounded program counter. Zero means completion."""

    limit = 254

    def __init__(self, game, name):
        self.game = game
        self.name = name
        self.cases = []
        self.loops = []
        self.labels = {}
        self.jumps = {}

    def reserve(self):
        n = number(len(self.cases) + 1, 1, self.limit, f"{self.name} sequence steps")
        self.cases.append("")
        return n

    def case(self, code, *, at=None):
        n = self.reserve() if at is None else at
        self.cases[n - 1] = f"case {n}: {{ {code} }}"
        return n

    def loop(self, condition, actions, after, depth):
        if not actions:
            raise ValueError(f"{self.name}: give while a body or use until to wait for a condition")
        test = self.reserve()
        self.loops.append({"break": after, "continue": test})
        body = self.block(actions, test, depth + 1)
        self.loops.pop()
        # The back edge returns to the scheduler, including for an unconditional loop.
        return self.case(f"return ({condition}) ? {body} : {after};", at=test)

    def switch(self, value, branches, fallback, after, depth):
        if not isinstance(branches, dict):
            raise ValueError(f"{self.name}: switch expects a map of integer cases to step lists")
        number(len(branches), 1, 64, "switch case count")
        cases = []
        for key, actions in branches.items():
            number(key, -32768, 32767, "switch case")
            target = self.block(actions, after, depth + 1)
            cases.append(f"case {key}: return {target};")
        default = self.block(fallback, after, depth + 1)
        return self.case(f"switch ((int16_t)({value})) {{ {' '.join(cases)} default: return {default}; }}")

    def block(self, steps, after=0, depth=0):
        if depth > 32 or not isinstance(steps, (tuple, list)):
            raise ValueError(f"{self.name}: use lists of steps nested at most 32 levels")
        for step in reversed(steps):
            match step:
                case ("if", str(condition), yes, no) if condition.strip():
                    a = self.block(yes, after, depth + 1)
                    b = self.block(no, after, depth + 1)
                    after = self.case(f"return ({condition}) ? {a} : {b};")
                case ("while", str(condition), body) if condition.strip():
                    after = self.loop(condition, body, after, depth)
                case ("break" | "continue" as jump,):
                    if not self.loops:
                        raise ValueError(f"{self.name}: {jump} needs an enclosing while")
                    after = self.case(f"return {self.loops[-1][jump]};")
                case ("switch", str(value), cases, fallback) if value.strip():
                    after = self.switch(value, cases, fallback, after, depth)
                case ("label", str(name)) if name.strip():
                    if name in self.labels:
                        raise ValueError(f"{self.name}: duplicate label {name}")
                    self.labels[name] = after
                case ("jump", str(name)) if name.strip():
                    after = self.reserve()
                    self.jumps[after] = name
                case ("do", str(action)) if action.strip():
                    after = self.case(f"{action}; return {after};")
                case ("until", str(condition)) if condition.strip():
                    after = self.case(f"return ({condition}) ? {after} : step;")
                case ("wait", duration):
                    number(duration, 1, 65535, "duration")
                    after = self.case(f"return {self.clock} >= {duration}u ? {after} : step;")
                case ("say", str(name)):
                    if name not in self.game.ui.messages:
                        raise ValueError(f"{self.name}: define dialogue {name} before using say")
                    after = self.say(name, after)
                case _:
                    after = self.action(step, after, depth)
        if not depth:
            # A label names its successor, including exit. Only a jump uses
            # a step. Resolve both directions after compiling every branch.
            for step, name in self.jumps.items():
                if name not in self.labels:
                    raise ValueError(f"{self.name}: unknown label {name}")
                self.case(f"return {self.labels[name]};", at=step)
        return after


class Script(Program):
    clock = "scene_frame"

    def __init__(self, game, name):
        super().__init__(game, name)
        self.signature = f"uint8_t hr_cue_{name}(uint8_t step) BANKED"
        self.lanes = 0

    def say(self, name, after):
        message = self.game.ui.messages[name]
        if not message.modal and not message.duration:
            raise ValueError(f"{self.name}: give nonmodal dialogue {name} a duration before using it in a sequence")
        return self.case(f"if (scene_frame==1) {{ hr_show(MSG_{name}); return step; }} return {after};")

    def action(self, step, after, depth):
        match step:
            case ("track",) if "camera" in self.game.requested:
                return self.case(f"hr_track(); return {after};")
            case ("parallel", *actions):
                return self.together(actions, after)
            case _:
                return self.together([step], after)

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
