"""Participate in the Chromatic and HermRetro Engine project lock protocol without loading an engine."""

from contextlib import contextmanager
from datetime import datetime, UTC
import hashlib
import json
import os
from pathlib import Path
import socket
import stat
import uuid

from ..system import safe_io


class RestoreConflict(OSError):
    """Restore lost to another writer."""


def _lock_path(root: Path) -> Path:
    # This shared location and key are part of both engines' on-disk protocol, independent of TMPDIR.
    uid = os.geteuid()
    folder = Path("/tmp").resolve(strict=True) / f"codex-gb-studio-resource-locks-v1-{uid}"
    folder.mkdir(mode=0o700, exist_ok=True)
    info = folder.lstat()
    if not stat.S_ISDIR(info.st_mode) or info.st_uid != uid or info.st_mode & 0o077:
        raise RestoreConflict("The project lock directory must be private.")
    key = hashlib.sha256(b"project-root\0" + str(root).encode()).hexdigest()
    return folder / f"{key}.lock"


@contextmanager
def project_writer_lock(root):
    """Publish a complete v2 owner record. Leave recovery of dead owners to engine writers."""
    root = Path(root)
    canonical = root.resolve(strict=True)
    if not canonical.is_dir() or canonical != root:
        raise RestoreConflict("The project folder changed.")
    lock = _lock_path(canonical)
    token = str(uuid.uuid4())
    pending = lock.with_name(f"{lock.name}.{token}.pending")
    record = {
        "version": 2,
        "scope": "project",
        "token": token,
        "pid": os.getpid(),
        "hostname": socket.gethostname(),
        "acquiredAt": datetime.now(UTC).isoformat(timespec="milliseconds").replace("+00:00", "Z"),
    }
    payload = json.dumps(record).encode()
    with os.fdopen(os.open(pending, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600), "wb") as owner:
        try:
            owner.write(payload)
            owner.flush()
            os.fsync(owner.fileno())
            os.link(pending, lock, follow_symlinks=False)
        except FileExistsError as error:
            raise RestoreConflict("The project is locked. Try restoring the image again shortly.") from error
        finally:
            pending.unlink()
        try:
            if root.resolve(strict=True) != canonical:
                raise RestoreConflict("The project folder changed.")
            yield
        finally:
            raw, info = safe_io.read_nofollow(lock, max_bytes=1024)
            if raw != payload or info.st_nlink != 1 or not os.path.samestat(info, os.fstat(owner.fileno())):
                raise RestoreConflict("The project lock changed.")
            if not os.path.samestat(info, lock.lstat()):
                raise RestoreConflict("The project lock changed.")
            lock.unlink()
