"""Generate short, searchable call sheets from the exported game's own Python API."""

from dataclasses import asdict
from inspect import signature

from ..actors.combat import DIRECTIONS, EFFECTS, ELEMENTS, Weapon
from ..actors.movement import ABILITIES, MOVEMENT, RANGES
from ..actors.placements import OPTIONS
from ..actors.prefabs import AI, CONTROLS, RETUNABLE, ROLES, Actor
from ..graphics.background import background
from ..graphics.canvas import Canvas
from ..graphics.codec import decode_tiles, encode_palette, encode_tiles, preview_tiles
from ..testing.assertions import Scenario
from ..timeline.states import States
from ..world.layout import Layout
from ..world.machinery import Machine
from ..world.room import Room
from ..world.terrain import PROPERTIES
from .contract import BUTTONS, PACKAGES, PHASES, SPEC
from .plan import limits_for

# These topics never name loadable packages. Examples run after g = Game() and include a ROM check.
GUIDES = {
    "api:studio": (
        "Preflight GB Studio .gbsproj zip scenes, scripts and plugins. Override events by ID and import.",
        "StudioProject StudioProject.report StudioProject.support StudioProject.ids StudioProject.events StudioProject.name StudioProject.game",
        'from hermretro import StudioProject\np=StudioProject("assets/source.zip")\nr=p.report(limit=3)\nassert r["ready"],r\ng=p.game()\ng.check("boot","-:8",overflow=0)',
    ),
    "api:controller": (
        "Movement events, tuning and bounce.",
        "g.motion.on g.motion.off g.motion.set g.motion.bounce g.motion.tune g.motion.read",
        'g.state(bursts=0)\ng.player(at=(24,40)).ability("dash")\ng.motion.on("dashStart","++bursts")\ng.check("dash","b:2 -:8",bursts=1)',
    ),
    "api:events": (
        "Typed events, field references and nested calls.",
        "g.event g.call",
        'g.state(gold=0)\ng.event("award",("add","$to","$n"),params={"to":"field","n":"i16"})\ng.controls(a=g.call("award",to="gold",n=3))\ng.check("pay","a:4",gold=3)',
    ),
    "api:game": (
        "Game states, controls, C, banked data, costs, bulk edits and builds.",
        "Game g.state g.states states.is_ states.set states.value g.controls g.cursor g.use g.on g.native g.helper g.data g.pause g.freeze g.replace g.describe g.validate g.inspect g.review g.revise g.build",
        'g.state(ink=2)\ng.controls(a=("ink","--ink"))\ng.check("use","a:8",ink=1)',
    ),
    "api:checks": (
        "Input replay, pixels, rooms, saves, actors and timing.",
        "g.check g.prove g.test scenario.expect scenario.until scenario.then scenario.prove scenario.nonblank scenario.reads scenario.same_as g.route g.plugin_checks g.goal g.idle g.measure g.response g.timing g.milestones g.reboot g.covers g.debug",
        'g.player(at=(8,8))\ng.test("walk","right:4",sync=True).expect(hero={"x":16}).then("-:1 left:4",hero={"x":8})',
    ),
    "api:art": (
        "Pixel art, text, Aseprite, sprite sheets, priority layers, backgrounds and tile stamps.",
        "g.palette g.recolor g.background g.canvas canvas.rect canvas.stamp canvas.pixel canvas.line canvas.text canvas.palette g.tiles g.tile g.paint g.sprite g.draw g.art.metasprite g.art.sheet g.art.aseprite atlas.clip g.art.swap g.art.palette_budget encode_tiles decode_tiles encode_palette preview_tiles",
        'g.sprite("dot","..11.. .1221. ..11..")\ng.draw("dot",72,64)\ng.check("lit","-:8",peak=1,screen=True)',
    ),
    "api:maps": (
        "Room layouts, mazes, dungeons, paths and terrain. Layer foreground tiles, collision and markers. Import Tiled or LDtk.",
        "g.world.layout layout.rect layout.stamp layout.scatter layout.road g.world.dungeon g.world.maze g.world.biome g.world.connected g.world.import_rooms g.world.load room.layer room.material room.path room.inputs room.reachable room.buffer",
        'r=g.world.layout(20,18).stamp(2,4,["@..k"])\ng.room("pier",r)\ng.player(at="@")\ng.pickup("key",at="k")\ng.check("get","right:16",key=1)',
    ),
    "api:device": (
        "Detect Color and Advance. DMG shades, SGB palettes, borders and pads.",
        "g.shades g.sgb.detect g.sgb.pad g.sgb.style g.sgb.area g.sgb.region g.sgb.recolor g.sgb.border",
        'g=Game(target="compatible",color=0)\ng.sgb.detect()\ng.on("HR_CGB","color=1")\ng.check("boot","-:8",color=1,hr_sgb=0)',
    ),
    "api:gbvm": (
        "Run supported GBVM instructions as tasks.",
        "g.gbvm",
        'g.state(score=0)\ng.gbvm("award","VM_SET_CONST VAR_REWARD, 7",variables={"VAR_REWARD":"score"})\ng.check("gift","-:5",score=7)',
    ),
}


