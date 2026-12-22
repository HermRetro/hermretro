"""Studio engine choices: ``ENGINES`` holds what a chat of each may call. ``backend/hermes/authoring.py`` holds what
its agent reads. Code elsewhere asks for a property of the choice (``of(engine).format``), never which one it is.
A project's format describes its files, never its permissions."""

from __future__ import annotations

from collections.abc import Callable
from dataclasses import dataclass

from . import modretro

MODRETRO = "gbstudio"
SCRATCH = "gbdk"
HERMRETRO = "hermretro"


@dataclass(frozen=True)
class Engine:
    name: str
    format: str | None
    tools: frozenset[str]
    guide: str | None = None
    # How a New Game conversation creates its project, and the refusal of a project in the other format.
    new_project: str = ""
    other_format: tuple[str, str] = ("", "")
    accepts: Callable[[str, dict], bool] = lambda tool, args: True
    worker_arguments: Callable[[str, dict], dict] = lambda tool, args: args
    # The studio runs these for a chat whose own agent cannot.
    studio_tools: frozenset[str] = frozenset()
    # As ``tool.option``: what the worker's tools take and this engine's do not.
    withheld_options: Callable[[dict], set] = lambda contracts: set()
    # Build It delivers in ordinary chat, without the playtest and build report tools.
    native_chat: bool = False


def of(engine: str | None) -> Engine:
    return ENGINES.get(engine, UNCHOSEN)


def snapshot(engine: str) -> dict:
    return {"engine": engine, "kind": ENGINES[engine].format}


def recorded(record: dict) -> str | None:
    """Legacy records have only a kind. A legacy C project never opts in to the library."""
    if "mode" in record and "engine" not in record:
        return None
    kind = record.get("kind", "gbstudio")
    engine = record.get("engine", kind)
    if isinstance(engine, str) and engine in ENGINES and ENGINES[engine].format == kind:
        return engine
    return None


# List capabilities explicitly. Adding a tool to the engine contract never grants it to a chat.
COMMON = frozenset(
    [
        "studio_device_cli",
        "present_game",
        "game_info",
        "playtest",
        "build_report",
        "plan_ask",
        "plan_progress",
        "plan_review",
        "game_publish",
        "game_contribute",
        "session_status",
        "project_create",
        "project_select",
        "project_inspect",
        "project_refresh",
        "graphics_analyze",
        "graphics_reduce",
        "device_capture",
        "rom_build",
        "rom_inspect",
        "toolchain_prepare",
        "toolchain_doctor",
        "emulator_run",
        "emulator_replay",
        "emulator_step",
        "emulator_observe",
        "emulator_inspect",
        "emulator_audio",
        "emulator_status",
        "emulator_close",
        "emulator_review",
        "emulator_checkpoint",
        "emulator_recording",
        "emulator_clip",
        "device",
        "setup",
        "flash",
        "play",
        "project_script",
    ]
)
STUDIO = frozenset(
    [
        "project_create_blank",
        "project_inventory",
        "scene_create",
        "scene_update",
        "actor_create",
        "dialogue_update",
        "settings_update",
        "web_build",
        "web_preview",
        "web_preview_close",
        "emulator_debug",
        "tilemap_atlas_create",
        "tilemap_create",
        "tilemap_inspect",
        "tilemap_edit",
        "tilemap_compile",
        "scene_inspect",
        "scene_delete",
        "scene_apply",
        "actor_inspect",
        "actor_update",
        "actor_delete",
        "trigger_inspect",
        "trigger_create",
        "trigger_update",
        "trigger_delete",
        "asset_import",
        "asset_inspect",
        "music_compose",
        "asset_update",
        "asset_delete",
        "sprite_inspect",
        "sprite_edit",
        "sprite_preview",
        "sprite_contact_sheet",
        "palette_inspect",
        "palette_create",
        "palette_update",
        "palette_assign",
        "palette_paint",
        "graphics_analyze_scene",
        "graphics_preview_scene",
        "script_inspect",
        "script_edit",
        "script_transition",
        "event_describe",
        "variable_inspect",
        "variable_set",
        "variable_delete",
        "engine_field_inspect",
        "engine_field_update",
        "collision_inspect",
        "collision_edit",
        "dialogue_analyze",
        "dialogue_preview",
        "world_dependencies",
    ]
)
C_TOOLS = frozenset({"graphics_to_c", "c_check", "emulator_input_test"})
COMPONENTS = frozenset(
    [
        "component_search",
        "component_inspect",
        "component_add",
        "component_list",
        "component_validate",
        "component_remove",
        "component_save",
    ]
)
UNBOUND = frozenset({"session_status", "toolchain_prepare", "toolchain_doctor", "studio_device_cli"})
REFUSAL = "This operation is unavailable for the selected engine. Use this game's tools and project only."


