"""Reconcile interrupted update, Go back and Keep both operations on a shelf read.

Before the incoming game has taken its place, undo exactly the recorded moves. Afterwards finish
the registration and slot transition. A Keep both can go forward only once the history transfer
has been acknowledged. Anything ambiguous stays in the change folder for the user.
"""

from __future__ import annotations

import hashlib
import json
import os
import re
from contextlib import ExitStack
from pathlib import Path

from ..game import layout, project, saves
from ..system import file_identity, safe_io
from ..system.capture_lock import capture_changes
from ..system.capture_staging import open_path
from ..system.locks import LockBusy, file_lock
from . import install_carry, install_journal as journal, install_locks, install_previous
from .install_locks import SwapError
from .install_carry import move_unoccupied as _move
from .install_journal import lock_path, require, stamp

_CHANGE = re.compile(r"(?P<name>[^.].*)-[0-9]{8}T[0-9]{6}Z(?:-[0-9]{1,3})?")


def recover(games: Path, registry, hold) -> list[str]:
    """Return unresolved folders. A live change owns the same locks, so skip it without waiting."""
    place = games / install_locks.STATE / journal.RECOVERED
    try:
        if not stamp(games) or not stamp(place.parent) or not stamp(place):
            return []
        games = games.resolve()
        folders = sorted((games / install_locks.STATE / journal.RECOVERED).iterdir())
    except ValueError:
        return []
    except OSError:
        return [str(place)]
    pending = []
    for folder in folders:
        try:
            if not _CHANGE.fullmatch(folder.name) or folder.is_symlink() or not folder.is_dir():
                continue
            if not stamp(folder / journal.RECEIPT, directory=False):
                if not stamp(folder / journal.DONE, directory=False) and any(
                    not (folder / name).is_symlink() and (folder / name).is_dir()
                    for name in ("incoming", "previous", "records", "old-slot")
                ):
                    pending.append(str(folder))
                continue
            _resume(games, folder, registry, hold)
        except LockBusy:
            continue
        except SwapError as error:
            if error.code != "GAME_BUSY":
                pending.append(str(folder))
        except Exception:
            # A missing receipt can also mean a concurrent operation has just finished.
            if not folder.is_symlink() and folder.exists() and not (folder / journal.DONE).is_file():
                pending.append(str(folder))
    return pending


def _journal_file(folder, name, limit):
    data, info = safe_io.read_nofollow(folder / name, max_bytes=limit)
    require(info.st_uid == os.getuid() and info.st_nlink == 1 and not info.st_mode & 0o077)
    return data


def _read(folder: Path):
    info = folder.lstat()
    require(info.st_uid == os.getuid() and not info.st_mode & 0o077)
    record = json.loads(_journal_file(folder, journal.RECEIPT, 16384))
    require(record["version"] in (1, 2) and file_identity.same(record["folder"], stamp(folder)))
    require(record["action"] in ("update", "restore", "reinstall"))
    require(type(record["keepBoth"]) is bool and type(record.get("registered", False)) is bool)
    require(layout.ID_PATTERN.fullmatch(record["identity"]))
    require(record["old"] != record["incoming"])
    # A remount can change btrfs's device number. Every object must still share W's disk.
    device = record["folder"][0]
    for item in ("folder", "old", "incoming", "lock", "slot"):
        if item == "slot" and record[item] is None:
            continue
        require(file_identity.is_inode(record[item]) and record[item][0] == device)
        record[item][0] = info.st_dev
    return record


def _game(games: Path, name: str) -> Path:
    require(name and not name.startswith(".") and Path(name).name == name)
    return games / name


def _registered(registry, root, identity):
    entry = registry.game_for_root(str(root))
    if entry is not None:
        require(entry["projectRoot"] == str(root) and entry["identity"] == identity)
    return entry


