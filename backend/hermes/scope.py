"""The active studio conversation's authority. Never cache a selection across calls."""

from __future__ import annotations

from pathlib import Path

from .. import library
from ..system import engines, paths
from . import host, image_access


def identity(session_id=None, conversation_id=None):
    session = str(session_id or "")
    parent = host.parent_session(session)
    if host.is_child(session):
        return [parent] if parent else []
    return [value for value in (str(conversation_id or ""), session) if value]


def current(session_id=None, conversation_id=None):
    ids = identity(session_id, conversation_id)
    return library.engine_access(host.registry(), host.profile_identity(), ids)


def visible(engine, name, components):
    return engines.visible(engine, name) and (components or not name.startswith("chromatic_component_"))


def skill_allowed(engine, args, components=True):
    name = args.get("name")
    if not isinstance(name, str) or not engines.guide(engine, name):
        return False
    file = args.get("file_path") or "SKILL.md"
    if not isinstance(file, str) or Path(file).is_absolute() or ".." in Path(file).parts:
        return False
    skill = name.partition(":")[2]
    folder = (paths.PLUGIN_ROOT / "skills" / skill).resolve()
    target = (folder / file).resolve()
    if not target.is_relative_to(folder):
        return False
    if not components and skill == "c-game-development":
        relative = target.relative_to(folder).as_posix().casefold()
        if relative != "skill.md" and relative not in {
            f"references/{name}.md"
            for name in ("game-loop", "art", "banks-and-saves", "building", "cartridge", "playing-and-faults", "sound")
        }:
            return False
    page = (skill, target.name.casefold())
    if page in {("pixel-art", "c-graphics.md"), ("rom-debugging", "c-checks.md")}:
        return engine in (engines.SCRATCH, engines.HERMRETRO)
    return engine == engines.MODRETRO or page not in engines.STUDIO_REFERENCES


def _wrapped(args):
    calls = args.get("calls") if isinstance(args, dict) else None
    if not isinstance(calls, list) or len(calls) != 1 or not isinstance(calls[0], dict):
        return None
    name, arguments = calls[0].get("name"), calls[0].get("arguments", {})
    if not isinstance(name, str) or not name or not isinstance(arguments, dict):
        return None
    return name, arguments


def permitted(access, name: str, args: dict, session_id="") -> bool:
    engine = access.engine
    if host.is_child(session_id) and (
        name in ("write_file", "patch", "chromatic_project_script") or name.startswith("chromatic_component_")
    ):
        return False
    if not visible(engine, name, access.components):
        return False
    if name == "skill_view":
        return skill_allowed(engine, args, access.components)
    if name == "tool_describe":
        names = args.get("names")
        return isinstance(names, list) and all(
            isinstance(n, str) and visible(engine, n, access.components) for n in names
        )
    if name == "tool_call":
        wrapped = _wrapped(args)
        return bool(wrapped and wrapped[0] != "tool_call" and permitted(access, *wrapped, session_id))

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
        if not engine or not access.root:
            return False
        if name == "patch":
            return True  # the library guard checks every V4A patch target
        path = args.get("path")
        if name == "search_files":
            return library.workspace.searchable(access.root, engine, path)
        return library.workspace.allowed(access.root, engine, path, write=name == "write_file")
    if not name.startswith("chromatic_"):
        return True
    tool = name.removeprefix("chromatic_")
    if not engines.permits(engine, tool, args):
        return False
    for key in ("sourcePath", "operationsPath", "romPath", "recordingPath"):
        if value := args.get(key):
            if not access.root or value.startswith("~"):
                return False
            path = access.root / value
            if tool == "graphics_reduce" and key == "sourcePath" and image_access.generated(session_id, path):
                continue
            if not library.workspace.allowed(access.root, engine, str(path), directory=key == "recordingPath"):
                return False
    if tool == "game_info" and (cover := args.get("cover")):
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


def guard_engine(tool_name=None, args=None, session_id=None, conversation_id=None, **_kwargs):
    # The host also calls approval hooks without a conversation. The tool handler checks dispatch separately.
    if not (session_id or conversation_id) and tool_name and tool_name.removeprefix("chromatic_") in engines.COMMON:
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
        if tool_name == "tool_call" and not _wrapped(args):
            return {
                "action": "block",
                "message": 'Nothing ran. Use one call in an array: {"calls":[{"name":"TOOL","arguments":{}}]}. '
                'Pass calls and arguments directly, without JSON string encoding.',
            }
        if tool_name in ("terminal", "execute_code", "process_manage"):
            return {"action": "block", "message": "Run a project helper with chromatic_project_script."}
        if (tool_name or "").removeprefix("chromatic_") in engines.UNBOUND:
            return None
        access = current(session_id, conversation_id)
        if permitted(access, tool_name or "", args or {}, session_id):
            return None
    except Exception:
        host.logger.warning("Cannot establish the studio engine", exc_info=True)
    return {"action": "block", "message": engines.REFUSAL}
