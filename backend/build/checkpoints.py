"""Small, local comparisons with a previous cartridge. Never restore files over live work."""

from __future__ import annotations

import hashlib
import json
import logging
import os
import stat
from pathlib import Path
from uuid import uuid4

from ..game import c_sources, cartridge, freshness
from ..system import capture_staging

VERIFIED = Path("build/recovery/last-verified.gbc")
BOUND = VERIFIED.with_name("last-bound.gbc")
MAX_SNAPSHOT = 4 << 20
MAX_TEXT = 2 << 20
logger = logging.getLogger(__name__)


def _read(path: Path, limit: int) -> bytes:
    with capture_staging.open_path(path.parent) as folder:
        fd = os.open(path.name, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK, dir_fd=folder)
        with os.fdopen(fd, "rb") as stream:
            info = os.fstat(fd)
            if not stat.S_ISREG(info.st_mode) or info.st_nlink != 1 or info.st_size > limit:
                raise OSError("Unsafe comparison file")
            data = stream.read(limit + 1)
            if len(data) > limit:
                raise OSError("Comparison file grew")
            return data


def _write(path: Path, data: bytes) -> None:
    with capture_staging.open_path(path.parent, create=True) as folder:
        temporary = f".{uuid4().hex}.tmp"
        stream = capture_staging.new_file(folder, temporary, "wb")
        try:
            with stream:
                stream.write(data)
            os.replace(temporary, path.name, src_dir_fd=folder, dst_dir_fd=folder)
        except BaseException:
            capture_staging.unlink(folder, temporary)
            raise


def saved(path: Path) -> str:
    try:
        data = _read(path, cartridge.MAX_ROM_BYTES)
        return hashlib.sha256(data).hexdigest() if data else ""
    except (OSError, ValueError):
        return ""


def _sources(root: Path) -> dict:
    """Hash exactly what the compiler stages. Retain small editable files only."""
    hashes = {}
    text = {}
    remaining = MAX_TEXT
    for name, path, info in c_sources.entries(root):
        data = _read(path, info.st_size)
        hashes[name] = hashlib.sha256(data).hexdigest()
        if (name.startswith("src/") or name == "gbdk.json") and len(data) <= remaining and b"\0" not in data:
            try:
                text[name] = data.decode()
                remaining -= len(data)
            except UnicodeError:
                continue
    return {"hashes": hashes, "text": text}


def save(root: Path, copy: Path, data: bytes, last_build: dict | None) -> None:
    """A failed source capture must never lose a playable ROM or pair it with the wrong sources."""
    metadata = (root / copy).with_suffix(".json")
    with capture_staging.open_path(metadata.parent, create=True) as folder:
        capture_staging.unlink(folder, metadata.name)
    _write(root / copy, data)
    sha = hashlib.sha256(data).hexdigest()
    if not last_build or not last_build.get("ok") or last_build.get("sha256") != sha:
        return
    try:
        snapshot = _sources(root)
        if freshness.digest_from(list(snapshot["hashes"].items())) != last_build.get("sources"):
            return
        raw = json.dumps(
            {"rom": sha, "sources": last_build["sources"], **snapshot}, ensure_ascii=False, separators=(",", ":")
        ).encode()
        if len(raw) <= MAX_SNAPSHOT:
            _write(metadata, raw)
    except (OSError, ValueError, RecursionError, c_sources.Refused):
        logger.debug("Could not capture comparison sources", exc_info=True)


def _change(current: str, old: str) -> dict:
    """One exact span for a small edit, linear time even for repetitive generated code."""
    start = 0
    end = 0
    limit = min(len(current), len(old))
    # Skip equal blocks at each end, then locate the exact edit within the first mismatch.
    block = 1024
    while start + block <= limit and current[start : start + block] == old[start : start + block]:
        start += block
    while start < limit and current[start] == old[start]:
        start += 1
    while end + block <= limit - start:
        current_stop = len(current) - end
        old_stop = len(old) - end
        if current[current_stop - block : current_stop] != old[old_stop - block : old_stop]:
            break
        end += block
    while end < limit - start and current[-1 - end] == old[-1 - end]:
        end += 1
    start = current.rfind("\n", 0, start) + 1
    tail = current.find("\n", len(current) - end)
    suffix = len(current) - tail - 1 if tail >= 0 else 0
    before = old[start : len(old) - suffix]
    now = current[start : len(current) - suffix]
    line = current.count("\n", 0, start) + 1
    if len(now) + len(before) > 600:
        return {"line": line}
    return {"line": line, "current": now, "previous": before}


def compare(root: Path) -> list[dict]:
    """Bound the status reply. Treat saved names only as data, never as paths to open."""
    results = []
    live = None
    for copy in (VERIFIED, BOUND):
        sha = saved(root / copy)
        if not sha or any(item["sha256"] == sha for item in results):
            continue
        entry = {"romPath": str(copy), "sha256": sha, "verifiedAtCapture": copy == VERIFIED}
        results.append(entry)
        try:
            snapshot = json.loads(_read((root / copy).with_suffix(".json"), MAX_SNAPSHOT))
            if snapshot["rom"] != sha or freshness.digest_from(list(snapshot["hashes"].items())) != snapshot["sources"]:
                continue
            live = live or _sources(root)
            hashes, previous = snapshot["hashes"], snapshot["text"]
            changed = sorted(
                name for name in hashes.keys() | live["hashes"].keys() if hashes.get(name) != live["hashes"].get(name)
            )
            if changed:
                entry["changed"] = len(changed)
                entry["files"] = [name[:160] for name in changed[:4]]
                for name in changed:
                    if name in live["text"] and name in previous and len(name) <= 160:
                        old = previous[name]
                        if hashlib.sha256(old.encode()).hexdigest() == hashes[name]:
                            entry["compare"] = {"file": name, **_change(live["text"][name], old)}
                            break
        except (AttributeError, TypeError, KeyError, OSError, ValueError, RecursionError, c_sources.Refused):
            continue
    return results
