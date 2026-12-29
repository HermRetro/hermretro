"""Overwrite runs once the incoming game is fetched, checked and staged, so a fetch or a check that fails leaves the old
game as it was.
"""

from __future__ import annotations

import filecmp
import itertools
import os
from dataclasses import dataclass
from pathlib import Path

from ...game import game_card, game_id, layout, play, release, saves
from .. import install_locks
from . import install_steps
from ...library.gateway import DeleteError, delete_rpcs, deletion
from .install_steps import InstallError, guard
from .install_swap import make_own

CHOICES = ("overwrite", "rename")
ALREADY_HAVE = "You already have this game."
TITLE_TAKEN = "A game in your library already has that title."
# Delete's endings that come after the old game is in the trash: the install goes on, and says what was left.
LEFT_BEHIND = ("DELETE_UNFINISHED", "CHATS_LEFT")


@dataclass(frozen=True)
class Conflict:
    """``choice`` (``overwrite`` or ``rename``) about the library game ``holder`` (its library id). ``title``, for
    Rename: the title the user chose (None: ``copy_title``'s). ``revision``, for Overwrite: the Delete plan
    the user confirmed."""

    choice: str
    holder: str
    title: str | None = None
    revision: str | None = None


def holder_of(conflict: Conflict | None, holders: list[dict]) -> dict:
    """The holder (``installs._holders``) the user chose about. Nothing chosen is ``ALREADY_HAVE``; a holder that is no
    longer there (deleted, or another game since) is ``CHANGED``."""
    if conflict is None:
        raise InstallError("ALREADY_HAVE", ALREADY_HAVE, alreadyInstalled=holders)
    holder = next((holder for holder in holders if holder["id"] == conflict.holder), None)
    if holder is None:
        raise InstallError("CHANGED", "The game you have changed since you chose. Read the link again.")
    return holder


def preview(existing: Path, staged: Path, source, commit: str, report: dict, mode: str) -> dict:
    """What Overwrite would do to the files of ``existing``: ``changes`` against ``staged``, a payload ``inspect``
    took in its temporary folder, first given the layout and records an install gives it (``install_steps.finish``),
    so the files an install writes count as the game's."""
    install_steps.finish(staged, source, commit, report, mode)
    return changes(existing, staged)


def changes(existing: Path, incoming: Path) -> dict:
    """``{deleted, replaced, added}``: the paths (relative, ``/``-separated, a folder with a trailing ``/``) only in
    ``existing``, in both with other contents, and only in ``incoming``. A folder only one side has is named once,
    not file by file. The game's records (``.hermretro/``) are left out: they are the install's own."""
    found = {"deleted": [], "replaced": [], "added": []}
    _compare(Path(existing), Path(incoming), "", found)
    return found


def _compare(old: Path, new: Path, prefix: str, found: dict) -> None:
    before, after = _names(old), _names(new)
    for name in sorted(before | after):
        if not prefix and name == layout.STATE_DIR:
            continue
        path, was, now = prefix + name, old / name, new / name
        if name not in after:
            found["deleted"].append(_shown(path, was))
        elif name not in before:
            found["added"].append(_shown(path, now))
        elif _folder(was) and _folder(now):
            _compare(was, now, f"{path}/", found)
        elif _folder(was) or _folder(now):
            found["deleted"].append(_shown(path, was))
            found["added"].append(_shown(path, now))
        elif not _same(was, now):
            found["replaced"].append(path)


def _names(folder: Path) -> set[str]:
    return set(os.listdir(folder)) if _folder(folder) else set()


def _folder(path: Path) -> bool:
    return path.is_dir() and not path.is_symlink()


def _shown(path: str, entry: Path) -> str:
    return f"{path}/" if _folder(entry) else path


def _same(one: Path, other: Path) -> bool:
    if one.is_symlink() or other.is_symlink():
        return one.is_symlink() and other.is_symlink() and os.readlink(one) == os.readlink(other)
    return filecmp.cmp(one, other, shallow=False)


def rename_offer(title: str, registry, games: Path) -> dict:
    library = _library_games(registry)
    taken = [{"id": key, "title": name} for key, name in sorted(library.items(), key=lambda item: item[1])]
    return {"title": copy_title(title, set(library.values()) | _folders(games)), "taken": taken}


