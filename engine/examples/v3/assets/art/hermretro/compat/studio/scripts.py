"""Lower event lists to room tasks, preserving the offending resource and node on failure."""

from dataclasses import replace

from ...compiler.contract import number
from ...sequence.bookmarks import ScopedBookmark
from .. import gbvm
from . import (
    camera,
    dialogue,
    effects,
    engine_fields,
    flow,
    legacy,
    link,
    listeners,
    motion,
    music,
    palettes,
    paper,
    presentation,
    projectiles,
    tiles,
    timing,
)
from .actor_events import ACTOR_CONDITIONS, ACTOR_EVENTS, ActorEvents
from .catalog import items, string, symbol
from .reveal import DEFERRED
from .sound import SoundEvents
from .targets import Site, task_name
from .travel import arrival
from .values import buttons, literal, mask

ASSIGNMENTS = {
    "EVENT_SET_VALUE",
    "EVENT_SET_TRUE",
    "EVENT_SET_FALSE",
    "EVENT_INC_VALUE",
    "EVENT_DEC_VALUE",
    "EVENT_VARIABLE_MATH",
    "EVENT_VARIABLE_MATH_EVALUATE",
    "EVENT_RESET_VARIABLES",
    "EVENT_RNG_SEED",
}
CONDITIONS = ACTOR_CONDITIONS | {
    "EVENT_IF",
    "EVENT_IF_EXPRESSION",
    "EVENT_IF_TRUE",
    "EVENT_IF_FALSE",
    "EVENT_IF_VALUE",
    "EVENT_IF_VALUE_COMPARE",
    "EVENT_IF_CURRENT_SCENE_IS",
    "EVENT_IF_COLOR_SUPPORTED",
    "EVENT_IF_DEVICE_GBA",
    "EVENT_IF_DEVICE_SGB",
    "EVENT_IF_INPUT",
    "EVENT_IF_FLAGS_COMPARE",
}
FLAGS = {"EVENT_SET_FLAGS": "=", "EVENT_ADD_FLAGS": "|=", "EVENT_CLEAR_FLAGS": "&=~"}
ACTIONS = {
    "EVENT_SCENE_PUSH_STATE": "hr_remember_room()",
    "EVENT_SCENE_POP_STATE": "hr_pop()",
    "EVENT_SCENE_POP_ALL_STATE": "hr_pop_all()",
    "EVENT_SCENE_RESET_STATE": "hr_clear_returns()",
}
BRANCHES = flow.LOOPS | timing.BRANCHES | {"EVENT_GROUP", "EVENT_SET_INPUT_SCRIPT", "EVENT_SET_MUSIC_ROUTINE"}
SAVES = {"EVENT_SAVE_DATA", "EVENT_LOAD_DATA", "EVENT_IF_SAVED_DATA", "EVENT_PEEK_DATA", "EVENT_CLEAR_DATA"}


