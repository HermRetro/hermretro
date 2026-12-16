"""Engine-specific authoring rules and the operations available at a review."""

from dataclasses import dataclass

__all__ = ["ENGINES"]


@dataclass(frozen=True)
class Engine:
    creator: str
    rules: str
    review: dict[str, str]


GAME_RULES_END = (
    "Run helper code from a script file, not python -c or a heredoc. When no tool can do what the game needs, tell "
    "the user what is missing. hermretro owns LICENSE, .hermretro/ and game.json's id, gameVersion and rom. Do not "
    "create or change skills unless the user asks."
)
GAME_RULES = (
    "Use hermretro:game-development for this GB Studio game. "
    "Read and change the game's .gbsres and .gbsproj files only through the chromatic_* tools, never yourself, and "
    "never open another game's project. Make art as PNG files and bring it and audio in with chromatic_asset_import; "
    "never write under build/, and never build, export or playtest the game with other programs. " + GAME_RULES_END
)
# A game written in C (its project file is gbdk.json): its source is the agent's own to write.
C_GAME_RULES = (
    "This game is written in C. Use hermretro:c-game-development. Write src/ and gbdk.json directly and "
    "build it only with chromatic_rom_build. On failure fix the first error in diagnostics (each a code and a suggestedAction). "
    "Use chromatic_graphics_to_c for PNGs. Follow use for show_<name> and sprite load_<name>. "
    "Play build/game.gbc and inspect variables with chromatic_emulator_inspect (symbol). "
    "Never open another game's project, never write under build/ or compile or playtest with other programs. "
    + GAME_RULES_END
)


STAGE_WORK = {
    "brief": "ask what is still open with chromatic_plan_ask, or show the brief",
    "style": "build one real scene of the game with the engine's tools, capture it from the running game in three "
    "styles (a palette and tile treatment each) and pass the captures as options",
    "art": "draw and import the real player, enemies, objects and tiles in the approved style; the page lists them",
    "title": "build the title scene three ways with the approved art, capture each from the running game "
    "and pass the captures as options",
    "cover": "make three covers (160x144 PNG files, unlike the title screen) and pass them as options; set "
    "the one they approve with chromatic_game_info",
    "level": "build the first level with its final art and controls, playtest it, show it with "
    "chromatic_present_game (unfinished: the first level's review) and pass its tuning",
    "levels": "render a layout of every other level with chromatic_graphics_preview_scene and pass them as options (none when the game has one level)",
}
C_STAGE_WORK = {
    **STAGE_WORK,
    "style": "build one real screen of the game, capture it from the running game in three styles (a palette and "
    "tile treatment each) and pass the captures as options",
    "art": "draw the real player, enemies, objects and tiles in the approved style as PNG files under "
    "assets/sprites/ and assets/backgrounds/, where the page lists them, and make them into C with "
    "chromatic_graphics_to_c",
    "title": "build the title screen three ways with the approved art, capture each from the running game "
    "and pass the captures as options",
    "levels": "capture every other level from the running game, or draw its map as a PNG, and pass them as options "
    "(none when the game has one level)",
}


ENGINES = {
    "gbstudio": Engine("chromatic_project_create or chromatic_project_create_blank", GAME_RULES, STAGE_WORK),
    "gbdk": Engine('chromatic_project_create, template "c"', C_GAME_RULES, C_STAGE_WORK),
}
