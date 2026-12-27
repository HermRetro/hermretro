from __future__ import annotations

import contextlib
import os
import shutil
import subprocess
import threading
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
_SHIPPED_LOCK = threading.Lock()
_SHIPPED_ACTIVE = False
_SHIPPED_CACHE: list[str] | None = None


def available_cpus() -> int:
    """Size workers to the current allocation, including Linux taskset and cpuset limits."""
    if hasattr(os, "sched_getaffinity"):
        try:
            return len(os.sched_getaffinity(0)) or 1
        except OSError:
            pass
    return os.cpu_count() or 2


class Skip(Exception):
    """The check cannot run here (a tool is missing); a failure under --strict."""


def run(cmd: list[str], **kwargs) -> subprocess.CompletedProcess:
    return subprocess.run(cmd, cwd=ROOT, text=True, capture_output=True, **kwargs)


def tail(text: str, lines: int = 25) -> str:
    return "\n".join(text.strip().splitlines()[-lines:])


def short_tmp() -> str:
    """A temp folder short enough for Unix sockets (macOS allows 104 characters, Linux 108)."""
    runtime = os.environ.get("XDG_RUNTIME_DIR")
    return runtime if runtime and Path(runtime).is_dir() and len(runtime) < 40 else "/tmp"


def need(tool: str) -> str:
    found = shutil.which(tool)
    if not found:
        raise Skip(f"{tool} is not installed")
    return found


@contextlib.contextmanager
def cache_shipped_files():
    """Memoize shipped_files() for the duration of a single check invocation."""
    global _SHIPPED_ACTIVE, _SHIPPED_CACHE
    with _SHIPPED_LOCK:
        previous_active, previous_cache = _SHIPPED_ACTIVE, _SHIPPED_CACHE
        _SHIPPED_ACTIVE = True
        _SHIPPED_CACHE = None
    try:
        yield
    finally:
        with _SHIPPED_LOCK:
            _SHIPPED_ACTIVE = previous_active
            _SHIPPED_CACHE = previous_cache


def _list_shipped_files() -> list[str]:
    result = run(["git", "ls-files", "-z", "--cached", "--others", "--exclude-standard"])
    if result.returncode:
        raise Skip("not a git checkout")
    return [name for name in result.stdout.split("\0") if name and (ROOT / name).is_file()]


def shipped_files() -> list[str]:
    global _SHIPPED_CACHE
    with _SHIPPED_LOCK:
        if _SHIPPED_ACTIVE:
            if _SHIPPED_CACHE is None:
                _SHIPPED_CACHE = _list_shipped_files()
            return list(_SHIPPED_CACHE)
    return _list_shipped_files()


def test_files(args, suite: str, pattern: str) -> list[str]:
    selection = vars(args).get("selection")
    tests = getattr(selection, suite, None)
    if tests is None:
        return [pattern]
    if not tests or any(not (ROOT / path).is_file() for path in tests):
        raise AssertionError(f"empty or stale {suite} selection\nFIX: run python tools/check.py {suite}")
    return tests
