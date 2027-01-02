from __future__ import annotations

from pathlib import Path

from . import workflow

# Not resolved: the same path the plugin was loaded from (a linked install keeps its link).
SKILL_FOLDERS = (Path(__file__).parents[2] / "skills",)
SECTIONS = (("hermretro.guide", workflow.SYSTEM_PROMPT_SECTION, {"position": "after_memory", "max_chars": 2000}),)

# Hermes indexes the description passed at registration. Keep it in the fingerprinted backend so a linked
# checkout changing only a label still signals a reload. The registration test checks every entry page.
SKILL_DESCRIPTIONS = {
    "engine-authoring": "Build games with HermRetro Engine and test ROMs.",
    "deployment": "Discover, stream and flash a Chromatic.",
    "game-design": "Design mechanics, controls, levels and progression.",
    "game-delivery": "Present a tested game, update its card and report changes.",
    "game-development": "Create or edit native Game Boy and Game Boy Color games.",
    "game-planning": "Plan and verify unattended game builds.",
    "hermretro-game-uploading": "Export locally or publish a game to GitHub.",
    "pixel-art": "Create sprites, backgrounds, animations and covers.",
    "rom-debugging": "Playtest and debug ROM controls, visuals and mechanics.",
    "setup": "Install or repair compiler and emulator dependencies.",
}
