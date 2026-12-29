"""Compile small palette ramps so the cartridge needs no per-color arithmetic."""

from ..compiler.contract import ident, number
from ..compiler.emit import array, module
from .pixels import palette, word


def _blend(original, tint, step):
    return word(tuple((a * (64 - step) + b * step + 32) // 64 for a, b in zip(original, tint, strict=True)))


def emit_ramp(out, plan, header, name, tint, bg, obj, *, local=False):
    color, amount, scope = tint
    stem = "local_ramp" if local else "ramp"
    fn = f"void hr_{stem}_{name}(uint8_t step) BANKED"
    header.append(fn + ";")
    values = []
    for step in range(9):
        for bank, kind in ((bg, "background"), (obj, "sprites")):
            power = step * amount if scope in ("both", kind) else 0
            values.extend(_blend(c, color, power) for row in bank for c in row)
    stride = 4 * (len(bg) + len(obj))
    plan.charge("lighting", "rom", 2 * len(values))
    sprites = f"hr_apply_palette(8,{len(obj)},row+{len(bg) * 4});" if obj else ""
    out.files[f"game_{stem}_{name}.c"] = module(
        array("hr_ramp_data", values, "uint16_t", private=True)
        + f"""
{fn} {{
    const uint16_t *row=hr_ramp_data+(uint16_t)step*{stride};
    hr_apply_palette(0,{len(bg)},row);
    {sprites}
}}
"""
    )


class Lighting:
    def __init__(self, game):
        self.game = game
        self.tints = {}
        self.backgrounds = {}
        self.calls = set()
        self.schedule = []
        self.interval = 0

    def tint(self, name, color, *, strength=8, scope="both"):
        if ident(name) == "base" or name in self.tints:
            raise ValueError(f"Duplicate light {name}")
        if scope not in ("both", "background", "sprites"):
            raise ValueError("Choose lighting for both, background or sprites")
        number(strength, 1, 8, "tint strength")
        self.tints[name] = (palette([color])[0], strength, scope)
        self.game.use("lighting")
        return self

    def fade(self, name="base", *, every=2):
        number(every, 0, 255, "ticks per fade step")
        self.calls.add(ident(name))
        self.game.use("lighting")
        return f"hr_set_light(LIGHT_{name},{every})"

    def flash(self, color="ffffff", *, duration=4, strength=6, scope="both"):
        number(duration, 1, 255, "flash duration")
        name = f"flash{len(self.tints)}"
        self.tint(name, color, strength=strength, scope=scope)
        return f"hr_flash(LIGHT_{name},{duration})"

    def cycle(self, phases, *, every=4):
        number(len(phases), 2, 32, "daylight phases")
        self.interval = number(every, 0, 255, "ticks per fade step")
        self.schedule = []
        for name, duration in phases:
            self.calls.add(ident(name))
            self.schedule.append((name, number(duration, 1, 65535, "daylight duration")))
        self.game.use("lighting")
        return self

    def compile(self, out, plan):
        if "lighting" not in plan.packages:
            return
        if missing := self.calls - self.tints.keys() - {"base"}:
            raise ValueError(f"Define lights {sorted(missing)} with g.lighting.tint before converting")
        number(len(self.tints), 1, 63, "lighting effects")
        art = self.game.art
        header = ["#define LIGHT_base 0"]
        cases = []
        groups = {}
        for stage, bank in self.backgrounds.items():
            groups.setdefault(bank, []).append(stage)
        for i, (name, tint) in enumerate(self.tints.items(), 1):
            header.append(f"#define LIGHT_{name} {i}")
            emit_ramp(out, plan, header, name, tint, art.bg, art.obj)
            if not groups:
                cases.append(f"case LIGHT_{name}: hr_ramp_{name}(step); break;")
                continue
            switch = [f"case LIGHT_{name}: switch (stage) {{"]
            for j, (colors, stages) in enumerate(groups.items()):
                key = f"room_{i}_{j}"
                emit_ramp(out, plan, header, key, tint, colors, art.obj, local=True)
                switch.extend(f"case {s}:" for s in stages)
                switch.append(f"hr_local_ramp_{key}(step); break;")
            switch.extend([f"default: hr_ramp_{name}(step); break;", "} break;"])
            cases.append("\n".join(switch))
        out.header += (
            "\n"
            + "\n".join(header)
            + f"""
#define HR_LIGHTS {len(self.tints)}
#define HR_DAY_PARTS {len(self.schedule)}
#define HR_DAY_INTERVAL {self.interval}
extern uint8_t light_id,light_level,flash_left,light_dirty;
void hr_set_light(uint8_t id,uint8_t every) BANKED;
void hr_flash(uint8_t id,uint8_t duration) BANKED;
"""
        )
        day = ""
        if self.schedule:
            ids = ",".join("LIGHT_" + key for key, _ in self.schedule)
            lengths = ",".join(str(duration) for _, duration in self.schedule)
            day = f"static const uint8_t ids[]={{{ids}}};\nstatic const uint16_t durations[]={{{lengths}}};"
        out.files["game_lights.h"] = (
            day
            + f"""
static void apply(uint8_t id,uint8_t step) {{
    if (!id) {{ id = 1; step = 0; }}
    switch(id) {{
        {chr(10).join(cases)}
        default: break;
    }}
}}
"""
        )
