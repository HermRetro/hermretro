"""Game clocks live in ordinary saved and rewindable fields. Ease samples stay in ROM."""

from ..compiler.contract import ident, number
from ..compiler.emit import array, body

CURVES = ("linear", "in", "out", "smooth")


def sample(a, b, step, frames, curve):
    """Round an exact rational position. Both endpoints survive long and reversed moves."""
    n, d = step, frames
    if curve == "in":
        n, d = step * step, frames * frames
    if curve == "out":
        n, d = step * (2 * frames - step), frames * frames
    if curve == "smooth":
        n, d = step * step * (3 * frames - 2 * step), frames**3
    return a + ((b - a) * n + d // 2) // d


def statement(text):
    if not isinstance(text, str) or not text.strip():
        raise ValueError("Use a nonempty condition or action in a timer")
    return text.strip()


class Timers:
    def __init__(self, game):
        self.game = game
        self.actions = []
        self.tracks = {}
        self.starts = []

    def _clock(self, name, frames, start, room):
        if type(start) is not bool or type(room) is not bool:
            raise ValueError("Use True or False for start and room")
        self.game.use("timers")
        self.game.state(**{ident(name): frames if start else 0})
        if room:
            self.starts.append(f"{name} = {frames if start else 0};")
        return f"{name} = {frames}"

    def add(self, name, frames, then, *, repeat=False, start=True, when="1", ready="1", room=False):
        """Hold at one while a due action cannot run. Reload before running a repeating action."""
        number(frames, 1, 32767, "timer frames")
        if type(repeat) is not bool:
            raise ValueError("Use True or False for a repeating timer")
        restart = self._clock(name, frames, start, room)
        self.actions.append(f"""
if ({name} > 0 && ({statement(when)})) {{
    if ({name} > 1) --{name};
    else if ({statement(ready)}) {{
        {name} = {frames if repeat else 0};
        {statement(then).rstrip(";")};
    }}
}}""")
        return restart

    def tween(self, name, start, end, frames, *, curve="linear", repeat=False, when="1", room=False):
        """Precompute signed values, with a single copy of the samples for either direction."""
        number(start, -32768, 32767, "tween start")
        number(end, -32768, 32767, "tween end")
        number(frames, 1, 2048, "tween frames")
        if curve not in CURVES or (type(repeat) is not bool and repeat != "yoyo"):
            raise ValueError(f"Choose a curve from {CURVES} and repeat False, True or 'yoyo'")
        self.game.state(**{ident(name): start})
        clock = "time_" + name
        total = frames * 2 if repeat == "yoyo" else frames
        restart = self._clock(clock, total, True, room)
        if room:
            self.starts.append(f"{name} = {start};")
        key = (start, end, frames, curve)
        table = self.tracks.setdefault(key, f"hr_curve_{len(self.tracks)}")
        index = f"{total} - {clock}"
        if repeat == "yoyo":
            index = f"{clock} < {frames} ? {clock} : {index}"
        loop = f"if (!{clock}) {clock} = {total};" if repeat else ""
        self.actions.append(f"""
if ({clock} > 0 && {clock} <= {total} && ({statement(when)})) {{
    --{clock};
    {name} = {table}[{index}];
    {loop}
}}""")
        return f"{name} = {start}; {restart}"

    def compile(self, out, plan):
        if "timers" not in plan.packages:
            return
        number(len(self.actions), 0, 32, "timers and tweens")
        declarations = []
        size = 0
        for (a, b, frames, curve), table in self.tracks.items():
            values = [sample(a, b, i, frames, curve) for i in range(frames + 1)]
            size += 2 * len(values)
            number(size, 0, 8192, "tween table bytes (shorten or reuse a curve)")
            declarations.append(array(table, values, "int16_t", private=True))
        if size:
            plan.charge("timers", "rom", size)
        actions = body("\n".join(self.actions))
        out.files["game_timers.h"] = (
            "\n".join(declarations)
            + f"""
static void hr_timers(void) {{
{actions}
}}
"""
        )
        if self.starts:
            out.before["enter"] = "\n".join(self.starts)
