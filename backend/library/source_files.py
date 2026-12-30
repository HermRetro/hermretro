"""Pinned, single-link file access shared by project helpers and component copies."""

import errno
import hashlib
import os
import secrets
import stat
from pathlib import Path

from ..system import capture_staging, safe_io

MAX_FILE = 16 << 20


def read(path: Path, limit=MAX_FILE) -> bytes:
    with capture_staging.open_path(path.parent) as folder:
        return _read_at(folder, path.name, limit)


def _read_at(folder, name, limit=MAX_FILE):
    flags = os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK
    fd = os.open(name, flags, dir_fd=folder)
    try:
        info = os.fstat(fd)
        # Plugin discovery descends into directories. fdopen would reject one
        # before taking ownership of the descriptor.
        if stat.S_ISDIR(info.st_mode):
            raise IsADirectoryError(errno.EISDIR, os.strerror(errno.EISDIR), name)
        if not stat.S_ISREG(info.st_mode) or info.st_nlink != 1 or info.st_size > limit:
            raise ValueError("Expected an ordinary single-link file within the size limit.")
        with os.fdopen(fd, "rb", closefd=False) as stream:
            data = stream.read(limit + 1)
        if len(data) > limit:
            raise ValueError("A project file grew during the copy.")
        return data
    finally:
        os.close(fd)


def write(path, data, original=None):
    """Pin every parent before making a sibling. A new file can never replace a concurrent edit."""
    with capture_staging.open_path(path.parent, create=True) as folder:
        temporary = ".source-" + secrets.token_hex(16)
        fd = os.open(temporary, os.O_WRONLY | os.O_CREAT | os.O_EXCL, 0o600, dir_fd=folder)
        try:
            with os.fdopen(fd, "wb") as stream:
                stream.write(data)
            if original is None:
                safe_io.rename_unoccupied(temporary, path.name, source_dir=folder, target_dir=folder)
            else:
                if hashlib.sha256(_read_at(folder, path.name)).digest() != original:
                    raise ValueError("A file changed before it could be written.")
                os.replace(temporary, path.name, src_dir_fd=folder, dst_dir_fd=folder)
        finally:
            capture_staging.unlink(folder, temporary)


def remove(path, expected):
    """Move aside first so a concurrent replacement is never deleted by name."""
    with capture_staging.open_path(path.parent) as folder:
        temporary = ".remove-" + secrets.token_hex(16)
        safe_io.rename_unoccupied(path.name, temporary, source_dir=folder, target_dir=folder)
        try:
            if _read_at(folder, temporary) != expected:
                raise ValueError(f"{path.name} changed before removal.")
            os.unlink(temporary, dir_fd=folder)
        except Exception:
            safe_io.rename_unoccupied(temporary, path.name, source_dir=folder, target_dir=folder)
            raise


def _change(path, previous, replacement):
    if replacement is None:
        remove(path, previous)
    else:
        write(path, replacement, hashlib.sha256(previous).digest() if previous is not None else None)


def apply_changes(changes):
    """Apply ordered (path, previous, replacement) edits, rolling back only our own bytes.

    A missing file is None. Every operation checks its expected contents, including
    when undoing a write. Concurrent changes survive rollback and are reported.
    """
    done = []
    try:
        for path, previous, replacement in changes:
            if previous != replacement:
                _change(path, previous, replacement)
                done.append((path, replacement, previous))
    except Exception as error:
        failures = []
        for path, written, original in reversed(done):
            try:
                _change(path, written, original)
            except (OSError, ValueError) as failure:
                failures.append(f"{path.name} ({failure})")
        if failures:
            detail = ", ".join(failures[:5])
            raise ValueError(f"{error}. Could not restore {detail}. Check these files before retrying.") from error
        raise
