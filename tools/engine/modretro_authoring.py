"""Native edits on a disposable, shared-input project for compare_modretro.py."""

import hashlib
import shutil
import struct

from engine_dev import paths
from tests.support import encode_png


def fields(row, *names):
    return {name: row[name] for name in names}


def preview(path):
    png = path.read_bytes()
    if not png.startswith(b"\x89PNG\r\n\x1a\n") or len(png) < 24:
        raise ValueError(f"Invalid PNG from {path.name}")
    width, height = struct.unpack(">II", png[16:24])
    return {"width": width, "height": height, "sha256": hashlib.sha256(png).hexdigest()}


def rename(call, kind, target, name):
    """Display name changes must keep references to the original symbol, through either editing route."""
    updated = call(f"{kind}_update", **target, name=name)[kind]
    call(
        "scene_apply",
        sceneId=target["sceneId"],
        operations=[{"type": f"{kind}.update", f"{kind}Id": target[f"{kind}Id"], "name": f"First {name}"}],
    )
    read = call(f"{kind}_inspect", **target)[kind]
    return [fields(item, "name", "symbol") for item in (updated, read)]


def transitions(call, start, background):
    room = call("scene_create", name="Gate", backgroundId=background)["scene"]
    goal = room["id"]
    changed = call("scene_update", sceneId=goal, name="Finish", x=80, y=90)
    tx = call("trigger_create", sceneId=start, name="Exit", x=1, y=1)
    target = {"sceneId": start, "triggerId": tx["trigger"]["id"]}
    names = rename(call, "trigger", target, "Door")
    revision = call("script_inspect", target=target)["revision"]
    call("script_transition", target=target, destinationSceneId=goal, x=3, y=4, expectedRevision=revision)
    (event,) = call("script_inspect", target=target)["events"]
    if event["args"]["sceneId"] != goal:
        raise ValueError("The door does not lead to the intended scene")
    edges = call("world_dependencies", node={"type": "scene", "id": goal}, direction="incoming")
    if not any(edge["owner"]["resourceId"] == target["triggerId"] for edge in edges["references"]):
        raise ValueError("The world index missed the new door")
    refused = call("scene_delete", sceneId=goal, dryRun=True, expect_error=True)
    call("trigger_delete", **target)
    deleted = call("scene_delete", sceneId=goal)
    if any(row["id"] == goal for row in call("project_inventory")["scenes"]):
        raise ValueError("The deleted scene is still present")
    return {
        "scene update": fields(changed["scene"], "name", "symbol", "x", "y"),
        "trigger rename": names,
        "door": fields(event, "command", "args"),
        "door dependencies": edges["total"],
        "guarded delete": refused["code"],
        "scene delete": deleted["changedPaths"],
    }


def variables(call):
    before = call("variable_inspect")
    added = call("variable_set", name="Counter", expectedRevision=before["revision"])
    identifier = added["variable"]["id"]
    found = call("variable_inspect", variableId=identifier)
    call("variable_delete", variableId=identifier, expectedRevision=found["revision"])
    if call("variable_inspect")["variables"] != before["variables"]:
        raise ValueError("Removing a variable changed the rest of the variable table")
    return found["variables"]


def actor_dialogue(call, game, target):
    script = call("script_inspect", target=target)
    event = script["events"][0]
    address = {**target, "eventId": event["id"]}
    page = call("dialogue_update", **address, text="Good day", expectedRevision=script["revision"])
    if page["event"]["id"] != event["id"]:
        raise ValueError("Updating the dialogue replaced the event ID")
    measured = call("dialogue_analyze", **address)
    wrapped = call(
        "dialogue_analyze",
        text="A glass pearl opens the hidden door. Carry it across the water before the lights go out.",
        wrap="word",
        paginate=True,
    )
    rendered = call("dialogue_preview", **address, outputPath="dialogue.png")
    image = preview(game / "dialogue.png")
    if image["sha256"] != rendered["sha256"]:
        raise ValueError("The dialogue preview did not match the file")
    return {
        "speech": fields(page["event"], "command", "args"),
        "layout": fields(measured, "valid", "pageCount", "lineCount", "maximumMeasuredLinePx", "diagnosticCounts"),
        "word wrap": fields(wrapped, "layout", "suggestion", "pageCount", "lineCount", "valid"),
        "dialogue preview": image,
    }