CALLS = {
    "actors": "g.actor g.actor_ref g.prefab actor.configure g.spawn g.pool room.spawn actor.on actor.collisions actor.animation actor.layer actor.pose actor.origin actor.hitboxes actor.fit_hitbox",
    "tile_stream": "g.data g.upload g.upload_map g.replace_tile",
    "animation": "g.animated_tile g.terrain actor.animation actor.layer g.playback",
    "audio": "g.sfx g.audio.sample g.audio.load_effect g.audio.active g.audio.diagnostics g.audio.stop g.audio.ambience g.audio.footsteps g.audio.score g.audio.play g.audio.load g.audio.intensity g.audio.region g.audio.vary g.audio.on_beat g.audio.cue g.audio.reserve g.audio.tracker g.audio.halt g.audio.on_routine",
    "battle": "g.battle.hero g.battle.ability g.battle.foe",
    "bodies": "g.player g.crate g.platform g.resize actor.hitboxes actor.fit_hitbox g.terrain",
    "camera": "g.camera.follow g.camera.anchor g.camera.bounds g.camera.limit g.camera.window g.camera.reset_bounds",
    "cards": "g.cards.add g.cards.deck",
    "combat": "actor.attack actor.resist actor.drop actor.on_defeat g.combat.block g.combat.shield",
    "contact": "g.pickup g.door g.checkpoint g.trigger g.zone g.npc g.platform g.crate actor.hitboxes actor.fit_hitbox actor.recovery",
    "drift": "g.use g.sprite g.draw",
    "encounters": "g.enemy g.boss actor.react actor.path actor.attack actor.drop",
    "ghost": "g.ghost",
    "illustration": "g.illustration",
    "infrared": "g.use",
    "interface": "g.hud g.ui.hearts g.ui.meter g.dialogue g.menu g.ui.box g.ui.portrait g.ui.style g.ui.frame g.ui.draw g.ui.erase g.ui.font g.ui.glyph g.ui.charset g.ui.pacing g.ui.voice g.ui.localize g.ui.translate g.ui.locale g.ui.pause g.ui.settings",
    "inventory": "g.inventory.add g.inventory.recipe g.inventory.wallet g.inventory.menu g.pickup",
    "lighting": "g.lighting.tint g.lighting.cycle g.lighting.fade g.flash",
    "link": "g.use",
    "cable": "g.link.host g.link.join g.link.transfer g.link.close",
    "machine": "g.machine machine.part machine.weakpoint machine.variant machine.show",
    "market": "g.market.stall g.market.producer g.inventory.wallet",
    "materials": "g.simulate g.terrain",
    "motion": "g.player actor.movement actor.ability",
    "numbers": "g.lookup g.use",
    "palettes": "g.palette g.recolor g.shades",
    "particles": "g.burst g.trail",
    "pause": "g.pause g.freeze",
    "printer": "g.printer.image g.printer.capture",
    "projectiles": "g.shots.define g.shots.fire g.shots.load g.shots.target",
    "progression": "g.progress.levels g.progress.skill g.quest g.achievement",
    "push_history": "g.puzzle.undo g.player actor.ability g.crate",
    "puzzle": "g.puzzle.undo g.puzzle.plate g.puzzle.switch g.puzzle.connect g.puzzle.signal g.puzzle.gate",
    "race": "g.race.track g.race.course g.race.driver g.race.rival",
    "raster": "g.band",
    "overlay": "g.ui.overlay g.ui.fill",
    "pointer": "g.pointer g.hotspot",
    "shooter": "g.shooter actor.attack g.wave",
    "rewind": "g.rewind g.history.include",
    "undo": "g.undo",
    "tasks": "g.task g.sequence g.listen",
    "save": "g.save.enable g.save.menu g.save.migrate g.save.blob g.reboot",
    "scoring": "g.scoring",
    "timers": "g.timer g.tween",
    "transition": "g.transition",
    "sequence": "g.sequence g.sequences.add g.on",
    "tactics": "g.tactics.board g.tactics.path g.tactics.reach",
    "town": "g.town.clock g.town.relationship g.town.schedule g.npc",
    "travel": "g.travel.add g.travel.map g.travel.menu",
    "waves": "g.prefab actor.configure g.wave g.pool",
    "weather": "g.weather",
    "world": "g.room g.terrain g.world.reference g.world.clear room.positions room.spawn room.point room.buffer",
}

