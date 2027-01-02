"""Resolve HermRetro Engine file shortcuts before Hermes checks and locks the native tool arguments."""

from __future__ import annotations

import json
from pathlib import Path

from .. import library
from ..system import engines
from . import scope

READS = ("read_file", "search_files")
EDITS = ("write_file", "patch")
TOOLS = READS + EDITS
_FOLDERS = frozenset({"src", "art", "scratch", "assets", "docs"})
_ROOT_FILES = frozenset({"gbdk.json", "play-routes.json", "README.md"})
_READABLE_FILES = _ROOT_FILES | {"game.json", "cover.png", "build/logs/game.gb.log", "build/logs/game.gbc.log"}
_ENTRY_FILES = ("src/main.c", "assets/art/make.py")


def game_rom(access):
    """Return the only readable standard build of this game. Never choose by modification time."""
    if not access.root or access.workspace:
        return None
    build = access.root / "build"
    roms = [build / name for name in ("game.gb", "game.gbc") if access.readable(str(build / name))]
    return roms[0] if len(roms) == 1 else None


def _symbol_file(access):
    """Use the conventional symbol shorthand only for one unambiguous ROM with debug output."""
    rom = game_rom(access)
    if not rom:
        return None
    build = rom.parent
    try:
        (build / "game.sym").lstat()
    except FileNotFoundError:
        symbols = build / (rom.name + ".debug") / "game.sym"
        if access.readable(str(symbols)):
            return symbols
    return None


def _relative_target(name, path, access):
    """Resolve known names only. The process working directory has no role here."""
    relative = Path(path)
    parts = relative.parts
    if not parts or relative.is_absolute() or ".." in parts or "\\" in path or any(ord(c) < 32 for c in path):
        return None
    names = _READABLE_FILES if name in READS else _ROOT_FILES
    # Search the build tree only when the same absolute query passes the full subtree check.
    build_search = name == "search_files" and parts[0] == "build"
    if not build_search and str(relative) not in names and parts[0] not in _FOLDERS:
        return None
    if name != "search_files" and (path.endswith("/") or len(parts) == 1 and parts[0] in _FOLDERS):
        return None
    target = str(access.root / relative)
    if name in READS:
        return target if access.readable(target, search=name == "search_files") else None
    return target if access.writable(target) else None


def request(name, args, access):
    """Never grant native access to a whole project. The effective path still needs authorization."""
    root = access.root
    if (
        name not in TOOLS
        or not isinstance(args, dict)
        or not root
        or access.workspace
        or (name in EDITS and access.child)
        or not engines.of(access.engine).game_plugins
    ):
        return args
    if name == "patch" and "patch" in args:
        return library.project_patch(args, access, lambda path: _relative_target(name, path, access))
    path = args.get("path", str(root) if name == "search_files" else None)
    if not isinstance(path, str) or not path or path != path.strip():
        return args
    reading = name in READS
    if reading and path.startswith("gbdk:"):
        header_name = path.removeprefix("gbdk:").removeprefix("gb/")
        if header := access.gbdk_header(header_name):
            return {**args, "path": str(header)}
        return args

    relative = Path(path)
    if reading and relative in (root, Path(".")):
        target = "src" if name == "search_files" else "gbdk.json"
        return {**args, "path": str(root / target)}
    if reading and relative in (Path("build/game.sym"), root / "build/game.sym"):
        try:
            if symbols := _symbol_file(access):
                return {**args, "path": str(symbols)}
        except OSError:
            pass

    target = _relative_target(name, path, access)
    return {**args, "path": target} if target else args


def response(name, args, original, next_call, access):
    """Recheck the binding and effective arguments after Hermes locks the call."""
    if request(name, original, access) != args or not scope.permitted(access, name, args):
        return json.dumps({"error": engines.REFUSAL})
    raw = next_call(args)
    if "path" not in args or not isinstance(raw, str):
        return raw
    try:
        data = json.loads(raw)
    except (ValueError, RecursionError):
        return raw
    if not isinstance(data, dict) or data.get("error") or data.get("success") is False:
        return raw
    result = {"resolvedPath": args["path"]}
    if name == "read_file" and Path(args["path"]) == access.root / "gbdk.json":
        result["entryFiles"] = [file for file in _ENTRY_FILES if access.readable(str(access.root / file))]
        result.update(library.workspace.optional_files(access))
    return json.dumps({**result, **data}, ensure_ascii=False, separators=(",", ":"))


def feedback(name, args, raw, access):
    """Keep the native result and any error. Offer only actions available in this game."""
    if not engines.of(access.engine).game_plugins or not access.root or access.child or access.workspace:
        return raw
    try:
        data = json.loads(raw)
        if not isinstance(data, dict):
            return raw
        if name == "patch" and data.get("success") is False:
            if (
                not scope.permitted(access, "patch", args)
                or not access.visible("read_file")
                or access.refusal("read_file")
            ):
                return raw
            hint = library.patch_context(args.get("patch"), data.get("error"), access)
            if hint:
                data.setdefault("patchContext", hint)
                return json.dumps(data, ensure_ascii=False, separators=(",", ":"))
        if name != "chromatic_project_script" or data.get("ok") is not True or data.get("error"):
            return raw
        changed = data.get("changed")
        if not isinstance(changed, list):
            return raw
        for path in changed:
            if not isinstance(path, str) or not path.lower().endswith(".png") or len(path) > 200:
                continue
            image = {"assetPath": path}
            if access.readable(str(access.root / path)) and scope.permitted(
                access, "chromatic_graphics_analyze", image
            ):
                data.setdefault("pngExample", {"chromatic_graphics_analyze": image})
                return json.dumps(data, ensure_ascii=False, separators=(",", ":"))
    except (ValueError, RecursionError, OSError):
        return raw
    return raw
