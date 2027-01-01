"""Opt-in task triggers. Binding changes are rewindable, independent of the task's locals."""

from ..compiler.contract import BUTTONS, ident, number


def keys(button):
    values = button.split() if isinstance(button, str) else button
    if (
        not isinstance(values, (tuple, list))
        or not values
        or not all(isinstance(k, str) and k in BUTTONS for k in values)
    ):
        raise ValueError("Use one or more Game Boy button names, for example button='a b'")
    return tuple(dict.fromkeys(values))


def alarm_id(value):
    return number(value, 1, 4, "timer slot")


class Listeners:
    def __init__(self, tasks):
        self.tasks = tasks
        self.initial = {}
        self.sources = {}
        self.attach = []
        self.buttons = self.timers = False
        self.late = set()

    def after_movement(self, name):
        if not self.late:
            self.tasks.game.native("hrp_tasks_late_input();", phase="after_collision")
        self.late.add(name)

    def add(self, name, steps, button, timer, room, consume, start, local):
        if (button is None) == (timer is None):
            raise ValueError(f"{name}: choose one of button= or timer=(slot, frames)")
        if type(consume) is not bool or type(start) is not bool:
            raise ValueError(f"{name}: start and consume need booleans")
        scope = None if room is None else ident(getattr(room, "name", room))
        if button is not None:
            inputs = keys(button)
            mask = " | ".join("J_" + key.upper() for key in inputs)
            call = f"hr_listen({mask},TASK_{name},{int(consume)})"
        else:
            if not isinstance(timer, (tuple, list)) or len(timer) != 2:
                raise ValueError(f"{name}: use timer=(slot, frames)")
            slot = alarm_id(timer[0])
            interval = number(timer[1], 1, 65535, "timer interval")
            inputs = (f"timer {slot}",)
            call = f"hr_arm_timer({slot},{interval}u,TASK_{name})"

        if start:
            for key in inputs:
                for (place, trigger), owner in self.initial.items():
                    if trigger == key and (not scope or not place or place == scope):
                        raise ValueError(
                            f"{name} and {owner} both bind {key} on entry. Use start=False to rebind later."
                        )
        self.tasks.add(name, steps, scope, False, False, local, "", "")
        trigger = (
            dict(buttons=list(inputs), consume=consume) if button is not None else dict(timer=slot, period=interval)
        )
        self.sources[name] = dict(trigger, onEntry=start)
        self.buttons |= button is not None
        self.timers |= timer is not None
        if start:
            self.initial.update({(scope, key): name for key in inputs})
            self.attach.append(call + ";")
        return call

    def compile(self, out, plan):
        if self.buttons:
            out.header += "\n#define HR_TASK_BUTTONS 1\n"
            plan.charge("tasks", "wram", 9)
            out.remember(8, "hr_button_tasks")
            out.remember(1, "hr_overrides")
        if self.timers:
            out.header += "\n#define HR_TASK_TIMERS 1\n"
            plan.charge("tasks", "wram", 20)
            out.remember(20, "hr_alarms")
        if self.buttons or self.timers:
            out.files["game_listeners.h"] = (
                "static void hr_bind_initial(void) {\n    " + "\n    ".join(self.attach) + "\n}\n"
            )
        if self.late:
            # Task IDs are assigned in declaration order. Only imported
            # callbacks need a second phase of the same scheduling snapshot.
            masks = bytearray((len(self.tasks.items) + 7) // 8)
            for i, name in enumerate(self.tasks.items):
                if name in self.late:
                    masks[i // 8] |= 1 << (i % 8)
            out.header += "\n#define HR_TASK_LATE_INPUT 1\nvoid hrp_tasks_late_input(void) BANKED;\n"
            values = ",".join(map(str, masks))
            out.files["game_listeners.h"] += f"static const uint8_t late_inputs[] = {{{values}}};\n"
            plan.charge("tasks", "rom", len(masks))