# Public shortcuts forward keyword options unchanged. Show the underlying
# function's exact defaults without duplicating them in a second signature.
FORWARD = {
    "g.room": "g.world.add",
    "g.terrain": "g.world.define",
    "g.simulate": "g.materials.add",
    "g.hud": "g.ui.label",
    "g.dialogue": "g.ui.dialogue",
    "g.menu": "g.ui.menu",
    "g.sfx": "g.audio.effect",
    "g.quest": "g.progress.quest",
    "g.burst": "g.effects.burst",
    "g.trail": "g.effects.trail",
    "g.flash": "g.lighting.flash",
    "g.band": "g.raster.add",
    "g.weather": "g.sky.add",
    "g.illustration": "g.illustrations.add",
    "g.rewind": "g.history.enable",
    "g.ghost": "g.replay.enable",
    "g.timer": "g.timers.add",
    "g.tween": "g.timers.tween",
    "g.spawn": "g.actors.spawn",
}


def call(game, name):
    from ..compat.studio import StudioProject
    from ..graphics.aseprite import Aseprite

    objects = dict(
        StudioProject=StudioProject,
        g=game,
        Game=type(game),
        actor=Actor,
        atlas=Aseprite,
        canvas=Canvas,
        room=Room,
        layout=Layout,
        machine=Machine,
        scenario=Scenario,
        states=States,
        background=background,
        encode_tiles=encode_tiles,
        decode_tiles=decode_tiles,
        encode_palette=encode_palette,
        preview_tiles=preview_tiles,
    )
    target = "background" if name == "g.background" else FORWARD.get(name, name)
    first, *path = target.split(".")
    obj = objects[first]
    for part in path:
        obj = getattr(obj, part)
    shape = signature(obj)
    params = list(shape.parameters.values())
    if params and params[0].name in ("self", "game"):
        params = params[1:]
    shape = shape.replace(parameters=[p.replace(annotation=p.empty) for p in params], return_annotation=shape.empty)
    # Keep commas inside defaults intact, including strings and nested structures.
    text = str(shape)
    if all(", " not in repr(p.default) for p in params):
        text = text.replace(", ", ",")
    return name + text


def options(game, name):
    if name == "api:game":
        return dict(phases=PHASES, limits=limits_for(game), target=list(SPEC["targets"]), sprite_height=[8, 16])
    if name == "interface":
        return dict(
            speed="Frames per nonblank tile. 0 instant. A/B reveal unless B cancels.",
            portrait="g.ui.portrait or sprite in the window palette.",
            box="g.ui.box position=top/bottom, close=a/b/any or tick delay. Menu layout=grid/list/columns/choice.",
            check="dialogue='shop', choice='Buy' (original), dialogue_page=0 (first), dialogue=0 (closed).",
        )
    if name == "api:controller":
        from ..actors.state_events import STATES

        from ..actors.tuning import DIALS

        return dict(tuning=sorted(DIALS), states=STATES, events="state + Start/End (jumpStart, jumpEnd) or dashReady")
    if name == "motion":
        return dict(
            controller=CONTROLS,
            defaults=MOVEMENT,
            ranges={k: [a, b] for k, a, b in RANGES},
            directions=[4, 8],
            ability=ABILITIES,
        )
    if name == "actors":
        return dict(options=sorted(OPTIONS | {"room"}), role=ROLES, behavior=AI)
    if name == "encounters":
        return dict(
            behavior=AI,
            keywords=["api:g.enemy", "api:g.boss"],
            lure='guard.react("investigate",alerted=True); g.controls(b="hr_noise(64,24,96)")',
        )
    if name == "timers":
        from ..timeline.timers import CURVES

        return dict(curve=CURVES, repeat=[False, True, "yoyo"])
    if name == "combat":
        return dict(
            weapon=asdict(Weapon()),
            style=["melee", "shot"],
            direction=DIRECTIONS,
            element=ELEMENTS,
            status=EFFECTS,
        )
    if name in ("world", "bodies"):
        return dict(material=PROPERTIES)
    return {}


def methods(name):
    return (GUIDES[name][1] if name in GUIDES else CALLS[name]).split()


