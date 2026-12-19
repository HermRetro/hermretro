"""Access to pictures explicitly delivered to a studio session."""

import json
import threading
from contextlib import contextmanager
from contextvars import ContextVar
from pathlib import Path

from . import host

_recipient = ContextVar("studio_frame_recipient", default=None)

# Tool-generated images and emulator frames are scoped to the receiving chat.
# Retain file identities, never image data or a blanket grant to the cache.
_images_lock = threading.Lock()
_generated = {}


def _identity(path: Path):
    if not path.is_absolute() or path.resolve(strict=True) != path:
        return None
    info = path.lstat()
    if not path.is_file() or info.st_nlink != 1:
        return None
    return info.st_dev, info.st_ino, info.st_size, info.st_mtime_ns


def remember(tool_name=None, result=None, session_id=None, **_kwargs):
    if tool_name != "image_generate" or not session_id:
        return
    try:
        answer = json.loads(result) if isinstance(result, str) else result
        path = Path(answer["image"])
        folder = (host.profile_home() / "cache/generated/images").resolve()
        if path.parent != folder or not (identity := _identity(path)):
            return
        _grant(session_id, path, identity)
    except (OSError, ValueError, KeyError, TypeError, RuntimeError):
        return


def _grant(session_id, path, identity):
    with _images_lock:
        _generated[session_id, path] = identity
        if len(_generated) > 1024:
            _generated.pop(next(iter(_generated)))


@contextmanager
def delivering(session_id):
    token = _recipient.set(session_id)
    try:
        yield
    finally:
        _recipient.reset(token)


def frames(records):
    if session := _recipient.get():
        for record in records:
            path = Path(record["path"])
            if identity := _identity(path):
                _grant(session, path, identity)


def generated(session_id: str, path: Path) -> bool:
    with _images_lock:
        known = _generated.get((session_id, path))
    return known is not None and known == _identity(path)
