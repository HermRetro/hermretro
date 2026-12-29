"""Copy, apply typed edits and validate the entire result before returning it to the recipe."""

from collections import defaultdict
from copy import deepcopy
from dataclasses import replace

from ..actors.prefabs import RETUNABLE
from ..compiler.compose import prepare
from ..compiler.contract import number
from . import regions
from .catalog import catalog
from .image_edits import recolor, repack, replace_tile

ALLOWED = {
    "actor": RETUNABLE | {"hitboxes"},
    "room": {"cells", "markers"},
    "zone": {"at", "size"},
    "hotspot": {"at", "size", "priority"},
    "layer": {"cells"},
    "tile": {"pixels", "colors"},
    "sprite": {"pixels", "colors", "pieces"},
    "palette": {"colors"},
    "field": {"initial"},
    "dialogue": {"text", "speaker", "portrait", "frame", "speed"},
}


def edits(changes):
    if not isinstance(changes, dict) or not 1 <= len(changes) <= 256:
        raise ValueError("Give 1 to 256 resource IDs mapped to changes")
    grouped = defaultdict(dict)
    for key, values in changes.items():
        if not isinstance(key, str) or not isinstance(values, dict) or not values:
            raise ValueError("Each resource needs a name and nonempty changes")
        kind, _, name = key.partition(":")
        if kind not in ALLOWED or not name:
            raise ValueError(f"{key}: choose an editable ID from {sorted(ALLOWED)}")
        if extra := values.keys() - ALLOWED[kind]:
            raise ValueError(f"{key}: unknown edits {sorted(map(str, extra))}. Use {sorted(ALLOWED[kind])}")
        grouped[kind][name] = deepcopy(values)
    return grouped


def patch(rows, changes, transforms=None):
    if rows is None:
        raise ValueError("no separate background markers. Edit the room or its named marker layer")
    if not isinstance(changes, (list, tuple)) or not 1 <= len(changes) <= 4096:
        raise ValueError("give 1 to 4096 cell changes as (x,y,old,new)")
    seen = set()
    for edit in changes:
        if not isinstance(edit, (list, tuple)) or len(edit) != 4:
            raise ValueError("each cell change needs (x,y,old,new) in tiles")
        x, y, before, after = edit
        if not isinstance(before, str) or not isinstance(after, str) or not before or len(before) != len(after):
            raise ValueError("give equal nonempty runs of old and new symbols")
        number(y, 0, len(rows) - 1, "cell y")
        number(x, 0, len(rows[y]) - len(before), "cell x")
        for i in range(x, x + len(before)):
            if (i, y) in seen:
                raise ValueError(f"overlapping edits at tile ({i},{y})")
            seen.add((i, y))
            if transforms is not None and before[i - x] != after[i - x]:
                transforms.pop((i, y), None)
        actual = rows[y][x : x + len(before)]
        if actual != before:
            raise ValueError(f"stale edit at tile ({x},{y}): expected {before!r}, found {actual!r}")
        rows[y] = rows[y][:x] + after + rows[y][x + len(before) :]


def rewrite(ui, name, values):
    if "text" in values:
        text = values["text"]
        if not isinstance(text, str) and not (
            isinstance(text, list) and text and all(isinstance(t, str) for t in text)
        ):
            raise ValueError("use text or a nonempty list of pages")
    if "speed" in values:
        number(values["speed"], 0, 60, "text speed")
    if "speaker" in values and not isinstance(values["speaker"], str):
        raise ValueError("use a speaker name")
    if "portrait" in values and values["portrait"] is not None and not isinstance(values["portrait"], str):
        raise ValueError("use a sprite name for portrait")
    if "frame" in values and values["frame"] is not None and not isinstance(values["frame"], (str, bool)):
        raise ValueError("use a named frame or a boolean")
    ui.messages[name] = replace(ui.messages[name], **values)


def apply(game, kind, name, values):
    if kind == "actor":
        actor = game.actors.types[name]
        if "hitboxes" in values:
            boxes = values.pop("hitboxes")
            if not isinstance(boxes, (list, tuple)):
                raise ValueError("give a list of hitboxes")
            actor.hitboxes(*boxes)
        actor.configure(**values)
    elif kind in ("zone", "hotspot"):
        regions.edit(game, kind, name, values)
    elif kind == "field":
        if name not in game.fields:
            raise KeyError(name)
        value = values["initial"]
        if name in game.state_sets:
            value = game.state_sets[name].value(value)
        game.fields[name] = number(value, -32768, 32767, name)
    elif kind == "dialogue":
        rewrite(game.ui, name, values)
    elif kind == "tile":
        replace_tile(game, name, values)
    elif kind == "room":
        room = game.world.resolve(name)
        if "cells" in values:
            patch(room.rows, values["cells"], room.transforms)
        if "markers" in values:
            patch(room.overlay, values["markers"])
    elif kind == "layer":
        room, _, label = name.partition("/")
        layer = game.world.resolve(room).layers[label]
        patch(layer.grid.rows, values["cells"], layer.grid.transforms)
    else:
        raise ValueError(f"Unknown edit kind {kind}")


def revised(recipe, changes):
    grouped = edits(changes)
    game = deepcopy(recipe)
    for name in grouped["palette"]:
        if name not in game.art.palettes:
            raise ValueError(f"Unknown authored palette:{name}")
    for name in grouped["sprite"]:
        if name not in game.art.pose_info:
            raise ValueError(f"Unknown authored sprite:{name}")
    recolor(game, grouped.pop("palette"))
    sprites = grouped.pop("sprite")
    if sprites:
        repack(game.art, sprites)
    for kind, group in grouped.items():
        for name, values in group.items():
            try:
                apply(game, kind, name, values)
            except KeyError:
                raise ValueError(f"Unknown authored {kind}:{name}. Check the ID or edit its generator.") from None
            except (TypeError, ValueError) as exc:
                raise ValueError(f"{kind}:{name}: {exc}") from None
    return game


def revise(recipe, changes, *, revision, preview):
    from .impact import compare

    if type(preview) is not bool:
        raise ValueError("Use a boolean preview")
    if preview or revision is not None:
        before = prepare(recipe, capture=preview)
        index = catalog(before)
        if revision is not None and index["revision"] != revision:
            raise ValueError("Stale resource revision. Check g.review() before editing.")
    updated = revised(recipe, changes)
    after = prepare(updated, capture=preview)
    if preview:
        return compare(before, after, index, changes)
    return updated
