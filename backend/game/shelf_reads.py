"""Small, versioned file reads for the shelf. Mutations and strict reads go straight to disk."""

from __future__ import annotations

import json
import os
from collections import OrderedDict
from contextlib import contextmanager
from contextvars import ContextVar
from pathlib import Path
from stat import S_ISREG
import threading

from ..system import capture_staging

__all__ = ["clone_json", "read_json", "reading", "stamp"]

_active = ContextVar("shelf_reads", default=False)
_project = ContextVar("shelf_project", default=None)
_MAX_TEXT_BYTES = 256 * 1024
_UNSET = object()


@contextmanager
def reading(enabled: bool = True):
    token = _active.set(enabled)
    project = _project.set(None)
    try:
        yield
    finally:
        _project.reset(project)
        _active.reset(token)


def stamp(info: os.stat_result) -> tuple[int, ...]:
    """Detect replacement, in-place edits, restored mtimes and changes in access permissions."""
    return info.st_dev, info.st_ino, info.st_mode, info.st_mtime_ns, info.st_ctime_ns, info.st_size


def project_file(root: Path, find) -> Path | None:
    """Title, layout and build checks ask for the same descriptor many times per shelf row.
    Keep just that path, scoped to this read. A changed directory must be scanned again."""
    if not _active.get():
        return find(root)
    try:
        revision = stamp(root.stat())
    except OSError:
        return find(root)
    previous = _project.get()
    if previous and previous[0] == root and previous[1] == revision:
        return previous[2]
    found = find(root)
    if found is not None:
        _project.set((root, revision, found))
    return found


class _FileChanged(OSError):
    pass


def _regular_text(path: Path, limit: int, revision: tuple[int, ...], directory: int | None = None) -> str:
    flags = os.O_RDONLY | os.O_NONBLOCK
    if directory is not None:
        flags |= os.O_NOFOLLOW
    fd = os.open(path if directory is None else path.name, flags, dir_fd=directory)
    try:
        info = os.fstat(fd)
        if not S_ISREG(info.st_mode) or info.st_size > limit or stamp(info) != revision:
            raise _FileChanged("The record changed before it could be read")
        with os.fdopen(fd, "rb", closefd=False) as handle:
            value = handle.read(info.st_size + 1)
        if len(value) != info.st_size or stamp(os.fstat(fd)) != revision:
            raise _FileChanged("The record changed while being read")
    finally:
        os.close(fd)
    return value.decode("utf-8").replace("\r\n", "\n").replace("\r", "\n")


_TEXT_CACHE_LOCK = threading.Lock()
_TEXT_CACHE: OrderedDict[tuple[Path, int, tuple[int, ...]], str] = OrderedDict()
_JSON_CACHE: OrderedDict[tuple[Path, int, tuple[int, ...]], object] = OrderedDict()
_TEXT_CACHE_MAX = 1024


def clone_json(value):
    kind = type(value)
    if kind is dict:
        return {k: clone_json(v) for k, v in value.items()}
    if kind is list:
        return [clone_json(item) for item in value]
    return value


def _cached_text(path: Path, limit: int, revision: tuple[int, ...], directory: int | None = None) -> str:
    key = (path, limit, revision)
    with _TEXT_CACHE_LOCK:
        cached = _TEXT_CACHE.get(key)
        if cached is not None:
            _TEXT_CACHE.move_to_end(key)
            return cached
    text = _regular_text(path, limit, revision, directory)
    with _TEXT_CACHE_LOCK:
        _TEXT_CACHE[key] = text
        _TEXT_CACHE.move_to_end(key)
        while len(_TEXT_CACHE) > _TEXT_CACHE_MAX:
            _TEXT_CACHE.popitem(last=False)
    return text


def _cached_json(path: Path, limit: int, revision: tuple[int, ...], directory: int | None = None):
    key = (path, limit, revision)
    with _TEXT_CACHE_LOCK:
        cached = _JSON_CACHE.get(key)
        if cached is not None:
            _JSON_CACHE.move_to_end(key)
            return cached
    parsed = json.loads(_regular_text(path, limit, revision, directory))
    with _TEXT_CACHE_LOCK:
        _JSON_CACHE[key] = parsed
        _JSON_CACHE.move_to_end(key)
        while len(_JSON_CACHE) > _TEXT_CACHE_MAX:
            _JSON_CACHE.popitem(last=False)
    return parsed


