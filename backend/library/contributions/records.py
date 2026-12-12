"""Per-installation contribution ledger. A chat can be replaced without losing the ledger."""

import json
import time
from contextlib import contextmanager
from pathlib import Path

from ... import catalog
from ...catalog import install_locks, layout, release
from ...system import paths
from ...system.locks import file_lock
from ..jobs import JobError
from ..publish import reviews


def directory():
    return paths.library_dir() / release.CONTRIBUTIONS


def location(root):
    return directory() / (catalog.game_id(root) + ".json")


def identity(root):
    record = release.installed(root) or release.imported(root)
    if not record or record["mode"] != "game+source":
        raise JobError("NO_SOURCE", "Open the original game with its downloaded source.")
    source = catalog.install_source.from_record(record["source"], allow_local=True)
    return [catalog.game_id(root), layout.game_identity(root), source.canonical]


def read(root):
    key = identity(root)
    try:
        data = json.loads(location(root).read_text(encoding="utf-8"))
    except FileNotFoundError:
        data = {"key": key, "root": str(root), "pulls": [], "events": [], "paused": False}
    if data["key"] != key:
        raise JobError("OTHER_GAME", "The saved pull requests belong to a different game.")
    return data


def save(root, data):
    if data["key"] != identity(root):
        raise JobError("CHANGED", "The installed game changed.")
    path = location(root)
    path.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
    paths.write_json_atomic(path, data)


@contextmanager
def locked(root, *, wait=False):
    with install_locks.changes_open(), file_lock(location(root).with_suffix(".lock"), blocking=wait):
        yield read(root)


def event(data, kind, pull, text):
    entry = dict(kind=kind, number=pull["number"], title=pull["title"], text=text, at=time.time())
    entry["id"] = reviews.digest(entry)[:16]
    data["events"] = [*data["events"][-79:], entry]


def lookup(data, number):
    for item in data["pulls"]:
        if item["number"] == number:
            return item
    raise JobError("UNKNOWN_PR", "Choose a pull request from this game.")


def summary(data):
    result = {k: data.get(k) for k in ("paused", "events", "ack", "checked", "setup")}
    result["error"] = next((p["error"] for p in data["pulls"] if p["state"] == "open" and p.get("error")), None)
    result["pending"] = (data.get("pending") or {}).get("title")
    result["pulls"] = [
        {k: v for k, v in p.items() if k not in {"seen", "local", "sent", "split", "cache", "source", "blobs"}}
        for p in data["pulls"]
    ]
    return result


def forget(identifier):
    if catalog.project.valid_id(identifier):
        path = directory() / (identifier + ".json")
        if path.exists():
            with file_lock(path.with_suffix(".lock")):
                path.unlink(missing_ok=True)


def roots():
    for path in directory().glob("*.json"):
        try:
            item = json.loads(path.read_text(encoding="utf-8"))
            if not item["paused"] and (item.get("pending") or any(p["state"] == "open" for p in item["pulls"])):
                root = Path(item["root"])
                if root.is_dir() and location(root) == path:
                    yield root
        except (OSError, ValueError, KeyError, TypeError):
            continue
