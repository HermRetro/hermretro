"""What the agent of each studio engine reads: ``backend/system/engines.py`` holds what it may call. To change one
engine's prompt, guides, tool text or replies, change its entry here or the adapter the entry names."""

from __future__ import annotations

from collections.abc import Callable, Mapping
from dataclasses import dataclass, field, replace

from ..system import engines
from . import c_tools, chromatic


def _references(*names):
    return frozenset(f"references/{name}.md" for name in names)


@dataclass(frozen=True)
class Authoring:
    development: str = ""
    rules: str = ""
    # Once Guided has its project, creation instructions no longer apply.
    guided_project: str = ""
    # Pages of the skills this engine reads besides the shared ones, and those only a planned game needs.
    pages: Mapping[str, frozenset[str]] = field(default_factory=dict)
    planned_pages: Mapping[str, frozenset[str]] = field(default_factory=dict)
    whole_guide: bool = False
    # Shared skills whose first page is replaced, because the ordinary one is about C.
    entry_pages: Mapping[str, str] = field(default_factory=dict)
    descriptions: Mapping[str, str] = field(default_factory=dict)
    # A tailored guide may replace a shared reference, including in the file index.
    replaced_pages: Mapping[str, frozenset[str]] = field(default_factory=dict)
    # Substitute the engine’s own advice when the shared page would prescribe an incompatible workflow.
    local_pages: Mapping[tuple[str, str], str] = field(default_factory=dict)
    # Added to a skill's first page: only the next useful reference. The detailed procedures live in the skills.
    hints: Mapping[str, str] = field(default_factory=dict)
    schema: Callable = lambda name, advertised, policy: advertised
    reply: Callable = lambda tool, data, text, error: (data, text)
    inspect: str = "Use chromatic_project_inspect with summary:true for current IDs, diagnostics or C sources."
    # How a Guided game plays a level without starting it over.
    playing: str = (
        "Boot with recording:{} and checkpoint progress. Restore missed inputs instead of replaying from power-on."
    )
    # Where a Guided game reads how to write its music and effects.
    sound: str = ""
    # Tips drawn from builds and play, and what a repeated result in one model request is shortened to.
    quality_tips: bool = False
    shortens_results: bool = False
    shortens_files: bool = False


C_BUILD = (
    "For a new game after planning, aim for a playable first build in about five minutes. "
    "Try one original action in src/main.c before generators, content or polish. Adapt as needed. "
    'Optional quickCheck compares a button against idle on build. play-routes.json rechecks saved routes. '
    "Start testing with references/quick-play.md in c-game-development. Open longer guides as needed. "
    "Record early. Try chromatic_emulator_step find to play a confirmed path, chromatic_emulator_trials for copies. "
    "Reuse tactics and bind checks together. "
    "Iterate in small modules. Patch existing code and generate repeated data locally. Optional chromatic_c_check for bank space. "
    "Build with chromatic_rom_build {}. Omit sourcePath. Full options via tool_describe one name at a time."
)
C_PAGES = {
    "pixel-art": _references("c-graphics", "painted-art"),
    "rom-debugging": _references("c-checks", "finish", "plan-replay", "play", "quality", "recorded-playtesting"),
}
C = Authoring(
    pages=C_PAGES,
    whole_guide=True,
    hints={
        "pixel-art": "Use references/c-graphics.md to convert artwork with chromatic_graphics_to_c.",
        "rom-debugging": "Use references/c-checks.md for typed globals and input tests.",
        "setup": "Verify builds with chromatic_toolchain_doctor tasks [cBuild] and probes [gbdk-version].",
    },
    schema=c_tools.schema,
    reply=c_tools.reply,
    quality_tips=True,
    shortens_results=True,
)

MODRETRO_DEVELOPMENT = (
    "ModRetro. Default to a genuine, editable GB Studio project (.gbsproj and .gbsres). "
    "Use existing visual events and scene modes when they express the mechanic. "
    "Use a project-local extension such as a custom C scene when necessary. "
    "For standalone GBDK requests, keep the game in C."
)
# Hermes limits the shared registration label to 60 characters. The scoped catalog
# can give the agent the complete skill descriptions from the Chromatic distribution.
CHROMATIC_DESCRIPTIONS = {
    "game-development": "Create or edit native game projects, scenes, events, and gameplay for Game Boy or Game Boy Color.",
    "pixel-art": "Create, edit, or check native game sprites, backgrounds, tiles, and palettes. Use for Image Generation or native pixel work, tile budgets, and in-game readability.",
    "rom-debugging": "Build, inspect, and debug Game Boy or Game Boy Color ROMs. Use for native project or GBDK build failures, browser previews, direct emulator playtesting, and source or cartridge diagnostics.",
    "setup": "Prepare missing game compiler or emulator dependencies for an installed ModRetro Chromatic plugin, or diagnose tools that cannot start.",
    "deployment": "Find or set up a physical ModRetro Chromatic, capture its USB video feed, stream a live ROM demo to it, or flash a homebrew cartridge.",
}
CHROMATIC_COMMON = {
    "setup": _references("chromatic"),
    "deployment": _references("chromatic", "chromatic-capture"),
}
CHROMATIC_ENTRIES = {name: "references/chromatic.md" for name in CHROMATIC_COMMON}
HERMRETRO_DEVELOPMENT = "HermRetro. Use hermretro:c-game-development. Optional chromatic_component_search by mechanic or plan:true. Copy editable helpers via chromatic_component_add (pixel_art, kit:lettering, kit:illustration, kit:sprite_sheet, kit:composer, kit:search_batches for resumable solvers)."
SCRATCH_DEVELOPMENT = "From Scratch. This game is written in C as a standalone GBDK project."

