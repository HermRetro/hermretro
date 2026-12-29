"""Nothing is deleted or overwritten until the new state is in place (move aside, put the new in place, remove the old
last): a failure or a stop leaves at most an extra copy, never a lost file. Inside the reservation the lock order is id
lock, library path lock, hold, folder lock (the caller's ``game_card.folder_lock``), games lock.
``backend/library/README.md`` ("Changing an installed game") has every step and what a stop after it leaves.
"""

from __future__ import annotations

import os
import shutil
import time
from contextlib import ExitStack
from pathlib import Path

from ...hermes import host
from ...system.locks import history_lock
from ...system.capture_staging import cancel_copies
from ...system.capture_lock import capture_changes
from ...system.events import listeners_ready
from ...library.gateway import announce
from .. import SwapError, install_journal, install_locks, install_previous
from ...game import game_card, layout, licence, play
from . import install_saves
from ..install_carry import RECORDS, carry, undo

__all__ = ["replace"]


class Change:
    """One change's folder ``W`` (backend/install/README.md#changing-an-installed-game): ``incoming`` (the
    version going in), ``previous`` (the version going out) and ``old_slot`` (the previous version an update
    retires)."""

    def __init__(self, root: Path, what: str):
        self.root, self.games, self.what = Path(root), Path(root).parent, what
        place = self.games / install_locks.STATE / install_journal.RECOVERED
        install_journal.stamp(place.parent)
        install_journal.stamp(place)
        place.mkdir(parents=True, exist_ok=True)
        stamp = time.strftime("%Y%m%dT%H%M%SZ", time.gmtime())
        for number in range(1, 1000):
            folder = place / f"{self.root.name}-{stamp}{'' if number == 1 else f'-{number}'}"
            try:
                folder.mkdir(mode=0o700)
                break
            except FileExistsError:
                continue
        else:
            raise OSError("No free folder for the change.")
        self.folder = folder
        self.incoming, self.previous, self.old_slot = folder / "incoming", folder / "previous", folder / "old-slot"

    def begin(self, staged: Path | None, *, keep_both=False, target=None, keep_slot=False) -> None:
        try:
            self.record = install_journal.start(self, staged, keep_both=keep_both, target=target, keep_slot=keep_slot)
            if staged is not None:
                os.rename(staged, self.incoming)
        except Exception:
            self.drop()
            raise
        if staged is None:
            _take_slot(self)

    def checkpoint(self, **fields) -> None:
        self.record.update(fields)
        install_journal.write(self.folder, self.record)

    def drop(self) -> None:
        """Called only once it holds nothing of the user's."""
        shutil.rmtree(self.folder, ignore_errors=True)

    def kept(self, sentence: str, error: Exception | None = None) -> SwapError:
        failure = SwapError(
            "RECOVERY_NEEDED", f"{sentence} What it left is kept at {self.folder}.", kept=str(self.folder)
        )
        if error is not None:
            failure.__cause__ = error
        return failure


def replace(root: Path, staged: Path, registry, *, slot: dict | None, target=None) -> dict:
    """``slot``: the old version's ``slot.json`` record (``install_previous.slot_record``) for an update or Take
    theirs; Reinstall (None) keeps no previous version."""
    kept: list[str] = []
    with capture_changes():
        install_saves.prepare(registry, root, target or {})
        change = Change(root, "update")
        change.begin(staged, keep_slot=slot is not None, target=target)
        _swap_folders(change, slot, False, kept)
    return _finish_swap(change, registry, kept, slot=slot)


def restore(root: Path, registry, *, build, target=None) -> dict:
    """``build(root)``: the build record the restored version gets (``install_previous``)."""
    kept: list[str] = []
    with capture_changes():
        restore_save = install_saves.prepare(registry, root, target or {})
        change = Change(root, "previous version")
        change.begin(None, target=target)
        _swap_folders(change, None, True, kept, restore_save)
    return _finish_swap(change, registry, kept, build=build)


