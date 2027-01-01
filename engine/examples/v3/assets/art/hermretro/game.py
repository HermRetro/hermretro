"""HermRetro V3. Compose ordinary Python data and compile only the selected game."""

from .actors.authoring import Gameplay
from .actors.camera import Camera
from .actors.combat import Combat
from .actors.placements import Actors
from .actors.pointer import Hotspots
from .actors.projectiles import Projectiles
from .actors.state_events import Motion
from .actors.zones import Zones
from .audio.authoring import Audio
from .compat import gbvm
from .compiler.compose import convert
from .compiler.contract import PHASES, SPEC, ident, number
from .compiler.data import register_lookup, register_table
from .compiler.flow import Flow
from .events.authoring import Events
from .compiler.helpers import add_helper
from .compiler.plan import Plan, limits_for
from .compiler.symbols import check_fields
from .devices.cable import Cable
from .graphics.animation import Cycles
from .graphics.art import Art
from .graphics.background import background, tiles
from .graphics.canvas import Canvas
from .graphics.illustrations import Illustrations
from .graphics.lighting import Lighting
from .graphics.particles import Particles
from .graphics import recolor
from .graphics.printer import Printer
from .graphics.supergb import SuperGameBoy
from .graphics.raster import Raster
from .graphics.tile_swap import replace_tile
from .graphics.transfers import upload, upload_map
from .graphics.weather import Weather
from .interface.authoring import Interface
from .racing.race import Race
from .rpg.battle import Battle
from .rpg.inventory import Inventory
from .rpg.market import Market
from .rpg.progression import Progression
from .rpg.town import Town
from .rpg.travel import Travel
from .saves.schema import Saves
from .sequence.authoring import Sequences
from .sequence.tasks import Tasks
from .strategy.cards import Cards
from .strategy.tactics import Tactics
from .testing.checks import Checks
from .timeline.controls import bind, note_press
from .timeline.cursor import cursor
from .timeline.grid import grid
from .timeline.rounds import once, retry
from .timeline.ghost import Ghost
from .timeline.rewind import History
from .timeline.states import States
from .timeline.timers import Timers
from .timeline.undo import Moves
from .world.machinery import Machinery
from .world.maps import World
from .world.materials import Materials
from .world.puzzle import Puzzle


