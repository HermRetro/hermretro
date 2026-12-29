"""Typed links are exact. Native expressions give separate, advisory token matches only."""

import re
from collections import defaultdict

from ..compiler.contract import dependency
from ..compiler.helpers import tokens

PREFIX = {
    "ROOM_": "room",
    "TERRAIN_": "terrain",
    "TILE_": "tile",
    "PAL_": "tile",
    "KIND_": "actor",
    "ZONE_": "zone",
    "HOT_": "hotspot",
    "POSE_": "sprite",
    "MSG_": "dialogue",
    "TASK_": "task",
    "SEQ_": "sequence",
    "FRAME_": "frame",
    "LANG_": "locale",
    "SAVED_": "field",
}


class Graph:
    def __init__(self, game):
        self.game = game
        self.items = {}
        self.links = defaultdict(set)
        self.hints = defaultdict(set)

    def add(self, key, **values):
        row = self.items.setdefault(key, {})
        row.update({name: value for name, value in values.items() if value is not None})
        return key

    def link(self, origin, kind, name):
        if name is not None:
            self.links[origin].add(f"{kind}:{name}")

    def native(self, owner, *expressions):
        for expr in expressions:
            if not isinstance(expr, str):
                continue
            for token in tokens(expr):
                if token in self.game.events.bound:
                    self.links[owner].update(self.game.events.bound[token])
                if token in self.game.fields:
                    self.hints[owner].add("field:" + token)
                prefix, _, name = token.partition("_")
                if name and (kind := PREFIX.get(prefix + "_")):
                    self.hints[owner].add(f"{kind}:{name}")

    def finish(self):
        for owner, row in self.items.items():
            links = self.links[owner] & self.items.keys()
            hints = (self.hints[owner] - links) & self.items.keys()
            if links:
                row["uses"] = sorted(links)
            if hints:
                row["mentions"] = sorted(hints)
        return self.items


def steps(graph, owner, actions):
    for action in actions:
        match action:
            case ("walk", actor, *_):
                graph.link(owner, "actor", actor)
            case ("move" | "move_by", actor, x, y, *_):
                graph.link(owner, "actor", actor)
                graph.native(owner, *(v for v in (x, y) if isinstance(v, str)))
            case ("cancel_move", actor):
                graph.link(owner, "actor", actor)
            case ("focus", x, y, _):
                graph.native(owner, *(v for v in (x, y) if isinstance(v, str)))
            case ("say", text):
                graph.link(owner, "dialogue", text)
            case ("join", other):
                graph.link(owner, "task", other)
            case ("save", _, _, saved, loaded):
                steps(graph, owner, saved)
                steps(graph, owner, loaded)
            case ("if", condition, yes, no):
                graph.native(owner, condition)
                steps(graph, owner, yes)
                steps(graph, owner, no)
            case ("while", condition, body):
                graph.native(owner, condition)
                steps(graph, owner, body)
            case ("switch", value, branches, fallback):
                graph.native(owner, value)
                for body in branches.values():
                    steps(graph, owner, body)
                steps(graph, owner, fallback)
            case ("parallel", *children):
                steps(graph, owner, children)
            case ("do" | "until" | "require", code):
                graph.native(owner, code)


def scripts(graph, plan):
    g = graph.game
    for name, (_, actions) in g.events.rules.items():
        origin = graph.add("event:" + name, steps=len(actions))
        graph.links[origin].update(g.events.uses[name])
    for name, value in g.fields.items():
        graph.add("field:" + name, initial=value)
    for name, data in g.tables.items():
        graph.add("data:" + name.removeprefix("DATA_"), bytes=len(data))
    for name in g.ui.frames:
        graph.add("frame:" + name)
    for name, dictionary in g.ui.locales.items():
        graph.add("locale:" + name, labels=len(dictionary))
    for name, message in g.ui.messages.items():
        key = graph.add("dialogue:" + name, choices=len(message.choices), modal=message.modal)
        graph.link(key, "sprite", message.portrait)
        if isinstance(message.frame, str):
            graph.link(key, "frame", message.frame)
        for text in [
            message.speaker,
            *message.choices,
            *([message.text] if isinstance(message.text, str) else message.text),
        ]:
            if isinstance(text, str):
                for field in re.findall(r"\{([A-Za-z]\w*)\b", text):
                    graph.link(key, "field", field)
        graph.native(key, *message.choices.values(), message.on_close, *message.marks.values())
    for name, task in g.tasks.items.items():
        trigger = g.tasks.listeners.sources.get(name, {})
        key = graph.add("task:" + name, start=task.start, loop=task.loop, steps=len(task.steps), **trigger)
        graph.link(key, "room", task.room)
        steps(graph, key, task.steps)
        graph.native(key, task.finish, task.cancel)
        if name in g.vm_scripts:
            for field in g.vm_scripts[name].fields:
                graph.link(key, "field", field)
    for name, (actions, _, finish, cancel) in g.sequences.scenes.items():
        key = graph.add("sequence:" + name, steps=len(actions))
        steps(graph, key, actions)
        graph.native(key, finish, cancel)
    for name, package in plan.packages.items():
        key = graph.add("plugin:" + name, version=package.meta["version"])
        for dep in package.meta.get("requires", []):
            graph.link(key, "plugin", dependency(dep)[0])
    for phase, lines in g.code.items():
        if lines:
            graph.native(graph.add("phase:" + phase), *lines)
    if g.functions:
        graph.native(graph.add("phase:helpers"), *g.functions)


def checks(graph, routes):
    g = graph.game
    for name, route in routes.items():
        key = graph.add("check:" + name)
        for package in route.get("covers", []):
            graph.link(key, "plugin", package)
        original = g.checks.get(name)
        for _, expect in getattr(original, "steps", []):
            for label in expect:
                if label in g.fields:
                    graph.link(key, "field", label)
            for kind in ("tasks", "actors"):
                if isinstance(expect.get(kind), dict):
                    for item in expect[kind]:
                        graph.link(key, kind[:-1], getattr(item, "name", item))
            graph.link(key, "zone", expect.get("zone"))
            graph.link(key, "hotspot", expect.get("focus"))
            for kind in ("room", "dialogue"):
                value = expect.get(kind)
                graph.link(key, kind, getattr(value, "name", value))
            if "hero" in expect and g.actors.player:
                graph.link(key, "actor", g.actors.player.name)
