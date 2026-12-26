#!/usr/bin/env python3
"""Compare a trusted ModRetro Chromatic 1.0.35 installation with this checkout's built engine.

    python tools/engine/compare_modretro.py PLUGIN [--toolchain FOLDER]

Each server gets a private home and workspace. Supplying an existing toolchain
(the directory containing .local/) also builds and plays both GB Studio and C
cartridges. No installers, hardware calls, browser sessions or model calls.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
import shutil
import struct
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from engine_dev import EngineProcess, paths
from backend.system import modretro
from tests.support import encode_png

PIN = paths.BACKEND_ROOT / "system/chromatic-1.0.35.json"
GAME_TYPES = ("TOPDOWN", "PLATFORM", "ADVENTURE", "SHMUP", "POINTNCLICK")


def fields(row, *names):
    return {name: row[name] for name in names}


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


def call_server(engine, local):
    def call(tool, *, expect_error=False, **args):
        if local:
            args = modretro.worker_arguments(tool, args)
        result = engine.call_tool(tool, args, meta={"hermretro/modretro": True} if local else None)
        data = result.get("structuredContent")
        if not isinstance(data, dict) or bool(result.get("isError")) != expect_error or data.get("success") is False:
            raise ValueError(f"{tool}: unexpected result {str(data or result)[:500]}")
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
        "settings": fields(settings, "startX", "startY", "colorMode", "defaultSceneTypeId"),
        "player": fields(player, "boundsX", "boundsY", "boundsWidth", "boundsHeight", "animSpeed"),
        "errors": project["health"]["errorCount"],
        "engine": {field["id"]: field["value"] for field in overrides["engineFieldValues"]},
    }
    if kind == "starter":
        result["collisions"] = json.loads((root / scene["resourcePath"]).read_text())["collisions"]
        result["animation"] = player["states"][0]["animationType"]
    return result


def preview(path):
    png = path.read_bytes()
    if not png.startswith(b"\x89PNG\r\n\x1a\n") or len(png) < 24:
        raise ValueError(f"Invalid PNG from {path.name}")
    width, height = struct.unpack(">II", png[16:24])
    return {"width": width, "height": height, "sha256": hashlib.sha256(png).hexdigest()}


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


def play(call, **inputs):
    build = call("rom_build", **inputs)
    path = build["outputPath"]
    rom = call("rom_inspect", romPath=path)
    if not rom["valid"] or rom["sha256"] != build["rom"]["sha256"]:
        raise ValueError("The inspected cartridge differs from the successful build")
    # A build stamp can change bytes. Compare headers and genuine framebuffer
    # pixels after each hold instead of comparing ROM or encoded PNG bytes.
    trace = {"header": fields(rom, "colorMode", "sizeBytes", "mapper", "declaredRamSizeBytes")}
    run = call("emulator_run", romPath=path)
    if run["romSha256"] != rom["sha256"]:
        raise ValueError("The emulator started a different cartridge")
    trace["boot"] = fields(run, "frame", "cgb", "debugMode")
    for button in ("right", "left", "a", "neutral"):
        buttons = [] if button == "neutral" else [button]
        step = call("emulator_step", buttons=buttons, frames=24)
        if step["romSha256"] != rom["sha256"] or len(step["samples"]) != 4:
            raise ValueError(f"Missing samples from the intended ROM on {button}")
        if any(sample["sampledButtons"] != buttons for sample in step["samples"]):
            raise ValueError(f"Unexpected controller input on {button}")
        trace[button] = [fields(sample, "frame", "rgbaSha256") for sample in step["samples"]]
    call("emulator_close")
    return trace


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
        with EngineProcess(plugin, env=env, node=node) as engine:
            tools, _ = engine.list_tools()
            check_catalog(tools, local)
            call = call_server(engine, local)
            trace = {kind: create(call, workspace, kind) for kind in (*GAME_TYPES, "starter")}
            game = workspace / "game"
            trace.update(author(call, game))
            if toolchain:
                trace["GB Studio"] = play(call, outputPath="build/game.gbc")
                source = game / "buttons.c"
                shutil.copyfile(paths.ENGINE_ROOT / "examples/hello-color/main.c", source)
                trace["GBDK"] = play(
                    call, sourcePath=str(source), colorMode="gbc", outputPath=str(game / "build/buttons.gbc")
                )
            return trace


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
        original = exercise(args.plugin, toolchain, local=False)
        side = "hermretro"
        local = exercise(paths.ENGINE_ROOT, toolchain, local=True)
    except (OSError, ValueError, RuntimeError, KeyError, IndexError) as error:
        print(f"Comparison stopped on {side}: {error}", file=sys.stderr)
        return 1
    differences = compare(original, local)
    total = len(original.keys() | local.keys())
    print(f"Matched {total - len(differences)} of {total} observations against ModRetro 1.0.35.")
    if not toolchain:
        print("Builds and emulator skipped. Supply --toolchain to include them.")
    if differences:
        print(json.dumps(differences, indent=2))
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
