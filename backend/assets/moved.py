"""Versions a fence of the old folder holds (``fence.stale``) are no one's, and never move into a folder no fence
covers; those that move into a fenced folder's place are claimed for the moved game first (``fence.claim``), so that
fence never hides them. Each rename registers its own undo step so a later failure returns just those versions
that moved, once the game is back in its old folder."""

from __future__ import annotations

import os
import shutil
from contextlib import contextmanager
from pathlib import Path

from . import fence, versions


@contextmanager
def _lock_pair(first: Path, second: Path):
    """Acquire version locks in canonical order, falling back when an older gateway loaded versions."""
    multi = getattr(versions, "_version_locks", None)
    if multi is not None:
        with multi(first, second):
            yield
        return
    keyed = sorted(
        ((versions._digest(os.path.normcase(os.path.realpath(item))), item) for item in (first, second)),
        key=lambda pair: pair[0],
    )
    with versions._version_lock(keyed[0][1]):
        if keyed[1][0] != keyed[0][0]:
            with versions._version_lock(keyed[1][1]):
                yield
        else:
            yield


def move_game_versions(old_root: str, new_root: str, *, on_undo=None) -> int:
    # A running gateway may load this listener after an update. Its loaded fence knows its host API.
    base = fence._place()
    old, new = Path(os.path.realpath(old_root)), Path(os.path.realpath(new_root))
    if not base.is_dir() or not new.is_dir():
        return 0
    moved = 0
    for directory, folders, names in os.walk(new):
        folders[:] = [name for name in folders if not (Path(directory) / name).is_symlink()]
        for name in names:
            image = Path(directory, name)
            if image.suffix.lower() not in versions.ASSET_SUFFIXES or image.is_symlink():
                continue
            relative = image.relative_to(new)
            before = base / versions._digest(f"{old}\0{old / relative}")
            after = base / versions._digest(f"{new}\0{image}")
            if not before.is_dir():
                continue
            with _lock_pair(old / relative, image):
                if not before.is_dir() or fence.stale(before, old):
                    continue
                if after.is_dir() and not after.is_symlink() and fence.stale(after, new):
                    shutil.rmtree(after)
                if os.path.lexists(after):
                    continue
                if fence.fenced_at(new) is not None:
                    fence.claim(before)
                os.rename(before, after)
                if on_undo:
                    on_undo(_undo, before, after, old / relative, image)
                moved += 1
    return moved


def _undo(before: Path, after: Path, original: Path, image: Path) -> None:
    """Only a version folder that moved belongs to this transaction. Leave any new occupant alone."""
    with _lock_pair(original, image):
        if os.path.lexists(before):
            raise FileExistsError(before)
        os.rename(after, before)
