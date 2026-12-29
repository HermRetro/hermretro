"""Read a bounded project file, then compile the validated track for hUGEDriver."""

from pathlib import Path

from ..instruments import SongError
from . import uge
from .pack import emit

MAX_BYTES = 4 * 1024 * 1024


def load(source):
    if isinstance(source, bytes):
        data = source
    else:
        with Path(source).open("rb") as file:
            data = file.read(MAX_BYTES + 1)
    if len(data) > MAX_BYTES:
        raise SongError("Tracker file exceeds 4 MiB")
    track = uge.read(data)
    track.check()
    return "uge", track


__all__ = ["emit", "load"]
