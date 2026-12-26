"""Recent gallery listings can supply a basename, never a file or permission to serve it."""

import os
import re
import sys
import threading

from ..system import host_os

MAX_GAMES = 2
MAX_NAMES = 8192
MAX_NAME_BYTES = 1024 * 1024
_listings = {}
_lock = threading.Lock()


def directory_stamp(directory: int) -> tuple[int, ...]:
    # A rename can change the UUID even if the volume still accepts the old spelling.
    info = os.fstat(directory)
    return info.st_dev, info.st_ino, info.st_mtime_ns, info.st_ctime_ns


def remember(identifier: str, stamp: tuple[int, ...], newest_first: list[dict]) -> None:
    names = {}
    remaining = MAX_NAME_BYTES
    for row in newest_first[:MAX_NAMES]:
        remaining -= sys.getsizeof(row["file"])
        if remaining < 0:
            break
        names[row["id"]] = row["file"]
    with _lock:
        _listings.pop(identifier, None)
        _listings[identifier] = stamp, names
        if len(_listings) > MAX_GAMES:
            del _listings[next(iter(_listings))]


def lookup(directory: int, identifier: str, cid: str) -> str | None:
    stamp = directory_stamp(directory)
    with _lock:
        listing = _listings.get(identifier)
    if listing is None or listing[0] != stamp:
        return None
    return listing[1].get(cid)


def _confirmed(directory: int, name: str, info: os.stat_result, open_regular) -> bool:
    # Restrict the probe to names without canonical Unicode aliases (K has the Kelvin sign).
    if not re.fullmatch(r"[a-zA-JL-Z0-9_.-]+", name):
        return False
    alternate = name.swapcase()  # Every supported extension contains a letter.
    try:
        other = os.stat(alternate, dir_fd=directory, follow_symlinks=False)
    except FileNotFoundError:
        return True
    if not host_os.MACOS or not os.path.samestat(info, other):
        return False
    # Ask through the alternate spelling so echoing the lookup path cannot confirm the hint.
    with open_regular(directory, alternate) as (stream, opened):
        return os.path.samestat(info, opened) and host_os.open_file_name(stream.fileno()) == name


def check_spelling(directory: int, name: str, info: os.stat_result, open_regular) -> None:
    """An unchanged directory stamp can hide a case-only or normalization-only rename."""
    try:
        if _confirmed(directory, name, info, open_regular):
            return
    except OSError:
        pass
    with os.scandir(directory) as entries:
        if not any(entry.name == name for entry in entries):
            raise FileNotFoundError(name)