def native_sprite(call, game, asset):
    """Import a PNG and its native JSON as one guarded pair, including a no-write rehearsal."""
    png = (game / asset["assetPath"]).read_bytes()
    metadata = (game / asset["metadataPath"]).read_bytes()
    (game / "atlas.json").write_bytes(metadata)
    (game / "atlas.png").write_bytes(png)
    request = {
        "sourcePath": "atlas.png",
        "assetPath": "assets/sprites/echo.png",
        "kind": "sprite",
        "sprite": {
            "profile": "native_metadata",
            "metadataPath": "atlas.json",
            "sourceSha256": hashlib.sha256(png).hexdigest(),
            "metadataSha256": hashlib.sha256(metadata).hexdigest(),
        },
        "expectedRevision": call("project_refresh", mode="strong")["revision"],
    }
    dry = call("asset_import", **request, dryRun=True)
    if (game / request["assetPath"]).exists():
        raise ValueError("Native metadata dry run published a sprite")
    imported = call("asset_import", **request)
    if imported["id"] == asset["id"] or dry["idMap"] != imported["idMap"] or not imported["idMap"]:
        raise ValueError("Native metadata import did not preserve its planned remapping")
    return fields(imported, "counts", "checksum", "changedPaths")


def palettes(call, start, background):
    shared = call("scene_create", name="Evening", backgroundId=background)["scene"]
    palette = call("palette_create", name="Peach", colors=["#071821", "#306850", "#86c06c", "#e0f8cf"])["palette"]
    identifier = palette["id"]
    call("palette_update", paletteId=identifier, name="Lemon")
    (read,) = call("palette_inspect", paletteId=identifier)["palettes"]
    applied = call("palette_assign", sceneId=start, target="background", slot=2, paletteId=identifier)
    painted = call("palette_paint", sceneId=start, backgroundId=background, edits=[{"x": 1, "y": 3, "slot": 2}])
    analyzed = call("graphics_analyze_scene", sceneId=start, includeStaticOam=True)
    other = call("graphics_analyze_scene", sceneId=shared["id"])
    if (
        applied["scene"]["paletteIds"][2] != identifier
        or painted["affectedSceneCount"] != 2
        or any(
            painted["tileSlotHistogram"] != row["palettes"]["background"]["tileSlotHistogram"]
            for row in (analyzed, other)
        )
    ):
        raise ValueError("The palette binding or painted tile could not be verified in both scenes")
    call("scene_delete", sceneId=shared["id"])
    return {
        "palette": fields(read, "name", "colors"),
        "tile colors": fields(painted, "affectedTileCount", "affectedSceneCount", "tileSlotHistogram"),
        "hardware budgets": analyzed["budgets"],
    }


