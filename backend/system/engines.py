"""Studio engine choices. A project's format describes its files, never its permissions."""

from __future__ import annotations

from . import flags

MODRETRO = "gbstudio"
SCRATCH = "gbdk"
HERMRETRO = "hermretro"
FORMATS = {MODRETRO: "gbstudio", SCRATCH: "gbdk", HERMRETRO: "gbdk"}
NAMES = {MODRETRO: "ModRetro", HERMRETRO: "HermRetro", SCRATCH: "From Scratch"}
SETTING = "new_game_engine"


def selected(get_config, switched=None) -> str:
    """Read the old boolean only for a profile that has not made an explicit choice."""
    if "custom_games" in flags.from_environment():
        return SCRATCH
    choice = get_config(SETTING, "auto")
    if isinstance(choice, str) and choice in FORMATS:
        return choice
    if switched is None:
        switched = flags.enabled(get_config)
    return SCRATCH if "custom_games" in switched else MODRETRO


def snapshot(engine: str) -> dict:
    return {"engine": engine, "kind": FORMATS[engine]}


def recorded(record: dict) -> str | None:
    """Legacy records have only a kind. A legacy C project never opts in to the library."""
    kind = record.get("kind", "gbstudio")
    engine = record.get("engine", kind)
    if isinstance(engine, str) and engine in FORMATS and FORMATS[engine] == kind:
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
TOOLS = {MODRETRO: COMMON | STUDIO, HERMRETRO: COMMON | C_TOOLS | COMPONENTS, SCRATCH: COMMON | C_TOOLS}
UNBOUND = frozenset({"session_status", "toolchain_prepare", "toolchain_doctor", "studio_device_cli"})
REFUSAL = "This operation is unavailable for the selected engine. Use this game's tools and project only."


def permits(engine: str | None, tool: str, args: dict) -> bool:
    if tool not in TOOLS.get(engine, UNBOUND):
        return False
    if tool == "project_create":
        return (args.get("template") == "c") == (engine != MODRETRO)
    if tool == "rom_build" and "sourcePath" in args:
        return False
    if engine == MODRETRO and tool == "emulator_run" and "tryInput" in args:
        return False
    if engine != MODRETRO and tool == "emulator_step":
        debug, watch = args.get("debug", {}), args.get("watch", {})
        if (
            not isinstance(debug, dict)
            or not isinstance(watch, dict)
            or (debug.keys() | watch.keys()) - {"variableNames"}
        ):
            return False
        for step in args.get("route", []):
            if not isinstance(step, dict) or "scene" in step.get("expect", {}):
                return False
            if "until" in step and "variable" not in step["until"]:
                return False
        return all(isinstance(item, dict) and "variable" in item for item in args.get("until", []))
    return True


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
GUIDES = {MODRETRO: "game-development", HERMRETRO: "c-game-development", SCRATCH: "from-scratch"}
# These references describe editor-only operations within otherwise shared topics.
STUDIO_REFERENCES = frozenset(
    {
        ("pixel-art", "native-pixel-tools.md"),
        ("pixel-art", "authoring-and-interchange.md"),
        ("rom-debugging", "emulation-and-regression.md"),
        ("rom-debugging", "player.md"),
        ("pixel-art", "hardware-and-imports.md"),
        ("rom-debugging", "stepped-playtesting.md"),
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
        return name[10:] in TOOLS.get(engine, UNBOUND)
    return name in HOST_TOOLS


def guide(engine: str | None, name: str) -> bool:
    if not name.startswith("hermretro:"):
        return False
    skill = name.partition(":")[2]
    return skill in SHARED_SKILLS or skill == GUIDES.get(engine)