def _swap_folders(change: Change, slot: dict | None, from_slot: bool, kept: list[str], restore_save=None) -> None:
    root, moved, swapped = change.root, install_journal.Moves(change), []
    try:
        if slot is not None:  # 0: what the old version holds of the library, before the library forgets it
            layout.write_state(root, layout.SLOT_FILE, slot)
        carry(root, change.incoming, moved, kept)  # 1: the user's files into the new version
        (change.incoming / layout.STATE_DIR).mkdir(exist_ok=True)
        change.checkpoint(carryDigest=moved.digest.hexdigest())
        with install_locks.games_lock(change.games):  # 2: the swap, back to back
            os.rename(root, change.previous)
            swapped.append("aside")
            os.replace(_lock_file(change.previous), _lock_file(change.incoming))  # the lock follows the game
            swapped.append("lock")
            os.rename(change.incoming, root)
            if restore_save is not None:
                swapped.append("incoming")
                restore_save()
    except Exception as error:
        raise _undo_swap(change, moved, swapped, slot is not None, from_slot, error) from error
    try:
        carry(change.previous, root, [], kept)  # 3: anything written into the old folder after step 1
    except Exception as error:
        raise change.kept(f"The {change.what} is in place, but the change could not finish.", error) from error


def _finish_swap(change: Change, registry, kept: list[str], *, slot: dict | None = None, build=None) -> dict:
    root = change.root
    try:
        registry.forget_builds(str(root))  # 4: the library
        registry.upsert(str(root), build=build(root) if build is not None else None)
        change.checkpoint(registered=True)
    except Exception as error:
        raise change.kept(f"The {change.what} is in place, but the change could not finish.", error) from error
    try:
        if slot is not None:  # 5: the old version is the previous one now
            _keep_previous(change, slot["identity"])
        (root / layout.STATE_DIR / layout.SLOT_FILE).unlink(missing_ok=True)  # 6: a restored slot's own record
    except Exception as error:
        raise change.kept(
            f"The {change.what} is in place, but the previous version could not be kept.", error
        ) from error
    change.drop()
    return {"kept": kept}


def _undo_swap(change: Change, moved: list, swapped: list, wrote_slot: bool, from_slot: bool, error) -> SwapError:
    """Put everything back after a failure in steps 0 to 2, in reverse. ``SWAP_FAILED`` (nothing was changed) only
    when every move was undone; otherwise ``RECOVERY_NEEDED`` naming ``W``, which keeps what could not go back."""
    stuck = []
    for step, undo_step in (
        ("incoming", lambda: os.rename(change.root, change.incoming)),
        ("lock", lambda: os.replace(_lock_file(change.incoming), _lock_file(change.previous))),
        ("aside", lambda: os.rename(change.previous, change.root)),
    ):
        if step in swapped:
            try:
                undo_step()
            except OSError:
                if step == "incoming":
                    return change.kept("The previous version is in place but its save could not be restored.", error)
                stuck.append(step)
    stuck += undo(moved)
    if wrote_slot and not stuck:
        (change.root / layout.STATE_DIR / layout.SLOT_FILE).unlink(missing_ok=True)
    if from_slot and not stuck:
        stuck += _put_slot_back(change)
    if stuck:
        return change.kept(
            f"The {change.what} could not be put in place ({error}), and not all of it could be undone.", error
        )
    change.drop()
    return SwapError("SWAP_FAILED", f"The {change.what} could not be put in place ({error}); nothing was changed.")


def _keep_previous(change: Change, identity: str) -> None:
    """Step 5: retire the previous version kept so far (``W/old-slot``, removed with ``W``), then keep the version that
    went out if it has a playable ROM or was installed as an unbuilt project."""
    slot = install_previous.slot_folder(change.games, identity)
    if slot.exists():
        os.rename(slot, change.old_slot)
    if install_previous.restorable(change.previous):
        slot.parent.mkdir(parents=True, exist_ok=True)
        os.rename(change.previous, slot)


