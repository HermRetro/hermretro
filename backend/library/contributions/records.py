"""Per-installation contribution ledger. A chat can be replaced without losing the ledger."""

import json
import re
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


def restore_notices(data, number, repairs):
    """Truncated notices can be identical. Match newest to newest so older read comments stay read."""
    for entry in reversed(data["events"]):
        if entry["id"] == data.get("ack"):
            break
        if entry["kind"] != "comment" or entry["number"] != number:
            continue
        if matches := repairs.get(entry["text"]):
            entry["text"] = matches.pop()


def lookup(data, number):
    for item in data["pulls"]:
        if item["number"] == number:
            return item
    raise JobError("UNKNOWN_PR", "Choose a pull request from this game.")


def feedback_body(author, body):
    """Keep the visible review, even when a bot puts more than 1,000 characters of state before it."""
    text = str(body or "")
    if author.endswith("[bot]"):
        rollup = text.lstrip().startswith("<!-- codex-pull-request-review-summary")
        text = re.sub(r"<!--.*?(?:-->|\Z)", " ", text, flags=re.S)
        if rollup:
            # Older records can end mid-comment, before the summary and its status.
            summary = re.search(r"<summary>(.*?)</summary>", text, re.S | re.I)
            text = summary[1] if summary else "Codex Review Summary"
    return " ".join(text.split())[:1000]


def feedback_text(author, body):
    """Format once for display. Consume code spans before interpreting paired emphasis or HTML tags."""
    if not author.endswith("[bot]"):
        return body
    text = feedback_body(author, body)  # Saved feedback can predate removal of hidden metadata.
    return re.sub(
        r"`([^`]+)`|(?<!\w)\*\*(\w+(?:[ -]\w+)*)\*\*(?!\w)|</?(?:details|summary|strong|em|code|relative-time|p|br)\b[^>]*>",
        lambda match: match[1] or match[2] or "",
        text,
        flags=re.I,
    )


def public_event(entry):
    if entry["kind"] == "comment":
        who, sep, body = entry["text"].partition(" · ")
        if sep and who.endswith("[bot]"):
            return {**entry, "text": who + sep + feedback_text(who, body)}
    return entry


def summary(data):
    result = {k: data.get(k) for k in ("paused", "ack", "checked", "setup")}
    result["error"] = next((p["error"] for p in data["pulls"] if p["state"] == "open" and p.get("error")), None)
    pending = data.get("pending") or {}
    result["pending"] = pending.get("title")
    result["awaitingConfirmation"] = bool(pending.get("awaitingConfirmation"))
    # Previously saved comments are also shown offline and in merged History. Preserve their acknowledgement IDs.
    result["events"] = [public_event(entry) for entry in data["events"]]
    result["pulls"] = [
        {k: v for k, v in p.items() if k not in {"seen", "local", "sent", "split", "cache", "source", "blobs"}}
        for p in data["pulls"]
    ]
    for item in result["pulls"]:
        if item.get("feedback"):
            item["feedback"] = [
                {**note, "text": feedback_text(note["author"], note["text"])} for note in item["feedback"]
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
