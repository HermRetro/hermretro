"""The scene API, cross-scene dispatch and completion handlers."""

from ..compiler.contract import ident, number
from ..compiler.emit import module
from .steps import Script


class Sequences:
    def __init__(self, game):
        self.game = game
        self.scenes = {}

    def add(self, name, steps, *, skip="start", finish="", cancel=""):
        if ident(name) in self.scenes:
            raise ValueError(f"Duplicate sequence {name}")
        if not steps:
            raise ValueError(f"Give sequence {name} at least one step")
        if not isinstance(finish, str) or not isinstance(cancel, str):
            raise ValueError(f"{name}: finish and cancel must be C actions")
        if skip not in ("start", "select", "a", "b", None):
            raise ValueError("Use start, select, a, b or None for sequence skipping")
        self.game.use("sequence")
        self.scenes[name] = (steps, skip, finish, cancel)
        return f"hr_scene(SEQ_{name})"

    def compile(self, out, plan):
        if "sequence" not in plan.packages:
            return
        number(len(self.scenes), 1, 127, "sequences")
        lanes = 0
        start = []
        tick = []
        end = []
        for index, (name, (steps, skip, finish, cancel)) in enumerate(self.scenes.items(), 1):
            script = Script(self.game, name)
            entry = script.block(steps)
            lanes = max(lanes, script.lanes)
            mask = "J_" + skip.upper() if skip else "0"
            start.append(f"case SEQ_{name}: *mask={mask}; return {entry};")
            tick.append(f"case SEQ_{name}: return hr_cue_{name}(step);")
            end.append(
                f"case SEQ_{name}: if (result == SCENE_CANCEL) {{ {cancel}; }} else {{ {finish}; }} break;"
            )
            out.header += f"\n#define SEQ_{name} {index}\n{script.signature};"
            if self.game.functions:
                out.callbacks.append(script.emit())
            else:
                out.files[f"game_cue_{name}.c"] = module(script.emit())
        plan.charge("sequence", "wram", lanes * 5)
        out.header += f"""
#define HR_LANES {lanes}
#define SCENE_DONE 1
#define SCENE_SKIP 2
#define SCENE_CANCEL 3
extern uint8_t scene, scene_result;
extern uint16_t scene_frame;
uint8_t hr_scene(uint8_t id) BANKED;
void hr_cancel_scene(void) BANKED;
void hr_scene_completed(uint8_t id, uint8_t result) BANKED;
void hr_walk(uint8_t lane, uint8_t kind, int16_t x, int16_t y, uint16_t duration) BANKED;
void hr_pan(uint8_t lane, int16_t x, int16_t y, uint16_t duration) BANKED;
"""
        out.files["game_dispatch.h"] = f"""#include "game_fields.h"
static uint8_t hr_scene_first_step(uint8_t id, uint8_t *mask) {{
    switch (id) {{
        {chr(10).join(start)}
        default: return 0;
    }}
}}
static uint8_t hr_scene_next_step(uint8_t step) {{
    switch (scene) {{
        {chr(10).join(tick)}
        default: return 0;
    }}
}}
"""
        out.callbacks.append(f"""void hr_scene_completed(uint8_t id, uint8_t result) BANKED {{
    switch (id) {{
        {chr(10).join(end)}
        default: break;
    }}
}}
""")
