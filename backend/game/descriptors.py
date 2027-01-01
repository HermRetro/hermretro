"""Recognize a registered descriptor or a Game Boy project (a folder's .gbsproj, else gbdk.json).
A file or link influences format detection. The broker separately verifies that the selected
descriptor is inside the game. Authoring refuses ambiguous and linked descriptors."""

from __future__ import annotations

import os
from pathlib import Path

from ..system import engine_api
from . import shelf_reads

__all__ = [
    "C_PROJECT_FILE",
    "game_project_file",
    "is_project_file",
    "is_project_name",
    "project_format",
    "of_winning_kind",
    "project_entries",
    "project_file",
    "project_files",
]

C_PROJECT_FILE = "gbdk.json"
STUDIO_SUFFIX = ".gbsproj"


def is_project_name(name: str) -> bool:
    """Match a project descriptor without regard to letter case."""
    lower = name.lower()
    return lower.endswith(STUDIO_SUFFIX) or lower == C_PROJECT_FILE or lower in engine_api.catalog().formats


def project_format(name: str) -> str:
    lower = name.lower()
    return engine_api.catalog().formats.get(lower, "gbdk" if lower == C_PROJECT_FILE else "gbstudio")


def project_entries(root: Path, *, max_entries: int | None = None) -> tuple[list[str], list[str]]:
    """The names in ``root`` that look like a project file (``is_project_name``), sorted, and of those the ones the
    rule counts: a file or a link. Neither past ``max_entries`` entries."""
    named, counted = [], []
    try:
        with os.scandir(root) as entries:
            for index, entry in enumerate(entries):
                if max_entries is not None and index >= max_entries:
                    return [], []
                if is_project_name(entry.name):
                    named.append(entry.name)
                    if entry.is_file(follow_symlinks=False) or entry.is_symlink():
                        counted.append(entry.name)
    except OSError:
        return [], []
    return sorted(named), sorted(counted)


def of_winning_kind(names: list[str]) -> list[str]:
    """Of names that look like a project file, those of the kind that wins: the ``.gbsproj`` names, else the rest."""
    return [name for name in names if name.lower().endswith(STUDIO_SUFFIX)] or names


def project_files(root: Path, *, max_entries: int | None = None) -> list[Path]:
    """A folder's project files: its ``.gbsproj`` files, or with none its ``gbdk.json``. None past ``max_entries``
    entries."""
    return [Path(root, name) for name in of_winning_kind(project_entries(root, max_entries=max_entries)[1])]


def _first_project(root: Path, max_entries: int | None = None) -> Path | None:
    found = project_files(root, max_entries=max_entries)
    return found[0] if found else None


def game_project_file(root: Path, *, max_entries: int | None = None) -> Path | None:
    """The game's project file of either kind (the first of ``project_files``)."""
    if not isinstance(root, Path):
        root = Path(root)
    if max_entries is not None:
        return _first_project(root, max_entries)
    return shelf_reads.project_file(root, _first_project)


def project_file(root: Path, *, max_entries: int | None = None) -> Path | None:
    """The game's ``.gbsproj``: ``game_project_file`` when the game is a GB Studio game."""
    found = game_project_file(root, max_entries=max_entries)
    return found if found is not None and found.name.lower().endswith(STUDIO_SUFFIX) else None


def is_project_file(path: Path) -> bool:
    """Whether ``path`` is one of its folder's project files, its name's letter case aside: a ``gbdk.json`` beside a
    ``.gbsproj`` is not."""
    return path.name.lower() in {found.name.lower() for found in project_files(path.parent)}
