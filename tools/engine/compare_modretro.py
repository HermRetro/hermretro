#!/usr/bin/env python3
"""Compare a trusted ModRetro Chromatic 1.0.35 installation with this checkout's built engine.

    python tools/engine/compare_modretro.py PLUGIN [--toolchain FOLDER]

Each server gets a private home and workspace. Supplying an existing toolchain
(the directory containing .local/) also builds and plays both GB Studio and C
cartridges. No installers, hardware calls, browser sessions or model calls.
"""

from __future__ import annotations

import argparse
import json
import os
import shutil
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from engine_dev import EngineProcess, paths
from modretro_authoring import fields, preview, workshop
from modretro_modes import GAME_TYPES, gameplay
from modretro_play import blank_movement, play, recording, web
from backend.system import modretro
from tests.support import encode_png

PIN = paths.BACKEND_ROOT / "system/chromatic-1.0.35.json"


EXCLUSIONS = {
    "physical hardware": {"device", "device_capture", "setup", "play", "flash"},
    "can install dependencies": {"toolchain_prepare"},
    "requires matching Wrecklight sources": {"native_graphics_update"},
}
EXCLUDED = set().union(*EXCLUSIONS.values())
TOOLCHAIN = {
    "rom_build",
    "rom_inspect",
    "web_build",
    "web_preview",
    "web_preview_close",
    "emulator_run",
    "emulator_step",
    "emulator_status",
    "emulator_observe",
    "emulator_debug",
    "emulator_close",
    "emulator_inspect",
    "emulator_checkpoint",
    "emulator_recording",
    "emulator_review",
    "emulator_clip",
}


def require_coverage(reached, toolchain):
    available = {row["name"] for row in json.loads(PIN.read_text())}
    expected = available - EXCLUDED
    if not toolchain:
        expected -= TOOLCHAIN
    if reached != expected:
        raise ValueError(
            f"Unexpected tool coverage. Missing {sorted(expected - reached)}, extra {sorted(reached - expected)}"
        )


def check_catalog(tools, local):
    if local:
        missing = modretro.tools().keys() - {row["name"] for row in tools}
        if missing:
            raise ValueError(f"Missing ModRetro tools in the worker: {sorted(missing)}")
        return
    pin = json.loads(PIN.read_text())
    live = [fields(tool, "name", "description", "inputSchema") for tool in tools]
    if pin != live:
        changed = sorted({tool["name"] for tool in pin + live if tool not in pin or tool not in live})
        raise ValueError(f"Chromatic tool contract differs from {PIN.name}: {changed or 'order changed'}")


def call_server(engine, local, reached=None):
    def call(tool, *, expect_error=False, **args):
        if tool in EXCLUDED:
            raise ValueError(f"{tool} is excluded from this comparison")
        if local:
            args = modretro.worker_arguments(tool, args)
        result = engine.call_tool(tool, args, meta={"hermretro/modretro": True} if local else None)
        data = result.get("structuredContent")
        if not isinstance(data, dict) or bool(result.get("isError") or data.get("success") is False) != expect_error:
            raise ValueError(f"{tool}: unexpected result {str(data or result)[:500]}")
        if reached is not None and not expect_error:
            reached.add(tool)
        return data

    return call


def create(call, workspace, kind):
    root = workspace / kind
    args = dict(name="Test", author="Studio", destinationPath=str(root), select=True)
    if kind == "starter":
        call("project_create", template="starter", **args)
    else:
        call("project_create_blank", gameType=kind, **args)
    selected = call("session_status")
    if selected.get("projectRoot") != str(root):
        raise ValueError(f"{kind}: wrong project selected")
    project = call("project_inspect")
    scene = call("project_inventory")["scenes"][0]
    overrides = json.loads((root / "project/engine_field_values.gbsres").read_text())
    # The two templates use different artwork and fonts. Compare behavior,
    # including the actual start position, movement settings and player bounds.
    settings = project["settings"]
    (player_path,) = (root / "assets/sprites").glob("*.png.gbsres")
    player = json.loads(player_path.read_text())
    if settings["startSceneId"] != scene["id"] or settings["defaultPlayerSprites"][scene["type"]] != player["id"]:
        raise ValueError(f"{kind}: wrong initial scene or player")
    result = {
        **fields(project, "name", "author", "format", "version"),
        "scene": fields(scene, "type", "width", "height"),
        "collisions": json.loads((root / scene["resourcePath"]).read_text())["collisions"],
        "animation": fields(player["states"][0], "animationType", "flipLeft"),
        "settings": fields(settings, "startX", "startY", "colorMode", "defaultSceneTypeId"),
        "player": fields(
            player, "boundsX", "boundsY", "boundsWidth", "boundsHeight", "animSpeed", "width", "height", "numTiles"
        ),
        "errors": project["health"]["errorCount"],
        "engine": {field["id"]: field["value"] for field in overrides["engineFieldValues"]},
    }
    return result


