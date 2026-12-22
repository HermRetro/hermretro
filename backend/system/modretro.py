"""ModRetro Chromatic 1.0.35 (MIT). Pin tools/list separately from the shared worker.

Keep the published contract verbatim. Adaptations belong here or in the Hermes
schema adapter. The broker applies worker defaults only after authorization.
"""

from functools import cache
import json
from pathlib import Path

# The studio owns project selection and ships no Wrecklight template.
OMITTED = {"project_discover", "native_graphics_update"}
EXTENSIONS = {"emulator_audio", "emulator_replay", "event_describe", "graphics_reduce", "music_compose"}
_FULL = {"asset_import", "rom_build", "emulator_step", "emulator_observe", "emulator_debug"}


@cache
def tools():
    rows = json.loads(Path(__file__).with_name("chromatic-1.0.35.json").read_text(encoding="utf-8"))
    return {row["name"]: row for row in rows if row["name"] not in OMITTED}


def withheld_options(contracts):
    """As ``tool.option``: what the worker's tools take and this contract does not have."""
    return {
        f"{name}.{option}"
        for name, tool in tools().items()
        if name in contracts
        for option in contracts[name]["inputSchema"]["properties"].keys() - tool["inputSchema"]["properties"].keys()
    }


def accepts(name, args):
    """Reject worker-only options even for hand-written or nested calls."""
    if name in EXTENSIONS:
        return False
    if name not in tools():
        return True  # Studio tools have their own contracts.
    schema = tools()[name]["inputSchema"]
    if args.keys() - schema["properties"].keys():
        return False
    if name == "project_create":
        return args.get("template") == "starter" and "templateSourcePath" not in args
    if name == "rom_build":
        return not args.keys() & {"sourcePath", "colorMode"}
    if name == "emulator_inspect" and isinstance(args.get("length"), int):
        return args["length"] <= 256
    if name == "asset_import":
        sprite = args.get("sprite") or {}
        return (
            args.get("kind") in ("background", "sprite")
            and isinstance(sprite, dict)
            and sprite.get("profile") != "metasprite"
            and not sprite.keys() & {"frameWidth", "frameHeight", "sceneType", "paletteIndex"}
        )
    if name == "settings_update":
        settings = args.get("settings", {})
        return isinstance(settings, dict) and "startMoveSpeed" not in settings
    if name == "toolchain_doctor":
        tasks = args.get("tasks", [])
        return isinstance(tasks, list) and "cBuild" not in tasks
    if name in ("script_edit", "script_inspect"):
        return _native_target(args)
    if name == "scene_apply":
        operations = args.get("operations", [])
        return isinstance(operations, list) and all(
            isinstance(op, dict) and "backgroundId" not in op and _native_target(op) for op in operations
        )
    if name in ("palette_create", "palette_update") and isinstance(args.get("colors"), list):
        return len(args["colors"]) == 4
    return True


def _native_target(args):
    target = args.get("target", {})
    return isinstance(target, dict) and "eventId" not in target


def worker_arguments(name, args):
    """The shared engine otherwise compacts results and opts into source debugging."""
    if name in _FULL:
        args = {**args, "detail": "full"}
    if name == "rom_build":
        return {"captureDebugArtifacts": False, **args}
    if name == "emulator_run":
        return {"debugMode": "rom", **args}
    if name == "emulator_step":
        return {"sampleCount": 4, **args}
    return args
