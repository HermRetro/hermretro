from __future__ import annotations

import json
import os
import sys
import time
from pathlib import Path

from ..system import host_os

__all__ = ["manifest", "progress", "read_run"]


def broker_python() -> str | None:
    """The only candidate for Python reuse is the interpreter running the broker."""
    if sys.platform not in ("linux", "darwin") or sys.implementation.name != "cpython":
        return None
    if sys.version_info[:2] not in ((3, 13), (3, 14)) or sys.version_info.releaselevel != "final":
        return None
    executable = getattr(sys, "_base_executable", None)
    if not executable or not os.path.isabs(executable) or "t" in getattr(sys, "abiflags", ""):
        return None
    try:
        return os.path.realpath(executable, strict=True)
    except OSError:
        return None


# What the engine's managed setup installs for ["build", "emulator"]. Versions are the pins in
# engine/scripts/dependency-catalog.mjs (tests/backend/toolchain/test_progress.py keeps them in
# step). Sizes were measured on linux-x64; other platforms differ a little, so the page shows them
# as approximate there.
MEASURED_ON = "linux-x64"
MANIFEST = (
    {
        "id": "gbdk",
        "component": "gbdk",
        "name": "GBDK compiler",
        "version": "4.5.0",
        "source": "github.com/gbdk-2020/gbdk-2020",
        "bytes": 6_870_728,
        "purpose": "Compiles C for the Game Boy CPU",
    },
    {
        "id": "gbstudio",
        "component": "cli",
        "name": "GB Studio CLI",
        "version": "4.3.2",
        "source": "GB Studio · GBVM · npm",
        "bytes": 1_731_381,
        "purpose": "Builds your game into a ROM",
    },
    {
        "id": "uv",
        "component": "uv",
        "name": "uv",
        "version": "0.12.6",
        "source": "github.com/astral-sh/uv",
        "bytes": 20_274_889,
        "purpose": "Installs the Python parts",
    },
    {
        "id": "emulator",
        "component": "emulator",
        "name": "Python, PyBoy and Pillow",
        "version": "3.13.12 · 2.7.0 · 12.3.0",
        "source": "python-build-standalone · pypi.org",
        "bytes": 108_000_000,
        "approx": True,
        "purpose": "The emulator Hermes playtests with",
    },
)
COMPONENTS = ("gbdk", "cli", "uv", "emulator")  # the engine's install order
# Full installation including retained offline repair files, rounded up on Linux x64.
DISK_BYTES = 360_000_000
HOST_DISK_BYTES = 210_000_000
WHEEL_BYTES = 35_000_000

DONE = frozenset({"prepared", "reused", "not-needed"})
RUNNING = frozenset({"checking", "installing"})
FAILED = frozenset({"failed", "blocked", "cancelled", "not-run"})

# Where the engine writes what it downloads (archives, then package caches).
_DOWNLOAD_DIRS = ("downloads", "cache")


def host_target() -> str:
    return f"{host_os.system_name()}-{host_os.native_arch()}"


def manifest() -> dict:
    exact = host_target() == MEASURED_ON
    items = [{**item, "approx": bool(item.get("approx")) or not exact} for item in MANIFEST]
    reuse = broker_python()
    if reuse:
        emulator = next(item for item in items if item["id"] == "emulator")
        emulator.update(
            version=f"{sys.version_info.major}.{sys.version_info.minor}.{sys.version_info.micro} · 2.7.0 · 12.3.0",
            source="Hermes Python · pypi.org",
            bytes=WHEEL_BYTES,
        )
    return {
        "items": items,
        "bytes": sum(item["bytes"] for item in items),
        "disk_bytes": HOST_DISK_BYTES if reuse else DISK_BYTES,
        "measured_on": MEASURED_ON,
        "exact": exact,
    }


def download_bytes(root: Path) -> int:
    """Cheap enough to call every poll (a few thousand files)."""
    total = 0
    stack = [root / name for name in _DOWNLOAD_DIRS]
    while stack:
        current = stack.pop()
        try:
            with os.scandir(current) as entries:
                for entry in entries:
                    try:
                        if entry.is_dir(follow_symlinks=False):
                            stack.append(Path(entry.path))
                        elif entry.is_file(follow_symlinks=False):
                            total += entry.stat(follow_symlinks=False).st_size
                    except OSError:
                        continue
        except OSError:
            continue
    return total


