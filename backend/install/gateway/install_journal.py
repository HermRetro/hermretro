"""The small durable record of a folder swap. Paths in it are relative to the game or the games folder.
Directory identities survive renames, even when two copies have the same game id and install record.
"""

from __future__ import annotations

import hashlib
import json
import os
import stat
import time
from pathlib import Path

from ...game import game_card, layout
from ...system import file_identity, safe_io
from .. import install_previous

RECEIPT = "change.json"
MOVES = "carry.jsonl"
DONE = "resolved.json"
RECOVERED = "recovered"


def require(condition) -> None:
    if not condition:
        raise ValueError("The interrupted game change no longer matches its records.")


def stamp(path: Path, *, directory=True) -> list[int] | None:
    """An absent path is different from an unexpected kind of file or an unreadable one."""
    try:
        info = path.lstat()
    except FileNotFoundError:
        return None
    require(stat.S_ISDIR(info.st_mode) if directory else stat.S_ISREG(info.st_mode) and info.st_nlink == 1)
    return file_identity.inode(info)


def provenance(root: Path) -> str:
    require(stamp(root / layout.STATE_DIR))
    data, _ = safe_io.read_nofollow(root / layout.STATE_DIR / layout.INSTALL_FILE, max_bytes=1 << 20)
    return hashlib.sha256(data).hexdigest()


def lock_path(root: Path) -> Path:
    return root / layout.STATE_DIR / game_card.LOCK_FILE


def _sync(path: Path) -> None:
    fd = os.open(path, os.O_RDONLY | os.O_NOFOLLOW)
    try:
        os.fsync(fd)
    finally:
        os.close(fd)


def write(folder: Path, data: dict) -> None:
    safe_io.atomic_write_bytes(folder / RECEIPT, json.dumps(data).encode(), create_parent=False)
    _sync(folder / RECEIPT)
    _sync(folder)


def start(change, staged: Path | None, *, keep_both=False, target=None, keep_slot=False) -> dict:
    """Before taking a previous version or moving any of the user's files."""
    root = change.root
    identity = layout.game_identity(root, bounded=True)
    require(identity)
    slot = install_previous.slot_folder(change.games, identity)
    stamp(slot.parent)
    incoming = staged if staged is not None else slot
    save = None
    if target and "saveRevision" in target:
        save = {"before": target["saveRevision"], "after": target.get("previousSave", target["saveRevision"])}
    record = {
        "version": 1,
        "startedAt": time.time(),
        "root": root.name,
        "identity": identity,
        "folder": stamp(change.folder),
        "old": stamp(root),
        "incoming": stamp(incoming),
        "oldInstall": provenance(root),
        "newInstall": provenance(incoming),
        "lock": stamp(lock_path(root), directory=False),
        "slot": stamp(slot),
        "action": "restore" if staged is None else "update" if keep_slot or keep_both else "reinstall",
        "keepBoth": keep_both,
        "save": save,
    }
    if not keep_both:
        (change.folder / MOVES).touch(mode=0o600, exist_ok=False)
    write(change.folder, record)
    return record


class Moves(list):
    """In-memory undo list for ordinary failures, plus a write-ahead list for a killed gateway.
    Only the first carry needs undo. The second pass always goes forward.
    """

    def __init__(self, change):
        super().__init__()
        self.change = change
        self.digest = hashlib.sha256()

    def before_move(self, source: Path, target: Path) -> None:
        info = source.lstat()
        move = [
            str(source.relative_to(self.change.root)),
            str(target.relative_to(self.change.incoming)),
            info.st_dev,
            info.st_ino,
        ]
        fd = os.open(self.change.folder / MOVES, os.O_WRONLY | os.O_APPEND | os.O_NOFOLLOW)
        with os.fdopen(fd, "ab") as stream:
            row = (json.dumps(move) + "\n").encode()
            stream.write(row)
            self.digest.update(row)
