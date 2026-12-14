from __future__ import annotations

import os
import re
import shutil
import stat
import subprocess
import time
from functools import lru_cache
from pathlib import Path

from . import host, paths

NODE_REQUIRED_MAJOR = 22


def node_requirement() -> str:
    native = "arm64 " if host.MACOS else ""
    return f"{native}Node.js {NODE_REQUIRED_MAJOR} or newer"


def _node_version(path: str) -> tuple[int, ...] | None:
    try:
        probe = ["-p", "process.arch + ' ' + process.version"] if host.MACOS else ["--version"]
        out = subprocess.run([path, *probe], capture_output=True, text=True, timeout=10).stdout.strip()
        if host.MACOS:
            arch, _, out = out.partition(" ")
            if arch != "arm64":
                return None
    except (OSError, subprocess.SubprocessError):
        return None
    match = re.fullmatch(r"v(\d+)\.(\d+)\.(\d+)", out)
    return tuple(int(part) for part in match.groups()) if match else None


def _node_stamp(path: str) -> tuple[int, ...] | None:
    try:
        info = os.stat(path)
        if stat.S_ISREG(info.st_mode) and os.access(path, os.X_OK):
            return info.st_dev, info.st_ino, info.st_size, info.st_mtime_ns, info.st_mode
    except OSError:
        pass
    return None


def node_usable(path: str) -> bool:
    """A broker's Node can be removed or replaced with a translated executable."""
    stamp = _node_stamp(path)
    if stamp is None:
        return False
    if not host.MACOS:
        return True
    version = _installed_node_version(path, stamp)
    return bool(version and version[0] >= NODE_REQUIRED_MAJOR)


def _broker_hermes_root() -> Path | None:
    """Old gateways pass HERMRETRO_HOME but strip HERMES_HOME. Only trust the installed plugin's own root."""
    plugin = paths.PLUGIN_ROOT  # resolved, even when the studio profile links to another profile's install
    if plugin.parent.name != "plugins" or plugin.name != paths.PLUGIN_ID:
        return None
    owner = plugin.parent.parent
    root = owner.parents[1] if owner.parent.name == "profiles" else owner
    home = paths.hermretro_home()
    if home.name == paths.PLUGIN_ID and home.parent.resolve() == root:
        return root
    return None


def broker_node(path: str) -> str:
    """An older gateway may pass x64 Node to a newly installed broker."""
    if not host.MACOS or node_usable(path):
        return path
    found = find_node(hermes_root=_broker_hermes_root())
    if not found["ok"]:
        raise RuntimeError(f"{node_requirement()} is required but was not found.")
    return found["path"]


class _UnverifiedNode(Exception):
    pass


@lru_cache(maxsize=16)
def _verified_node_version(path: str, _stamp: tuple[int, ...]) -> tuple[int, ...]:
    version = _node_version(path)
    if version is None:
        raise _UnverifiedNode  # lru_cache keeps no exception: failures go to _failed_probes instead
    return version


# A candidate whose probe failed (a stalled shim takes the whole 10 s timeout) is skipped for a while, so a
# Setup poll or a tool call is not slowed by it each time; a changed file (another stamp) is probed at once.
PROBE_RETRY_SECONDS = 60.0
_failed_probes: dict[str, tuple[tuple[int, ...], float]] = {}


def _installed_node_version(path: str, stamp: tuple[int, ...]) -> tuple[int, ...] | None:
    failed = _failed_probes.get(path)
    if failed is not None and failed[0] == stamp and time.monotonic() - failed[1] < PROBE_RETRY_SECONDS:
        return None
    try:
        version = _verified_node_version(path, stamp)
    except _UnverifiedNode:
        _failed_probes[path] = (stamp, time.monotonic())  # one entry per candidate path: bounded
        return None
    _failed_probes.pop(path, None)
    return version


def _candidates(hermes_root: Path | None):
    override = os.environ.get("HERMRETRO_NODE")
    if override:
        yield override
    on_path = shutil.which("node")
    if on_path:
        yield on_path
    managed = paths.setup_root() / "node"
    if managed.is_dir():
        yield from map(str, sorted(managed.glob("**/bin/node"), reverse=True))
    home = Path.home()
    # Desktop launched from Finder may not have the shell's PATH.
    root = hermes_root or paths._hermes_root()
    for store in dict.fromkeys((root / "tools", home / ".hermes" / "tools")):
        yield from map(str, sorted(store.glob("node-*/bin/node"), reverse=True))
    yield str(home / ".local/bin/node")
    yield "/opt/homebrew/bin/node"
    yield "/usr/local/bin/node"
    yield "/usr/bin/node"
    yield from map(str, sorted((home / ".nvm/versions/node").glob("*/bin/node"), reverse=True))


def find_node(*, hermes_root: Path | None = None) -> dict:
    """Check the first usable Node before walking the fallback installation directories."""
    seen = set()
    best: dict | None = None
    for candidate in _candidates(hermes_root):
        if candidate in seen:
            continue
        seen.add(candidate)
        stamp = _node_stamp(candidate)
        if stamp is None:
            continue
        version = _installed_node_version(candidate, stamp)
        if version is None:
            continue
        found = {
            "found": True,
            "path": candidate,
            "version": ".".join(map(str, version)),
            "required": str(NODE_REQUIRED_MAJOR),
            "ok": version[0] >= NODE_REQUIRED_MAJOR,
        }
        if found["ok"]:
            return found
        best = best or found
    return best or {"found": False, "path": None, "version": None, "required": str(NODE_REQUIRED_MAJOR), "ok": False}


def find_command(name: str) -> str | None:
    """As Node is found: an app started from the Dock or a desktop launcher gets a bare PATH; Apple Silicon Homebrew
    before /usr/local."""
    found = shutil.which(name)
    if found:
        return found
    for folder in (Path.home() / ".local/bin", Path("/opt/homebrew/bin"), Path("/usr/local/bin"), Path("/usr/bin")):
        candidate = folder / name
        if candidate.is_file() and os.access(candidate, os.X_OK):
            return str(candidate)
    return None
