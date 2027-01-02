"""Studio engine choices: ``ENGINES`` holds what a chat of each may call. ``backend/hermes/authoring.py`` holds what
its agent reads. Code elsewhere asks for a property of the choice (``of(engine).format``), never which one it is.
A project's format describes its files, never its permissions."""

from __future__ import annotations

from collections.abc import Callable, Set
from dataclasses import dataclass, replace

from . import engine_api, modretro, official_engines

PROJECT_SELECTORS = frozenset({"project_select", "project_create", "project_create_blank"})

MODRETRO = "gbstudio"
ORIGINAL = "original_modretro"
ORIGINAL_C = "original_modretro_c"
# Persisted only when a ModRetro chat creates a C game. Never a settings choice.
MODRETRO_C = "modretro_c"
SCRATCH = "gbdk"
HERMRETRO = "hermretro"
HERMRETRO_V2 = "hermretro_v2"
HERMRETRO_V3 = "hermretro_v3"


@dataclass(frozen=True)
class ReportLimits:
    title: int = 48
    summary: int = 280
    change: int = 100
    tested: int = 80
    untested: int = 80
    results: int = 6
    notes: int = 160


DETAILED_REPORT = ReportLimits(title=80, summary=512, change=320, tested=320, untested=320, results=8, notes=320)


@dataclass(frozen=True)
class Engine:
    name: str
    format: str | None
    tools: frozenset[str]
    guide: str | None = None
    # How a New Game conversation creates its project, and the refusal of a project in the other format.
    new_project: str = ""
    other_format: tuple[str, str] = ("", "")
    # Which of a tool's options this engine's chats do not have, and whether the values of the rest fit it.
    lacks: Callable[[str, Set[str]], Set[str]] = lambda tool, options: set()
    accepts: Callable[[str, dict], bool] = lambda tool, args: True
    # As ``tool.option``: what its chats are not shown but a call may carry. The studio fills it in, or the worker says
    # why it does not apply.
    hidden: frozenset[str] = frozenset()
    worker_arguments: Callable[[str, dict], dict] = lambda tool, args: args
    # The studio runs these for a chat whose own agent cannot.
    studio_tools: frozenset[str] = frozenset()
    # Build It delivers in ordinary chat, without the playtest and build report tools.
    native_chat: bool = False
    standalone: bool = False
    release: engine_api.Manifest | None = None

    authoring_helpers: bool = False
    runtime_version: int | None = None
    route_steps: int = 8
    open_design: bool = False
    report: ReportLimits = ReportLimits()

    @property
    def studio_metadata(self) -> bool:
        return self.release is None or "studio-metadata" in self.release.capabilities

    @property
    def suggest_components(self) -> bool:
        """A component search stays available even when automatic matching is off."""
        return self.authoring_helpers and not self.open_design

    @property
    def game_checks(self) -> bool:
        """The runtime can convert game rules and record checked controller routes."""
        return self.runtime_version in (2, 3)

    @property
    def game_plugins(self) -> bool:
        """Supports portable game packages and the project-local generator."""
        return self.runtime_version == 3


def of(engine: str | None) -> Engine:
    if not isinstance(engine, str):
        return UNCHOSEN
    if engine in PROFILES:
        return PROFILES[engine]
    release = engine_api.catalog().portable.get(engine)
    if release:
        return Engine(
            release.display_name or release.id,
            release.project,
            frozenset({"engine_call"}),
            release=release,
            new_project="chromatic_engine_call",
        )
    return UNCHOSEN


def choices(default: str) -> list[dict]:
    """Old workspaces keep their profile until they opt into managed releases."""
    ids = official_engines.selected()
    catalog = official_engines.catalog()
    rows = (
        [{"name": of(default).name, "pin": None}]
        if ids is None
        else [{"name": catalog[key].title, "pin": catalog[key].release.pin()} for key in ids if key in catalog]
    )
    return rows + [{"name": m.display_name or m.id, "pin": m.pin()} for m in engine_api.catalog().portable.values()]


def preferred(default: str) -> str | None:
    if official_engines.selected() is None:
        return default
    options = choices(default)
    if not options:
        return None
    release = engine_api.resolve(options[0]["pin"])
    return imported(release.pin(), release.project).get("engine") if release else None


def for_creation(engine: str | None, kind: str) -> str | None:
    """Resolve the saved profile at creation only. Opening a game never infers permissions from its files."""
    if engine == ORIGINAL and kind == "gbdk":
        return ORIGINAL_C
    if engine == MODRETRO and kind == "gbdk":
        return MODRETRO_C
    return engine if of(engine).format == kind else None


def release_for(record: dict):
    if "engineRelease" in record:
        return engine_api.resolve(record["engineRelease"])
    return of(record.get("engine")).release


