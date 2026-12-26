"""A clip of the Chromatic while it is recorded: a hidden folder in the game's captures, so what was stored survives a
crash and moves with the game. Its file is ``pieces`` while more can come and ``media`` once the clip is being saved."""

from __future__ import annotations

import fcntl
import logging
import os
import re
import secrets
import shutil
import stat
import time
from contextlib import ExitStack, contextmanager, suppress
from datetime import UTC, datetime
from pathlib import Path

from ..system import capture_lock, capture_staging as staging
from . import mp4
from .captures import (
    CaptureMedia,
    CaptureRoot,
    capture_directory,
    captures_dir,
    clear_clip_sidecar,
    list_captures,
    publish_capture,
)
from .frame import PlayerError

__all__ = ["ClipError", "append", "begin", "finish", "instance"]

FOLDER = ".clip-"
MAX_BYTES = 2 * 1024**3
ABANDONED_SECONDS = 60
# In Capture Lab on Apple silicon, the Chromatic's USB clicks arrived 39–41 ms before their flashes.
MAC_SOUND_DELAY = 0.040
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


@contextmanager
def _open(folder: int, name: str):
    fd = os.open(name, os.O_RDWR | os.O_NOFOLLOW | os.O_NONBLOCK, dir_fd=folder)
    with os.fdopen(fd, "r+b") as stream:
        info = os.fstat(fd)
        if not stat.S_ISREG(info.st_mode) or info.st_nlink != 1:
            raise OSError("Expected an unshared recording file.")
        if info.st_size > MAX_BYTES:
            raise ClipError("OVER", "The recording is too large.")
        yield stream


def instance(root: Path, identifier: str) -> str:
    return CaptureRoot.inspect(root, identifier).instance()


def _destination(root: Path, identifier: str, expected: str | None) -> CaptureRoot:
    place = CaptureRoot.inspect(root, identifier)
    if expected is not None and expected != place.instance():
        raise ClipError("GAME_CHANGED", "The game changed before saving.")
    return place


def begin(root: Path, identifier: str, *, last30: bool = False, mac: bool = False, expected: str | None = None) -> str:
    clip = secrets.token_hex(16)
    with capture_lock.capture_changes(), ExitStack() as held:
        place = _destination(root, identifier, expected)
        captures = held.enter_context(capture_directory(place, identifier, create=True))
        os.mkdir(FOLDER + clip, 0o700, dir_fd=captures)
        with _folder(place, identifier, clip) as (_, folder):
            if last30:
                staging.new_file(folder, "last30", "wb").close()
            if mac:
                staging.new_file(folder, "mac", "wb").close()
            staging.new_file(folder, "pieces", "wb").close()
    return clip


def append(root: Path, identifier: str, clip: str, at: int, piece: bytes, *, expected: str | None = None) -> None:
    """Store ``piece`` at ``at``. One whose answer was lost can be sent again."""
    with capture_lock.capture_changes(), ExitStack() as held:
        place = _destination(root, identifier, expected)
        try:
            _, folder = held.enter_context(_folder(place, identifier, clip))
            stream = held.enter_context(_open(folder, "pieces"))
        except FileNotFoundError as error:
            raise ClipError("OVER", "This recording has ended.") from error
        size = stream.seek(0, os.SEEK_END)
        if at > size:
            raise ClipError("OVER", "A part of the recording is missing.")
        if at + len(piece) > MAX_BYTES:
            raise ClipError("OVER", "The recording is too large.")
        if at < size:
            stream.seek(at)
            overlap = min(len(piece), size - at)
            if stream.read(overlap) != piece[:overlap]:
                raise ClipError("OVER", "A stored part of the recording differs.")
            piece = piece[overlap:]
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
            _save(root, identifier, folder.name.removeprefix(FOLDER), quiet_before=abandoned)
        except (PlayerError, OSError):
            logger.warning("hermretro: a recording of the Chromatic is not saved yet", exc_info=True)


def _quiet(folder: int, before: float) -> bool:
    return os.fstat(folder).st_mtime < before and all(
        os.stat(name, dir_fd=folder, follow_symlinks=False).st_mtime < before for name in os.listdir(folder)
    )


def _save(root: Path, identifier: str, clip: str, *, quiet_before: float | None = None) -> None:
    place = CaptureRoot.inspect(root, identifier)
    with ExitStack() as held:
        with capture_lock.capture_changes() as asked:
            try:
                captures, folder = held.enter_context(_folder(place, identifier, clip))
            except FileNotFoundError:
                return
            if quiet_before is not None and not _quiet(folder, quiet_before):
                return
            try:
                fcntl.flock(folder, fcntl.LOCK_EX | fcntl.LOCK_NB)
            except BlockingIOError as error:
                raise ClipError("BUSY", "The recording is being saved.") from error
            try:
                os.rename("pieces", "media", src_dir_fd=folder, dst_dir_fd=folder)
                sealed = True
            except FileNotFoundError:
                sealed = "media" in os.listdir(folder)
                if sealed:
                    clear_clip_sidecar(captures, identifier, clip)
            staging.unlink(folder, "metadata")
        if sealed:
            _publish(place, identifier, clip, folder, asked)
        shutil.rmtree(FOLDER + clip, ignore_errors=True, dir_fd=captures)


def _publish(place: CaptureRoot, identifier: str, clip: str, folder: int, asked: bytes) -> None:
    with _open(folder, "media") as stream:
        created = datetime.fromtimestamp(os.fstat(stream.fileno()).st_mtime, UTC)
        markers = os.listdir(folder)
        with suppress(mp4.Unsupported):
            if not mp4.make_ordinary(
                stream,
                last_seconds=30 if "last30" in markers else None,
                sound_delay=MAC_SOUND_DELAY if "mac" in markers else 0,
            ):
                return
        media, extra = CaptureMedia(folder, stream), {"clip": clip}
        publish_capture(place, identifier, media, "video", "video/mp4", METADATA, asked, extra=extra, created=created)
