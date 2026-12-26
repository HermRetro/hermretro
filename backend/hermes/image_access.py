"""Access to pictures explicitly delivered to a studio session."""

import hashlib
import json
import os
import threading
from contextlib import contextmanager
from contextvars import ContextVar
from pathlib import Path

from . import host

_recipient = ContextVar("studio_frame_recipient", default=None)

# Tool-generated images and emulator frames are scoped to the receiving chat.
# Retain file identities, never image data or a blanket grant to the cache.
_images_lock = threading.Lock()
_grants = {}


def _stamp(info):
    return info.st_dev, info.st_ino, info.st_size, info.st_mtime_ns, info.st_ctime_ns


def _identity(path: Path):
    if not path.is_absolute() or path.resolve(strict=True) != path:
        return None
    info = path.lstat()
    if not path.is_file() or info.st_nlink != 1:
        return None
    return _stamp(info)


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


def _grant(session_id, path, identity, digest=None):
    with _images_lock:
        _grants[session_id, path] = (identity, digest)
        if len(_grants) > 1024:
            _grants.pop(next(iter(_grants)))


def rotate(old_session_id=None, session_id=None, **_kwargs):
    if not old_session_id or not session_id or old_session_id == session_id:
        return
    with _images_lock:
        for recipient, path in list(_grants):
            if recipient == old_session_id:
                _grants[session_id, path] = _grants.pop((recipient, path))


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
                _grant(session, path, identity, record["sha256"])


def generated(session_id: str, path: Path) -> bool:
    with _images_lock:
        grant = _grants.get((session_id, path))
    if not grant:
        return False
    known, digest = grant
    try:
        current = _identity(path)
        if digest is None:
            return current == known
        # Cache hits refresh mtime for eviction. Verify the published frame instead.
        if not current or current[:3] != known[:3]:
            return False
        with os.fdopen(os.open(path, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK), "rb") as stream:
            info = os.fstat(stream.fileno())
            if (info.st_dev, info.st_ino, info.st_size) != known[:3] or info.st_nlink != 1:
                return False
            return hashlib.file_digest(stream, "sha256").hexdigest() == digest
    except (OSError, RuntimeError):
        return False


def read_generated(session_id: str, path: Path, limit: int) -> bytes | None:
    """Read only the file this chat received, including if it changed after tool authorization."""
    with _images_lock:
        grant = _grants.get((session_id, path))
    if not grant:
        return None
    known, digest = grant
    try:
        current = _identity(path)
        if not current or current[2] > limit or current[:3] != known[:3]:
            return None
        if digest is None and current != known:
            return None
        with os.fdopen(os.open(path, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK), "rb") as stream:
            if _stamp(os.fstat(stream.fileno())) != current:
                return None
            data = stream.read(current[2])
            if len(data) != current[2] or _stamp(os.fstat(stream.fileno())) != current:
                return None
            if digest is not None and hashlib.sha256(data).hexdigest() != digest:
                return None
            return data
    except (OSError, RuntimeError):
        return None