def imported(pin, kind):
    """A card may request a known release. It can never define one."""
    release = engine_api.resolve(pin)
    if release and release.adapter == engine_api.PORTABLE and release.project == kind:
        return {"engine": release.id, "engineRelease": release.pin()}
    if release:
        for key, profile in PROFILES.items():
            if profile.format == kind and profile.release and profile.release.id == release.id:
                return {"engine": key, "engineRelease": release.pin()}
    return {"engineRelease": pin}


def snapshot(engine: str, saved: dict | None = None) -> dict:
    choice = of(engine)
    if choice is UNCHOSEN:
        raise KeyError(engine)
    record = {"engine": engine, "kind": choice.format}
    if choice.release:
        record["engineRelease"] = (saved or {}).get("engineRelease", choice.release.pin())
    return record


def recorded(record: dict) -> str | None:
    """Legacy records have only a kind. A legacy C project never opts in to the library."""
    if "engine" not in record and "engineRelease" in record:
        return imported(record["engineRelease"], record.get("kind")).get("engine")
    if "mode" in record and "engine" not in record:
        return None
    kind = record.get("kind", "gbstudio")
    engine = record.get("engine", kind)
    if isinstance(engine, str) and of(engine) is not UNCHOSEN and of(engine).format == kind:
        if engine == HERMRETRO_V3 and engine_api.V3 is None:
            return None
        if "engineRelease" in record:
            manifest = release_for(record)
            expected = of(engine).release
            if (
                not manifest
                or not expected
                or manifest.id != expected.id
                or manifest.adapter != expected.adapter
                or expected.project != manifest.project
            ):
                return None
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
        "project_discover",
        "project_resource",
        "graphics_grid",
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
        "event_examples",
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
RECOVERY = "This game needs its saved engine release. Restore that exact release before continuing."
REFUSAL = "This operation is unavailable for the selected engine. Use this game's tools and project only."


def _variable_wait(condition) -> bool:
    return (
        isinstance(condition, dict)
        and "variable" in condition
        and not condition.keys() & {"scene", "player", "dialogue"}
    )


_HIDDEN_PATHS = frozenset({"rom_build.projectPath", "rom_build.outputPath"})
_C_HIDDEN = _HIDDEN_PATHS | {
    "graphics_analyze.colorMode",
    "graphics_reduce.sourcePng",
    "rom_build.captureDebugArtifacts",
    "rom_build.colorMode",
}


def _v3_arguments(tool: str, args: dict) -> dict:
    # The worker defaults to a scene inspection. V3 inspects the C source inventory.
    return {"summary": True} if tool == "project_inspect" and not args else args


def _v3_lacks(tool: str, options: Set[str]) -> Set[str]:
    return options & {"rom_build": {"sourcePath"}, "emulator_run": {"testStart"}}.get(tool, set())


def _c_lacks(tool: str, options: Set[str]) -> Set[str]:
    extra = {
        "rom_build": {"pocket"},
        "emulator_run": {"includeImages", "scale"},
        "emulator_inspect": {"rect"},
        "emulator_step": {"feedback"},
    }
    return _v3_lacks(tool, options) | (options & extra.get(tool, set()))


def _scratch_lacks(tool: str, options: Set[str]) -> Set[str]:
    extra = {"rom_build": {"quickCheck"}, "emulator_step": {"savedRoute", "trialPath", "find"}}
    return _c_lacks(tool, options) | (options & extra.get(tool, set()))


def _accepts_c(tool: str, args: dict) -> bool:
    """A C game has no GB Studio scenes, actors or dialogue to create, wait for or check."""
    if tool == "project_create":
        return args.get("template") == "c"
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
        new_project='chromatic_project_create_blank or chromatic_project_create with template "starter" or "c"',
        other_format=("ENGINE_MISMATCH", REFUSAL),
        lacks=modretro.lacks,
        accepts=modretro.accepts,
        hidden=frozenset({"graphics_grid.sourcePng"}),
        worker_arguments=modretro.worker_arguments,
        studio_tools=frozenset({"emulator_replay"}),
        native_chat=True,
        standalone=True,
    ),
    HERMRETRO: Engine(
        "HermRetro",
        "gbdk",
        COMMON | C_TOOLS | COMPONENTS | {"emulator_trials"},
        authoring_helpers=True,
        guide="c-game-development",
        new_project='chromatic_project_create, template "c"',
        other_format=(
            "MADE_IN_C",
            'HermRetro uses C with GBDK. Use chromatic_project_create, template "c". Nothing was changed.',
        ),
        lacks=_c_lacks,
        accepts=_accepts_c,
        hidden=_C_HIDDEN,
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
        lacks=_scratch_lacks,
        accepts=_accepts_c,
        hidden=_C_HIDDEN,
    ),
}
# The original worker owns GB Studio projects. The studio still manages setup and hardware.
ENGINES[ORIGINAL] = replace(
    ENGINES[MODRETRO],
    name="Original ModRetro",
    release=engine_api.ORIGINAL,
    standalone=True,
    tools=(ENGINES[MODRETRO].tools | {"engine_call"})
    - {
        "project_resource",
        "graphics_grid",
        "device",
        "setup",
        "flash",
        "play",
        "device_capture",
        "studio_device_cli",
        "toolchain_prepare",
        "event_examples",
    },
    new_project='chromatic_project_create_blank or chromatic_project_create with template "starter"',
    lacks=modretro.original_lacks,
    accepts=modretro.original_accepts,
    worker_arguments=UNCHOSEN.worker_arguments,
    hidden=frozenset(),
    studio_tools=frozenset(),
)
ENGINES[HERMRETRO_V2] = replace(
    ENGINES[HERMRETRO],
    name="HermRetro V2",
    guide="engine-v2",
    runtime_version=2,
    open_design=True,
    other_format=("MADE_IN_C", 'HermRetro V2 uses C with GBDK. Use chromatic_project_create, template "c".'),
)


