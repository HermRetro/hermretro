"""Shared stdlib-only POSIX file locking for backend features and the broker."""

from __future__ import annotations

import contextlib
import fcntl
import os
import stat
import threading
import time
from collections.abc import Iterator
from pathlib import Path

_held = threading.local()


class LockBusy(BlockingIOError):
    """The advisory lock is held by another open file description."""


def _acquire(fd: int, kind: int, *, blocking: bool, timeout: float | None, poll: float, target: Path) -> None:
    if timeout is None:
        try:
            fcntl.flock(fd, kind | (0 if blocking else fcntl.LOCK_NB))
        except BlockingIOError as error:
            raise LockBusy(error.errno, error.strerror or "Resource temporarily unavailable", str(target)) from None
        return
    deadline = time.monotonic() + timeout
    while True:
        try:
            fcntl.flock(fd, kind | fcntl.LOCK_NB)
            return
        except BlockingIOError as error:
            remaining = deadline - time.monotonic()
            if remaining <= 0:
                raise LockBusy(error.errno, error.strerror or "Resource temporarily unavailable", str(target)) from None
            time.sleep(min(poll, remaining))


@contextlib.contextmanager
def file_lock(
    path: Path,
    *,
    shared: bool = False,
    create: bool = True,
    create_parent: bool = True,
    blocking: bool = True,
    timeout: float | None = None,
    poll: float = 0.1,
    dir_mode: int | None = None,
    reentrant: bool = False,
) -> Iterator[int]:
    """Acquire an advisory ``fcntl.flock`` lock on ``path`` and release it on exit."""
    target = Path(path)
    if create and create_parent:
        if dir_mode is None:
            target.parent.mkdir(parents=True, exist_ok=True)
        else:
            target.parent.mkdir(mode=dir_mode, parents=True, exist_ok=True)
    flags = (os.O_RDONLY if shared else os.O_RDWR) | (os.O_CREAT if create else 0) | os.O_NOFOLLOW | os.O_NONBLOCK
    fd = os.open(target, flags, 0o600)
    try:
        info = os.fstat(fd)
        if not stat.S_ISREG(info.st_mode):
            raise OSError(f"Not a regular lock file: {target}")
        held = _held.__dict__.setdefault("locks", set()) if reentrant else None
        key = (info.st_dev, info.st_ino, shared) if reentrant else None
        if held is not None and key in held:
            yield fd
            return
        kind = fcntl.LOCK_SH if shared else fcntl.LOCK_EX
        _acquire(fd, kind, blocking=blocking, timeout=timeout, poll=poll, target=target)
        if held is not None:
            held.add(key)
        try:
            yield fd
        finally:
            if held is not None:
                held.discard(key)
            fcntl.flock(fd, fcntl.LOCK_UN)
    finally:
        os.close(fd)


def history_lock(data: Path, *, reset: bool = False):
    """The profile's history reset excludes snapshot and image writers, including moves between games.
    This lock lives outside every directory the reset removes. A busy reset refuses rather than waiting
    behind a writer that may need the broker the reset just stopped."""
    return file_lock(data / "history.lock", shared=not reset, blocking=not reset)