def script_edit(call, scene_id):
    target = {"sceneId": scene_id}
    initial = call("script_inspect", target=target)
    inserted = call(
        "script_edit",
        target=target,
        action="insert",
        event={"command": "EVENT_IDLE", "args": {}},
        expectedRevision=initial["revision"],
    )
    # This ID is deterministic because the two projects have the same scene ID.
    event = inserted["event"]
    call("script_edit", target=target, action="delete", eventId=event["id"], expectedRevision=inserted["revision"])
    if call("script_inspect", target=target)["events"] != initial["events"]:
        raise ValueError("Removing the new event changed the rest of the script")
    return event


def author(call, game):
    # Both compilers and renderers work on the same inputs, including art.
    shutil.copytree(paths.ENGINE_ROOT / "examples/starter", game)
    call("project_select", projectPath=str(game / "project.gbsproj"))
    scene = call("project_inventory")["scenes"][0]
    start = scene["id"]
    call("engine_field_update", updates=[{"id": "topdown_grid", "value": 16}])
    source = encode_png(96, 16, lambda x, y: (7, 24, 33, 255) if x % 16 <= y else (224, 248, 207, 255))
    (game / "orb.png").write_bytes(source)
    imported = call(
        "asset_import",
        kind="sprite",
        sourcePath="orb.png",
        assetPath="assets/sprites/orb.png",
        sprite={"profile": "directional_animated"},
    )
    sprite = json.loads((game / "assets/sprites/orb.png.gbsres").read_text())
    trace = {"sprite": fields(sprite, "boundsX", "boundsY", "boundsWidth", "boundsHeight", "numTiles")}
    trace["grid setting"] = call("engine_field_inspect", fieldIds=["topdown_grid"])["fields"]
    for tool in ("sprite_preview", "sprite_contact_sheet"):
        call(tool, assetId=imported["id"], outputPath=f"{tool}.png")
        trace[tool] = preview(game / f"{tool}.png")
    goal = call("scene_create", name="Goal", backgroundId=scene["backgroundId"])["scene"]
    for filename, options in (("scene", {"sceneId": start}), ("sheet", {"sceneIds": [start, goal["id"]]})):
        call("graphics_preview_scene", **options, outputPath=f"{filename}.png")
        trace[filename] = preview(game / f"{filename}.png")

    actor = call("actor_create", sceneId=start, name="Orb", x=2, y=2, spriteSheetId=imported["id"], dialogue="Hello")
    actor_id = actor["actor"]["id"]
    move = {"type": "actor.update", "actorId": actor_id, "x": 4}
    revision = call("scene_inspect", sceneId=start)["revision"]
    call("scene_apply", sceneId=start, operations=[move], expectedRevision=revision)
    stale = call(
        "scene_apply", sceneId=start, operations=[{**move, "x": 5}], expectedRevision=revision, expect_error=True
    )
    trace["stale revision"] = stale["code"]
    trace["event"] = script_edit(call, start)
    read = call("actor_inspect", sceneId=start, actorId=actor_id)["actor"]
    trace["actor"] = fields(read, "name", "x", "y", "symbol")
    if read["x"] != 4 or read["spriteSheetId"] != imported["id"]:
        raise ValueError("The guarded move or sprite binding was lost")
    call(
        "collision_edit",
        sceneId=start,
        edits=[{"shape": "rectangle", "x": 3, "y": 3, "width": 2, "height": 1, "value": 15}],
    )
    saved = json.loads((game / actor["resourcePath"]).read_text())
    trace["script"] = [fields(event, "command", "args") for event in saved["script"]]
    trace["collisions"] = json.loads((game / scene["resourcePath"]).read_text())["collisions"]
    return trace