def _take_slot(change: Change) -> None:
    """Go back's step 0: the slot into ``W/incoming`` before anything moves, so the user's files carried into it are in
    ``W`` (never in a slot a later update deletes)."""
    with install_locks.games_lock(change.games):
        try:
            os.rename(
                install_previous.slot_folder(change.games, layout.game_identity(change.root) or ""),
                change.incoming,
            )
        except OSError:
            change.drop()
            raise


def _put_slot_back(change: Change) -> list:
    try:
        os.rename(change.incoming, install_previous.slot_folder(change.games, layout.game_identity(change.root) or ""))
        return []
    except OSError:
        return ["slot"]


def _lock_file(folder: Path) -> Path:
    return folder / layout.STATE_DIR / game_card.LOCK_FILE


def keep_both(root: Path, registry, *, staged: Path | None = None, build=None, target=None) -> dict:
    """The records it rewrites are copied into ``W/records`` first, and put back from there if it fails before the
    remix is registered at its new name, or when a listener of ``library.game_moved`` fails: then everything moves back
    (``_undo_transfer``), so the other version takes the old place only once the remix's history and image versions are
    its own."""
    if not listeners_ready():
        raise SwapError("SWAP_FAILED", "The game history could not be loaded. Nothing was changed.")
    stored = game_card.load(root).get("title")  # read before anything moves: a card edited by hand may hold anything
    title = edited_title(stored if isinstance(stored, str) and stored.strip() else root.name)
    with history_lock(host.data_dir()), capture_changes():
        restore_save = install_saves.prepare(registry, root, target or {}, remix=True)
        change = Change(root, "update" if staged is not None else "previous version")
        change.begin(staged, keep_both=True, target=target)
        identity, remix = _move_remix(change, registry, from_slot=staged is None, title=title)
        if restore_save is not None:
            try:
                restore_save()
            except OSError as error:
                raise change.kept(
                    f"Both games are in place ({root} and {remix}), but the save could not be restored.", error
                ) from error
    try:
        registry.upsert(str(root), build=build(root) if build is not None else None)  # 5
        change.checkpoint(registered=True)
        if staged is not None and install_previous.slot_folder(change.games, identity).exists():
            os.rename(
                install_previous.slot_folder(change.games, identity), change.old_slot
            )  # an update retires the previous version
        (root / layout.STATE_DIR / layout.SLOT_FILE).unlink(missing_ok=True)
    except Exception as error:
        raise change.kept(
            f"Both games are in place ({root} and your edited copy {remix}), but the change could not finish.", error
        ) from error
    change.drop()  # 6
    return {"remix": str(remix)}


def _move_remix(change: Change, registry, *, from_slot: bool, title: str) -> tuple[str | None, Path]:
    root = change.root
    identity = layout.game_identity(root)
    saved = {}
    try:  # 0 and 1: the remix's records first, then its own identity
        saved = _records(change)
        cancel_copies(root / "captures")
        make_own(root, title)  # named apart from the other version on the shelf
    except Exception as error:
        raise _undo_identity(change, saved, from_slot, error) from error
    with install_locks.games_lock(change.games):
        remix = install_locks.unique_folder(change.games, title)
        try:
            os.rename(root, remix)  # 2: the remix to its new name
        except Exception as error:
            raise _undo_identity(change, saved, from_slot, error) from error
        try:
            moved = registry.move(str(root), str(remix))  # 3: its library entry follows it
        except Exception as error:
            raise _undo_move(change, remix, saved, from_slot, error) from error
        transfers = ExitStack()
        if moved and announce.game_moved(
            old=moved[0],
            new=moved[1],
            old_root=str(root),
            new_root=str(remix),
            identity=identity,
            on_undo=transfers.callback,
        ):
            raise _undo_transfer(change, registry, remix, transfers, saved, from_slot)
        try:
            change.checkpoint(remix=remix.name, remixIdentity=layout.game_identity(remix, bounded=True))
            os.rename(change.incoming, root)  # 4: the other version in the old place
        except Exception as error:
            raise change.kept(
                f"Your edited copy is now {remix}, a game of your own, but the other version could not be put in place.",
                error,
            ) from error
    return identity, remix


