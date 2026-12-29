"""A library game's battery save: the cartridge RAM its player last wrote, ``<library>/saves/<id>.sav``, outside the
game's folder so it is never published or installed with it. Every name is reached from the library folder's descriptor
without following a link, and a save is read only from a plain file with one name. Its revision names the game's folder
and the bytes, so a write that names the revision it replaces never lands on another game's slot or over newer
progress; it is published under the captures' fence, which deletion and the Games reset hold.
"""

from __future__ import annotations

import hashlib
import os
import re
import secrets
import stat
from contextlib import contextmanager
from pathlib import Path

from ..system import capture_lock, capture_staging as staging
from .project import valid_id

__all__ = [
    "MAX_SAVE_BYTES",
    "SaveChanged",
    "battery_save",
    "keep_battery_save",
    "move",
    "remove",
    "review",
    "save_epoch",
    "snapshot",
    "read_backup",
    "restore_snapshot",
]

# The most cartridge RAM a header names: 16 banks of 8 KiB.
MAX_SAVE_BYTES = 128 * 1024
FOLDER = "saves"
_FILE = os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK


class SaveChanged(Exception):
    """The game, its save or the library changed since the player read the save."""


def _name(identifier: str) -> str:
    return f"{identifier}.sav"


@contextmanager
def _folder(library: Path, *, create: bool = False):
    with staging.open_path(Path(os.path.realpath(library))) as parent:
        folder = staging.open_child(parent, FOLDER, create=create, flags=staging.READ_DIRECTORY, mode=0o700)
        try:
            yield folder
        finally:
            os.close(folder)


def _read(folder: int, name: str) -> bytes:
    """Only an absent save can start an empty slot. Never issue a blank revision for unreadable progress."""
    fd = os.open(name, _FILE, dir_fd=folder)
    with os.fdopen(fd, "rb") as stream:
        info = os.fstat(fd)
        data = stream.read(MAX_SAVE_BYTES + 1) if stat.S_ISREG(info.st_mode) and info.st_nlink == 1 else b""
    if not (0 < len(data) == info.st_size <= MAX_SAVE_BYTES):
        raise OSError("Invalid battery save.")
    return data


def snapshot(library: Path, identifier: str, *, backup: bool = False) -> str:
    """Fingerprint the live save. Only actual absence means no save. Back up under capture_changes before a swap."""
    if not valid_id(identifier):
        raise OSError("Invalid game id.")
    data = _held(library, identifier)
    if not data:
        return ""
    digest = hashlib.sha256(data).hexdigest()
    if backup:
        with _folder(library) as folder:
            name = f"{identifier}.{digest}.sav"
            try:
                saved = _read(folder, name)
            except FileNotFoundError:
                _write(folder, name, data, durable=True)
                saved = _read(folder, name)
            if saved != data:
                raise OSError("Could not verify the battery save backup.")
    return digest


def read_backup(library: Path, identifier: str, digest: str) -> bytes:
    """Read only this game's private, content-addressed backup. The empty marker records an absent save."""
    if digest == "":
        return b""
    if not valid_id(identifier) or not isinstance(digest, str) or not re.fullmatch(r"[0-9a-f]{64}", digest):
        raise OSError("Invalid battery save backup.")
    with _folder(library) as folder:
        data = _read(folder, f"{identifier}.{digest}.sav")
    if hashlib.sha256(data).hexdigest() != digest:
        raise OSError("Damaged battery save backup.")
    return data


def restore_snapshot(library: Path, identifier: str, data: bytes) -> None:
    """Under capture_changes, after backing up the outgoing progress and swapping the game's folder."""
    if not valid_id(identifier) or len(data) > MAX_SAVE_BYTES:
        raise OSError("Invalid battery save.")
    with _folder(library, create=True) as folder:
        if data:
            _write(folder, _name(identifier), data)
        else:
            staging.unlink(folder, _name(identifier))


def _held(library: Path, identifier: str) -> bytes:
    try:
        with _folder(library) as folder:
            return _read(folder, _name(identifier))
    except FileNotFoundError:
        return b""


