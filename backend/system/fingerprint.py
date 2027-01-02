from __future__ import annotations

import hashlib
import os
from functools import lru_cache
from pathlib import Path
from typing import NamedTuple

from . import paths


class Fingerprints(NamedTuple):
    current: str
    released: str | None
    bundled: str


def code_fingerprint() -> str:
    """The backend build ON DISK, read fresh (cached per file stamp) rather than once per process: a gateway that
    loaded the plugin before its files changed would otherwise shut down every broker the new files start, in a loop,
    until the plugin is reloaded."""
    return loaded_fingerprints().current


def activation_fingerprint() -> tuple:
    """The studio entry also loads in the gateway. Keep published broker digests unchanged."""
    root = paths.BACKEND_ROOT.parent / "skills"
    return code_fingerprint(), _file_stamp(root / "__init__.py"), _file_stamp(root / "plugin.yaml")


def release_fingerprint() -> str | None:
    """The fingerprint by the published releases' rule: backend/ and plugin.yaml only (RELEASED_FILES). Their clients
    compare a broker's ``loaded_fingerprint`` with it, so a broker reports this one there (backend/broker/server.py): a
    gateway of such a release, still running after an update to this one, keeps the broker the new files start. None
    when one of those files is missing, which the releases could not fingerprint either."""
    return loaded_fingerprints().released


def loaded_fingerprints() -> Fingerprints:
    """Compute all published handshake rules from one snapshot, even across an in-place update."""

    def stamped() -> tuple:
        folder = paths.BACKEND_ROOT
        files = dict.fromkeys((*LOADED_FILES, *BUNDLED_FILES))
        sources = [*backend_sources(folder), *((f"../{rel}", folder.parent / rel) for rel in files)]
        return tuple((rel, *_file_stamp(path)) for rel, path in sources)

    try:
        return _fingerprint_for(stamped())
    except FileNotFoundError:  # a file went between its stamp and its read: list and stamp them again
        return _fingerprint_for(stamped())


# A file's stamp when it is gone (an update can move a file this process loaded, and the fingerprint must still answer,
# as changed, so the page can offer the reload), and when it is there but cannot be looked at.
GONE, UNREADABLE = ("gone",), ("unreadable",)


def _file_stamp(path: Path) -> tuple:
    """What a file's fingerprint is cached by: its modification and change times (a permission change moves the
    second) and its size, or GONE or UNREADABLE."""
    try:
        info = os.stat(path)
    except FileNotFoundError:
        return GONE
    except OSError:
        return UNREADABLE
    return info.st_mtime_ns, info.st_ctime_ns, info.st_size


# Runtime release metadata contributes to the broker identity even before an engine is installed.
LOADED_FILES = (
    "__init__.py",
    "plugin.yaml",
    "backend/system/gb-contract/manifest.json",
    "backend/system/gb-contract/tools.json",
)
# Gateways that shipped the engine include its old paths even after Git removes them.
# Preserve the order, including the missing-file markers, for their handshake only.
BUNDLED_FILES = (
    "__init__.py",
    "plugin.yaml",
    "engine/package.json",
    "engine/contract/manifest.json",
    "engine/contract/tools.json",
)
# Those the published releases' rule covers too (release_fingerprint), as the fingerprint names them. A rule a release
# has shipped never changes: its gateways compare by it. A new rule gets a new handshake field (backend/broker/server.py).
RELEASED_FILES = ("../plugin.yaml",)


def backend_sources(folder: Path) -> list[tuple[str, Path]]:
    """A change to any backend Python source outside ``__pycache__`` must retire a running broker."""
    found: list[tuple[str, Path]] = []
    stack = [(os.fspath(folder), "")]
    while stack:
        current, prefix = stack.pop()
        try:
            with os.scandir(current) as entries:
                for entry in entries:
                    name = entry.name
                    if name == "__pycache__":
                        continue
                    if entry.is_dir(follow_symlinks=False):
                        stack.append((entry.path, f"{prefix}{name}/"))
                    elif name.endswith(".py"):
                        found.append((f"{prefix}{name}", Path(entry.path)))
        except OSError:
            continue
    found.sort(key=lambda item: item[0])
    return found


def _readable(path: Path) -> bytes | None:
    """A file's bytes, or None when it is there but cannot be read: only the rules that cover it lose their answer."""
    try:
        return path.read_bytes()
    except FileNotFoundError:
        raise  # it went since its stamp: the caller stamps the files again
    except OSError:
        return None


@lru_cache(maxsize=4)
def _fingerprint_for(stamp: tuple) -> Fingerprints:
    # The version comes in through plugin.yaml's bytes, read now, never the value this process imported.
    code = hashlib.sha256(f"protocol:{paths.PROTOCOL}".encode())
    released = code.copy()
    bundled = code.copy()
    complete = True
    folder = paths.BACKEND_ROOT
    for name, *state in stamp:
        state = tuple(state)
        data = b"(missing)" if state == GONE else None if state == UNREADABLE else _readable(folder / name)
        backend = not name.startswith("../")
        relative = name.removeprefix("../")
        for digest, files in ((code, LOADED_FILES), (bundled, BUNDLED_FILES)):
            if backend or relative in files:
                digest.update(name.encode())
                digest.update(b"(unreadable)" if data is None else data)
        if backend or name in RELEASED_FILES:
            complete = complete and state != GONE and data is not None
            released.update(name.encode())
            released.update(b"" if data is None else data)
    return Fingerprints(
        code.hexdigest()[:24], released.hexdigest()[:24] if complete else None, bundled.hexdigest()[:24]
    )