def tilemap(call, game, start):
    source = "project/tilemaps/tiles.png"
    atlas = "project/tilemaps/tiles.atlas.json"
    recipe = "project/tilemaps/tiles.room.json"
    (game / source).parent.mkdir()
    (game / source).write_bytes(encode_png(16, 8, lambda x, y: (7, 24, 33, 255) if x < 8 else (224, 248, 207, 255)))
    rev = call("project_refresh", mode="strong")["revision"]
    registered = call(
        "tilemap_atlas_create",
        name="Cells",
        sourcePath=source,
        atlasPath=atlas,
        expectedRevision=rev,
        tiles=[{"id": "ground", "x": 0, "y": 0}, {"id": "rock", "x": 1, "y": 0}],
        primitives=[
            {
                "id": "wall",
                "role": "surface",
                "width": 1,
                "height": 1,
                "anchor": {"x": 0, "y": 0},
                "cells": [{"tileId": "rock", "collision": {"mask": 15, "value": 15}}],
            }
        ],
    )
    room = call(
        "tilemap_create",
        name="Field",
        recipePath=recipe,
        atlasPath=atlas,
        sceneId=start,
        backgroundPath="assets/backgrounds/field.png",
        base={"type": "fill", "tileId": "ground", "paletteSlot": 0},
        expectedRevision=registered["revision"],
    )
    area = {"x": 2, "y": 2, "width": 2, "height": 1}
    request = dict(
        recipePath=recipe,
        operations=[{"type": "fill", "primitiveId": "wall", **area}],
        expectedRevision=room["revision"],
    )
    dry = call("tilemap_edit", **request, dryRun=True)
    edited = call("tilemap_edit", **request)
    compiled = call("tilemap_compile", recipePath=recipe, expectedRevision=edited["revision"])
    inspected = call("tilemap_inspect", recipePath=recipe, **area)
    if (
        not dry["outputs"] == edited["outputs"] == compiled["outputs"] == inspected["outputs"]
        or compiled["changedPaths"]
    ):
        raise ValueError("A dry run, recompile or inspection changed the room's native output")
    collisions = call("collision_inspect", sceneId=start, **area)
    if collisions["cells"] != [15, 15]:
        raise ValueError("The two solid tiles did not preserve their collision masks")
    # A direct scene edit can change the native data. Even with a fresh
    # project revision a recompile must preserve the edit and report drift.
    call("collision_edit", sceneId=start, edits=[{"shape": "rectangle", **area, "value": 0}])
    fresh = call("project_refresh", mode="strong")
    refused = call("tilemap_compile", recipePath=recipe, expectedRevision=fresh["revision"], expect_error=True)
    if call("collision_inspect", sceneId=start, **area)["cells"] != [0, 0]:
        raise ValueError("Recompiling replaced newer collision data")
    return {
        "atlas": fields(registered, "tiles", "primitives", "uniquePatterns"),
        "tilemap": fields(room, "width", "height", "units", "initialComposition", "predecessorRetained"),
        "compiled room": fields(inspected, "cells", "uniquePatterns", "outputs"),
        "tile collisions": fields(collisions, "cells", "solidCount"),
        "collision drift": refused["code"],
    }


def workshop(call, game):
    """Exercise destructive edits on fresh copies, separately from the cartridge we play."""
    shutil.copytree(paths.ENGINE_ROOT / "examples/starter", game)
    descriptor = str(game / "project.gbsproj")
    found = call("project_discover", projectPath=descriptor)
    if found["projectPath"] != descriptor:
        raise ValueError("The descriptor was not discovered")
    call("project_select", projectPath=descriptor)
    scene = call("project_inventory")["scenes"][0]
    start, background = scene["id"], scene["backgroundId"]
    call("settings_update", settings={"startX": 8})
    settings = call("project_inspect")["settings"]
    trace = {"setup": fields(settings, "startX", "startY"), "variables": variables(call)}
    trace.update(transitions(call, start, background))
    image = encode_png(16, 16, lambda x, y: (7, 24, 33, 255) if x <= y else (224, 248, 207, 255))
    (game / "pearl.png").write_bytes(image)
    asset = call(
        "asset_import",
        kind="sprite",
        sourcePath="pearl.png",
        assetPath="assets/sprites/pearl.png",
        sprite={"profile": "static"},
    )
    aid = asset["id"]
    call("asset_update", assetId=aid, name="Pearl")
    read = call("asset_inspect", assetId=aid)
    trace["asset"] = fields(read, "name", "width", "height", "kind", "checksum")
    trace["native sprite"] = native_sprite(call, game, read)
    call("sprite_edit", assetId=aid, animSpeed=4)
    sprite = call("sprite_inspect", assetId=aid)
    trace["sprite edit"] = fields(sprite, "animSpeed", "numTiles", "bounds")
    stats = call("graphics_analyze", assetPath=read["assetPath"], kind="sprite")
    trace["sprite analysis"] = fields(stats, "tileBudget", "validationStatus", "colorCount", "uniqueTiles")
    actor = call("actor_create", sceneId=start, name="Bob", dialogue="Hello", spriteSheetId=aid, x=5, y=3)
    target = {"sceneId": start, "actorId": actor["actor"]["id"]}
    trace["actor rename"] = rename(call, "actor", target, "Guard")
    trace.update(actor_dialogue(call, game, target))
    trace.update(palettes(call, start, background))
    call("actor_delete", **target)
    removed = call("asset_delete", assetId=aid)
    if any((game / read[key]).exists() for key in ("assetPath", "metadataPath")):
        raise ValueError("An asset or its metadata remained after deletion")
    trace["asset removed"] = removed["deleted"]
    trace.update(tilemap(call, game, start))
    return trace