class Game(Checks, Gameplay):
    def __init__(self, title="", *, target="gbc", seed=1, sprite_height=8, **state):
        if target not in SPEC["targets"]:
            raise ValueError(
                "Game(target=...) selects 'gbc', 'compatible' or 'dmg'. "
                "For a variable named target use g = Game() then g.state(target=0)."
            )
        if sprite_height not in (8, 16):
            raise ValueError("Use sprite_height=8 or 16")
        if not isinstance(title, str) or len(title) > 256:
            raise ValueError("Use a title of at most 256 characters")
        self.title = title
        self.target = target
        self.seed = number(seed, 1, 65535, "seed")
        self.sprite_height = sprite_height
        self.flow = Flow()
        self.events = Events(self)
        self.timers = Timers(self)
        self.history = History(self)
        self.moves = Moves(self)
        self.replay = Ghost(self)
        self.art = Art(sprite_height)
        self.audio = Audio(self)
        self.cycles = Cycles(self)
        self.sky = Weather(self)
        self.raster = Raster(self)
        self.effects = Particles(self)
        self.lighting = Lighting(self)
        self.illustrations = Illustrations(self)
        self.printer = Printer(self)
        self.link = Cable(self)
        self.sgb = SuperGameBoy(self)
        self.world = World(self)
        self.machinery = Machinery(self)
        self.materials = Materials(self)
        self.puzzle = Puzzle(self)
        self.actors = Actors(self)
        self.hotspots = Hotspots(self)
        self.zones = Zones(self)
        self.combat = Combat(self)
        self.shots = Projectiles(self)
        self.motion = Motion(self)
        self.ui = Interface(self)
        self.sequences = Sequences(self)
        self.tasks = Tasks(self)
        self.vm_scripts = {}
        self.save = Saves(self)
        self.inventory = Inventory(self)
        self.market = Market(self)
        self.battle = Battle(self)
        self.progress = Progression(self)
        self.town = Town(self)
        self.travel = Travel(self)
        self.race = Race(self)
        self.cards = Cards(self)
        self.tactics = Tactics(self)
        self.camera = Camera(self)
        self.fields = {}
        self.studio_ids = {}
        self.tables = {}
        self.lookups = {}
        self.state_sets = {}
        self.bindings = []
        self.retry_button = None
        self.requested = {}
        self.checks = {}
        self.plugin_routes = []
        self.coverage = {}
        self.views = {}
        self.code = {phase: [] for phase in PHASES}
        self.headers = []
        self.functions = []
        self.helper_files = {}
        self.state(**state)

    def room(self, name, rows=None, **options):
        return self.world.add(name, rows, **options)

    def transition(self, *, fade=8, hold=4, reveal=None, retries=False, automatic=True):
        """Fade on room changes, or let scripts control the screen with hr_screen_fade."""
        return self.use(
            "transition",
            fade=fade,
            hold=hold,
            reveal=fade if reveal is None else reveal,
            retries=retries,
            automatic=automatic,
        )

    def simulate(self, **options):
        return self.materials.add(**options)

    def machine(self, name, body, *, at, room=None):
        return self.machinery.add(name, body, at=at, room=room)

    def terrain(self, mark, pixels, material="", colors="default", **options):
        return self.world.define(mark, pixels, material, colors, **options)

    def event(self, name, *actions, params=None):
        """Define one synchronous, banked action usable across scenes."""
        return self.events.add(name, actions, params)

    def call(self, name, /, **args):
        """Return an action for a named event or a package:event."""
        return self.events.call(name, args)

    def sequence(self, name, *steps, **options):
        return self.sequences.add(name, steps, **options)

    def task(
        self,
        name,
        *steps,
        room=None,
        start=True,
        loop=False,
        local=None,
        finish="",
        cancel="",
        handle=None,
        locked=False,
    ):
        """Define a room-local script. The returned C action starts it manually."""
        return self.tasks.add(name, steps, room, start, loop, local, finish, cancel, handle, locked)

    def listen(self, name, *steps, button=None, timer=None, room=None, consume=True, start=True, local=None):
        """Bind a task on room entry. Run the returned action to attach or replace it later."""
        return self.tasks.listeners.add(name, steps, button, timer, room, consume, start, local)

    def gbvm(self, name, script, *, variables=None, constants=None, room=None, start=True, finish="", cancel=""):
        """Run the supported GBVM event subset as a named V3 task."""
        return gbvm.register(
            self, name, script, variables, constants, room=room, start=start, finish=finish, cancel=cancel
        )

    def quest(self, name, objectives, **options):
        return self.progress.quest(name, objectives, **options)

    def achievement(self, name, when, **options):
        return self.quest(name, [when], **options)

    def state(self, **fields):
        pending = {}
        for key, value in fields.items():
            if key in self.fields:
                raise ValueError(f"Field {key} already declared")
            pending[ident(key)] = number(value, -32768, 32767, key)
        check_fields(pending, self.fields)
        self.fields.update(pending)
        return self

    def states(self, name, labels, *, initial=None):
        group = States(name, labels)
        start = group.value(initial) if initial is not None else next(iter(group.values.values()))
        self.state(**{name: start})
        self.state_sets[name] = group
        return group

    def controls(self, when="1", *, phase="events", consume=True, after="", **buttons):
        bind(self, when, phase, consume, after, buttons)
        return self

    def cursor(self, name, cols, rows, *, start=0, when="1", wrap=False, after="", sprite=None, at=(0, 0), step=8):
        """Create a zero-based cell field. Move once per D-pad press, optionally drawing a sprite."""
        return cursor(self, name, cols, rows, start, when, wrap, after, sprite, at, step)

    def grid(self, name, cols, rows, *, start=0, walls=(), gates=None, enter=None, after="", when="1", sprite=None, at=(0, 0), step=8):
        """Move one cell per press. Gates are entry conditions, enter maps cells to actions."""
        return grid(self, name, cols, rows, start=start, walls=walls, gates=gates, enter=enter,
                    after=after, when=when, sprite=sprite, at=at, step=step)

    def once(self, name, button, action, *, when="1"):
        """One charge per restart. Invalid presses preserve it. The field is one while available."""
        return once(self, name, button, action, when)

    def retry(self, button="start"):
        """Reset game fields and restart hooks for games without a player."""
        return retry(self, button)

    def use(self, plugin, **settings):
        self.requested.setdefault(plugin, {}).update(settings)
        return self

    def palette(self, name, colors, *, independent=False):
        return recolor.define(self.art, name, colors, independent)

    def shades(self, background="0123", sprites="0123", alternate="0123"):
        """Set the four monochrome shades for the background and each object palette."""
        if self.target == "gbc":
            raise ValueError("Use target='dmg' or 'compatible' for monochrome shades")
        self.art.monochrome = tuple(map(recolor.shades, (background, sprites, alternate)))
        return self

    def recolor(self, name, colors=None, *, sprite=False):
        """Return an action changing one hardware palette. Omit colors to restore its original shades."""
        return recolor.recolor(self, name, colors, sprite)

    def canvas(self, width=160, height=144, colors="default"):
        return Canvas(self, width, height, colors)

    def tiles(self, image, colors="default", material=""):
        return tiles(self, image, colors, material)

    def background(self, name, image, **options):
        return background(self, name, image, **options)

    def illustration(self, name, image, **options):
        return self.illustrations.add(name, image, **options)

    def tile(self, name, pixels, colors="default"):
        return self.art.tile(name, pixels, colors)

    def sfx(self, name, pattern=None, **options):
        return self.audio.effect(name, pattern, **options)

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

    def upload(self, table, first, count=1, *, offset=0, sprites=False, immediate=False, bank=0):
        """Return a C action for uploading a range of whole 2bpp tiles."""
        return upload(self, table, first, count, offset, sprites, immediate, bank)

    def replace_tile(self, table, x, y, index=0, *, size=8, columns=None, frames=1, cursor=None):
        """Swap the pattern shared by cells like (x,y). A cursor advances after each successful call."""
        return replace_tile(self, table, x, y, index, size, columns, frames, cursor)

    def upload_map(self, table, x, y, width, height, *, offset=0, window=False, attributes=False):
        """Return a C action that draws a rectangle of tile IDs or attributes immediately."""
        return upload_map(self, table, x, y, width, height, offset, window, attributes)

    def animated_tile(self, name, frames, colors="default", *, speed=8, when="1"):
        return self.cycles.add(name, frames, colors, speed=speed, when=when)

    def paint(self, name, x, y, *, phase="render", when="1"):
        if ident(name) not in self.art.tile_names:
            raise ValueError(f"Define tile {name} with g.tile before painting")
        return self.on(when, f"hr_cell({x}, {y}, TILE_{name}, PAL_{name})", phase=phase)

    def sprite(self, name, pixels, colors="default", *, behind=False, dmg=0):
        return self.art.sprite(name, pixels, colors, behind=behind, dmg=dmg)

    def draw(self, pose, x, y, flip=0, *, when="1"):
        self.art.draws.add(ident(pose))
        return self.on(when, f"hr_draw(POSE_{pose}, {x}, {y}, {flip});", phase="render")

    def hud(self, text, **options):
        self.ui.label(text, **options)
        return self

    def dialogue(self, name, text, **options):
        return self.ui.dialogue(name, text, **options)

    def menu(self, name, options, *, result=None, **settings):
        return self.ui.menu(name, options, result=result, **settings)

    def timer(self, name, frames, then, **options):
        return self.timers.add(name, frames, then, **options)

    def tween(self, name, start, end, frames, **options):
        return self.timers.tween(name, start, end, frames, **options)

    def scoring(self, *, window=30, maximum=5, limit=32767):
        return self.use("scoring", window=window, maximum=maximum, limit=limit)

    def ghost(self, sprite=None, **options):
        return self.replay.enable(sprite, **options)

    def rewind(self, **options):
        return self.history.enable(**options)

    def undo(self, *fields, steps=1, button="b"):
        """Return the action to run immediately before committing a move."""
        return self.moves.enable(fields, steps, button)

    def pause(self, button="start", *, step="none", music=True):
        if step == button:
            raise ValueError("Use different pause and frame advance buttons")
        return self.use("pause", button=button, step=step, music=music)

    def freeze(self, system, *, when, phases=None):
        self.flow.freeze(system, when, phases)
        return self

    def replace(self, phase, code, *, system=None):
        self.flow.replace(phase, code, system)
        return self

    def data(self, name, values, *, check_tiles=None, tile_height=8):
        """Pack bytes into ROM and return the C table name for hr_read and hr_copy."""
        return register_table(self, name, values, check_tiles, tile_height)

    def lookup(self, name, index, fields, rows):
        """Read one zero-based ROM row into signed fields. A missing row leaves them unchanged."""
        return register_lookup(self, name, index, fields, rows)

    def helper(self, code=None, *, file=None):
        """Add private C declarations before game events, inline or from assets/art."""
        add_helper(self, code, file)
        return self

    def native(self, code, *, phase="update"):
        if phase not in self.code:
            raise ValueError(f"Choose a phase from {', '.join(PHASES)}")
        self.code[phase].append(code)
        return self

    def on(self, when, action, *, phase="events", edge=None):
        self.native(self.flow.event(when, action, phase, edge), phase=phase)
        if edge is None:
            note_press(self, when, phase)
        return self

    def validate(self):
        requested = self.requested.copy()
        self.world.reserve_edits(requested)
        return Plan(requested, target=self.target, limits=limits_for(self))

    def describe(self, name):
        """Inspect one API topic or local plugin without changing this game."""
        from copy import deepcopy

        from .compiler.reference import describe

        return deepcopy(describe(self, name))

    def inspect(self):
        """Check the full composition without writing outputs or changing this game."""
        return convert(self, dry=True)

    def review(self, key="", *, start=None, region=None):
        """Find resource consumers or review a room from a tile or marker without writing a build."""
        from .resources.review import review

        return review(self, key, start=start, region=region)

    def revise(self, changes, *, revision=None, preview=False):
        """Check a batch on an independent copy. Return the revised Game or a dry impact report."""
        from .resources.edits import revise

        return revise(self, changes, revision=revision, preview=preview)

    def build(self, *, upgrade=(), own=()):
        return convert(self, upgrade, own=own)
