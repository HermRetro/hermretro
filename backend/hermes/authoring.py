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
    # Tips drawn from builds and play, and what a repeated result in one model request is shortened to.
    quality_tips: bool = False
    shortens_results: bool = False
    shortens_files: bool = False


C_PAGES = {
    "deployment": _references("chromatic", "chromatic-capture"),
    "setup": _references("chromatic"),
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
AUTHORING = {}

ENGINE_DEVELOPMENT = (
    "HermRetro Engine. Start with the requested experience and exclusions. Use hermretro:engine-authoring. "
    "Start with the runtime. Keep hr_run() and extend mechanics with C hooks or project plugins."
)
AUTHORING[engines.HERMRETRO] = replace(
    C,
    shortens_files=True,
    development=ENGINE_DEVELOPMENT,
    local_pages={
        ("game-design", "SKILL.md"): "references/design.md",
        ("game-delivery", "SKILL.md"): "references/delivery.md",
        ("rom-debugging", "SKILL.md"): "references/verification.md",
        ("rom-debugging", "references/finish.md"): "references/verification.md",
        ("rom-debugging", "references/quality.md"): "references/quality.md",
        ("game-planning", "references/documents.md"): "references/plan.md",
        ("game-planning", "templates/GAME-BRIEF.md"): "references/brief.md",
        ("game-planning", "templates/TEST-PLAN.md"): "references/plan.md",
        ("rom-debugging", "references/recorded-playtesting.md"): "references/recordings.md",
    },
    schema=c_tools.composed_schema,
    rules=f"{ENGINE_DEVELOPMENT} Use foundation runtime by default. "
    "Runtime: batch mechanics with chromatic_component_inspect names. "
    'Edit assets/art/make.py and convert, build and check with chromatic_rom_build {"convert":true}. '
    "Choose bare only for a custom frame loop. Edit src/main.c and use chromatic_rom_build {}. "
    "Create or select before file tools. Use game-relative paths. List sources with chromatic_project_inspect {}. "
    "Verify the defining behavior early and check the final ROM. Preserve passive and open-ended designs.",
    hints={
        **C.hints,
        "pixel-art": "See hermretro:engine-authoring references/art.md for tiles, palettes and animation.",
        "rom-debugging": "See hermretro:engine-authoring references/play.md for named checks and evidence.",
        "hermretro-game-uploading": 'Local exports also support mode "pocket" for Analogue Pocket. '
        'For Pocket run chromatic_rom_build {"pocket":true} and check pocket.success. '
        "Gameplay checks cover the main ROM. Never send a .pocket file to a Chromatic.",
    },
)

ORIGINAL_DEVELOPMENT = "Original ModRetro. Make an editable GB Studio project with the original Chromatic 1.0.35 tools."
AUTHORING[engines.ORIGINAL] = replace(
    Authoring(inspect="Use chromatic_project_inspect for current project information."),
    development=ORIGINAL_DEVELOPMENT,
    rules=f"{ORIGINAL_DEVELOPMENT} Use hermretro:game-development. Start with chromatic_project_create_blank "
    'or chromatic_project_create template "starter" for Workshop. Use select:true. Inspect before editing. '
    "Use native scene, sprite and script tools. Build with chromatic_rom_build {}. "
    "For a requested single C file use GBDK through chromatic_rom_build with sourcePath. "
    "Test the exact ROM with chromatic_emulator_run and chromatic_emulator_step. Open chromatic_web_preview "
    "for the studio player. Setup and hardware stay in the studio. Use only the available tools.",
    schema=chromatic.original_schema,
    reply=Authoring().reply,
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
            "genre-art-direction",
        ),
        "rom-debugging": _references(
            "chromatic",
            "chromatic-recordings",
            "emulation-and-regression",
            "hardware-and-cartridge",
            "player",
            "stepped-playtesting",
            "chromatic-preview",
        ),
    },
    replaced_pages={"pixel-art": _references("prompting-grid-animation", "prompting-recoverable-grids")},
    planned_pages={"game-development": _references("tools/handing-over"), "rom-debugging": _references("finish")},
    entry_pages={"pixel-art": "references/chromatic.md", "rom-debugging": "references/chromatic.md"},
    descriptions={name: label for name, label in CHROMATIC_DESCRIPTIONS.items() if name not in CHROMATIC_COMMON},
)
PROFILES = {
    **AUTHORING,
    engines.ORIGINAL_C: Authoring(
        development="Original ModRetro. Continue this single-file GBDK game.",
        rules="Original ModRetro. Use hermretro:game-development. Edit the C file named by standaloneSource "
        "in gbdk.json. Rebuild with chromatic_rom_build {}. Use chromatic_emulator_run on that exact ROM.",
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
        replaced_pages=AUTHORING[engines.ORIGINAL].replaced_pages,
        descriptions={name: CHROMATIC_DESCRIPTIONS[name] for name in CHROMATIC_COMMON},
        schema=chromatic.original_c_schema,
        inspect="Use chromatic_project_inspect {} to find the game's source file and color mode.",
    ),
}
UNCHOSEN = Authoring(reply=c_tools.reply, quality_tips=True)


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
    return PROFILES.get(engine, UNCHOSEN)
