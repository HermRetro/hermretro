"""Resolve task IDs, room scope, local data and exact runtime storage before publishing."""

from dataclasses import dataclass
from pathlib import Path

from ..compiler.contract import ident, number
from ..compiler.emit import module
from .bookmarks import Bookmarks
from .listeners import Listeners
from .scheduling import Schedule
from .task_steps import TaskProgram


@dataclass(frozen=True)
class Task:
    steps: tuple
    room: str | None
    start: bool
    loop: bool
    local: dict
    finish: str
    cancel: str
    handle: str | None
    locked: bool


class Tasks:
    def __init__(self, game):
        self.game = game
        self.items = {}
        self.rates = {}
        self.origin_goals = False
        self.listeners = Listeners(self)

    def add(self, name, steps, room, start, loop, local, finish, cancel, handle=None, locked=False):
        if ident(name) in self.items or name in self.game.vm_scripts:
            raise ValueError(f"Duplicate task {name}")
        if not steps:
            raise ValueError(f"{name}: give the task at least one step")
        if type(start) is not bool or type(loop) is not bool:
            raise ValueError(f"{name}: use booleans for start and loop")
        if type(locked) is not bool:
            raise ValueError(f"{name}: use locked=True to lock before the first step")
        if not isinstance(finish, str) or not isinstance(cancel, str):
            raise ValueError(f"{name}: finish and cancel must be C actions")
        if local is None:
            local = {}
        if not isinstance(local, dict) or len(local) > 16:
            raise ValueError(f"{name}: local needs a mapping of at most 16 initial values")
        values = {ident(k): number(v, -32768, 32767, "task local") for k, v in local.items()}
        if values.keys() & {"step", "state", "frame"}:
            raise ValueError(f"{name}: step, state and frame are reserved task fields")
        room = None if room is None else ident(getattr(room, "name", room))
        if handle is not None and ident(handle) not in self.game.fields:
            self.game.state(**{handle: 0})
        self.items[name] = Task(steps, room, start, loop, values, finish, cancel, handle, locked)
        self.game.use("tasks")
        return f"hr_task_start(TASK_{name})"

    def compile(self, out, plan):
        if "tasks" not in plan.packages:
            return
        count = number(len(self.items), 1, 128, "task count")
        groups = (count + 7) // 8
        rooms = {r.name for r in self.game.world.rooms}
        calls, rows, ids, variables = [], [], [], []
        walks = pans = focus = moves = False
        bookmarks = Bookmarks(self.game)
        schedule = Schedule(self.game)
        for index, (name, task) in enumerate(self.items.items(), 1):
            if task.room is not None and task.room not in rooms:
                raise ValueError(f"{name}: unknown task room {task.room}")
            script = TaskProgram(self.game, name, bookmarks, schedule)
            first = script.block(task.steps)
            walks |= script.walks
            pans |= script.pans
            focus |= script.focus
            moves |= script.moves
            if script.pans and "camera" not in plan.packages:
                raise ValueError(f"{name}: task pans need a camera. Add a player or g.use('camera')")
            ids.append(f"#define TASK_{name} {index}\n{script.signature};")
            scope = "ROOM_" + task.room if task.room else "255"
            rows.append(f"{{{scope},{int(task.start)},{first if task.loop else 0}}}")
            calls.append(f"case TASK_{name}: return hr_run_{name}(step);")
            if task.local:
                kind = f"hr_local_{name}_t"
                symbol = "task_" + name
                ids.append(f"typedef struct {{ int16_t {','.join(task.local)}; }} {kind};\nextern {kind} {symbol};")
                variables.append(f"{kind} {symbol};")
                out.remember(2 * len(task.local), symbol)
            code = script.emit(task, first)
            if self.game.functions:
                out.callbacks.append(code)
            else:
                out.files[f"game_task_{name}.c"] = module(code)

        schedule.compile(out, plan)
        bookmarks.compile()
        self.listeners.compile(out, plan)
        if moves and self.origin_goals:
            out.header += "\n#define HR_ORIGIN_GOALS 1\n"
        if moves and self.rates:
            cases = [f"case KIND_{name}: return {rate};" for name, rate in self.rates.items()]
            out.header += "\n#define HR_FINE_PATHS 1\n"
            out.files["game_path_rates.h"] = f"""
static uint16_t hr_path_rate(const hr_actor_t *a) {{
    switch (a->kind) {{
        {chr(10).join(cases)}
        default: return (uint16_t)a->speed << 5;
    }}
}}
"""
        # Each slot has a frame, step and state. Motion adds two coordinates
        # and a target. Rewind the running set, but not the current tick's work queue.
        size = count * ((9 if walks or pans else 4) + int(focus or moves))
        slots = self.game.actors.capacity if walks else 0
        locals_size = sum(len(item.local) * 2 for item in self.items.values())
        plan.charge("tasks", "wram", size + slots + locals_size + 4 + 2 * groups)
        if pans and self.game.sequences.scenes:
            plan.charge("sequence", "wram", 4)
        plan.charge("tasks", "rom", 3 * count)
        out.remember(size, "hr_tasks")
        out.remember(groups, "hr_runnable")
        out.remember(1, "camera_task", "dialogue_task", "input_task")
        if walks:
            out.remember(slots, "hr_actor_task")
        out.header += f"""
#define HR_TASK_COUNT {count}
#define HR_TASK_GROUPS {groups}
#define HR_TASK_WALKS {int(walks)}
#define HR_TASK_PANS {int(pans)}
#define HR_TASK_FOCUS {int(focus)}
#define HR_TASK_MOVES {int(moves)}
{chr(10).join(ids)}
{Path(__file__).with_name("tasks.h").read_text()}
"""
        out.files["game_tasks.h"] = f"""
{chr(10).join(variables)}
static const struct {{ uint8_t room, start, repeat; }} definitions[] = {{
    {", ".join(rows)}
}};
static uint8_t invoke(uint8_t id, uint8_t step) {{
    switch (id) {{
        {chr(10).join(calls)}
        default: return 0;
    }}
}}
"""
