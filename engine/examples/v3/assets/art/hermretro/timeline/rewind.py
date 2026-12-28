"""Describe exactly which gameplay bytes a room-local rewind can restore."""

from ..compiler.contract import ident, number
from ..world.maps import progress_bytes


class History:
    def __init__(self, game):
        self.game = game
        self.blocks = {}
        self.fields = None
        self.report = {}

    def include(self, symbol, size):
        """Register a fixed WRAM object. A native size mismatch must fail the build."""
        self._block(ident(symbol), size)
        return self

    def _block(self, symbol, size):
        if symbol in self.blocks:
            raise ValueError(f"Duplicate rewind state {symbol}")
        self.blocks[symbol] = number(size, 1, 7168, symbol + " bytes")

    def enable(self, *, steps=16, every=3, button="select", fields=None, terrain=False):
        if fields is not None and not isinstance(fields, (tuple, list)):
            raise ValueError("Give a list of game field names for rewind")
        self.fields = fields
        self.game.use("rewind", steps=steps, every=every, button=button, terrain=terrain)
        return self

    def _select(self, plan, out, terrain):
        for name in ("updates", "hr_random_state", "camera_x", "camera_y"):
            self.include(name, 2)
        for name in self.fields if self.fields is not None else self.game.fields:
            if name not in self.game.fields:
                raise ValueError(f"Cannot rewind missing field {name}")
            self.include(name, 2)
        for package in plan.packages.values():
            for label, state in package.state.items():
                if state.rewind:
                    self._block(package.prefix + label, state.size)
        for size, names in out.snapshots:
            for name in names:
                self.include(name, size)
        if terrain:
            if "world" not in plan.packages:
                raise ValueError("Rewinding terrain needs a room")
            world = plan.packages["world"].values
            self.include("hr_progress", progress_bytes(world))
            if "motion" in plan.packages:
                self.include("hr_return_faces", world["stack"])

    def compile(self, out, plan):
        if "rewind" not in plan.packages:
            return
        values = plan.packages["rewind"].values
        pause = plan.packages.get("pause")
        if pause and values["button"] in (pause.values["button"], pause.values["step"] - 1):
            raise ValueError("Choose a rewind button separate from pause and step")
        self._select(plan, out, values["terrain"])
        steps = values["steps"]
        size = sum(self.blocks.values())
        available = plan.limit["wram"] - plan.used.get("wram", 0)
        if size * steps > available:
            raise ValueError(
                f"Rewind needs {steps} snapshots × {size} bytes with {available} available. "
                f"Use at most {available // size} steps, increase every to space them out or reduce actor capacity."
            )
        plan.charge("rewind", "wram", steps * size)
        self.report = dict(steps=steps, every=values["every"], bytesPerStep=size, blocks=self.blocks)
        out.header += f"""
#define HR_HISTORY_BYTES {size}
extern uint8_t rewinding, history_count;
void hr_forget(void) BANKED;
"""
        # Keep generated storage and the Python estimate in lockstep. The runtime
        # copies true C object sizes. A mismatch fails before the ROM can run.
        table = []
        guards = []
        for i, (name, size) in enumerate(self.blocks.items()):
            guards.append(f"typedef char hr_history_size_{i}[sizeof({name}) == {size} ? 1 : -1];")
            table.append(f"    {{(uint8_t*)&{name},sizeof({name})}}")
        out.files["game_history.h"] = (
            '#include "game_fields.h"\n'
            + "\n".join(guards)
            + "\nstatic const hr_rewind_block_t hr_rewind_blocks[] = {\n"
            + ",\n".join(table)
            + "\n};\n"
        )