def _variable_wait(condition) -> bool:
    return (
        isinstance(condition, dict)
        and "variable" in condition
        and not condition.keys() & {"scene", "player", "dialogue"}
    )


def _accepts_c(tool: str, args: dict) -> bool:
    """A C game has no GB Studio scenes, actors or dialogue to create, wait for or check."""
    if tool == "project_create":
        return args.get("template") == "c"
    if tool == "rom_build" and "sourcePath" in args:
        return False
    if tool == "emulator_run":
        return "testStart" not in args
    if tool in ("emulator_replay", "playtest"):
        groups = [args, *args.get("bindings", [])]
        return all(isinstance(group, dict) and "scene" not in group.get("expect", {}) for group in groups)
    if tool == "emulator_step":
        debug, watch = args.get("debug", {}), args.get("watch", {})
        if (
            not isinstance(debug, dict)
            or not isinstance(watch, dict)
            or (debug.keys() | watch.keys()) - {"variableNames"}
        ):
            return False
        for step in args.get("route", []):
            if (
                not isinstance(step, dict)
                or not isinstance(step.get("expect", {}), dict)
                or "scene" in step.get("expect", {})
            ):
                return False
            if "until" in step and not _variable_wait(step["until"]):
                return False
        return all(_variable_wait(item) for item in args.get("until", []))
    return True


UNCHOSEN = Engine("", None, UNBOUND)
ENGINES = {
    MODRETRO: Engine(
        "ModRetro",
        "gbstudio",
        (COMMON | STUDIO) - modretro.EXTENSIONS,
        guide="game-development",
        new_project="chromatic_project_create or chromatic_project_create_blank",
        other_format=(
            "CUSTOM_GAMES_OFF",
            "ModRetro uses GB Studio. Create the project with "
            'chromatic_project_create_blank or chromatic_project_create, template "starter". '
            "Use a local engine plugin for custom C scenes. Nothing was changed.",
        ),
        accepts=modretro.accepts,
        worker_arguments=modretro.worker_arguments,
        studio_tools=frozenset({"emulator_replay"}),
        withheld_options=modretro.withheld_options,
        native_chat=True,
    ),
    HERMRETRO: Engine(
        "HermRetro",
        "gbdk",
        COMMON | C_TOOLS | COMPONENTS,
        guide="c-game-development",
        new_project='chromatic_project_create, template "c"',
        other_format=(
            "MADE_IN_C",
            'HermRetro uses C with GBDK. Use chromatic_project_create, template "c". Nothing was changed.',
        ),
        accepts=_accepts_c,
    ),
    SCRATCH: Engine(
        "From Scratch",
        "gbdk",
        COMMON | C_TOOLS,
        guide="from-scratch",
        new_project='chromatic_project_create, template "c"',
        other_format=(
            "MADE_IN_C",
            "From Scratch uses a C project with GBDK. Create the project with chromatic_project_create, "
            'template "c". Keep the game in C if a build fails. Nothing was changed.',
        ),
        accepts=_accepts_c,
    ),
}


def permits(engine: str | None, tool: str, args: dict) -> bool:
    chosen = of(engine)
    return tool in chosen.tools and chosen.accepts(tool, args)


def withheld(engine: str | None, contracts: dict) -> list[str]:
    """What the worker's advice must not name to a chat's agent: the tools, and as ``tool.option`` the options, of
    ``contracts`` that it does not have."""
    chosen = of(engine)
    return sorted((contracts.keys() - chosen.tools) | chosen.withheld_options(contracts))


SHARED_SKILLS = frozenset(
    {
        "deployment",
        "game-design",
        "game-delivery",
        "game-planning",
        "hermretro-game-uploading",
        "pixel-art",
        "rom-debugging",
        "setup",
    }
)
HOST_TOOLS = frozenset(
    {
        "skill_view",
        "skills_list",
        "tool_search",
        "tool_describe",
        "tool_call",
        "read_file",
        "write_file",
        "patch",
        "search_files",
        "todo",
        "clarify",
        "delegate_task",
        "image_generate",
        "vision_analyze",
        "web_search",
        "web_extract",
    }
)


def visible(engine: str | None, name: str) -> bool:
    if name.startswith("chromatic_"):
        return name[10:] in of(engine).tools
    return name in HOST_TOOLS


def guide(engine: str | None, name: str) -> bool:
    if not name.startswith("hermretro:"):
        return False
    skill = name.partition(":")[2]
    return skill in SHARED_SKILLS or skill == of(engine).guide
