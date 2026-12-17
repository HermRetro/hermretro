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
    "style": "capture three treatments of one gameplay moment in the running game as options. Vary composition, "
    "silhouettes, tiles and palette to give each a distinct atmosphere",
    "art": "draw and import the real player, enemies, objects and tiles in the approved style; the page lists them",
    "title": "capture three distinct title compositions in the running game as options. Use the approved art "
    "and vary the focal point, silhouettes and atmosphere",
    "cover": "make three distinct cover compositions (160x144 PNGs, separate from the title screen) and pass them as options; set "
    "the one they approve with chromatic_game_info",
    "level": "play the first level with final art and controls. Test failure and recovery where applicable, then "
    "reach the objective. Show it with chromatic_present_game (unfinished for review) and pass its tuning",
    "levels": "render a layout of every other level with chromatic_graphics_preview_scene and pass them as options (none when the game has one level)",
}
C_STAGE_WORK = {
    **STAGE_WORK,
    "style": "render the gameplay screen in C and " + STAGE_WORK["style"],
    "title": "draw the title screen in C and " + STAGE_WORK["title"],
    "art": "draw the real player, enemies, objects and tiles in the approved style as PNG files under "
    "assets/sprites/ and assets/backgrounds/, where the page lists them, and make them into C with "
    "chromatic_graphics_to_c",
    "levels": "capture every other level from the running game, or draw its map as a PNG, and pass them as options "
    "(none when the game has one level)",
}


ENGINES = {
    "gbstudio": Engine("chromatic_project_create or chromatic_project_create_blank", GAME_RULES, STAGE_WORK),
    "gbdk": Engine('chromatic_project_create, template "c"', C_GAME_RULES, C_STAGE_WORK),
}