def _resume(games, folder, registry, hold):
    record = _read(folder)
    identity = record["identity"]
    root = _game(games, record["root"])
    require(_CHANGE.fullmatch(folder.name)["name"] == root.name)
    remix = None
    with ExitStack() as stack:
        stack.enter_context(install_locks.id_lock(games, identity, wait=0))
        if record["keepBoth"]:
            # Nothing before this checkpoint proves that the registry, saves and both history
            # listeners all finished transferring. Never replay those transfers on a guess.
            remix = _game(games, record["remix"])
            require(remix != root and layout.ID_PATTERN.fullmatch(record["remixIdentity"]))
            stack.enter_context(install_locks.id_lock(games, record["remixIdentity"], wait=0))
        for path in (root, remix):
            if path is not None:
                stamp(path)
                stack.enter_context(install_locks.root_lock(project.game_id(path)))
        require(record == _read(folder))
        slot = install_previous.slot_folder(games, identity)
        stamp(slot.parent)
        old, new = _locate(root, folder, slot, remix, record)
        live = new == root
        entry = _registered(registry, root, identity)
        if remix:
            require(_registered(registry, remix, record["remixIdentity"]) and (live or not entry))
        else:
            require(entry)
        if live and entry and not record.get("registered"):
            for field in ("lastBuild", "lastWebExport"):
                require((entry.get(field) or {}).get("t", 0) <= record["startedAt"])
        try:
            for path in (root, remix):
                if path is not None:
                    stack.enter_context(hold(path))
        except SwapError as error:
            # A hold can outlive a killed gateway. Show where the missing game is while we wait.
            if error.code == "GAME_BUSY" and not stamp(root):
                raise OSError("The game is away and its broker reservation is still active.") from error
            raise
        held = _lock_folder(old, new, record)
        fd = stack.enter_context(file_lock(lock_path(held), create=False, blocking=False, reentrant=True))
        info = os.fstat(fd)
        require([info.st_dev, info.st_ino] == record["lock"])
        if remix:
            # Unlike an ordinary swap, this one leaves the original lock with the edited copy.
            stack.enter_context(file_lock(lock_path(new), create_parent=False, blocking=False, reentrant=True))
        stack.enter_context(capture_changes())
        stack.enter_context(install_locks.games_lock(games, blocking=False))
        require(record == _read(folder) and (old, new) == _locate(root, folder, slot, remix, record))
        require(entry == _registered(registry, root, identity))
        if remix:
            require(_registered(registry, remix, record["remixIdentity"]))
        require(_lock_folder(old, new, record) == held)
        if live or remix:
            _finish(root, folder, old, new, slot, record, registry)
        else:
            _rollback(root, folder, old, new, slot, held, record)
        # Keep superseded copies in W. No interrupted change authorizes recursively deleting
        # a tree that could now contain someone else's edits.
        _move(folder / journal.RECEIPT, folder / journal.DONE)


def _locate(root, folder, slot, remix, record):
    old, new = folder / "previous", folder / "incoming"
    here, previous, incoming = stamp(root), stamp(old), stamp(new)
    kept, retired = stamp(slot), stamp(folder / "old-slot")
    if here == record["old"] and not incoming and record["action"] == "restore":
        require(kept == record["incoming"] and not record.get("registered"))
        new = slot  # Before taking the slot, or a second stop just after returning it.
    elif here == record["incoming"]:
        require(not incoming)
        new = root
    else:
        require(incoming == record["incoming"] and not record.get("registered"))
    if remix:
        require(not previous and stamp(remix) == record["old"] and here in (None, record["incoming"]))
        old = remix
    elif here == record["old"]:
        require(not previous)
        old = root
    elif kept == record["old"]:
        require(not previous and new == root and record["action"] == "update")
        old = slot
    else:
        require(previous == record["old"] and here in (None, record["incoming"]))
    if record["action"] == "restore":
        require(not retired and (not kept or new == slot) and record["slot"] == record["incoming"])
    elif retired:
        require(retired == record["slot"] and kept in (None, record["old"]))
    else:
        require((None if old == slot else kept) == record["slot"])
    require(journal.provenance(new) == record["newInstall"])
    require(layout.game_identity(new, bounded=True) == record["identity"])
    if remix:
        require(stamp(old / layout.STATE_DIR) and layout.game_identity(old, bounded=True) == record["remixIdentity"])
    else:
        require(journal.provenance(old) == record["oldInstall"])
        require(layout.game_identity(old, bounded=True) == record["identity"])
    return old, new


def _lock_folder(old, new, record):
    """The original folder lock can already have followed the incoming copy."""
    require(record["lock"])
    if stamp(lock_path(old), directory=False) == record["lock"]:
        return old
    require(not record["keepBoth"] and stamp(lock_path(new), directory=False) == record["lock"])
    return new


