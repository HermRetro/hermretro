"""Optional task ownership, controller gating and typed thread handles."""

from ..compiler.contract import number
from .visuals import Visuals


def rate_limit(clock, frames, skip):
    """Use the same unsigned half-range clock comparison in tasks and GBVM events."""
    return f"if ((uint16_t)(ticks-(uint16_t){clock}) >= 0x8000u) {{ {skip} }} {clock}=(int16_t)(ticks+{frames}u);"


class Schedule:
    def __init__(self, game):
        self.game = game
        self.gates = any(script.gates for script in game.vm_scripts.values())
        self.joins = False
        self.terminate = False
        self.visuals = Visuals(game)

    def field(self, name):
        if not isinstance(name, str) or name not in self.game.fields:
            raise ValueError(f"Declare task field {name!r} with g.state first")
        return name

    def step(self, program, step, after, depth):
        owner = program.handle
        match step:
            case ("lock",):
                self.gates = True
                return program.case(f"if (!hr_script_lock({owner})) return HR_TASK_BUSY; return {after};")
            case ("unlock",):
                self.gates = True
                return program.case(f"hr_script_unlock({owner}); return {after};")
            case ("controller", enabled):
                if type(enabled) is not bool:
                    raise ValueError("Use True or False to enable or pause controller updates")
                self.gates = True
                return program.case(f"hr_scene_paused={int(not enabled)}; return {after};")
            case ("terminate", field):
                self.terminate = True
                return program.case(f"hr_thread_stop({self.field(field)}); return {after};")
            case ("rate", field, frames, steps):
                clock = self.field(field)
                number(frames, 0, 32767, "rate limit in ticks")
                body = program.block(steps, after, depth + 1)
                check = rate_limit(clock, frames, f"return {after};")
                return program.case(f"{check} return {body};")
        return self.visuals.step(program, step, after)

    def compile(self, out, plan):
        self.visuals.compile(out, plan)
        if self.gates:
            plan.charge("tasks", "wram", 3)
            out.remember(1, "hr_script_owner", "hr_script_depth", "hr_scene_paused")
            out.header += """
#define HR_TASK_GATES 1
extern uint8_t hr_script_owner, hr_script_depth, hr_scene_paused;
uint8_t hr_script_lock(uint8_t id) BANKED;
void hr_script_unlock(uint8_t id) BANKED;
"""
        if self.gates and self.joins:
            count = len(self.game.tasks.items)
            plan.charge("tasks", "wram", count + 1)
            out.remember(count, "hr_wait_depth")
            out.remember(1, "hr_waiting")
            out.header += f"""
#define HR_TASK_WAITS 1
extern uint8_t hr_wait_depth[{count}], hr_waiting;
uint8_t hr_task_wait(uint8_t id, uint8_t other) BANKED;
"""
        names = [name for name, task in self.game.tasks.items.items() if task.handle]
        if self.terminate or names:
            out.header += "\n#define HR_TASK_THREADS 1\nuint8_t hr_thread_stop(int16_t handle) BANKED;\n"
            dispatch = " ".join(f"case TASK_{name}: return hr_task_stop((uint8_t)handle);" for name in names)
            out.files["game_threads.h"] = f"""
/* A stale or unrelated handle cannot cancel an ordinary gameplay task. */
uint8_t hr_thread_stop(int16_t handle) BANKED {{
    switch (handle) {{
        {dispatch}
        default: return 0;
    }}
}}
"""
