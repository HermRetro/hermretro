"""HermRetro V3. Compose ordinary Python data and compile only the selected game."""

import sys

from .art import Art, palette
from .bake import publish
from .checks import Checks
from .code import Output, generate
from .plugins import PHASES, Plan, ident, number


class Game(Checks):
    def __init__(self, title="", *, target="gbc", seed=1, sprite_height=8, **state):
        if target not in ("gbc", "compatible") or sprite_height not in (8, 16):
            raise ValueError("Use target='gbc' or 'compatible' and sprite_height=8 or 16")
        self.title = title
        self.target = target
        self.seed = number(seed, 1, 65535, "seed")
        self.sprite_height = sprite_height
        self.art = Art(sprite_height)
        self.fields = {}
        self.requested = {}
        self.checks = {}
        self.code = {phase: [] for phase in PHASES}
        self.headers = []
        self.functions = []
        self.state(**state)

    def state(self, **fields):
        for key, value in fields.items():
            if key in self.fields:
                raise ValueError(f"Field {key} already declared")
            self.fields[ident(key)] = number(value, -32768, 32767, key)
        return self

    def use(self, plugin, **settings):
        self.requested.setdefault(plugin, {}).update(settings)
        return self

    def palette(self, name, colors):
        self.art.palettes[ident(name)] = palette(colors)
        return name

    def tile(self, name, pixels, colors="default"):
        return self.art.tile(name, pixels, colors)

    def sprite(self, name, pixels, colors="default"):
        return self.art.sprite(name, pixels, colors)

    def draw(self, pose, x, y, flip=0, *, when="1"):
        return self.on(when, f"hr_draw(POSE_{ident(pose)}, {x}, {y}, {flip});", phase="render")

    def native(self, code, *, phase="update"):
        if phase not in self.code:
            raise ValueError(f"Choose a phase from {', '.join(PHASES)}")
        self.code[phase].append(code)
        return self

    def on(self, when, action, *, phase="events"):
        return self.native(f"if ({when}) {{ {action.rstrip().rstrip(';')}; }}", phase=phase)

    def validate(self):
        return Plan(self.requested, target=self.target)

    def _compose(self, plan):
        return Output()

    def build(self, *, upgrade=()):
        plan = self.validate()
        scene = self._compose(plan)
        art = self.art.compile(plan)
        files = generate(self, plan, scene, art)
        info = dict(rooms=[], fields=list(self.fields), groups={}, checks=list(self.checks),
                    rules=sum(map(len, self.code.values())), native=any(self.code.values()),
                    detached=False, loop="immediate", restart="manual", poses=list(self.art.poses),
                    plugins=list(plan.packages))
        profile = dict(target=self.target, saveBytes=plan.used.get("sram", 0), estimates=plan.used,
                       claims=plan.claims, warnings=self.art.warnings)
        if sys.argv[1:2] == ["accept"]:
            upgrade = sys.argv[2:]
        publish(files, self.art.png(), plan, info, self.checks, profile, upgrade)
        print("Ready:", len(plan.packages), "plugins,", len(self.checks), "ROM checks.", plan.used)
        for warning in self.art.warnings[:6]:
            print(warning)
        return profile
