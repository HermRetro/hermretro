"""Resolve V3 file shortcuts before Hermes checks and locks the native tool arguments."""

from __future__ import annotations

import json
from pathlib import Path

from ..system import engines
from . import scope

TOOLS = ("read_file", "search_files")
_ENTRY_FILES = ("src/main.c", "assets/art/make.py")


def _symbol_file(access):
    """Use the conventional symbol shorthand only for one unambiguous ROM with debug output."""
    build = access.root / "build"
    roms = [name for name in ("game.gb", "game.gbc") if access.readable(str(build / name))]
    if len(roms) != 1:
        return None
    try:
        (build / "game.sym").lstat()
    except FileNotFoundError:
        symbols = build / (roms[0] + ".debug") / "game.sym"
        if access.readable(str(symbols)):
            return symbols
    return None


def request(name, args, access):
    """Never grant native access to a whole project. The effective path still needs authorization."""
    root = access.root
    if (
        name not in TOOLS
        or not isinstance(args, dict)
        or not root
        or access.workspace
        or not engines.of(access.engine).game_plugins
    ):
        return args
    path = args.get("path", str(root) if name == "search_files" else None)
    if not isinstance(path, str):
        return args
    if path.startswith("gbdk:"):
        header_name = path.removeprefix("gbdk:").removeprefix("gb/")
        if header := access.gbdk_header(header_name):
            return {**args, "path": str(header)}
        return args
    # Resolve ordinary relative source paths only. The host checks the absolute
    # target again at dispatch, including ownership, links and nested projects.
    relative = Path(path)
    if (
        not relative.is_absolute()
        and relative.parts
        and relative.parts[0] in ("src", "art", "scratch", "assets", "docs")
    ):
        target = str(root / relative)
        if ".." not in relative.parts and access.readable(target, search=name == "search_files"):
            return {**args, "path": target}
    if Path(path) == root:
        target = "src" if name == "search_files" else "gbdk.json"
        return {**args, "path": str(root / target)}
    if Path(path) == root / "build/game.sym":
        try:
            if symbols := _symbol_file(access):
                return {**args, "path": str(symbols)}
        except OSError:
            pass
    return args


def response(name, args, original, next_call, access):
    """Label the narrowed scope even when the host reports zero matches."""
    if original.get("path") == args.get("path"):
        return next_call(args)
    narrowed = request(name, original, access)
    if narrowed != args or not scope.permitted(access, name, args):
        return json.dumps({"error": engines.REFUSAL})
    raw = next_call(args)
    if not isinstance(raw, str):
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
    return json.dumps({**result, **data}, ensure_ascii=False, separators=(",", ":"))