def _write(folder: int, name: str, data: bytes, *, durable: bool = False) -> None:
    os.fchmod(folder, 0o700)
    temporary = f".{name}.{secrets.token_hex(8)}.tmp"
    fd = os.open(temporary, os.O_WRONLY | os.O_CREAT | os.O_EXCL | os.O_NOFOLLOW, 0o600, dir_fd=folder)
    try:
        with os.fdopen(fd, "wb") as stream:
            stream.write(data)
            if durable:
                stream.flush()
                os.fsync(fd)
        os.replace(temporary, name, src_dir_fd=folder, dst_dir_fd=folder)
    finally:
        staging.unlink(folder, temporary)


def _owner(registry, identifier: str) -> str | None:
    """The folder of the game the library has under ``identifier`` now."""
    entry = registry.get(identifier)
    if entry is None:
        return None
    try:
        info = os.stat(entry["projectRoot"])
    except FileNotFoundError:
        return None
    return f"{info.st_dev}:{info.st_ino}"


def _revision(owner: str, data: bytes) -> str:
    return hashlib.sha256(owner.encode() + b"\0" + data).hexdigest()


def battery_save(registry, identifier: str) -> tuple[bytes, str] | None:
    """The game's save (empty without one) and its revision; None for a game the library does not have."""
    if not valid_id(identifier):
        return None
    owner = _owner(registry, identifier)
    if owner is None:
        return None
    data = _held(registry.directory, identifier)
    return data, _revision(owner, data)


def save_epoch() -> bytes:
    """The Games reset's epoch, taken before an upload is read."""
    return capture_lock.epoch(capture_lock.SAVES)


def keep_battery_save(registry, identifier: str, data: bytes, revision: str, epoch: bytes) -> str:
    """Keep ``data`` in place of the save at ``revision`` and answer its new revision. ``epoch``: ``save_epoch()`` taken
    before the upload was read. Raises ``SaveChanged`` when the game, its save or the library changed."""
    if not valid_id(identifier) or not 0 < len(data) <= MAX_SAVE_BYTES:
        raise ValueError("Not a battery save.")
    with capture_lock.capture_changes(part=capture_lock.SAVES) as current, registry.locked():
        owner = _owner(registry, identifier) if current == epoch else None
        held = _held(registry.directory, identifier) if owner else b""
        if owner is None or _revision(owner, held) != revision:
            raise SaveChanged("This game's save changed since its player opened.")
        if data != held:
            with _folder(registry.directory, create=True) as folder:
                _write(folder, _name(identifier), data)
        return _revision(owner, data)


def move(library: Path, old: str, new: str) -> bool:
    """Keep both moves live progress to the remix. Rollback backups belong to the original installation."""
    try:
        with _folder(library) as folder:
            os.rename(_name(old), _name(new), src_dir_fd=folder, dst_dir_fd=folder)
    except FileNotFoundError:
        return False
    return True


def _names(folder: int, identifier: str) -> list[str]:
    if not valid_id(identifier):
        raise OSError("Invalid game id.")
    pattern = re.compile(rf"{identifier}(?:\.[0-9a-f]{{64}})?\.sav")
    return sorted(name for name in os.listdir(folder) if pattern.fullmatch(name))


def review(library: Path, identifier: str) -> str:
    """Fingerprint everything remove would unlink, including unreadable saves, without following a link."""
    records = []
    try:
        with _folder(library) as folder:
            for name in _names(folder, identifier):
                try:
                    info = os.stat(name, dir_fd=folder, follow_symlinks=False)
                except FileNotFoundError:
                    continue
                records.append((name, info.st_dev, info.st_ino, info.st_size, info.st_mtime_ns, info.st_ctime_ns))
    except FileNotFoundError:
        return ""
    return hashlib.sha256(repr(records).encode()).hexdigest() if records else ""


def remove(library: Path, identifier: str) -> None:
    try:
        with _folder(library) as folder:
            for name in _names(folder, identifier):
                staging.unlink(folder, name)
    except FileNotFoundError:
        pass