def topic(game, name):
    info = {}
    if name in GUIDES:
        description, _, example = GUIDES[name]
        info.update(description=description, example=example)
    return {**info, "calls": [call(game, method) for method in methods(name)], **options(game, name)}


def call_options():
    """Explain forwarded keywords on a single lookup. Batches keep the short signatures."""
    from ..actors.tuning import DIALS

    placement = OPTIONS | {"room"}
    fixed_role = placement - {"role", "controller"}
    player = fixed_role - {"pinned", "always_awake", "behavior", "surface"}
    return {
        "g.motion.tune": sorted(DIALS),
        "g.actor": sorted(placement),
        "g.prefab": sorted(placement),
        "g.spawn": sorted(OPTIONS),
        "room.spawn": sorted(OPTIONS),
        "actor.configure": sorted(RETUNABLE),
        "g.player": sorted(player | MOVEMENT.keys()),
        "g.pointer": sorted(player - {"path"} | {"restart"}),
        "g.shooter": sorted(player - {"path", "direction", "damage"} | {"restart", "auto_retry"}),
        "g.enemy": sorted(fixed_role - {"behavior"}),
        "g.boss": sorted(fixed_role - {"behavior", "health"}),
        "g.platform": sorted(fixed_role - {"behavior"}),
        "g.trigger": sorted(fixed_role - {"persistent"}),
        "g.crate": sorted(fixed_role - {"surface"}),
        **{name: sorted(fixed_role) for name in ("g.door", "g.pickup", "g.npc", "g.checkpoint")},
        "actor.movement": sorted(MOVEMENT),
        "actor.attack": sorted(asdict(Weapon()).keys() - {"style"}),
        "g.controls": sorted(BUTTONS),
    }


def reference(game):
    from ..compat.studio.support import groups

    topics = {name: topic(game, name) for name in (*GUIDES, *CALLS)}
    # A method can belong to many guides. Keep one complete declaration in
    # the portable index. Readers expand bare names on demand for each topic.
    # Store each movement key once, alongside its minimum, maximum and
    # default. Leave g.describe()'s live options and the shared constants alone.
    motion = topics["motion"]
    defaults = motion["defaults"].copy()
    for key, bounds in motion["ranges"].items():
        bounds.append(defaults.pop(key))
    motion["defaults"] = defaults
    seen = set()
    keywords = call_options()
    choices = {
        ("options", tuple(keywords["g.actor"])): "call:g.actor",
        ("tuning", tuple(keywords["g.motion.tune"])): "call:g.motion.tune",
    }
    for name, info in topics.items():
        for i, signature_text in enumerate(info["calls"]):
            method = signature_text.partition("(")[0]
            if method in seen:
                info["calls"][i] = method
            seen.add(method)
        # Share identical option lists such as actor behaviors and tile
        # materials. Store a direct reference to the first copy only.
        for field, values in list(info.items()):
            if field == "calls" or not isinstance(values, (tuple, list)) or len(values) < 4:
                continue
            if not all(isinstance(value, str) for value in values):
                continue
            owner = choices.setdefault((field, tuple(values)), name)
            if owner != name:
                del info[field]
                info.setdefault("shared", {})[field] = owner
    return dict(manual=topics, callOptions=keywords, studioEvents=list(groups()))


def describe(game, name):
    from ..compat.studio.support import support
    from ..testing.plugin_routes import ROUTES
    from .package import load

    if name in GUIDES:
        return topic(game, name)
    # A shorthand like "events" is a guide only if it cannot shadow a local or requested plugin.
    if f"api:{name}" in GUIDES and name not in game.requested:
        folder = PACKAGES / name
        if not folder.exists() and not folder.is_symlink():
            return topic(game, f"api:{name}")
    if name.startswith("studio:"):
        return support(name[7:])
    if name.startswith("api:"):
        method = name[4:]
        if any(method in methods(key) for key in (*GUIDES, *CALLS)):
            result = {"calls": [call(game, method)]}
            if names := call_options().get(method):
                result["keywords"] = names
            return result
        raise ValueError(f"Unknown call or topic {name}. Choose from {', '.join(GUIDES)}.")
    package = load(name, game.requested.get(name, {}), game.target)
    info = {**package.meta, "prefix": package.prefix}
    if info.get("data"):
        info["data"] = {
            label: (package.folder / source).stat().st_size if isinstance(source, str) else len(source)
            for label, source in info["data"].items()
        }
    if (package.folder / ROUTES).is_file():
        info["replay"] = f"g.plugin_checks('{name}')"
    if name in CALLS:
        info["guide"] = topic(game, name)
    return info
