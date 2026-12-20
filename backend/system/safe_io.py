"""Shared stdlib-only filesystem helpers: no-follow reads, atomic writes, renames, hashing, and path checks."""

from __future__ import annotations

import ctypes
from functools import cache
import hashlib
import json
import os
import shutil
import stat
import sys
import tempfile
from pathlib import Path


def same_folder(left: Path | str | None, right: Path | str | None) -> bool:
    """Whether ``left`` and ``right`` refer to the same directory (by inode when both exist, else realpath)."""
    if not left or not right:
        return False
    try:
        return os.path.samefile(left, right)
    except (OSError, TypeError, ValueError):
        try:
            return os.path.realpath(left) == os.path.realpath(right)
        except (OSError, TypeError, ValueError):
            return False


def file_sha256(path: Path | str, *, chunk_size: int = 1 << 20) -> str:
    digest = hashlib.sha256()
    with Path(path).open("rb") as handle:
        for block in iter(lambda: handle.read(chunk_size), b""):
            digest.update(block)
    return digest.hexdigest()


def atomic_write_bytes(
    path: Path,
    data: bytes,
    *,
    replace: bool = True,
    create_parent: bool = True,
    mode: int | None = None,
    prefix: str | None = None,
    suffix: str = ".tmp",
    before_replace=None,
) -> None:
    """Publish complete bytes from a private sibling file. With replace=False the first writer wins."""
    target = Path(path)
    if create_parent:
        target.parent.mkdir(parents=True, exist_ok=True)
    fd, temporary = tempfile.mkstemp(
        dir=target.parent,
        prefix=f".{target.name}." if prefix is None else prefix,
        suffix=suffix,
    )
    replaced = False
    try:
        try:
            with os.fdopen(fd, "wb", closefd=False) as stream:
                stream.write(data)
        finally:
            os.close(fd)
        if mode is not None:
            os.chmod(temporary, mode)
        if before_replace is not None:
            before_replace()
        if replace:
            os.replace(temporary, target)
            replaced = True
        else:
            try:
                os.link(temporary, target)
            except FileExistsError:
                pass
    finally:
        if not replaced:
            Path(temporary).unlink(missing_ok=True)


def atomic_write_json(
    path: Path,
    data,
    *,
    indent: int | None = 2,
    sort_keys: bool = False,
    ensure_ascii: bool = True,
    create_parent: bool = True,
    prefix: str | None = None,
    suffix: str = ".tmp",
) -> None:
    """Serialize JSON to UTF-8 with a trailing newline and publish atomically."""
    payload = (json.dumps(data, indent=indent, sort_keys=sort_keys, ensure_ascii=ensure_ascii) + "\n").encode("utf-8")
    atomic_write_bytes(
        path,
        payload,
        create_parent=create_parent,
        prefix=prefix,
        suffix=suffix,
    )


class FileTooLarge(OSError):
    """A bounded read would exceed its caller's limit."""


def read_nofollow(path: Path, *, max_bytes: int) -> tuple[bytes, os.stat_result]:
    """Read a regular file and its metadata from the same descriptor. Never wait on a pipe."""
    fd = os.open(path, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK)
    try:
        info = os.fstat(fd)
        if not stat.S_ISREG(info.st_mode):
            raise OSError(f"Not a regular file: {path}")
        if info.st_size > max_bytes:
            raise FileTooLarge(f"File exceeds {max_bytes} bytes: {path}")
        with os.fdopen(fd, "rb", closefd=False) as stream:
            data = stream.read(max_bytes + 1)
        if len(data) > max_bytes:
            raise FileTooLarge(f"File exceeds {max_bytes} bytes: {path}")
        return data, info
    finally:
        os.close(fd)


@cache
def _rename_fn():
    libc = ctypes.CDLL(None, use_errno=True)
    if sys.platform == "darwin":
        rename, flag = libc.renameatx_np, 0x4  # RENAME_EXCL
    else:
        rename, flag = libc.renameat2, 1  # RENAME_NOREPLACE
    rename.argtypes = [ctypes.c_int, ctypes.c_char_p, ctypes.c_int, ctypes.c_char_p, ctypes.c_uint]
    rename.restype = ctypes.c_int
    return rename, flag


def rename_unoccupied(source: str, target: str, *, source_dir: int, target_dir: int) -> None:
    """An empty destination directory also counts as occupied."""
    rename, flag = _rename_fn()
    if rename(source_dir, os.fsencode(source), target_dir, os.fsencode(target), flag):
        error = ctypes.get_errno()
        raise OSError(error, os.strerror(error), target)


def remove_tree(path: Path) -> None:
    """Delete a tree, making read-only folders (from extracted archives) writable when a delete is refused."""

    def retry(function, failed, _info):
        try:
            parent = os.path.dirname(failed)
            # Only inside the tree being deleted: the folder that holds it is never made writable.
            if Path(parent).is_relative_to(path):
                os.chmod(parent, 0o700)
            if os.path.isdir(failed) and not os.path.islink(failed):
                os.chmod(failed, 0o700)
            function(failed)
        except OSError:
            pass

    if sys.version_info >= (3, 12):
        shutil.rmtree(path, onexc=retry)
    else:
        shutil.rmtree(path, onerror=retry)


def folder_bytes(path: Path) -> int:
    """Count bytes in a file or folder tree without following symlinks."""
    info = path.lstat()
    if not stat.S_ISDIR(info.st_mode):
        return info.st_size
    total = 0
    stack = [str(path)]
    while stack:
        current = stack.pop()
        with os.scandir(current) as entries:
            for entry in entries:
                entry_info = entry.stat(follow_symlinks=False)
                if stat.S_ISDIR(entry_info.st_mode):
                    stack.append(entry.path)
                else:
                    total += entry_info.st_size
    return total
