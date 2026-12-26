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
    # Substitute the engine’s own advice when the shared page would prescribe an incompatible workflow.
    local_pages: Mapping[tuple[str, str], str] = field(default_factory=dict)
    # Added to a skill's first page: only the next useful reference. The detailed procedures live in the skills.
    hints: Mapping[str, str] = field(default_factory=dict)
    schema: Callable = lambda name, advertised, policy: advertised
    reply: Callable = lambda tool, data, text, error: (data, text)
    inspect: str = "Use chromatic_project_inspect with summary:true for current IDs, diagnostics or C sources."
    # How a Guided game plays a level without starting it over.
    playing: str = (
        "Boot the ROM with recording:{} and save chromatic_emulator_checkpoint at each safe spot. A press you missed is not a defect: "
        "go on from where you are or restore the last spot, and never start again from power-on for it."
    )
    # Where a Guided game reads how to write its music and effects.
    sound: str = ""
    # Whether it sends several emulator steps in one tool_call.
    batches_steps: bool = False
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
    "ModRetro. Work in the creator's genuine, editable GB Studio project. Use native events where they fit, "
    "or a project-local extension such as a custom C scene."
)
HERMRETRO_DEVELOPMENT = "HermRetro. Use hermretro:c-game-development. Optional chromatic_component_search by mechanic or plan:true. Copy editable helpers via chromatic_component_add (pixel_art, kit:lettering, kit:illustration, kit:sprite_sheet, kit:composer, kit:search_batches for resumable solvers)."
SCRATCH_DEVELOPMENT = "From Scratch. This game is written in C as a standalone GBDK project."

V2_DEVELOPMENT = (
    "HermRetro V2. Design from the user's intent and exclusions first. Choose tools second. "
    "Use hermretro:engine-v2. All helpers are optional. Keep the requested mechanics and art even when custom C is needed."
)

AUTHORING = {
    engines.MODRETRO: Authoring(
        development=MODRETRO_DEVELOPMENT,
        rules=f"{MODRETRO_DEVELOPMENT} Use hermretro:game-development. "
        "Read and change the game's .gbsres and .gbsproj files only through the chromatic_* tools. "
        "Import art with chromatic_asset_import. Use chromatic_project_create_blank for a blank game or chromatic_project_create for a sample. "
        "Select the project before editing. Build with chromatic_rom_build. "
        "If the player is unavailable, retain its URL and state. Continue gameplay checks with chromatic_emulator_run "
        "on the intended exact ROM, then chromatic_emulator_step and chromatic_emulator_observe. "
        "Use chromatic_emulator_review for retained evidence. Close only temporary sessions you own.",
        pages={
            "game-development": _references("project-authoring", "extensions-and-build", "tilemaps"),
            "pixel-art": _references(
                "chromatic", "native-pixel-tools", "authoring-and-interchange", "hardware-and-imports"
            ),
            "rom-debugging": _references(
                "chromatic", "chromatic-recordings", "emulation-and-regression", "player", "stepped-playtesting"
            ),
        },
        planned_pages={
            "game-development": _references("tools/handing-over"),
            "game-planning": _references("gb-studio-routes", "gb-studio-sound"),
            "rom-debugging": _references("finish"),
        },
        entry_pages={
            "pixel-art": "references/chromatic.md",
            "rom-debugging": "references/chromatic.md",
        },
        hints={
            "setup": "Verify builds with chromatic_toolchain_doctor tasks [projectBuild] and probes [cli-version, gbdk-version].",
        },
        schema=chromatic.schema,
        reply=chromatic.reply,
        inspect="Use chromatic_project_inspect for current project information.",
        playing="Where jumps need timing, find the holds with the script in hermretro:game-planning references/gb-studio-routes.md before you build. "
        "Boot the ROM without recording, which keeps replies short. Send the holds for a whole stretch in one response, "
        "up to ten chromatic_emulator_step entries in the calls of each tool_call. "
        "A press you missed is not a defect: go on from where you are or where the game puts you back, "
        "and never start again from power-on for it. Check a fix in a temporary build that starts just before it, "
        "with startSceneId, startX and startY in chromatic_settings_update, not by playing up to it again. "
        "Putting the real start back takes a build and no second run.",
        batches_steps=True,
        sound="Write any music and effects the approved choices still need as hermretro:game-planning references/gb-studio-sound.md shows. ",
    ),
    engines.HERMRETRO: replace(
        C,
        development=HERMRETRO_DEVELOPMENT,
        rules=f"{HERMRETRO_DEVELOPMENT} {C_BUILD}",
        shortens_files=True,
        schema=c_tools.assisted_schema,
    ),
    engines.SCRATCH: replace(
        C,
        development=SCRATCH_DEVELOPMENT,
        rules=f"{SCRATCH_DEVELOPMENT} Use hermretro:from-scratch. "
        "Write src/ and gbdk.json directly. Build only with chromatic_rom_build {} and playtest only with hermretro. Omit sourcePath.",
    ),
    engines.HERMRETRO_V2: replace(
        C,
        shortens_files=True,
        development=V2_DEVELOPMENT,
        local_pages={
            ("game-design", "SKILL.md"): "references/design.md",
            ("game-delivery", "SKILL.md"): "references/delivery.md",
            ("rom-debugging", "SKILL.md"): "references/verification.md",
            ("rom-debugging", "references/finish.md"): "references/verification.md",
            ("rom-debugging", "references/quality.md"): "references/quality.md",
            ("game-planning", "SKILL.md"): "references/guided.md",
            ("game-planning", "references/review.md"): "references/guided.md",
            ("game-planning", "references/review-tools.md"): "references/guided.md",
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


def of(engine: str | None, components=True) -> Authoring:
    chosen = AUTHORING.get(engine, UNCHOSEN)
    return chosen if components else WITHOUT_COMPONENTS.get(engine, chosen)
