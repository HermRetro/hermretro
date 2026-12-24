"""Whether a game folder holds the game layout (``layout``): the problems that keep it from being shown or published
and the warnings that name what stays on this machine."""

from __future__ import annotations

import os
from pathlib import Path

from . import game_card, organization
from .game_files import LOCAL_FOLDERS
from .layout import (
    C_SOURCE_FOLDERS,
    FORMAT_VERSION,
    VERSION_PATTERN,
    card_format,
    game_identity,
    game_rom,
    source_folders,
)
from .organization import finding as _finding
from .project import C_PROJECT_FILE, GAME_FILES, canonical_rom, game_project_file, json_object

__all__ = ["check"]


def check(root: Path) -> dict:
    """A problem stops the game from being shown or published until it is fixed; a warning does not (what it names
    stays on this machine)."""
    root = Path(root)
    problems, warnings = [], []
    card = game_card.load(root)
    descriptor = game_project_file(root)
    if descriptor is None and not card:
        problems.append(_finding("NO_PROJECT", "", "The game has no project file (a .gbsproj or a gbdk.json)."))
    elif descriptor is None and not (root / game_rom(root)).is_file():
        problems.append(_finding("NO_ROM", game_rom(root), "The game has neither its project nor its ROM."))
    elif descriptor is not None and (missing := _missing_source(root, descriptor)):
        problems.append(_finding("NO_SOURCE", missing, f"The game's {missing}/ folder is missing."))
    identifier = game_identity(root)
    if (root / game_card.CARD_FILE).exists() and not card:
        problems.append(_finding("CARD_UNREADABLE", game_card.CARD_FILE, "game.json cannot be read."))
    elif card and identifier and card.get("id") != identifier:
        problems.append(_finding("ID_CHANGED", game_card.CARD_FILE, "game.json's id is not this game's id."))
    elif descriptor is not None and not (
        identifier and card.get("rom") == canonical_rom(root) and VERSION_PATTERN.match(str(card.get("gameVersion")))
    ):
        problems.append(_finding("NOT_LAID_OUT", game_card.CARD_FILE, "The game folder could not be given its layout."))
    newer = card_format(card)
    if newer is not None and newer > FORMAT_VERSION:
        problems.append(
            _finding(
                "FORMAT_NEWER",
                game_card.CARD_FILE,
                f"The game is format {newer}; this hermretro reads up to {FORMAT_VERSION}.",
            )
        )
    try:
        entries = sorted(os.listdir(root))
    except OSError:
        entries = []
    sources = (
        C_SOURCE_FOLDERS
        if (descriptor is not None and descriptor.name.lower() == C_PROJECT_FILE)
        else source_folders(root)
    )
    descriptor_name = descriptor.name if descriptor is not None else None
    for name in entries:
        if descriptor_name == C_PROJECT_FILE and name == "play-routes.json":
            continue
        if name not in GAME_FILES and name not in sources and name != descriptor_name and name not in LOCAL_FOLDERS:
            warnings.append(_finding("UNKNOWN_ENTRY", name, f"{name} is not part of the game layout; it stays local."))
    if descriptor is not None:
        warnings += organization.check(root)  # how its art/ is organized
    return {"ok": not problems, "problems": problems, "warnings": warnings}


def _missing_source(root: Path, descriptor: Path) -> str | None:
    """The source folder a game's project cannot do without, when it is missing: a C game's ``src``, a GB Studio
    game's ``project`` (an older single-file ``.gbsproj`` holds its scenes itself)."""
    if descriptor.name.lower() == C_PROJECT_FILE:
        return None if (root / "src").is_dir() else "src"
    return None if (root / "project").is_dir() or "scenes" in json_object(descriptor) else "project"
