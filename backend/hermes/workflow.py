"""Stable studio rules and the current game's instructions. Skills own the detailed procedures."""

import json
from pathlib import Path

from ..build import authoring as build_authoring
from ..build import modes, pipeline
from ..game import project
from ..library import Access, bindings
from ..system import engines
from . import authoring

NO_BATCH = "Never batch local tools in tool_call. "
SYSTEM_PROMPT_SECTION = (
    f"Use chromatic_* for Game Boy, one project per chat. {NO_BATCH}"
    "Follow the selected engine. Keep that kind even when blocked. Inspect or clarify if unknown. "
    "Omit destinationPath unless requested. Never edit build/, .hermretro/, LICENSE or game.json. Use chromatic_game_info. "
    "Run Python script files from scratch/ or art/ with chromatic_project_script. No terminal. Never change skills unless asked. "
    "Check the active selection after compaction. "
    "If Hermes explicitly reports chromatic_* unknown or missing before execution, tool_search its exact name. "
    "Retry once only on exact match. Report unresolved failures. Never replay after timeout, denial or uncertain execution. "
    "Answer questions without changing the game. "
    "Finish agreed work. Use hermretro:rom-debugging for gameplay checks.\n"
    "Follow hermretro:game-delivery for delivery.\n"
    "Never publish or operate hardware without a specific request and approval each time. "
    "Only the user presses Install on Chromatic."
)


def rules(engine, components=True):
    return authoring.of(engine, components).rules


CONVERSATION = (
    "Mode: Build It. Answer questions and discuss ideas without editing. Act on clear requests directly. "
    "Choose sensible defaults. Ask only when a missing decision materially changes the game. "
)
BUILD_START = CONVERSATION
BUILD_BOUND = CONVERSATION + "Continue the requested game from chat and existing work. "
EDIT_GAME = CONVERSATION + "Change only what was requested. Preserve existing cover art and scope unless asked. "


def preview(text, engine):
    choice = engines.of(engine)
    show = "chromatic_present_game with unfinished"
    if "web_preview" in choice.tools:
        show = "chromatic_web_preview"
        if choice.standalone:
            show += " for GB Studio or chromatic_present_game with unfinished for standalone C"
    return (
        f"{text}Show an early playable build via {show} after testing it. "
        "Update at meaningful safe points. Never interrupt play, saves or recordings. "
        "Continue iterating and verify the latest ROM before final delivery."
    )


_UNATTENDED = (
    "Nobody will answer during this run, so do not ask questions or wait for approval. "
    "Use hermretro:game-planning references/documents.md. Decide the design, "
    "approve your own brief and build the entire game. {check} "
    "Fix defects, replay planned checks and follow hermretro:game-delivery for the build report. Do not use hardware tools."
)

ON_ITS_OWN = _UNATTENDED.format(check="Test controls, visuals, mechanics and recovery.")


def unattended(engine):
    if engines.of(engine).open_design:
        return _UNATTENDED.format(
            check="Verify the requested behavior and exclusions on the ROM. Use observation, input or both."
        )
    return ON_ITS_OWN


def _after_engine_label(engine: str, text: str) -> str:
    """Keep the established prompts intact. The runtime guide needs its name only in standalone rules."""
    chosen = engines.of(engine)
    return text.removeprefix(chosen.name + ". ") if chosen.runtime_version else text


def restored(kind: str, bound: dict, profile: str) -> str:
    """Restore the same choices when the host compacts a turn mid-build."""
    space = bindings.standalone_workspace(bound) if kind == "pending" else None
    text = context(kind, bound, profile, resuming=True, workspace=space)
    access = Access(engines.recorded(bound), mode=modes.recorded(bound, profile))
    root = bound.get("projectRoot") if kind == "game" else None
    choice = engines.of(access.engine)
    if root and not access.native_chat and choice.studio_metadata and not choice.authoring_helpers:
        checks = pipeline.check_summary(Path(root))
        if checks:
            text += " Test plan on disk: " + json.dumps(checks, separators=(",", ":"))
    return text


def standalone(workspace: Path) -> str:
    """Before creation, this chat accepts a ROM for inspection or a single-file game for compilation."""
    return (
        "For a ROM attached in New Game, use chromatic_rom_inspect with the supplied attached/ path. "
        "Inspect it without creating a project or running it. "
        f"For a standalone C request, write {workspace}/main.c in this chat's workspace. "
        'Use chromatic_rom_build {"sourcePath":"main.c"} without creating a project first. '
        "The default is dmg. Use colorMode gbc or gbc-only for color. "
        "After the first build, use the selected game's chromatic_rom_build {}."
    )


def portable_context(release, *, creating):
    role = "create" if creating else "inspect"
    start = next(op.name for op in release.operations if op.role == role)
    builds = ", ".join(op.name for op in release.operations if op.role == "build")
    return (
        f"[hermretro] {authoring.portable_rules(release)} Start with {start}. "
        f"After changes, build with {builds} and check the returned artifacts. "
        + (BUILD_START if creating else BUILD_BOUND)
    )


def context(
    kind: str, bound: dict, profile: str, first: bool = False, *, resuming: bool = False, workspace: Path | None = None
) -> str:
    """Restore the pinned engine, game and current build instructions on each turn."""
    if "engineRelease" in bound and not engines.recorded(bound):
        return "[hermretro] " + engines.RECOVERY
    mode = modes.recorded(bound, profile)
    if not mode:
        return "[hermretro] " + modes.INVALID
    release = engines.release_for(bound)
    if release and release.operations:
        return portable_context(release, creating=kind == "pending")
    legacy = "Earlier review cards are inactive. Continue in direct chat. " if "archivedReview" in bound else ""
    if kind == "pending":
        engine = engines.recorded(bound)
        if not engine:
            return "[hermretro] Engine and project disagree. Stop authoring and check the project."
        name = bound.get("name")
        called = f' called "{name}"' if name else ""
        intro = f"[hermretro] New game{called}. Engine: {engines.of(engine).name}. "
        start = legacy + preview(BUILD_START, engine)
        if workspace and engines.of(engine).native_chat:
            return f"{intro}{rules(engine)} {start} {standalone(workspace)}"
        return (
            f"{intro}{_after_engine_label(engine, rules(engine))} "
            f"For a new game request create exactly one new project ({engines.of(engine).new_project}). " + start
        )
    root = bound.get("projectRoot")
    title = bound.get("title") or Path(root or "").name
    kind_on_disk = (project.game_kind(Path(root)) if root else None) or bound.get("kind", "gbstudio")
    engine = engines.recorded({**bound, "kind": kind_on_disk})
    if engine is None:
        return "[hermretro] Engine and project disagree. Stop authoring and check the project."
    pending = bindings.initial_plan(bound) is False and not bindings.first_build_delivered(bound)
    guidance = legacy + preview(BUILD_BOUND if pending else EDIT_GAME, engine)
    if engines.of(engine).authoring_helpers and root:
        guidance = " ".join(filter(None, (guidance, build_authoring.progress(Path(root), bound.get("lastBuild")))))
    if engines.of(engine).game_plugins and root:
        access = Access(engine, Path(root))
        files = [
            name for name in ("play-routes.json", "README.md", "src/main.c") if access.readable(str(Path(root) / name))
        ]
        if files:
            guidance += (
                " Existing files include " + ", ".join(files) + ". Read the current file in full before replacing it. "
                "For smaller edits anchor each patch on unique lines."
            )
    return (
        f'[hermretro] Selected game: "{title}" ({root}). Engine: {engines.of(engine).name}. Do not create or open another project. '
        f"{_after_engine_label(engine, rules(engine))} {guidance}"
    )