def _checks(component: dict) -> list[dict]:
    provenance = component.get("provenance")
    if not isinstance(provenance, dict):
        return []
    archives = provenance.get("archives")
    if not isinstance(archives, list):
        archives = [provenance]
    found = []
    for archive in archives:
        if isinstance(archive, dict) and isinstance(archive.get("sha256"), str):
            found.append(
                {
                    "file": str(archive.get("archive") or archive.get("source") or component.get("id")),
                    "sha256": archive["sha256"],
                    "reused": bool(archive.get("cacheReused")),
                }
            )
    if provenance.get("pythonExecutableSha256"):
        found.append(
            {
                "file": f"python {provenance.get('pythonVersion') or ''}".strip(),
                "sha256": provenance["pythonExecutableSha256"],
                "reused": False,
            }
        )
    if provenance.get("requirementsSha256"):
        packages = provenance.get("resolvedPackages")
        count = len(packages) if isinstance(packages, list) else 0
        found.append(
            {
                "file": f"{count} pinned PyPI packages" if count else "PyPI requirements",
                "sha256": provenance["requirementsSha256"],
                "reused": False,
            }
        )
    return found


def _activity(item: dict) -> dict | None:
    value = item.get("activity")
    if not isinstance(value, dict) or value.get("stage") not in (
        "preparing",
        "extracting",
        "verifying",
        "downloading",
        "retrying",
        "python",
        "packages",
    ):
        return None
    result = {"stage": value["stage"]}
    if value["stage"] == "downloading":
        for key in ("bytes", "total", "rate"):
            number = value.get(key)
            if type(number) is int and 0 <= number <= 2**53 - 1:
                result[key] = number
        # A sibling can still be writing the journal while this transfer stalls.
        sampled = value.get("sampledAt")
        if type(sampled) is not int or not 0 <= time.time() * 1000 - sampled < 3000:
            result.pop("rate", None)
    return result


def read_run(root: Path, since: float | None = None) -> dict | None:
    try:
        path = root / "last-run.json"
        if since is not None and path.stat().st_mtime < since - 2:
            return None  # a run from before this install started
        run = json.loads(path.read_text())
    except (OSError, ValueError):
        return None
    if not isinstance(run, dict):
        return None
    components = {}
    for item in run.get("components") or []:
        if not isinstance(item, dict) or item.get("id") not in COMPONENTS:
            continue
        raw = str(item.get("status") or "")
        state = "done" if raw in DONE else "running" if raw in RUNNING else "failed" if raw in FAILED else "pending"
        error = item.get("error")
        if isinstance(error, dict):
            error = error.get("message") or error.get("code")
        components[item["id"]] = {
            "state": state,
            "status": raw,
            "version": item.get("version"),
            "reused": raw in ("reused", "not-needed"),
            "error": str(error or item.get("reason") or "")[:400] or None,
            "checks": _checks(item),
            "activity": _activity(item) if state == "running" else None,
            "archive_bytes": item.get("archiveBytes")
            if type(item.get("archiveBytes")) is int and 0 <= item["archiveBytes"] < 2**53
            else 0,
        }
    return {
        "operation": run.get("operation"),
        "staged": run.get("activityVersion") == 1,
        "run_id": run.get("runId"),
        "status": run.get("status"),
        "components": components,
    }


def progress(state: dict, root: Path) -> dict:
    answer = {**state}
    started = state.get("started_at")
    run = read_run(root, since=started) if started else None
    if run and state.get("correlated") and run["operation"] != state.get("run_id"):
        run = None
    answer["run"] = run
    sizes = {name: 0 for name in COMPONENTS}
    for item in manifest()["items"]:
        sizes[item["component"]] += item["bytes"]
    total = sum(sizes.values())
    components = (run or {}).get("components") or {}
    grown = state.get("downloaded_bytes")
    if run and run["staged"]:
        # uv does not report transfer lengths. Cache growth includes uncompressed wheels.
        grown = sum(
            max(item["archive_bytes"], (item.get("activity") or {}).get("bytes", 0)) for item in components.values()
        )
    if grown is None:
        grown = max(0, download_bytes(root) - int(state.get("baseline_bytes") or 0)) if started else 0
    answer["downloaded_bytes"] = grown
    finished = sum(sizes[name] for name in COMPONENTS if components.get(name, {}).get("state") == "done")
    active = [name for name in COMPONENTS if components.get(name, {}).get("state") == "running"]
    partial = min(sum(sizes[name] for name in active), max(0, grown - finished))
    if run and run["staged"]:
        partial = sum(
            min(
                sizes[name],
                max(components[name]["archive_bytes"], (components[name]["activity"] or {}).get("bytes", 0)),
            )
            for name in active
        )
    fraction = 1.0 if state.get("state") == "done" else min(0.99, (finished + partial) / total) if total else 0.0
    answer["fraction"] = round(fraction, 4)
    answer["active"] = active
    answer["current"] = active[0] if active else None
    return answer
