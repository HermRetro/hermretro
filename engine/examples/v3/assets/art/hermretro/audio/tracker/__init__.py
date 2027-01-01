"""Read a bounded project file, then compile the validated track for hUGEDriver."""

from pathlib import Path

from ..instruments import SongError
from . import mod, uge
from .pack import emit

MAX_BYTES = 4 * 1024 * 1024


def load(source, *, kind=None, convert=True):
    if type(convert) is not bool:
        raise SongError("Use True or False for MOD speed conversion")
    if isinstance(source, bytes):
        data = source
    else:
        kind = kind or Path(source).suffix.lower().lstrip(".")
        with Path(source).open("rb") as file:
            data = file.read(MAX_BYTES + 1)
    if len(data) > MAX_BYTES:
        raise SongError("Tracker file exceeds 4 MiB")
    if not kind:
        kind = "mod" if data[1080:1084] in mod.SIGNATURES else "uge"
    if kind not in ("uge", "mod"):
        raise SongError("Use a .uge tracker file or a four-channel .mod")
    track = uge.read(data) if kind == "uge" else mod.read(data, convert)
    track.check()
    return kind, track


__all__ = ["emit", "load"]
