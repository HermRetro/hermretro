"""ModRetro Chromatic 1.0.35 (MIT). Pin tools/list separately from the shared worker.

Keep the published contract verbatim. Adaptations belong here or in the Hermes
schema adapter. The broker applies worker defaults only after authorization.
"""

from functools import cache
import json
from pathlib import Path

from . import engine_api, paths

# The optional Wrecklight title renderer requires a separately supplied matching game.
ORIGINAL_ONLY = "native_graphics_update"
EXTENSIONS = {"emulator_audio", "emulator_replay", "event_describe", "graphics_reduce", "music_compose"}
_UNOFFERED = {"project_create": {"templateSourcePath"}}
_FULL = {"asset_import", "rom_build", "emulator_step", "emulator_observe", "emulator_debug"}


@cache
def published():
    contract = json.loads(Path(__file__).with_name("chromatic-1.0.35.json").read_text(encoding="utf-8"))
    if engine_api.contract_digest(contract) != engine_api.ORIGINAL.contract:
        raise ValueError("The Chromatic tool contract has changed.")
    return contract


def matches_original(live):
    return [{key: tool.get(key) for key in ("name", "description", "inputSchema")} for tool in live] == published()


@cache
def tools():
    return {row["name"]: row for row in published() if row["name"] != ORIGINAL_ONLY}


def extension():
    return next(row for row in published() if row["name"] == ORIGINAL_ONLY)


def permits_extension(args):
    if not isinstance(args, dict) or args.keys() != {"operation", "inputs"} or args["operation"] != ORIGINAL_ONLY:
        return False
    inputs = args["inputs"]
    schema = extension()["inputSchema"]
    return (
        isinstance(inputs, dict)
        and set(schema["required"]) <= inputs.keys() <= schema["properties"].keys()
        and inputs["profile"] == "wrecklight-title-v1"
        and isinstance(inputs["contract"], dict)
    )


def original_lacks(name, options):
    if name == "project_create":
        return options - tools()[name]["inputSchema"]["properties"].keys()
    return lacks(name, options)


def original_accepts(name, args):
    if name == "project_create":
        if args.get("template") == "wrecklight":
            return args.get("templateSourcePath") == str(wrecklight())
        return args.get("template") == "starter" and "templateSourcePath" not in args
    if name == "rom_build" and "sourcePath" in args:
        return "projectPath" not in args and not args.get("captureDebugArtifacts")
    return accepts(name, args)


def wrecklight() -> Path:
    """Only the user's designated, optional local template. Upstream verifies its inventory."""
    return paths.deps_root() / "templates" / "wrecklight"


def lacks(name, options):
    """The worker-only options, and the published ones the studio does not offer."""
    if name not in tools():
        return set()  # Studio tools have their own contracts.
    return (options - tools()[name]["inputSchema"]["properties"].keys()) | (options & _UNOFFERED.get(name, set()))


def accepts(name, args):
    """Reject worker-only values even for hand-written or nested calls."""
    if name in EXTENSIONS:
        return False
    if name == "project_create":
        return args.get("template") in ("starter", "c")
    if name == "emulator_step":
        return all(not isinstance(args.get(key), int) or args[key] > 0 for key in ("frames", "sampleCount"))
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


def original_c_lacks(name, options):
    hidden = {"captureDebugArtifacts"} if name == "rom_build" else set()
    return original_lacks(name, options) | (options & hidden)


def original_c_accepts(name, args):
    if name == "emulator_run" and args.get("debugMode", "rom") != "rom":
        return False
    return c_accepts(name, args)


def c_lacks(name, options):
    blocked = {
        "rom_build": {"captureDebugArtifacts"},
        "emulator_run": {"debugMode"},
        "graphics_analyze": {"colorMode"},
        "graphics_grid": {"spritePalette"},
    }
    return lacks(name, options) | (options & blocked.get(name, set()))


def c_accepts(name, args):
    if name == "project_create":
        return args.get("template") == "c"
    if name == "rom_build":
        return "projectPath" not in args if "sourcePath" in args else "colorMode" not in args
    if name == "playtest":
        groups = [args, *args.get("bindings", [])]
        return all(isinstance(group, dict) and "scene" not in group.get("expect", {}) for group in groups)
    return accepts(name, args)


def c_arguments(name, args):
    if name == "rom_build":
        # GBDK project builds always keep their symbols and reject captureDebugArtifacts.
        return {**args, "detail": "full"}
    if name == "project_inspect":
        return {"summary": True}
    return worker_arguments(name, args)
