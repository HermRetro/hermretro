"""The active studio conversation's authority. Never cache a selection across calls."""

from __future__ import annotations

import json
from dataclasses import replace
from pathlib import Path

from .. import library
from ..build import plan_stages
from ..system import engines, paths
from . import host, image_access, tool_hints
from .guides import allowed as skill_allowed, reference_hint


def identity(session_id=None, conversation_id=None):
    session = str(session_id or "")
    parent = host.parent_session(session)
    if host.is_child(session):
        return [parent] if parent else []
    return [value for value in (str(conversation_id or ""), session) if value]


def current(session_id=None, conversation_id=None):
    ids = identity(session_id, conversation_id)
    access = library.engine_access(host.registry(), host.profile_identity(), ids)
    return replace(access, child=True) if host.is_child(session_id) else access


def wrapped(args):
    calls = args.get("calls") if isinstance(args, dict) else None
    if not isinstance(calls, list) or len(calls) != 1 or not isinstance(calls[0], dict):
        return None
    name, arguments = calls[0].get("name"), calls[0].get("arguments", {})
    if not isinstance(name, str) or not name or not isinstance(arguments, dict):
        return None
    return name, arguments


def permitted(access, name: str, args: dict, session_id="") -> bool:
    engine = access.engine
    if not access.visible(name) or access.refusal(name, args):
        return False
    if name == "skill_view":
        return skill_allowed(engine, args, access.components, access.mode)
    if name == "tool_describe":
        names = args.get("names")
        return isinstance(names, list) and all(isinstance(n, str) and access.visible(n) for n in names)
    if name == "tool_call":
        target = wrapped(args)
        return bool(target and target[0] != "tool_call" and permitted(access, *target, session_id))

    def local_image(value):
        return isinstance(value, str) and (
            (access.root and library.workspace.allowed(access.root, engine, value))
            or image_access.generated(session_id, Path(value))
        )

    if name == "image_generate":
        refs = args.get("reference_image_urls") or []
        return isinstance(refs, list) and all(local_image(v) for v in [args.get("image_url"), *refs] if v)
    if name == "vision_analyze":
        return bool(local_image(args.get("image_url")))
    if name in ("read_file", "write_file", "patch", "search_files"):
        if not engine or not (access.root or access.workspace):
            return False
        if name == "patch":
            return True  # the library guard checks every V4A patch target
        path = args.get("path")
        if not isinstance(path, str) or not path:
            return False
        if name == "write_file":
            return access.writable(path)
        return access.readable(path, search=name == "search_files")
    if not name.startswith("chromatic_"):
        return True
    tool = name.removeprefix("chromatic_")
    if not access.permits(tool, args):
        return False
    if tool == "graphics_grid":
        if not access.root or "sourcePng" in args:
            return False
        if args.get("action") == "template":
            return "sourcePath" not in args
        if not args.get("sourcePath"):
            return False
    if tool == "rom_build" and "pocket" in args and (access.child or not access.root):
        return False
    if tool == "rom_build" and "convert" in args:
        if access.child or not access.root or not access.visible(library.project_scripts.NAME):
            return False
        if args["convert"] and access.refusal(library.project_scripts.NAME):
            return False
    if access.workspace and tool == "rom_inspect":
        return access.attached_rom(args.get("romPath"))
    if access.workspace and tool == "rom_build" and "sourcePath" in args:
        return not access.child and library.workspace.draft_source(access.workspace, args) is not None
    if not library.workspace.project_paths(access.root, engine, tool, args):
        return False
    for key in ("sourcePath", "operationsPath", "romPath", "recordingPath"):
        if value := args.get(key):
            if not isinstance(value, str) or not access.root or value.startswith("~"):
                return False
            path = access.root / value
            if (
                tool in ("graphics_reduce", "graphics_grid")
                and key == "sourcePath"
                and image_access.generated(session_id, path)
            ):
                continue
            if not library.workspace.allowed(access.root, engine, str(path), directory=key == "recordingPath"):
                return False
    if tool == "game_info" and "cover" in args:
        cover = args["cover"]
        if not isinstance(cover, str) or not cover.strip():
            return False
        source = cover.removeprefix("file://")
        if not access.root or source.startswith("~") or not local_image(str(access.root / source)):
            return False
    if tool == "plan_review":
        for group in ("options", "title", "cover"):
            for option in args.get(group, []):
                source = option["image"].removeprefix("MEDIA:").strip()
                if not source or not access.root or not local_image(str(access.root / source)):
                    return False
    if args.get("project") is not None and (not access.root or Path(args["project"]) != access.root):
        return False
    if tool in ("project_create", "project_create_blank"):
        destination = args.get("destinationPath")
        if destination and Path(destination).resolve().parent != paths.games_dir().resolve():
            return False
    elif tool == "project_select":
        if not access.root or not args.get("projectPath"):
            return False
        target = (access.root / args["projectPath"]).resolve()
        if target != access.root and target.parent != access.root:
            return False
    return True


