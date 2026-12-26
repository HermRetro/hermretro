"""Locked, atomic JSON storage for the game library registry."""

from __future__ import annotations

import json
import threading
from collections import OrderedDict
from contextlib import contextmanager
from functools import cached_property
from pathlib import Path
from stat import S_ISREG

from ..game import ownership, shelf_reads
from ..system.locks import file_lock
from ..system.safe_io import atomic_write_bytes as atomic_write

VERSION = 1

_CACHE_LOCK = threading.Lock()
_CACHE: OrderedDict[tuple[Path, tuple[int, ...]], _Snapshot] = OrderedDict()
_CACHE_MAX = 16


def encode_registry(data: dict) -> bytes:
    return json.dumps(data, indent=1, sort_keys=True).encode()


def keep_private(directory: Path) -> None:
    """Folders 0700 and files 0600 in ``directory``, following no link."""
    try:
        for path in (directory, *directory.rglob("*")):
            if not path.is_symlink():
                path.chmod(0o700 if path.is_dir() else 0o600)
    except OSError:
        pass


class RegistryError(OSError):
    """The library exists but could not be read safely."""


class _Snapshot:
    """One parsed registry. Keep its mutable records private and resolve folders only at use time."""

    def __init__(self, data: dict):
        self.data = data

    @cached_property
    def root_paths(self):
        return ownership.root_paths(self.data["games"])


class RegistryStore:
    """File-locked read/write persistence for ``games.json``."""

    def __init__(self, directory: Path):
        self.directory = Path(directory)
        self.path = self.directory / "games.json"
        self.lock_path = self.directory / "games.lock"

    @contextmanager
    def locked(self):
        self.directory.mkdir(mode=0o700, parents=True, exist_ok=True)
        with file_lock(self.lock_path):
            yield

    def load(self) -> dict:
        """Read the registry, defaulting only for an absent file and fields older registries omit."""
        return self._read()

    def root_identities(self) -> set[tuple[int, int]]:
        return ownership.root_identities(self._read(paths_only=True))

    def _read(self, *, paths_only=False):
        try:
            try:
                info = self.path.lstat()
            except FileNotFoundError:
                return () if paths_only else {"version": VERSION, "games": {}, "presentations": [], "pending": {}}
            if not S_ISREG(info.st_mode):
                info = self.path.stat()
                if not S_ISREG(info.st_mode):
                    raise ValueError("The registry is not a regular file.")
            key = (self.path, shelf_reads.stamp(info))
            with _CACHE_LOCK:
                cached = _CACHE.get(key)
                if cached is not None:
                    _CACHE.move_to_end(key)
                    return cached.root_paths if paths_only else shelf_reads.clone_json(cached.data)
            data = json.loads(self.path.read_text(encoding="utf-8"))
            if not isinstance(data, dict) or not isinstance(data.get("games"), dict):
                raise ValueError("Expected a registry with a games object.")
            version = data.get("version", VERSION)
            if type(version) is not int or version != VERSION:
                raise ValueError(f"Unsupported registry version: {version!r}.")
            if not isinstance(data.get("presentations", []), list) or not isinstance(data.get("pending", {}), dict):
                raise ValueError("Invalid presentations or pending records.")
        except (OSError, ValueError, RecursionError) as error:
            raise RegistryError(f"Could not read the game library at {self.path}: {error}") from error
        # Preserve unknown keys and individual records, even if a reader skips malformed metadata.
        parsed = {"version": VERSION, "presentations": [], "pending": {}, **data}
        snapshot = _Snapshot(shelf_reads.clone_json(parsed))
        with _CACHE_LOCK:
            _CACHE[key] = snapshot
            _CACHE.move_to_end(key)
            while len(_CACHE) > _CACHE_MAX:
                _CACHE.popitem(last=False)
        return snapshot.root_paths if paths_only else parsed

    def save(self, data: dict) -> None:
        atomic_write(self.path, encode_registry(data))
        with _CACHE_LOCK:
            for cached_key in [key for key in _CACHE if key[0] == self.path]:
                _CACHE.pop(cached_key, None)

    def size(self) -> int:
        try:
            return self.path.stat().st_size
        except FileNotFoundError:
            return 0
