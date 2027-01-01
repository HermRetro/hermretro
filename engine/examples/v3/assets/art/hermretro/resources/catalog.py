"""Bounded, declarative resource index. No native source, dialogue text or image data in discovery."""

import json
from hashlib import sha256

from ..actors.prefabs import ROLES
from ..actors.rectangles import rectangle
from .references import Graph, checks, scripts

MAX_ENTRIES = 4096
MAX_BYTES = 512 * 1024


def images(graph):
    g = graph.game
    art = g.art
    aliases = {}
    for name, colors in art.palettes.items():
        graph.add("palette:" + name)
        aliases.setdefault(colors, []).append(name)
    for name, (w, h, _, _) in art.pose_info.items():
        key = graph.add("sprite:" + name, size=[w, h], pieces=len(art.poses[name]))
        graph.link(key, "sprite", art.swaps.get(name))
        for bank in sorted({item.bank for item in art.layers[name]}):
            for label in aliases.get(art.obj[bank], ()):
                graph.link(key, "palette", label)
    for name, (_, attributes) in art.tile_names.items():
        key = graph.add("tile:" + name)
        for label in aliases.get(art.bg[attributes & 7], ()):
            graph.link(key, "palette", label)
    for mark, (_, _, flags) in g.world.terrain.items():
        if mark in g.world.sources:
            key = graph.add("terrain:" + g.world.reference(mark)[8:], material=flags)
            graph.link(key, "tile", g.world.sources[mark])
    for (mark, _), tile in g.world.variant_sources.items():
        graph.link("terrain:" + g.world.reference(mark)[8:], "tile", tile)


def actors(graph):
    data = graph.game.actors
    for name, actor in data.types.items():
        key = graph.add("actor:" + name, role=actor.values.get("role", "actor"))
        graph.link(key, "sprite", actor.values.get("sprite"))
        for clip in actor.clips.values():
            for pose in clip.frames:
                graph.link(key, "sprite", pose)
            graph.native(key, *clip.events.values())
        for variants in actor.variants.values():
            graph.native(key, *(condition for condition, _ in variants))
        for pose, *_, condition in (*actor.appearances, *actor.layers):
            graph.link(key, "sprite", pose)
            graph.native(key, condition)
        if name in data.interactions:
            detail = data.interactions[name]
            graph.add(key, button=detail.button, priority=detail.priority, edge=detail.edge)
            graph.native(key, detail.guard)
        if name in data.pickups:
            field, _, effect = data.pickups[name]
            graph.link(key, "field", field)
            graph.native(key, effect)
        graph.native(key, data.on_contact.get(name), actor.collision_action, *actor.defeat_actions)
    for name, dest, position, needs in data.doors:
        key = graph.add("actor:" + name, to=dest or "win", destination=list(position), requires=sorted(needs))
        if dest != "return":
            graph.link(key, "room", dest)
        for field in needs:
            graph.link(key, "field", field)


def map_art(graph, owner, rows, empty=None):
    world = graph.game.world
    marks = set()
    for row in rows:
        marks.update(row)
    for mark in marks & world.sources.keys():
        if mark != empty:
            graph.link(owner, "terrain", world.reference(mark)[8:])


def rooms(graph, profile):
    g = graph.game
    names, poses = list(g.actors.types), list(g.art.poses)
    for room, spawns in zip(g.world.rooms, g.actors.records, strict=True):
        cost = profile["rooms"][room.name]
        key = graph.add(
            "room:" + room.name,
            size=[cost["width"], cost["height"]],
            linePeak=cost["linePeak"],
            spritePeak=cost["spritePeak"],
            mapBytes=cost["mapBytes"],
        )
        map_art(graph, key, room.rows)
        if picture := g.world.scenery.get(room.name):
            graph.add(key, patterns=cost["patterns"], palettes=cost["palettes"], bank1=cost["bank1"])
            used = {cell.colors for cell in picture.cells if cell}
            for label, colors in g.art.palettes.items():
                if colors in used:
                    graph.link(key, "palette", label)
        for layer in room.layers.values():
            label = room.name + "/" + layer.name
            layer_key = graph.add("layer:" + label, role=layer.role)
            graph.link(key, "layer", label)
            if layer.role in ("terrain", "art"):
                map_art(graph, layer_key, layer.grid.rows, layer.empty)
        placed, exits = [], []
        for spawn in spawns:
            name = names[spawn.kind]
            graph.link(key, "actor", name)
            graph.link("actor:" + name, "sprite", poses[spawn.pose])
            placed.append([name, spawn.x, spawn.y, spawn.width, spawn.height])
            if ROLES[spawn.role] == "door":
                exits.append([name, graph.items["actor:" + name].get("to"), spawn.x, spawn.y])
        if placed:
            graph.add(key, placements=placed)
        if exits:
            graph.add(key, exits=exits)


def regions(graph):
    game = graph.game
    for kind, targets in (("zone", game.zones.items), ("hotspot", game.hotspots.items)):
        for name, target in targets.items():
            room = game.world.resolve(target.room)
            key = graph.add(f"{kind}:{name}")
            graph.link("room:" + room.name, kind, name)
            if kind == "hotspot":
                graph.add(key, priority=target.priority)
                graph.native(key, target.action, target.when)
                if target.actor is not None:
                    graph.link(key, "actor", target.actor)
            else:
                graph.add(key, role="camera" if target.camera else "player")
                if target.key != "0":
                    graph.add(key, button=target.key.removeprefix("J_").lower())
            graph.native(key, target.enter, target.leave)
            if target.at is not None:
                x, y, w, h = rectangle(name, room, target.at, target.size)
                graph.add(key, at=[x, y], size=[w, h])


def fingerprint(data):
    return sha256(json.dumps(data, sort_keys=True, separators=(",", ":")).encode()).hexdigest()[:16]


def catalog(prepared):
    graph = Graph(prepared.game)
    images(graph)
    actors(graph)
    rooms(graph, prepared.profile)
    regions(graph)
    scripts(graph, prepared.plan)
    checks(graph, prepared.checks)
    entries = graph.finish()
    for key, source in prepared.game.studio_ids.items():
        if key in entries:
            entries[key]["studioId"] = source
    files = {
        name: sha256(code.encode() if isinstance(code, str) else code).hexdigest()
        for name, code in prepared.files.items()
    }
    # The emitted files include native actions. A guard changes when behavior changes
    # even if the typed resource names and the use graph are identical.
    revision = fingerprint([entries, files, prepared.checks])
    return {"revision": revision, "items": entries}


def export_catalog(prepared):
    result = catalog(prepared)
    entries = result["items"]
    if len(entries) > MAX_ENTRIES or len(json.dumps(result, indent=2)) > MAX_BYTES:
        return {"revision": result["revision"], "omitted": len(entries)}
    return result
