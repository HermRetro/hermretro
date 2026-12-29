"""Translate one named task into a resumable, allocation-free step function."""

from ..compiler.contract import BUTTONS, number
from .steps import Program


def motion_rate(speed):
    if type(speed) not in (int, float) or not 0 <= speed < 16 or speed * 16 % 1:
        raise ValueError("Choose a speed below 16 in sixteenths of a pixel per update, or 0 for instant")
    return int(speed * 16)


class TaskProgram(Program):
    # 254 and 255 are the finish and cancellation entry points.
    limit = 253

    def __init__(self, game, name, bookmarks):
        super().__init__(game, name)
        self.bookmarks = bookmarks
        self.handle = "TASK_" + name
        self.clock = f"hr_tasks[{self.handle}-1].frame"
        self.signature = f"uint8_t hr_run_{name}(uint8_t step) BANKED"
        self.walks = self.pans = self.focus = False

    def say(self, name, after):
        return self.case(
            f"if ({self.clock}==1) {{ if (dialogue) return HR_TASK_BUSY; "
            f"hr_show(MSG_{name}); dialogue_task={self.handle}; return step; }} "
            f"return dialogue_task=={self.handle} ? step : {after};"
        )

    def action(self, step, after, depth):
        handle = self.handle
        match step:
            case ("stop",):
                return self.case(f"hr_task_stop({handle}); return 0;")
            case ("require", str(test)) if test.strip():
                return self.case(f"if (!({test})) {{ hrp_tasks_fail({handle}); return 0; }} return {after};")
            case ("save", str(label), slot, saved, loaded):
                on_save = self.block(saved, after, depth + 1)
                on_load = self.block(loaded, after, depth + 1) or self.case("return 0;")
                return self.case(self.bookmarks.store(self.name, label, slot, on_save, on_load))
            case ("press", str(button)) if button in BUTTONS:
                key = "J_" + button.upper()
                return self.case(
                    f"if (!(pressed & {key})) return step; hr_consume({key}); input_task={handle}; return {after};"
                )
            case ("join", str(name)):
                if name == self.name or name not in self.game.tasks.items:
                    raise ValueError(f"{self.name}: join must name a different declared task, got {name}")
                return self.case(f"return hr_task_active(TASK_{name}) ? step : {after};")
            case ("track",):
                self.pans = True
                return self.case(f"hr_task_track({handle}); return {after};")
            case ("pan", x, y, duration):
                self.pans = True
                method = f"hr_task_pan({handle}"
            case ("focus", x, y, speed):
                self.focus = self.pans = True
                x, y = self.coordinate(x), self.coordinate(y)
                rate = motion_rate(speed)
                return self.case(f"return hr_task_focus({handle},{x},{y},{rate},{after});")
            case ("walk", str(name), x, y, duration):
                if name not in self.game.actors.types:
                    raise ValueError(f"{self.name}: unknown actor {name}")
                self.walks = True
                method = f"hr_task_walk({handle},KIND_{name}"
            case _:
                raise ValueError(
                    f"{self.name}: bad task step {step!r}. Use wait, press, do, if, while, switch, until, join, walk, pan, focus, track, save, stop or say."
                )
        number(x, 0, 32767, "destination x")
        number(y, 0, 32767, "destination y")
        number(duration, 1, 65535, "task duration")
        return self.case(f"return {method},{x},{y},{duration}u,{after});")

    def coordinate(self, value):
        if isinstance(value, str) and value.strip():
            return f"({self.clock}==1 ? ({value}) : 0)"
        return number(value, 0, 32767, "task destination")

    def emit(self, task, first):
        setup = pointer = ""
        if task.local:
            pointer = f"hr_local_{self.name}_t *local=&task_{self.name};"
            setup = " ".join(f"local->{name}={value};" for name, value in task.local.items())
        cases = list(self.cases)
        for entry, callback in ((254, task.finish), (255, task.cancel)):
            if callback:
                cases.append(f"case {entry}: {{ {callback}; break; }}")
        return f"""{self.signature} {{
    {pointer}
    switch (step) {{
        case 0: {{ {setup} return {first}; }}
        {chr(10).join(cases)}
    }}
    return 0;
}}
"""