def _v3_read_hint(access, path):
    """Distinguish a missing relative file from a folder without listing or opening either."""
    root = access.root
    target = root / path
    if not target.is_relative_to(root) or ".." in path.parts:
        return None
    relative = target.relative_to(root)
    if str(relative) in ("README.md", "play-routes.json", "docs/game/TEST-PLAN.md"):
        if str(relative) in library.workspace.optional_files(access).get("absentOptionalFiles", []):
            return f"No readable {relative} here. Use write_file to create it if needed or chromatic_project_inspect for sources."
        return None
    if not relative.parts or relative.parts[0] not in ("src", "art", "scratch", "assets", "docs", "build"):
        return None
    if any(part.startswith(".") for part in relative.parts) or access.readable(str(target)):
        return None
    if library.workspace.allowed(root, access.engine, str(target), directory=True):
        if len(str(relative)) <= 96 and permitted(access, "search_files", {"path": str(target)}):
            query = {"path": str(relative), "target": "files", "pattern": "*", "limit": 20}
            return "This path is a folder. List files with search_files " + json.dumps(query, separators=(",", ":"))
        return 'This path is a folder. Choose a file with chromatic_project_inspect {"summary":true}.'
    if relative.parts[:2] in (("src", "baked"), ("assets", "art")) and access.readable(str(root / "src/main.c")):
        return "No readable file there. A plain C game may have no generated art. Start with read_file on src/main.c."
    return 'No readable file there. Check spelling and sources with chromatic_project_inspect {"summary":true}.'