def _item(path: Path):
    with open_path(path.parent) as parent:
        try:
            info = os.stat(path.name, dir_fd=parent, follow_symlinks=False)
        except FileNotFoundError:
            return None
        return info.st_dev, info.st_ino


def _undo_moves(folder, old, new, record):
    raw = _journal_file(folder, journal.MOVES, 4 << 20)
    if record["version"] == 2:
        header, separator, raw = raw.partition(b"\n")
        require(separator)
        digest = json.loads(header)
    else:
        # Older changes have no verifiable log until the first carry is complete.
        digest = record["carryDigest"]
    require(hashlib.sha256(raw).hexdigest() == digest)
    if old == folder / "previous" or "carryDigest" in record:
        require(record["carryDigest"] == digest)
    moves = []
    for line in raw.splitlines():
        source, target, device, inode = json.loads(line)
        require(file_identity.is_inode([device, inode]))
        device = record["folder"][0]
        here, there = Path(source), Path(target)
        for path in (here, there):
            require(path.parts and not path.is_absolute() and ".." not in path.parts)
        require(install_carry.carried(old, here) and install_carry.carried(new, there))
        here, there = old / here, new / there
        before, after = _item(here), _item(there)
        if before == (device, inode) and after is None:
            continue  # stopped just before this rename, or while undoing an earlier failure
        require(before is None and after == (device, inode))
        moves.append((there, here))
    for source, target in reversed(moves):
        _move(source, target)


def _rollback(root, folder, old, new, slot, held, record):
    if held == new:
        require(not stamp(lock_path(old), directory=False))
    _undo_moves(folder, old, new, record)
    if held == new:
        _move(lock_path(new), lock_path(old))
    if old != root:
        _move(old, root)
    if record["action"] == "restore" and new != slot:
        _move(new, slot)
    elif record["action"] == "update":
        _retire_record(root, folder, record["identity"])


def _slot_record(root, identity):
    data, _ = safe_io.read_nofollow(root / layout.STATE_DIR / layout.SLOT_FILE, max_bytes=1 << 20)
    kept = json.loads(data)
    require(kept and kept["identity"] == identity)
    return kept


def _retire_record(root, folder, identity):
    path = root / layout.STATE_DIR / layout.SLOT_FILE
    if stamp(path, directory=False):
        _slot_record(root, identity)
        _move(path, folder / layout.SLOT_FILE)


def _prepare_save(root, record, registry):
    expected = record["save"]
    if not expected:
        return
    identifier = project.game_id(root)
    live = saves.snapshot(registry.directory, identifier)
    if live != expected["after"]:
        require(live == ("" if record["keepBoth"] else expected["before"]))
        wanted = saves.read_backup(registry.directory, identifier, expected["after"])
        if live:
            saves.read_backup(registry.directory, identifier, live)
        return lambda: saves.restore_snapshot(registry.directory, identifier, wanted)


def _finish(root, folder, old, new, slot, record, registry):
    restore = record["action"] == "restore"
    keep = record["action"] == "update" and old != slot
    if keep and not record["keepBoth"]:
        _slot_record(old, record["identity"])
    if not record.get("registered"):
        kept = _slot_record(new, record["identity"]) if restore else {}
        if record["save"]:
            approved = kept["batterySave"] if restore else record["save"]["before"]
            require(approved == record["save"]["after"])
        elif restore:
            require("batterySave" not in kept)
        restore_save = _prepare_save(root, record, registry)
        if new != root:
            _move(new, root)
        if restore_save:
            restore_save()
        if not record["keepBoth"]:
            stamp(root / "build")
            install_carry.carry(old, root, [], [])
            registry.forget_builds(str(root))
        build = install_previous.restored_build(root, kept.get("lastBuild")) if restore else None
        require(registry.upsert(str(root), build=build))
        record["registered"] = True
        journal.write(folder, record)
    if keep:
        if stamp(slot):
            _move(slot, folder / "old-slot")
        if not record["keepBoth"] and install_previous.restorable(old):
            slot.parent.mkdir(exist_ok=True)
            _move(old, slot)
    if restore:
        _retire_record(root, folder, record["identity"])