def _select_key(parsed, path: Path, key):
    if key is _UNSET:
        return parsed
    if not isinstance(parsed, dict):
        raise ValueError(f"{path} is not a JSON object.")
    return parsed.get(key)


def read_text(path: Path, info: os.stat_result | None = None) -> str:
    if _active.get():
        info = path.stat() if info is None else info
        if S_ISREG(info.st_mode) and info.st_size <= _MAX_TEXT_BYTES:
            try:
                return _cached_text(path, _MAX_TEXT_BYTES, stamp(info))
            except _FileChanged:
                pass
    return path.read_text(encoding="utf-8")


def read_json(path: Path, info: os.stat_result | None = None, *, key=_UNSET):
    if _active.get():
        info = path.stat() if info is None else info
        if S_ISREG(info.st_mode) and info.st_size <= _MAX_TEXT_BYTES:
            try:
                parsed = _cached_json(path, _MAX_TEXT_BYTES, stamp(info))
                return clone_json(_select_key(parsed, path, key))
            except _FileChanged:
                pass
    return _select_key(json.loads(path.read_text(encoding="utf-8")), path, key)


def _open_record_directory(path: Path) -> int:
    flags = getattr(os, "O_SEARCH", getattr(os, "O_PATH", os.O_RDONLY)) | os.O_DIRECTORY | os.O_NOFOLLOW
    return os.open(path, flags)


def _record_info(directory: int | None, name: str | Path) -> os.stat_result | None:
    try:
        return os.stat(name, dir_fd=directory, follow_symlinks=False)
    except FileNotFoundError:
        return None


def _record_revision(path: Path, limit: int, info: os.stat_result | None) -> tuple[int, ...] | None:
    if info is None:
        return None
    if not S_ISREG(info.st_mode) or info.st_size > limit:
        raise OSError(f"Expected a bounded regular file for {path.name}")
    return stamp(info)


def _record_text(path: Path, limit: int, directory: int, info: os.stat_result | None, *, cached: bool) -> str | None:
    revision = _record_revision(path, limit, info)
    if revision is None:
        return None
    reader = _cached_text if cached and info.st_size <= _MAX_TEXT_BYTES else _regular_text
    return reader(path, limit, revision, directory)


def record_text(path: Path, limit: int) -> str | None:
    """Read a provenance record relative to the game's own state directory. Only absence returns None."""
    try:
        directory = _open_record_directory(path.parent)
    except FileNotFoundError:
        return None
    try:
        info = _record_info(directory, path.name)
        return _record_text(path, limit, directory, info, cached=_active.get())
    finally:
        os.close(directory)


def _read_record_json(path: Path, limit: int, directory: int, key=_UNSET):
    info = _record_info(directory, path.name)
    revision = _record_revision(path, limit, info)
    if revision is None:
        return None
    if _active.get() and info.st_size <= _MAX_TEXT_BYTES:
        parsed = _cached_json(path, limit, revision, directory)
        return clone_json(_select_key(parsed, path, key))
    return _select_key(json.loads(_regular_text(path, limit, revision, directory)), path, key)


def record_json(path: Path, limit: int):
    """Read and parse a JSON provenance record relative to the game's state directory. Only absence returns None."""
    try:
        directory = _open_record_directory(path.parent)
    except FileNotFoundError:
        return None
    try:
        return _read_record_json(path, limit, directory)
    finally:
        os.close(directory)


def source_field(path: Path, limit: int, key: str):
    """Read one field of a nested source record without traversing links inside the project."""
    with capture_staging.open_path(path.parent) as directory:
        return _read_record_json(path, limit, directory, key)


@contextmanager
def stable_records(folder: Path):
    """Read related records from one directory and provide a verifier that needs only stat calls."""
    directory = _open_record_directory(folder)
    try:
        published = stamp(os.fstat(directory))
        revisions = {}

        def read(name: str, limit: int) -> str | None:
            info = _record_info(directory, name)
            revisions[name] = stamp(info) if info is not None else None
            return _record_text(folder / name, limit, directory, info, cached=False)

        def check_directory():
            if stamp(folder.lstat()) != published:
                raise _FileChanged("The record directory changed while it was in use")

        def verify():
            check_directory()
            for name, revision in revisions.items():
                current = _record_info(None, folder / name)
                if (stamp(current) if current is not None else None) != revision:
                    raise _FileChanged("The record changed while it was in use")
            check_directory()

        yield read, verify
        verify()
    finally:
        os.close(directory)