def _retry(access, name, args):
    """Explain a rejected argument without inspecting external paths or naming hidden tools."""
    if name == "tool_call":
        name, args = wrapped(args)
    if access.unavailable:
        return engines.RECOVERY
    if access.starting_guided and not access.visible(name):
        return "New Guided game. Create the selected engine’s project with select:true first."
    if not access.visible(name):
        return engines.REFUSAL
    if reason := access.refusal(name, args):
        return reason
    if name == "chromatic_emulator_run" and "verify" in args and engines.of(access.engine).game_plugins:
        return "For normal play omit verify. To verify, send only romPath and verify set to a passing check name."
    if name == "chromatic_game_info" and "cover" in args and access.root and engines.of(access.engine).game_plugins:
        cover = args["cover"]
        if not isinstance(cover, str) or not cover.strip():
            return "Pass cover as a PNG path such as art/cover.png."
        if access.root / cover.removeprefix("file://") == access.root / "cover.png":
            return "The studio manages cover.png. Save a distinct PNG under art/ and pass its path, e.g. art/cover.png."
    if name == "chromatic_emulator_step" and access.guided_inputs and "inputs" in args:
        return 'Use inputs like "a:4 -:8 a:4" alone or with image options. Omit buttons, frames and sampleCount.'
    if name == "tool_describe":
        names = args.get("names")
        if isinstance(names, list):
            visible = [n for n in names if isinstance(n, str) and access.visible(n)]
            if visible:
                return "Some tools are unavailable. Retry tool_describe with only " + ", ".join(visible) + "."
        if (
            names == ["chromatic_emulator_debug"]
            and engines.of(access.engine).game_plugins
            and access.visible("chromatic_emulator_inspect")
        ):
            return 'Use chromatic_emulator_inspect {"view":"symbols"} for globals or {"view":"screen"} for pixels.'
        return "Use tool_search first, then pass only available names to tool_describe."
    if access.workspace and name == "chromatic_rom_inspect":
        return "Use the exact attached/ ROM path from this conversation. Attach a .gb or .gbc in a new Build It chat."
    if access.workspace and name in ("read_file", "write_file", "search_files", "chromatic_rom_build"):
        return (
            f"For standalone C use write_file at {access.workspace}/main.c, then call "
            'chromatic_rom_build with sourcePath "main.c" and omit outputPath.'
        )
    if name not in ("search_files", "read_file", "write_file"):
        return engines.REFUSAL
    root = access.root
    if not root or not access.engine:
        return "No game folder is bound. Check chromatic_session_status before using file tools."
    value = args.get("path")
    path = Path(value) if isinstance(value, str) else None
    if (
        name == "read_file"
        and path
        and engines.of(access.engine).game_plugins
        and (hint := _v3_read_hint(access, path))
    ):
        return hint
    if path is None or not path.is_relative_to(root) or ".." in path.parts:
        if path and name == "read_file" and (hint := reference_hint(path, access)):
            return hint
        if (
            path
            and name != "write_file"
            and engines.of(access.engine).game_plugins
            and (value.startswith("gbdk:") or "gbdk" in path.parts)
        ):
            return f"SDK folders are private. {tool_hints.HEADER_READS}"
        if name == "search_files" and engines.of(access.engine).game_plugins:
            return "Search inside the selected game. Omit path to search src/ or give a game-relative subfolder."
        retry = f"Use an absolute path inside {root} without '..'."
        source = access.studio_engine if name != "write_file" else None
        return f"{retry} GB Studio's own C is in {source}/src and {source}/include, to read only." if source else retry
    parts = path.relative_to(root).parts
    if any(part.startswith(".") for part in parts):
        return "Hidden paths are private. Use a visible game file or a temporary file under scratch/."
    if engines.of(access.engine).format == "gbstudio" and path.suffix.lower() in (".gbsproj", ".gbsres"):
        if not access.visible("chromatic_project_resource"):
            return "Use chromatic_project_inspect and the selected game's scene and script tools."
        return (
            "Use chromatic_project_inspect to find resources and chromatic_project_resource for a guarded native edit."
        )
    if path == root and name in ("search_files", "read_file") and engines.of(access.engine).authoring_helpers:
        return 'List sources with chromatic_project_inspect {"summary":true}. Use an absolute file or subfolder path.'
    if name == "search_files":
        if library.workspace.allowed(root, access.engine, value):
            return "This path is a file. Use read_file here or search_files on a readable subfolder."
        return "Search a game subfolder containing only readable files. For one file use read_file."
    if name == "write_file":
        if library.workspace.allowed(root, access.engine, value, write=True):
            return plan_stages.KEPT
        return "Write a regular source file or use scratch/ for temporary files. Avoid managed paths, links and nested games."
    if path == root or library.workspace.allowed(root, access.engine, value, directory=True):
        return "This path is a folder. Choose a file for read_file or use search_files on a readable subfolder."
    if engines.of(access.engine).game_plugins and path == root / "README.md":
        return 'No readable README.md here. Use chromatic_project_inspect {"summary":true} for sources and diagnostics.'
    return "Use an existing regular game file. Check spelling and avoid links and nested games."


def guard_engine(tool_name=None, args=None, session_id=None, conversation_id=None, **_kwargs):
    # The host also calls approval hooks without a conversation. The tool handler checks dispatch separately.
    if (
        not (session_id or conversation_id)
        and tool_name
        and tool_name.removeprefix("chromatic_") in engines.COMMON
        and not tool_name.startswith("chromatic_plan_")
    ):
        return None
    if (
        tool_name == "image_generate"
        and not (args or {}).get("image_url")
        and not (args or {}).get("reference_image_urls")
    ):
        return None
    if tool_name in ("web_search", "web_extract", "clarify", "todo"):
        return None
    return authorize(tool_name, args, session_id, conversation_id)


def authorize(tool_name, args, session_id, conversation_id):
    try:
        if tool_name == "tool_call" and not wrapped(args):
            return {"action": "block", "message": tool_hints.call_retry(args)}
        if tool_name in ("terminal", "execute_code", "process_manage"):
            return {"action": "block", "message": "Run a project helper with chromatic_project_script."}
        if not (session_id or conversation_id) and (tool_name or "").removeprefix("chromatic_") in engines.UNBOUND:
            return None
        access = current(session_id, conversation_id)
        if permitted(access, tool_name or "", args or {}, session_id):
            return None
        return {"action": "block", "message": _retry(access, tool_name or "", args or {})}
    except Exception:
        host.logger.warning("Cannot establish the studio engine", exc_info=True)
    return {"action": "block", "message": engines.REFUSAL}
