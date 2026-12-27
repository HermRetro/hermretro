"""HermRetro V3. Compose ordinary Python data and compile only the selected game."""

import sys

from .actors.authoring import Gameplay
from .actors.combat import Combat
from .actors.movement import Camera
from .actors.placements import Actors
from .compiler.contract import PHASES, ident, number
from .compiler.emit import Output, generate
from .compiler.plan import Plan
from .compiler.publish import publish
from .graphics.animation import Cycles
from .graphics.art import Art
from .graphics.background import background
from .graphics.illustrations import Illustrations
from .graphics.lighting import Lighting
from .graphics.particles import Particles
from .graphics.pixels import palette
from .graphics.raster import Raster
from .graphics.weather import Weather
from .interface.authoring import Interface
from .rpg.battle import Battle
from .rpg.inventory import Inventory
from .rpg.progression import Progression
from .rpg.town import Town
from .rpg.travel import Travel
from .saves.schema import Saves
from .sequence.authoring import Sequences
from .testing.checks import Checks
from .world.machinery import Machinery
from .world.maps import World


class Game(Checks, Gameplay):
    def __init__(self, title="", *, target="gbc", seed=1, sprite_height=8, **state):
        if target not in ("gbc", "compatible") or sprite_height not in (8, 16):
            raise ValueError("Use target='gbc' or 'compatible' and sprite_height=8 or 16")
        if not isinstance(title, str) or len(title) > 256:
            raise ValueError("Use a title of at most 256 characters")
        self.title = title
        self.target = target
        self.seed = number(seed, 1, 65535, "seed")
        self.sprite_height = sprite_height
        self.art = Art(sprite_height)
        self.cycles = Cycles(self)
        self.sky = Weather(self)
        self.raster = Raster(self)
        self.effects = Particles(self)
        self.lighting = Lighting(self)
        self.illustrations = Illustrations(self)
        self.world = World(self)
        self.machinery = Machinery(self)
        self.actors = Actors(self)
        self.combat = Combat(self)
        self.ui = Interface(self)
        self.sequences = Sequences(self)
        self.save = Saves(self)
        self.inventory = Inventory(self)
        self.battle = Battle(self)
        self.progress = Progression(self)
        self.town = Town(self)
        self.travel = Travel(self)
        self.camera = Camera(self)
        self.fields = {}
        self.requested = {}
        self.checks = {}
        self.code = {phase: [] for phase in PHASES}
        self.headers = []
        self.functions = []
        self.state(**state)

    def room(self, name, rows=None, **options):
        return self.world.add(name, rows, **options)

    def machine(self, name, body, *, at, room=None):
        return self.machinery.add(name, body, at=at, room=room)

    def terrain(self, mark, pixels, material="", colors="default", **options):
        return self.world.define(mark, pixels, material, colors, **options)

    def sequence(self, name, *steps, **options):
        return self.sequences.add(name, steps, **options)

    def quest(self, name, objectives, **options):
        return self.progress.quest(name, objectives, **options)

    def achievement(self, name, when, **options):
        return self.quest(name, [when], **options)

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

    def background(self, name, image, **options):
        return background(self, name, image, **options)

    def illustration(self, name, image, **options):
        return self.illustrations.add(name, image, **options)

    def tile(self, name, pixels, colors="default"):
        return self.art.tile(name, pixels, colors)

    def burst(self, kind, x, y, **options):
        return self.effects.burst(kind, x, y, **options)

    def trail(self, **options):
        return self.effects.trail(**options)

    def flash(self, color="ffffff", **options):
        return self.lighting.flash(color, **options)

    def band(self, y, rows, **options):
        return self.raster.add(y, rows, **options)

    def weather(self, kind, **options):
        return self.sky.add(kind, **options)

    def animated_tile(self, name, frames, colors="default", *, speed=8, when="1"):
        return self.cycles.add(name, frames, colors, speed=speed, when=when)

    def paint(self, name, x, y, *, phase="render", when="1"):
        if ident(name) not in self.art.tile_names:
            raise ValueError(f"Define tile {name} with g.tile before painting")
        return self.on(when, f"hr_cell({x}, {y}, TILE_{name}, PAL_{name})", phase=phase)

    def sprite(self, name, pixels, colors="default"):
        return self.art.sprite(name, pixels, colors)

    def draw(self, pose, x, y, flip=0, *, when="1"):
        return self.on(when, f"hr_draw(POSE_{ident(pose)}, {x}, {y}, {flip});", phase="render")

    def hud(self, text, **options):
        self.ui.label(text, **options)
        return self

    def dialogue(self, name, text, **options):
        return self.ui.dialogue(name, text, **options)

    def menu(self, name, options, **settings):
        return self.ui.menu(name, options, **settings)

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
        out = Output()
        used = plan.packages
        if "actors" in used and not self.actors.spawns:
            raise ValueError("Add an actor with g.actor or g.player before using actor plugins.")
        if "motion" in used and not self.actors.player:
            raise ValueError("Movement needs a player. Call g.player or set controller on a prefab.")
        if "world" in used:
            world = used["world"].values
            plan.charge("world", "wram", world["changes"] * 4 + world["stack"] * 5)
            if not self.world.rooms:
                self.room("start")
        self.inventory.compile(out, plan)
        self.battle.compile(out, plan)
        self.progress.compile(out, plan)
        self.actors.prepare()
        self.world.compile(out)
        self.machinery.compile(out, plan)
        self.actors.compile(out, plan)
        self.combat.compile(out, plan)
        self.town.compile(out, plan)
        self.travel.compile(out, plan)
        self.ui.compile(out, plan)
        self.illustrations.compile(out, plan)
        self.cycles.compile(out, plan)
        self.sky.compile(out, plan)
        self.raster.compile(out, plan)
        self.effects.compile(out, plan)
        self.lighting.compile(out, plan)
        self.sequences.compile(out, plan)
        self.save.compile(out, plan)
        plan.charge("game fields", "wram", len(self.fields) * 2)
        return out

    def build(self, *, upgrade=()):
        plan = self.validate()
        scene = self._compose(plan)
        art = self.art.compile(plan)
        files = generate(self, plan, scene, art)
        info = dict(
            rooms=[r.name for r in self.world.rooms],
            fields=list(self.fields),
            groups={"actors": self.actors.capacity} if self.actors.spawns else {},
            checks=list(self.checks),
            rules=sum(map(len, self.code.values())),
            native=any(self.code.values()),
            detached=False,
            loop="immediate",
            restart="manual",
            poses=list(self.art.poses),
            plugins=list(plan.packages),
            title=self.title,
            actors=list(self.actors.types),
        )
        profile = dict(
            target=self.target,
            saveBytes=plan.used.get("sram", 0),
            save=self.save.layout,
            estimates=plan.used,
            mapBytes=self.world.size,
            claims=plan.claims,
            levels=self.world.findings,
            artwork=self.art.reports,
            warnings=self.art.warnings
            + [f"{item['room']} {item['code']}: {item['message']}" for item in self.world.findings],
        )
        if sys.argv[1:2] == ["accept"]:
            upgrade = sys.argv[2:]
        publish(files, self.art, plan, info, self.checks, profile, upgrade)
        print("Ready:", len(plan.packages), "plugins,", len(self.checks), "ROM checks.", plan.used)
        for warning in profile["warnings"][:6]:
            print(warning)
        return profile
