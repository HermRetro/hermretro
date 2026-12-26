"""A clip of the Chromatic while it is recorded: a hidden folder in the game's captures, so what was stored survives a
crash and moves with the game. Its file is ``pieces`` while more can come and ``media`` once the clip is being saved."""

from __future__ import annotations

import fcntl
import logging
import os
import re
import secrets
import shutil
import time
from contextlib import ExitStack, contextmanager, suppress
from datetime import UTC, datetime
from pathlib import Path

from ..system import capture_lock, capture_staging as staging
from . import mp4
from .captures import CaptureMedia, CaptureRoot, capture_directory, captures_dir, list_captures, publish_capture
from .frame import PlayerError

__all__ = ["ClipError", "append", "begin", "finish"]

FOLDER = ".clip-"
MAX_BYTES = 2 * 1024**3
ABANDONED_SECONDS = 60
METADATA = {"schemaVersion": 1, "source": "chromatic", "width": 640, "height": 576}

logger = logging.getLogger(__name__)


class ClipError(PlayerError):
    def __init__(self, code: str, message: str):
        super().__init__(message)
        self.code = code


@contextmanager
def _folder(place: CaptureRoot, identifier: str, clip: str):
    """The captures folder and the clip's, both open."""
    if not re.fullmatch("[0-9a-f]{32}", clip):
        raise ClipError("OVER", "Unknown recording.")
    with capture_directory(place, identifier, create=False) as captures:
        folder = os.open(FOLDER + clip, staging.READ_DIRECTORY, dir_fd=captures)
        try:
            yield captures, folder
        finally:
            os.close(folder)


def _open(folder: int, name: str):
    return os.fdopen(os.open(name, os.O_RDWR | os.O_NOFOLLOW, dir_fd=folder), "r+b")


def begin(root: Path, identifier: str, *, last30: bool = False) -> str:
    clip = secrets.token_hex(16)
    place = CaptureRoot.inspect(root, identifier)
    with capture_lock.capture_changes(), capture_directory(place, identifier, create=True) as captures:
        os.mkdir(FOLDER + clip, 0o700, dir_fd=captures)
        with _folder(place, identifier, clip) as (_, folder):
            if last30:
                staging.new_file(folder, "last30", "wb").close()
            staging.new_file(folder, "pieces", "wb").close()
    return clip


def append(root: Path, identifier: str, clip: str, at: int, piece: bytes) -> None:
    """Store ``piece`` at ``at``. One whose answer was lost can be sent again."""
    place = CaptureRoot.inspect(root, identifier)
    with capture_lock.capture_changes(), ExitStack() as held:
        try:
            _, folder = held.enter_context(_folder(place, identifier, clip))
            stream = held.enter_context(_open(folder, "pieces"))
        except FileNotFoundError as error:
            raise ClipError("OVER", "This recording has ended.") from error
        if at > stream.seek(0, os.SEEK_END):
            raise ClipError("OVER", "A part of the recording is missing.")
        if at + len(piece) > MAX_BYTES:
            raise ClipError("OVER", "The recording is too large.")
        stream.seek(at)
        stream.write(piece)


def finish(root: Path, identifier: str, clip: str) -> str:
    """The saved clip's path, also when it was saved before."""
    _save(root, identifier, clip)
    for capture in list_captures(root, identifier):
        if capture["clip"] == clip:
            return capture["path"]
    raise ClipError("NOTHING", "Nothing was recorded.")


def recover(root: Path, identifier: str) -> None:
    """Save the clips a crash left behind. One that fails is tried again the next time."""
    abandoned = time.time() - ABANDONED_SECONDS
    for folder in list(captures_dir(root, identifier).glob(FOLDER + "*")):
        try:
            if max(path.lstat().st_mtime for path in (folder, *folder.iterdir())) < abandoned:
                _save(root, identifier, folder.name.removeprefix(FOLDER))
        except (PlayerError, OSError):
            logger.warning("hermretro: a recording of the Chromatic is not saved yet", exc_info=True)


def _save(root: Path, identifier: str, clip: str) -> None:
    place = CaptureRoot.inspect(root, identifier)
    with ExitStack() as held:
        with capture_lock.capture_changes() as asked:
            try:
                captures, folder = held.enter_context(_folder(place, identifier, clip))
            except FileNotFoundError:
                return
            try:
                fcntl.flock(folder, fcntl.LOCK_EX | fcntl.LOCK_NB)
            except BlockingIOError as error:
                raise ClipError("BUSY", "The recording is being saved.") from error
            with suppress(FileNotFoundError):
                os.rename("pieces", "media", src_dir_fd=folder, dst_dir_fd=folder)
            staging.unlink(folder, "metadata")
        _publish(place, identifier, clip, folder, asked)
        shutil.rmtree(FOLDER + clip, ignore_errors=True, dir_fd=captures)


def _publish(place: CaptureRoot, identifier: str, clip: str, folder: int, asked: bytes) -> None:
    try:
        media = _open(folder, "media")
    except FileNotFoundError:  # saved already, before a crash
        return
    with media as stream:
        created = datetime.fromtimestamp(os.fstat(stream.fileno()).st_mtime, UTC)
        with suppress(mp4.Unsupported):
            if not mp4.make_ordinary(stream, last_seconds=30 if "last30" in os.listdir(folder) else None):
                return
        media, extra = CaptureMedia(folder, stream), {"clip": clip}
        publish_capture(place, identifier, media, "video", "video/mp4", METADATA, asked, extra=extra, created=created)