def make_own(root: Path, title: str) -> None:
    kept_rom = play.rom_only_record(root)
    if kept_rom is not None:
        play.keep_rom(root, kept_rom)
    layout.write_state(root, layout.IMPORTED_FILE, layout.state(root, layout.INSTALL_FILE))
    layout.new_identity(root, fresh_changelog=False)
    if game_card.load(root):
        game_card.set_fields(root, {"title": title})


def edited_title(title: str) -> str:
    suffix = " (edited)"
    return title.strip()[: game_card.LIMITS["title"][1] - len(suffix)].rstrip() + suffix


def _undo_identity(change: Change, saved: dict, from_slot: bool, error) -> SwapError:
    """A failure before the remix was registered elsewhere: its records put back, the copy is the old game again (and a
    go back's slot goes back to its place). ``RECOVERY_NEEDED`` naming ``W``, which keeps the records' copies, when
    any of it could not go back."""
    stuck = _put_back(saved)
    if from_slot and not stuck:
        stuck += _put_slot_back(change)
    if stuck:
        return change.kept(
            f"The {change.what} could not be put in place ({error}), and not all of it could be undone.", error
        )
    change.drop()
    return SwapError("SWAP_FAILED", f"The {change.what} could not be put in place ({error}); nothing was changed.")


def _undo_move(change: Change, remix: Path, saved: dict, from_slot: bool, error) -> SwapError:
    """The library could not follow the remix to its new name: it goes back to the place the library names (so no
    other game takes its entry, and with it its chat), and is the old game again."""
    try:
        os.rename(remix, change.root)
    except OSError:
        return change.kept(f"Your edited copy is at {remix}, but the library could not record it there.", error)
    return _undo_identity(change, saved, from_slot, error)


def _undo_transfer(
    change: Change, registry, remix: Path, transfers: ExitStack, saved: dict, from_slot: bool
) -> SwapError:
    """A move listener failed during step 3. Restore the folder and records before moving the library entry,
    which takes the identity on disk. Undo only completed transfers, in reverse order. If any part fails,
    report ``RECOVERY_NEEDED`` with the location of each part. The other version stays in ``W`` throughout."""
    error = RuntimeError("its build history or image versions could not move with your edited copy")
    try:
        os.rename(remix, change.root)
    except OSError as failure:
        return change.kept(
            f"Your edited copy is now {remix}, but its build history or image versions could not move with it.", failure
        )
    stuck = _put_back(saved)
    try:
        registry.move(str(remix), str(change.root))
    except Exception as failure:
        return change.kept(
            f"Your edited copy is back at {change.root}, but the library still names it at {remix}.", failure
        )
    try:
        transfers.close()
    except Exception as failure:
        stuck.append(str(failure))
    if stuck:
        return change.kept(
            f"The {change.what} could not be put in place ({error}), and not all of it could be undone: your edited "
            f"copy is back at {change.root}, and some of its build history or image versions may still be filed under "
            f"{remix}.",
            error,
        )
    return _undo_identity(change, {}, from_slot, error)


def _records(change: Change) -> dict:
    """The files Keep both's records and ``new_identity`` rewrite (its ``ensure`` can write ``LICENSE``), copied as
    they are now into ``W/records``: ``{file: its copy}``, the copy None for a file that is missing."""
    root, place = change.root, change.folder / "records"
    files = [
        root / game_card.CARD_FILE,
        root / "CHANGELOG.md",
        root / licence.LICENSE_FILE,
        *(root / layout.STATE_DIR / name for name in RECORDS),
    ]
    saved = {}
    for path in files:
        saved[path] = None
        if path.is_file():
            copy = place / path.relative_to(root)
            copy.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(path, copy)
            saved[path] = copy
    return saved


def _put_back(saved: dict) -> list:
    """Each record as it was, its copy renamed over it (one step: never half written) or, missing before, removed.
    What could not go back, by name; its copy stays in ``W``."""
    stuck = []
    for path, copy in saved.items():
        try:
            if copy is None:
                path.unlink(missing_ok=True)
            else:
                os.replace(copy, path)
        except OSError:
            stuck.append(path.name)
    return stuck
