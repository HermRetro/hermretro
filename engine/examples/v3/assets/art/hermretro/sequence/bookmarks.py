"""Resume a named story beat without persisting a bank address or a compiled step number."""

from ..compiler.contract import ident, number
from ..saves.fields import tag


class Bookmarks:
    def __init__(self, game):
        self.game = game
        self.targets = {}

    def store(self, task, label, slot, saved, loaded):
        if not self.game.save.slots:
            raise ValueError(f"{task}: call g.save.enable before saving from a task")
        number(slot, 0, self.game.save.slots - 1, "save slot")
        if self.game.tasks.items[task].local:
            raise ValueError(f"{task}: move task locals to saved game fields for a resumable script")
        key = tag("bookmark:" + ident(label))
        if not key or key in self.targets:
            raise ValueError(f"{label}: choose a unique save label across tasks")
        self.targets[key] = (task, loaded)
        return (
            f"uint32_t mark={key}ul; memcpy(hr_task_mark,&mark,4); "
            f"uint8_t ok=hr_store({slot}); memset(hr_task_mark,0,4); "
            f"if (!ok) {{ hrp_tasks_fail(TASK_{task}); return 0; }} return {saved};"
        )

    def compile(self):
        if not self.targets:
            return
        self.game.save.blob("hr_task_mark", 4)
        cases = []
        for key, (task, step) in self.targets.items():
            name = "TASK_" + task
            cases.append(f"""case {key}ul:
            if (hr_task_active({name}) || hr_task_start({name})) {{
                hr_tasks[{name}-1].step={step};
            }}
            break;""")
        self.game.native(
            f"""{{
    uint32_t mark;
    memcpy(&mark,hr_task_mark,4);
    memset(hr_task_mark,0,4);
    switch (mark) {{
        {chr(10).join(cases)}
    }}
}}""",
            phase="load",
        )