V2_DEVELOPMENT = (
    "HermRetro V2. Design from the user's intent and exclusions first. Choose tools second. "
    "Use hermretro:engine-v2. All helpers are optional. Keep the requested mechanics and art even when custom C is needed."
)

AUTHORING = {
    engines.MODRETRO: Authoring(
        development=MODRETRO_DEVELOPMENT,
        guided_project=(
            "Use native GB Studio tools and local extensions. Inspect resources before revision-checked edits. "
            "Preserve play, saves and recordings."
        ),
        rules=f"{MODRETRO_DEVELOPMENT} Use hermretro:game-development. "
        "Check chromatic_session_status and select the intended project before editing. Start with chromatic_project_inspect and focused reads. "
        "Prefer semantic tools. For other supported fields, read chromatic_project_resource before a revision-checked edit. "
        "Import art with chromatic_asset_import. Use chromatic_project_create_blank for a blank game or chromatic_project_create for a sample. "
        'For a requested multi-file C game use chromatic_project_create with template "c" and select:true. '
        "Build the selected project with chromatic_rom_build {}. "
        "Use chromatic_web_preview for an early playable GB Studio build. Preserve user play, saves and recordings. "
        "If the player is unavailable, retain its URL and state. Continue gameplay checks with chromatic_emulator_run "
        "on the intended exact ROM, then chromatic_emulator_step and chromatic_emulator_observe. "
        "Use chromatic_emulator_review for retained evidence. Close only temporary sessions you own.",
        pages={
            **CHROMATIC_COMMON,
            "game-development": _references("project-authoring", "extensions-and-build", "tilemaps", "standalone-c"),
            "pixel-art": _references(
                "chromatic",
                "native-pixel-tools",
                "authoring-and-interchange",
                "hardware-and-imports",
                "native-sprite-import",
                "chromatic-grid-animation",
                "chromatic-recoverable-grids",
            ),
            "rom-debugging": _references(
                "chromatic",
                "chromatic-recordings",
                "emulation-and-regression",
                "player",
                "stepped-playtesting",
                "chromatic-preview",
            ),
        },
        planned_pages={
            "game-development": _references("tools/handing-over"),
            "game-planning": _references("gb-studio-routes", "gb-studio-sound"),
            "rom-debugging": _references("finish"),
        },
        entry_pages={
            **CHROMATIC_ENTRIES,
            "pixel-art": "references/chromatic.md",
            "rom-debugging": "references/chromatic.md",
        },
        descriptions=CHROMATIC_DESCRIPTIONS,
        replaced_pages={
            "pixel-art": _references("prompting-grid-animation", "prompting-recoverable-grids"),
        },
        schema=chromatic.schema,
        reply=chromatic.reply,
        inspect="Use chromatic_project_inspect for current project information.",
        playing="See hermretro:game-planning references/gb-studio-routes.md for timed jumps. "
        'Play without recording. Keep each sequence in one chromatic_emulator_step inputs:"a:4 -:8 a:4". '
        "For fixes use a temporary startSceneId, startX and startY. Restore the start before delivery.",
        sound="See references/gb-studio-sound.md for audio. ",
    ),
    engines.HERMRETRO: replace(
        C,
        development=HERMRETRO_DEVELOPMENT,
        guided_project="Patch C modules. Reuse components and play-routes.json as needed. Omit sourcePath.",
        rules=f"{HERMRETRO_DEVELOPMENT} {C_BUILD}",
        shortens_files=True,
        schema=c_tools.assisted_schema,
    ),
    engines.SCRATCH: replace(
        C,
        development=SCRATCH_DEVELOPMENT,
        guided_project="Edit GBDK C directly. Omit sourcePath.",
        rules=f"{SCRATCH_DEVELOPMENT} Use hermretro:from-scratch. "
        "Write src/ and gbdk.json directly. Build only with chromatic_rom_build {} and playtest only with hermretro. Omit sourcePath.",
    ),
    engines.HERMRETRO_V2: replace(
        C,
        shortens_files=True,
        development=V2_DEVELOPMENT,
        guided_project=(
            "Preserve scope and exclusions. Convert assets/art/make.py via chromatic_project_script. "
            "Test outcomes with idle or input."
        ),
        local_pages={
            ("game-design", "SKILL.md"): "references/design.md",
            ("game-delivery", "SKILL.md"): "references/delivery.md",
            ("rom-debugging", "SKILL.md"): "references/verification.md",
            ("rom-debugging", "references/finish.md"): "references/verification.md",
            ("rom-debugging", "references/quality.md"): "references/quality.md",
            ("game-planning", "SKILL.md"): "references/guided.md",
            ("game-planning", "references/documents.md"): "references/plan.md",
            ("game-planning", "templates/GAME-BRIEF.md"): "references/brief.md",
            ("game-planning", "templates/TEST-PLAN.md"): "references/plan.md",
        },
        rules=f"{V2_DEVELOPMENT} Use foundation runtime for editable helpers or bare for plain GBDK on creation. "
        "Convert assets/art/make.py edits via chromatic_project_script. Build with chromatic_rom_build {}. "
        "Check the defining behavior early on ROM with idle or input, routes or quickCheck as appropriate. "
        "Verify requested outcomes. Record an ending only if applicable. Preserve scope and disclose compromises.",
        inspect="Use chromatic_project_inspect with summary:true for the last conversion, fields, checks and C sources.",
        hints={
            **C.hints,
            "pixel-art": "See hermretro:engine-v2 references/art.md for the editable converter and scene preview.",
            "rom-debugging": "See hermretro:engine-v2 references/play.md for named fields, routes and failure pictures.",
        },
        playing="Use recording:{} for evidence. Observe the ROM over time or with real inputs. "
        "Continue after a missed press or restore a checkpoint, never start again from power-on just for that press.",
        sound="If sound fits, use hermretro:engine-v2 references/sound.md. ",
        schema=c_tools.runtime_schema,
    ),
}
V3_DEVELOPMENT = (
    "HermRetro V3. Start with the requested experience and exclusions. Use hermretro:engine-v3. "
    "Start with the runtime. Keep hr_run() and extend mechanics with C hooks or project plugins."
)
AUTHORING[engines.HERMRETRO_V3] = replace(
    AUTHORING[engines.HERMRETRO_V2],
    development=V3_DEVELOPMENT,
    local_pages={
        **AUTHORING[engines.HERMRETRO_V2].local_pages,
        ("rom-debugging", "references/recorded-playtesting.md"): "references/recordings.md",
    },
    schema=c_tools.composed_schema,
    rules=f"{V3_DEVELOPMENT} Use foundation runtime by default. "
    "Runtime: batch mechanics with chromatic_component_inspect names. "
    'Edit assets/art/make.py and convert, build and check with chromatic_rom_build {"convert":true}. '
    "Choose bare only for a custom frame loop. Edit src/main.c and use chromatic_rom_build {}. "
    "Create or select before file tools. Use game-relative paths. List sources with chromatic_project_inspect {}. "
    "Verify the defining behavior early and check the final ROM. Preserve passive and open-ended designs.",
    hints={
        **C.hints,
        "pixel-art": "See hermretro:engine-v3 references/art.md for tiles, palettes and animation.",
        "rom-debugging": "See hermretro:engine-v3 references/play.md for named checks and evidence.",
        "hermretro-game-uploading": 'Local exports also support mode "pocket" for Analogue Pocket. '
        'For Pocket run chromatic_rom_build {"pocket":true} and check pocket.success. '
        "Gameplay checks cover the main ROM. Never send a .pocket file to a Chromatic.",
    },
    sound="If sound fits, use hermretro:engine-v3 references/sound.md. ",
)

