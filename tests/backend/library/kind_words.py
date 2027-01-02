"""The words that belong to one kind of game only: a hint for a game of the other kind must not hold them."""

from backend.system import engines

GB_STUDIO_ONLY = (
    ".gbsproj",
    ".gbsres",
    "project/",
    "GB Studio",
    "chromatic_project_create_blank",
    'template "starter"',
    "chromatic_asset_import",
    "chromatic_scene_",
    "chromatic_actor_",
    "chromatic_script_",
    "chromatic_graphics_preview_scene",
    "chromatic_web_",
    "chromatic_emulator_debug",
    "hermretro:game-development",
)
C_ONLY = (
    "gbdk.json",
    "src/",
    "written in C",
    "chromatic_graphics_to_c",
    "symbol",
    "hermretro:c-game-development",
    "hermretro:engine-v2",
    "hermretro:engine-authoring",
)
FOREIGN = {
    "hermretro": GB_STUDIO_ONLY,
    "hermretro_v2": GB_STUDIO_ONLY,
    "hermretro_engine": GB_STUDIO_ONLY,
    "gbdk": GB_STUDIO_ONLY,
    "gbstudio": C_ONLY,
    "original_modretro": C_ONLY,
}


def foreign(kind: str, text: str) -> list[str]:
    """The words in ``text`` that belong to the other kind than ``kind`` (``gbdk`` or ``gbstudio``)."""
    return [word for word in FOREIGN[engines.of(kind).format or kind] if word in text]