def fold(title: str) -> str:
    """``title`` with letter case aside, as Rename compares titles: lower case, upper, then lower again (``ß`` and
    ``ẞ`` are ``ss``, ``ı`` is ``i``), the same Unicode mappings the page's ``toLowerCase().toUpperCase()
    .toLowerCase()`` makes."""
    return title.lower().upper().lower()


def copy_title(title: str, taken: set[str]) -> str:
    taken = {fold(name) for name in taken}
    limit = game_card.LIMITS["title"][1]
    for number in itertools.count(1):
        suffix = f" ({number})"
        candidate = title.strip()[: limit - len(suffix)].rstrip() + suffix
        if fold(candidate) not in taken:
            break
    return candidate


def _library_games(registry) -> dict[str, str]:
    titles = {}
    for key, entry in registry.load()["games"].items():
        stored = entry.get("projectRoot") if isinstance(entry, dict) else None
        title = game_card.load(Path(stored)).get("title") if isinstance(stored, str) and os.path.isdir(stored) else None
        if isinstance(title, str):
            titles[key] = title
    return titles


def _folders(games: Path) -> set[str]:
    return set(os.listdir(games)) if os.path.isdir(games) else set()


def rename(game: Path, title: str, chosen: str | None, registry, games: Path) -> str:
    title = _renamed(title, chosen, registry, games)
    make_own(game, title)
    return title


def overwrite(game: Path, conflict: Conflict, holder: dict, *, registry, games: Path, workers, step) -> dict:
    """The original remains the only copy until Delete has reserved and rechecked it. Give the replacement
    a distinct library id. A stop after registration leaves both games intact, never a deletion to replay."""
    installed = None

    def publish():
        nonlocal installed
        installed = _publish(game, registry, games)

    def replace():
        return deletion.delete(
            holder["id"],
            Path(holder["root"]),
            "everything",
            conflict.revision,
            registry=registry,
            workers=workers,
            games=games,
            home_of=delete_rpcs.home_of,
            step=step,
            before_move=publish,
        )

    try:
        deleted = guard(replace)
    except DeleteError as error:
        if installed is None:
            raise InstallError(error.code, error.message) from error
        if error.code not in LEFT_BEHIND:
            return {**installed, "warning": f"Installed a separate copy. {error.message}"}
        return {**installed, "replaced": _replaced(holder, error.details), "warning": error.message}
    except OSError:
        if installed is None:
            raise
        return {**installed, "warning": "Installed a separate copy. Check the original in Games and the trash."}
    return {**installed, "replaced": _replaced(holder, deleted)}


def _publish(staged: Path, registry, games: Path) -> dict:
    """Called with the games and save locks held. Never reuse a missing game's records or saves."""
    known = registry.load()["games"]

    def available(folder):
        identifier = game_id(folder)
        return identifier not in known and not saves.review(registry.directory, identifier)

    record = install_steps.record_of(staged)
    title = game_card.load(staged)["title"]
    root = install_locks.unique_folder(games, title, available=available)
    os.rename(staged, root)
    stamp = deletion.files_revision(root)
    try:
        rom = record.get("rom")
        if (
            release.installed(root) != record
            or release.local_edits(root) is not False
            or (rom and (play.verified_meta(root) or {}).get("sha256") != rom["sha256"])
        ):
            raise InstallError("CHANGED", "Could not verify the replacement. The original game was kept.")
        done = install_steps.done(root, record["mode"], record["commit"], changed=True)
        if rom and not done["playable"]:
            raise InstallError("CHANGED", "Could not open the replacement. The original game was kept.")
        if not registry.upsert(str(root), only_if_missing=True) or registry.registered_root(done["id"]) != root:
            raise OSError("Could not register the replacement. The original game was kept.")
        if deletion.files_revision(root) != stamp:
            raise InstallError("CHANGED", "The replacement changed. Both copies were kept.", kept=str(root))
        return done
    except Exception:
        # A late storage error may follow a successful write. Never remove a visible or modified copy.
        if registry.get(game_id(root)) is None and deletion.files_revision(root) == stamp:
            os.rename(root, staged)
        raise


def _renamed(title: str, chosen: str | None, registry, games: Path) -> str:
    titles = set(_library_games(registry).values())
    if chosen is None:
        return copy_title(title, titles | _folders(games))
    if fold(chosen) in {fold(name) for name in titles}:
        raise InstallError("TITLE_TAKEN", TITLE_TAKEN)
    return chosen


def _replaced(holder: dict, deleted: dict) -> dict:
    return {"id": holder["id"], "deleted": deleted.get("deleted", [])}