ORIGINAL_DEVELOPMENT = "Original ModRetro. Make an editable GB Studio project with the original Chromatic 1.0.35 tools."
AUTHORING[engines.ORIGINAL] = replace(
    AUTHORING[engines.MODRETRO],
    development=ORIGINAL_DEVELOPMENT,
    guided_project="Use the original GB Studio scene and script tools. Inspect the selected project before editing.",
    rules=f"{ORIGINAL_DEVELOPMENT} Use hermretro:game-development. Start with chromatic_project_create_blank "
    'or chromatic_project_create template "starter" for Workshop. Use select:true. Inspect before editing. '
    "Use native scene, sprite and script tools. Build with chromatic_rom_build {}. "
    "For a requested single C file use GBDK through chromatic_rom_build with sourcePath. "
    "Test the exact ROM with chromatic_emulator_run and chromatic_emulator_step. Open chromatic_web_preview "
    "for the studio player. Setup and hardware stay in the studio. Use only the available tools.",
    schema=chromatic.original_schema,
    reply=Authoring().reply,
    playing="Use chromatic_emulator_step with buttons and frames for each hold. Release with buttons:[] and restore the start after testing.",
    pages={
        "game-development": _references("project-authoring", "extensions-and-build", "tilemaps", "standalone-c"),
        "pixel-art": AUTHORING[engines.MODRETRO].pages["pixel-art"] - _references("chromatic-recoverable-grids"),
        "rom-debugging": AUTHORING[engines.MODRETRO].pages["rom-debugging"],
    },
    planned_pages={"game-development": _references("tools/handing-over"), "rom-debugging": _references("finish")},
    sound="",
    entry_pages={"pixel-art": "references/chromatic.md", "rom-debugging": "references/chromatic.md"},
    descriptions={name: label for name, label in CHROMATIC_DESCRIPTIONS.items() if name not in CHROMATIC_COMMON},
)
MODRETRO_C_DEVELOPMENT = "ModRetro. Continue this standalone GBDK game in C."
PROFILES = {
    **AUTHORING,
    engines.MODRETRO_C: Authoring(
        development=MODRETRO_C_DEVELOPMENT,
        guided_project="Edit this standalone GBDK game in C. Omit sourcePath. Preserve play, saves and recordings.",
        rules=f"{MODRETRO_C_DEVELOPMENT} Use hermretro:game-development. Edit src/ and gbdk.json. "
        "Build the game with chromatic_rom_build {}. A sourcePath compiles a separate ROM. "
        "Check the exact game ROM with chromatic_emulator_run, chromatic_emulator_step and chromatic_emulator_observe. "
        "Keep user play, saves and recordings intact.",
        pages={
            **CHROMATIC_COMMON,
            "game-development": _references("standalone-c"),
            "rom-debugging": _references("chromatic-recordings", "standalone-c"),
        },
        planned_pages={"rom-debugging": _references("finish")},
        entry_pages={
            **CHROMATIC_ENTRIES,
            "game-development": "references/standalone-c.md",
            "pixel-art": "references/hardware.md",
            "rom-debugging": "references/standalone-c.md",
        },
        replaced_pages=AUTHORING[engines.MODRETRO].replaced_pages,
        descriptions={name: CHROMATIC_DESCRIPTIONS[name] for name in CHROMATIC_COMMON},
        schema=chromatic.c_schema,
        reply=chromatic.reply,
        inspect="Use chromatic_project_inspect {} for sources and build settings.",
    ),
}
PROFILES[engines.ORIGINAL_C] = replace(
    PROFILES[engines.MODRETRO_C],
    development="Original ModRetro. Continue this single-file GBDK game.",
    rules="Original ModRetro. Use hermretro:game-development. Edit the C file named by standaloneSource "
    "in gbdk.json. Rebuild with chromatic_rom_build {}. Use chromatic_emulator_run on that exact ROM.",
    schema=chromatic.original_c_schema,
    reply=Authoring().reply,
    inspect="Use chromatic_project_inspect {} to find the game's source file and color mode.",
)
UNCHOSEN = Authoring(reply=c_tools.reply, quality_tips=True)
# The benchmark's HermRetro game made without its component library.
WITHOUT_COMPONENTS = {
    engines.HERMRETRO: replace(
        AUTHORING[engines.HERMRETRO],
        rules=f"HermRetro. Use hermretro:c-game-development. Write original C without the component library. {C_BUILD}",
        pages={
            **C_PAGES,
            "c-game-development": _references(
                "game-loop",
                "art",
                "banks-and-saves",
                "building",
                "cartridge",
                "playing-and-faults",
                "quick-play",
                "sound",
            ),
        },
        whole_guide=False,
    )
}


def portable_rules(release) -> str:
    return (
        f"Stay on {release.id} {release.version} for this game. "
        "Use only chromatic_engine_call with the listed operation and its inputs. "
        "The studio opens the project automatically. If an operation is unavailable, "
        "report the limitation and keep the selected engine. Never replay an uncertain operation."
    )


def of(engine: str | None, components=True) -> Authoring:
    choice = engines.of(engine)
    if choice.release and choice.release.operations:
        rules = portable_rules(choice.release)
        return Authoring(development=rules, rules=rules, inspect=rules, playing=rules)
    chosen = PROFILES.get(engine, UNCHOSEN)
    return chosen if components else WITHOUT_COMPONENTS.get(engine, chosen)