class Scripts:
    def __init__(self, catalog, game, variables, extensions, sprites):
        self.catalog = catalog
        self.diag = catalog.diag
        self.game = game
        self.variables = variables
        self.actors = ActorEvents(catalog, game, variables, sprites)
        self.fields = engine_fields.EngineFields(catalog, game, variables)
        self.tiles = tiles.Tiles(catalog, game, variables)
        self.effects = effects.Effects(self.actors)
        self.launchers = projectiles.Launchers(catalog, game, variables, sprites)
        self.camera = camera.CameraEvents(catalog, game, variables)
        self.presentation = presentation.Presentation(catalog, game, variables)
        self.dialogue = dialogue.Dialogue(catalog, game, variables)
        self.targets = {}
        self.sounds = SoundEvents(catalog, game.audio)
        self.packets = link.Packets(variables)
        self.music = music.Music(catalog, game)
        self.extensions = extensions
        self.players = {}
        self.save_sites = set()
        self.remaining = 4096

    def opening(self, uid, path, scene, children):
        # Studio runs actor initializers in scene order, then the scene's own
        # events in the same locked script. Keep each actor's self binding.
        targets = self.targets[uid]
        reveal = self.presentation.opening(scene)
        steps = []
        for kind, resource, row in children:
            if kind == "actor" and row.get("startScript"):
                site = Site(uid, resource + ".startScript", targets, row["id"], reveal=reveal)
                steps.extend(self.block(site, row["startScript"]))
        steps.extend(self.block(Site(uid, path, targets, "player", reveal=reveal), scene.get("script", [])))
        # Studio falls back to a modal reveal when there is no init script.
        if not steps and scene.get("autoFadeSpeed", 1) is None:
            reveal.speed = 2
        steps.extend(reveal.take(end=True))
        if steps:
            room = self.catalog.name("scene", uid)
            self.game.task(task_name(path), *steps, room=room, locked=True)

    def task(self, uid, where, rows, *, start=False, loop=False, owner="player", background=False, trigger=None):
        site = Site(uid, where, self.targets[uid], owner, trigger=trigger)
        steps = self.block(site, rows)
        if not steps:
            return ""
        name = task_name(where)
        room = self.catalog.name("scene", uid)
        return self.game.task(name, *steps, room=room, start=start, loop=loop, locked=not loop and not background)

    def block(self, site, rows):
        if not site.scope:
            site = replace(site, scope=site.path)
        if site.depth > 18:
            raise ValueError("Event nesting exceeds 18")
        result = []
        for i, node in enumerate(items(rows, "script events")):
            self.remaining -= 1
            if self.remaining < 0:
                raise ValueError("Use at most 4096 expanded events")
            position = site.child(f"[{i}]")
            try:
                args = node.get("args", {})
                if not isinstance(args, dict):
                    raise ValueError("Expected event arguments")
                cmd = string(node.get("command"), "event command")
                if args.get("__comment") or cmd == "EVENT_COMMENT":
                    continue
                self.diag.commands[cmd] += 1
                cmd, args = legacy.normalize(cmd, args)
                children = node.get("children", {})
                if not isinstance(children, dict):
                    raise ValueError("Expected branch lists")
                allowed = (
                    {"true", "false"}
                    if cmd in CONDITIONS or cmd in {"EVENT_IF_SAVED_DATA", "EVENT_PRINT"}
                    else {"true"}
                    if cmd in BRANCHES
                    else set()
                )
                if cmd == "EVENT_SAVE_DATA":
                    allowed = {"true", "load"}
                if cmd == "EVENT_SWITCH":
                    allowed = {"false", *flow.switch_keys(args)}
                if cmd == "EVENT_SET_TIMER_SCRIPT" or cmd in motion.ATTACH:
                    allowed = {"script"}
                args = self.catalog.revision.event(cmd, args)
                args, children = self.catalog.repairs.event(position, cmd, args, children, allowed)
                if cmd in DEFERRED:
                    position = replace(position, reveal=None)
                elif site.reveal:
                    site.reveal.observe(cmd)
                steps = self.lower(position, cmd, args, children, node.get("id"))
                if site.reveal and not site.depth:
                    result.extend(site.reveal.take())
                result.extend(steps)
            except ValueError as exc:
                self.diag.block(position.path, exc)
        return flow.group_writes(result)

    def lower(self, site, cmd, args, children, identifier):
        variables = self.variables

        def branch(key):
            return self.block(site.child("." + key), children.get(key, []))

        if cmd in legacy.LABELS:
            return legacy.label(site, cmd, args)
        if cmd == "EVENT_ACTOR_INVOKE":
            return legacy.invoke(self, site, args, identifier)
        if cmd == "EVENT_ACTOR_SET_ANIMATE":
            self.diag.note("Studio 4.3 ignores the legacy animate-while-stationary event. Use animation speed instead.")
            return []
        if cmd in SAVES:
            return self.save(site, cmd, args, identifier, branch)
        if cmd in flow.FLOW:
            return flow.lower(variables, site, cmd, args, branch)
        if cmd in ACTOR_EVENTS:
            return self.actors.action(site, cmd, args)
        if cmd in motion.COMMANDS:
            return motion.lower(self.game, self.catalog, site, cmd, args, branch)
        if cmd in engine_fields.COMMANDS:
            return self.fields.action(site, cmd, args)
        if cmd in palettes.COMMANDS:
            return self.catalog.palettes.action(site, cmd, args)
        if cmd in tiles.COMMANDS:
            return self.tiles.action(site, cmd, args)
        if cmd in projectiles.COMMANDS:
            return self.launchers.action(site, cmd, args)
        if cmd in effects.COMMANDS:
            return self.effects.action(site, cmd, args, self.players)
        if cmd in camera.COMMANDS:
            return self.camera.action(site, cmd, args, self.players)
        if cmd in presentation.COMMANDS:
            return self.presentation.action(site, cmd, args)
        if cmd == "EVENT_DATA_TABLE":
            return variables.table(args, site)
        if cmd in ASSIGNMENTS:
            return [("write", variables.assignment(cmd, args, site))]
        if cmd in FLAGS:
            field = variables.field(args.get("variable"), site)
            value = sum(1 << i for i in range(16) if args.get(f"flag{i + 1}"))
            return [("write", f"{field}{FLAGS[cmd]}{value}u")]
        if cmd in CONDITIONS:
            if cmd in ACTOR_CONDITIONS:
                test = self.actors.condition(site, cmd, args)
            elif cmd == "EVENT_IF_FLAGS_COMPARE":
                field = variables.field(args.get("variable"), site)
                flag = number(args.get("flag"), 0, 15, "flag")
                test = f"{field} & {1 << flag}u"
            else:
                test = variables.predicate(cmd, args, site)
            return [("if", test, branch("true"), [] if args.get("__disableElse") else branch("false"))]
        if cmd == "EVENT_GROUP":
            return branch("true")
        if cmd in ACTIONS:
            action = ("do", ACTIONS[cmd])
            if cmd in ("EVENT_SCENE_POP_STATE", "EVENT_SCENE_POP_ALL_STATE"):
                return self.presentation.departure(args, returning=True) + [action]
            return [action]
        if cmd == "EVENT_WAIT":
            if args.get("units") == "frames":
                duration = literal(args.get("frames", 1))
            else:
                duration = int(60 * literal(args.get("time", 0.5), fraction=True) + 0.5)
            return [("wait", number(duration, 1, 65535, "wait frames"))]
        if cmd == "EVENT_AWAIT_INPUT":
            keys = buttons(args.get("input"))
            if len(keys) == 1:
                return [("press", keys[0])]
            bits = mask(keys)
            return [("until", f"pressed & {bits}"), ("do", f"hr_consume({bits})")]
        if cmd in timing.COMMANDS:
            return timing.lower(self.game, self.catalog, variables, site, cmd, args, branch)
        if cmd in link.COMMANDS:
            return self.packets.action(site, cmd, args)
        if cmd in music.COMMANDS:
            return self.music.action(site, cmd, args, branch)
        if cmd == "EVENT_PRINT":
            return paper.lower(self.game, self.catalog, args, branch)
        if cmd in listeners.COMMANDS:
            return listeners.lower(self.game, self.catalog, site, cmd, args, branch)
        if cmd in dialogue.COMMANDS:
            return self.dialogue.action(site, cmd, args)
        if cmd == "EVENT_SOUND_PLAY_EFFECT":
            return self.sounds.play(args)
        if cmd == "EVENT_TEXT_SET_SOUND_EFFECT":
            return [("do", self.sounds.voice(self.game.ui, args))]
        if cmd == "EVENT_SWITCH_SCENE":
            travel = arrival(self.variables, self.players, site, args)
            return self.presentation.departure(args) + [("do", travel)]
        if cmd == "EVENT_CALL_CUSTOM_EVENT":
            return self.call_script(site, args, identifier)
        if cmd == "EVENT_GBVM_SCRIPT":
            return self.assembly(site, args)
        return self.extensions.lower(self.game, self.variables, site, cmd, args)

    def save(self, site, cmd, args, identifier, branch):
        slot = number(args.get("saveSlot", 0), 0, 2, "save slot")
        if not self.game.save.slots:
            self.game.save.enable(slots=3)
        self.diag.note(
            "V3 saves start with empty slots. Loading resumes the marked task and restores game fields, room and player. Other room tasks restart."
        )
        if "variables" in args:
            self.diag.note(
                "SAVE_DATA and LOAD_DATA ignore variables lists in GB Studio 4.3. Each slot includes all game fields."
            )
        if cmd == "EVENT_IF_SAVED_DATA":
            return [("if", f"hr_exists({slot})", branch("true"), [] if args.get("__disableElse") else branch("false"))]
        if cmd == "EVENT_LOAD_DATA":
            return [("do", f"if (hr_restore({slot})) return 0")]
        if cmd == "EVENT_CLEAR_DATA":
            return [("do", f"hr_erase({slot})")]
        if cmd == "EVENT_PEEK_DATA":
            src = self.variables.field(args.get("variableSource"), site)
            dst = self.variables.field(args.get("variableDest"), site)
            return [("do", f"if (!hr_peek({slot},SAVED_{src},&{dst})) {dst}=0")]
        event = string(identifier, "save event id")
        label = symbol("save", event, "save")
        if site.callers or site.trigger or site.owner != "player":
            identity = (site.callers, site.entity_id, event)
            if identity in self.save_sites:
                raise ValueError("Repeated save location. Give each call and save event a distinct ID.")
            self.save_sites.add(identity)
            label = ScopedBookmark(symbol("instance", repr(identity), "save"), label)
        return [("save", label, slot, branch("true"), branch("load"))]

    def call_script(self, site, args, identifier):
        uid = string(args.get("customEventId"), "script id")
        script = self.catalog.get("script", uid)
        if uid in site.stack:
            raise ValueError(f"Recursive custom script {uid}")
        params = script.get("variables", {})
        actors = site.actor_arguments(script.get("actors", {}), args)
        if not isinstance(params, dict) or len(params) > 16:
            raise ValueError("Use custom scripts with up to 16 variable parameters")
        prep = []
        bindings = {}
        for parameter in items(list(params.values()), "parameters"):
            key = string(parameter.get("id"), "parameter id")
            if key in bindings:
                raise ValueError(f"Duplicate parameter {key}")
            raw = args.get(f"$variable[{key}]$")
            if parameter.get("passByReference"):
                bindings[key] = self.variables.field(raw, site)
            else:
                source = self.variables.field(raw, site) if isinstance(raw, str) else self.variables.value(raw, site)
                name = symbol("argument", site.path + ":" + key, "arg")
                self.game.state(**{name: 0})
                prep.append(("do", f"{name}={source}"))
                bindings[key] = name
        child = site.enter(self.catalog.paths["script", uid], identifier)
        child = replace(child, bindings=bindings, actors=actors, stack=site.stack + (uid,))
        return prep + self.block(child, script.get("script", []))

    def assembly(self, site, args):
        if args.get("references"):
            raise ValueError("Bind GBVM asset references explicitly")
        name = symbol("gbvm", site.path, "vm")
        variables = {**self.variables.refs, **site.bindings}
        return gbvm.event(self.game, name, args.get("script"), variables, self.catalog.name("scene", site.scene))