def scenarios(call, workspace, toolchain):
    health = call("toolchain_doctor", tasks=["projectBuild", "play"])
    trace = {"doctor": fields(health, "mode", "readinessBasis", "requestedTasks", "ready")}
    if toolchain:
        # A clean workspace with no selected GB Studio game must support a relative standalone source.
        shutil.copyfile(paths.ENGINE_ROOT / "examples/hello-color/main.c", workspace / "buttons.c")
        trace["default monochrome"] = play(call, sourcePath="buttons.c")
        trace["color only"] = play(call, sourcePath="buttons.c", colorMode="gbc-only")
    for kind in (*GAME_TYPES, "starter"):
        trace[kind] = create(call, workspace, kind)
        if toolchain and kind == "TOPDOWN":
            trace["blank movement"] = blank_movement(call)
        if toolchain and kind in GAME_TYPES:
            trace[f"{kind} gameplay"] = gameplay(call, workspace / kind, kind)
    trace.update(workshop(call, workspace / "workshop"))
    game = workspace / "game"
    trace.update(author(call, game))
    if toolchain:
        trace["GB Studio"] = play(call, outputPath="build/game.gbc", captureDebugArtifacts=True)
        trace.update(recording(call, game))
        trace.update(web(call))
        source = game / "buttons.c"
        shutil.copyfile(paths.ENGINE_ROOT / "examples/hello-color/main.c", source)
        trace["GBDK"] = play(call, sourcePath=str(source), colorMode="gbc", outputPath=str(game / "build/buttons.gbc"))
    return trace


def reopen(call, workspace):
    """A new server must recover the saved scene edits from disk, without the previous worker's index."""
    descriptor = workspace / "game/project.gbsproj"
    call("project_select", projectPath=str(descriptor))
    summary = call("project_inventory")
    (actor,) = summary["actors"]
    return {
        "scenes": [scene["name"] for scene in summary["scenes"]],
        "actor": fields(actor, "name", "x", "y"),
        "counts": summary["counts"],
    }


def exercise(plugin: Path, toolchain: Path | None, *, local: bool):
    with tempfile.TemporaryDirectory(prefix="parity-") as tmp:
        home = Path(tmp).resolve()
        workspace = home / "work"
        workspace.mkdir()
        node = shutil.which("node")
        if not node:
            raise ValueError("Node.js is required")
        env = {
            "PATH": str(Path(node).resolve().parent) + os.pathsep + os.defpath,
            "HOME": str(home),
            "TMPDIR": str(home),
            "GB_STUDIO_WORKSPACE_ROOT": str(workspace),
            "GB_STUDIO_TOOLCHAIN_ROOT": str(toolchain or home),
            "PYTHONDONTWRITEBYTECODE": "1",
        }
        reached = set()
        with EngineProcess(plugin, env=env, node=node) as engine:
            tools, _ = engine.list_tools()
            check_catalog(tools, local)
            trace = scenarios(call_server(engine, local, reached), workspace, toolchain)
        with EngineProcess(plugin, env=env, node=node) as engine:
            trace["reopened game"] = reopen(call_server(engine, local, reached), workspace)
        require_coverage(reached, toolchain)
        return trace, reached


def compare(reference, local):
    """Show only the fields that changed, grouped by observation."""
    changed = {}
    for name in sorted(reference.keys() | local.keys()):
        before, after = reference.get(name), local.get(name)
        if name in reference and name in local and before == after:
            continue
        if isinstance(before, dict) and isinstance(after, dict):
            changed[name] = compare(before, after)
        else:
            changed[name] = {"original": before, "hermretro": after}
    return changed


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("plugin", type=Path)
    parser.add_argument("--toolchain", type=Path)
    args = parser.parse_args()
    side = "ModRetro 1.0.35"
    try:
        metadata = json.loads((args.plugin / "package.json").read_text())
        if metadata.get("name") != "modretro-chromatic" or metadata.get("version") != "1.0.35":
            parser.error("Expected the trusted modretro-chromatic 1.0.35 package directory")
        toolchain = args.toolchain.resolve() if args.toolchain else None
        if toolchain and not (toolchain / ".local").is_dir():
            parser.error("--toolchain must contain .local/")
        original, published = exercise(args.plugin, toolchain, local=False)
        side = "hermretro"
        local, worker = exercise(paths.ENGINE_ROOT, toolchain, local=True)
    except (OSError, ValueError, RuntimeError, KeyError, IndexError) as error:
        print(f"Comparison stopped on {side}: {error}", file=sys.stderr)
        return 1
    differences = compare(original, local)
    total = len(original.keys() | local.keys())
    print(f"Matched {total - len(differences)} of {total} observations against ModRetro 1.0.35.")
    print(f"Successful tool calls on both servers covered {len(published & worker)} distinct tools.")
    for reason, tools in EXCLUSIONS.items():
        print(f"Excluded ({reason}): {', '.join(sorted(tools))}")
    if not toolchain:
        print(f"Skipped (supply --toolchain): {', '.join(sorted(TOOLCHAIN))}")
    if differences:
        print(json.dumps(differences, indent=2))
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