ENGINES[HERMRETRO_V3] = replace(
    ENGINES[HERMRETRO_V2],
    name="HermRetro V3",
    release=engine_api.V3,
    guide="engine-v3",
    lacks=_v3_lacks,
    worker_arguments=_v3_arguments,
    runtime_version=3,
    route_steps=16,
    report=DETAILED_REPORT,
    other_format=("MADE_IN_C", 'HermRetro V3 uses C with GBDK. Use chromatic_project_create, template "c".'),
)


# A standalone game keeps Chromatic's tools and defaults. It has no GB Studio resources
# and never gains the tools, components or other permissions of either C workflow.
PROFILES = {
    **ENGINES,
    ORIGINAL_C: replace(
        ENGINES[ORIGINAL],
        format="gbdk",
        standalone=False,
        tools=(ENGINES[ORIGINAL].tools & COMMON) - {"project_create", "project_refresh"},
        new_project="chromatic_rom_build with sourcePath",
        lacks=modretro.original_c_lacks,
        accepts=modretro.original_c_accepts,
    ),
    MODRETRO_C: replace(
        ENGINES[MODRETRO],
        format="gbdk",
        standalone=False,
        tools=(COMMON - modretro.EXTENSIONS - {"project_refresh"}) | {"project_discover", "graphics_grid"},
        new_project='chromatic_project_create with template "c"',
        lacks=modretro.c_lacks,
        accepts=modretro.c_accepts,
        worker_arguments=modretro.c_arguments,
    ),
}


def permits(engine: str | None, tool: str, args: dict) -> bool:
    chosen = of(engine)
    if tool == "engine_call":
        if engine == ORIGINAL:
            return modretro.permits_extension(args)
        return bool(chosen.release and chosen.release.operation(args))
    if (
        tool == "emulator_inspect"
        and not chosen.game_plugins
        and (args.get("view") in ("symbols", "screen") or "rect" in args)
    ):
        return False
    if (
        tool == "project_create"
        and "foundation" in args
        and (not chosen.open_design or args["foundation"] not in ("runtime", "bare"))
    ):
        return False
    if tool == "rom_build" and any(
        name in args and (not chosen.game_plugins or type(args[name]) is not bool) for name in ("convert", "pocket")
    ):
        return False
    if tool == "emulator_run" and "verify" in args and (not chosen.game_checks or args.keys() != {"romPath", "verify"}):
        return False
    return tool in chosen.tools and not chosen.lacks(tool, args.keys()) and chosen.accepts(tool, args)


def withheld(engine: str | None, contracts: dict) -> list[str]:
    """What the worker's advice must not name to a chat's agent: the tools, and as ``tool.option`` the options, of
    ``contracts`` that it is not shown."""
    chosen = of(engine)
    lacked = {
        f"{tool}.{option}"
        for tool in contracts.keys() & chosen.tools
        for option in chosen.lacks(tool, contracts[tool]["inputSchema"]["properties"].keys())
    }
    return sorted((contracts.keys() - chosen.tools) | lacked | chosen.hidden)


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
    if engine in engine_api.catalog().portable:
        return name in {"chromatic_engine_call", "tool_call", "tool_search", "tool_describe", "clarify", "todo"}
    if name.startswith("chromatic_"):
        return name[10:] in of(engine).tools
    return name in HOST_TOOLS


def guide(engine: str | None, name: str) -> bool:
    if engine in engine_api.catalog().portable or not name.startswith("hermretro:"):
        return False
    skill = name.partition(":")[2]
    chosen = of(engine)
    if not chosen.studio_metadata and skill in ("deployment", "setup"):
        return False
    return skill in SHARED_SKILLS or skill == chosen.guide
