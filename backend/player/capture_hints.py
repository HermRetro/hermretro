"""Recent gallery listings can supply a basename, never a file or permission to serve it."""

import os
import threading

MAX_GAMES = 2
MAX_NAMES = 8192
_listings = {}
_lock = threading.Lock()


def directory_stamp(directory: int) -> tuple[int, ...]:
    # A rename can change the UUID even if the volume still accepts the old spelling.
    info = os.fstat(directory)
    return info.st_dev, info.st_ino, info.st_mtime_ns, info.st_ctime_ns


def remember(identifier: str, stamp: tuple[int, ...], newest_first: list[dict]) -> None:
    names = {row["id"]: row["file"] for row in newest_first[:MAX_NAMES]}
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
