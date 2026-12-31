"""An install, an update and a go back take ``changes.lock`` (in the run folder, ``paths.runtime_dir()``, which the reset
keeps) shared from their first step (settling the link) to their last, and each id lock takes it too, without waiting;
the reset takes it exclusively, without waiting. So a reset is refused while any install, update, go back, publish or
update check runs, and none of those starts while a reset deletes the games. The id and games locks
are files in the games folder's own record folder (``<games>/.hermretro-installs/``), outside every game folder, so
they hold while a game folder is renamed. All are ``fcntl`` file locks, on Linux and macOS alike.
"""

from __future__ import annotations

import os
import re
from contextlib import ExitStack, contextmanager
from pathlib import Path

from ..game import game_id, saves
from ..system import paths
from ..system.errors import CodedError
from ..system.locks import LockBusy, file_lock

__all__ = [
    "STATE",
    "SwapError",
    "changes_open",
    "changes_paused",
    "games_lock",
    "id_lock",
    "root_lock",
    "unique_folder",
]

# The games folder's own record folder: the install locks, the previous versions kept for Go back and what a change
# left that the user may need (recovered/).
STATE = ".hermretro-installs"
CHANGES_LOCK = "changes.lock"
RESETTING = "hermretro is being reset. Try again when the reset has finished."
BUSY_FOR_RESET = "A game is being installed, updated, published or checked for updates. Try again when it has finished."


class SwapError(CodedError):
    """A change of a game's folders that did not happen, or did not finish: ``code``, a sentence for the user, and
    ``details`` (``kept``: where what the user may need is, with ``RECOVERY_NEEDED``)."""

    def __init__(self, code: str, message: str, **details):
        super().__init__(code, message)
        self.details = details

    def to_dict(self) -> dict:
        return {"ok": False, "code": self.code, "error": self.message, **self.details}


@contextmanager
def id_lock(games: Path, identifier: str, *, wait: float | None = None):
    """One install, update, go back or publish of a game id at a time on this machine. Taken again by the same thread,
    it is already held. ``wait``: give up after that many seconds (``SwapError`` ``GAME_BUSY``) instead of waiting for as
    long as it takes. Refused at once while the factory reset runs."""
    folder = Path(games) / STATE
    with ExitStack() as stack:
        stack.enter_context(changes_open())
        folder.mkdir(exist_ok=True)
        try:
            stack.enter_context(
                file_lock(folder / f"{identifier}.lock", create_parent=False, timeout=wait, reentrant=True)
            )
        except LockBusy:
            raise SwapError("GAME_BUSY", "Another install, update or publish of this game is running.") from None
        yield


@contextmanager
def root_lock(library_id: str, *, shared: bool = False, create: bool = True):
    """Guard a library path even while its folder, game identity or registry entry is away. A probe by library id
    can skip creating a lock file: every change that moves the path already has one before the move."""
    path = paths.runtime_dir() / f"game-root-{library_id}.lock"
    with ExitStack() as stack:
        try:
            stack.enter_context(file_lock(path, shared=shared, create=create, blocking=False))
        except FileNotFoundError:
            if create:
                raise
        except LockBusy:
            raise SwapError("GAME_BUSY", "Another install, update or publish of this game is running.") from None
        yield


@contextmanager
def games_lock(games: Path, *, blocking: bool = True):
    folder = Path(games) / STATE
    folder.mkdir(exist_ok=True)
    with file_lock(folder / "games.lock", create_parent=False, blocking=blocking):
        yield


@contextmanager
def changes_open():
    """Hold off the factory reset while a change of the library's games runs (``changes.lock`` shared); ``GAME_BUSY``
    at once while a reset runs. Taken again by the same thread, it is already held."""
    with _changes(True, RESETTING, reentrant=True):
        yield


@contextmanager
def changes_paused():
    with _changes(False, BUSY_FOR_RESET):
        yield


@contextmanager
def _changes(shared: bool, busy: str, *, reentrant: bool = False):
    with ExitStack() as stack:
        try:
            stack.enter_context(
                file_lock(paths.runtime_dir() / CHANGES_LOCK, shared=shared, blocking=False, reentrant=reentrant)
            )
        except LockBusy:
            raise SwapError("GAME_BUSY", busy) from None
        yield


MAX_FOLDER_CHARS = 60


def unique_folder(games: Path, title: str, *, available=None) -> Path:
    """Letter case aside (a Mac's disk)."""
    name = (
        re.sub(r"[/\\:\x00-\x1f\x7f]", " ", title or "").strip().strip(".").strip()[:MAX_FOLDER_CHARS].strip() or "Game"
    )
    taken = {entry.casefold() for entry in os.listdir(games)}
    for number in range(1000):
        candidate = name if number == 0 else f"{name} ({number})"
        if candidate.casefold() not in taken and (available is None or available(games / candidate)):
            return games / candidate
    raise SwapError("NO_FOLDER", f"There are too many games named {name}.")


def fresh_folder(games: Path, title: str, registry) -> Path:
    """Under games_lock, skip missing games and saves that still own a library id."""
    entries = registry.load()["games"]

    def available(folder):
        identifier = game_id(folder)
        return identifier not in entries and not saves.review(registry.directory, identifier)

    return unique_folder(games, title, available=available)
