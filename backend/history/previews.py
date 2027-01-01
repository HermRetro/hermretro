"""A bounded cache of exact build outputs, separate from restorable source files."""

from __future__ import annotations

import hashlib
import json
import re
import time
from pathlib import Path

from .. import game
from ..system import file_identity, safe_io
from . import snapshots

_MAX_BYTES = 32 * 1024 * 1024
_MAX_ENTRIES = 200
_INDEX = "previews.json"
_SHA = re.compile(r"[0-9a-f]{64}")


def _records(folder: Path) -> list[dict]:
    try:
        data, _ = safe_io.read_nofollow(folder / _INDEX, max_bytes=128 * 1024)
        records = json.loads(data)
    except (OSError, ValueError, RecursionError):
        return []
    if not isinstance(records, list):
        return []
    return [
        row
        for row in records[:_MAX_ENTRIES]
        if isinstance(row, dict)
        and isinstance(row.get("id"), str)
        and isinstance(row.get("ref"), str)
        and isinstance(row.get("sha256"), str)
        and _SHA.fullmatch(row["sha256"])
        and type(row.get("at")) is int
        and type(row.get("bytes")) is int
        and 0 < row["bytes"] <= game.cartridge.MAX_ROM_BYTES
    ]


def _read(folder: Path, sha: str) -> bytes | None:
    try:
        data, _ = safe_io.read_nofollow(folder / f"preview-{sha}.gb", max_bytes=game.cartridge.MAX_ROM_BYTES)
    except OSError:
        return None
    return data if hashlib.sha256(data).hexdigest() == sha else None


def _stamp(root: Path, relative: str) -> list[int] | None:
    # A rebuild can reproduce the previous bytes. Keep the exact file revision
    # locally to distinguish it from an older result with the same digest.
    path = root / relative
    try:
        if path.resolve(strict=True) == path.absolute():
            return list(game.shelf_reads.stamp(path.lstat()))
    except (OSError, RuntimeError):
        pass
    return None


def remember(folder: Path, root: Path, identifier: str, ref: str, sha: str) -> None:
    """A later build can already have replaced the canonical ROM. Never infer a match from its path."""
    if not isinstance(ref, str) or not re.fullmatch(r"[0-9a-f]{32}", ref):
        return
    if not isinstance(sha, str) or not _SHA.fullmatch(sha):
        return
    relative = game.layout.game_rom(root)
    stamp = _stamp(root, relative)
    data = game.play.read_rom(root, relative)
    if not data or hashlib.sha256(data).hexdigest() != sha or not game.cartridge.check_bytes(data)["ok"]:
        return
    if stamp is None or _stamp(root, relative) != stamp:
        return
    with snapshots._locked(folder):
        ids = set(snapshots._ids(folder))
        if identifier not in ids:
            return
        meta = snapshots._listing_meta(folder / identifier)
        if not meta or ref not in snapshots.build_history(meta, "buildRefs"):
            return
        records = _records(folder)
        newest = {"id": identifier, "ref": ref, "at": int(time.time() * 1000), "sha256": sha, "bytes": len(data)}
        newest["stamp"] = stamp
        kept = [newest]
        hashes = {sha}
        available = _MAX_BYTES - len(data)
        for row in records:
            if len(kept) == _MAX_ENTRIES:
                break
            if row["id"] not in ids or row["ref"] == ref:
                continue
            if row["sha256"] not in hashes:
                if row["bytes"] > available:
                    continue
                hashes.add(row["sha256"])
                available -= row["bytes"]
            kept.append(row)
        if _read(folder, sha) is None:
            safe_io.atomic_write_bytes(folder / f"preview-{sha}.gb", data, create_parent=False)
        snapshots._write_json(folder / _INDEX, kept)
        # Include orphaned outputs from a previous interrupted index write.
        for path in folder.glob("preview-*.gb"):
            name = path.stem.removeprefix("preview-")
            if _SHA.fullmatch(name) and name not in hashes:
                path.unlink(missing_ok=True)


def status(folder: Path, root: Path, library_id: str, identity: str | None, ref: str) -> dict:
    """The closed header needs one restore check and the exact live output, never chat evidence."""
    records = _records(folder)
    stamp = _stamp(root, game.layout.game_rom(root)) if records else None
    live = [r for r in records if stamp and file_identity.same(r.get("stamp"), stamp)]
    kept = 0
    current = []
    for identifier, meta in snapshots.listing(folder, library_id, identity):
        refs = snapshots.build_history(meta, "buildRefs")
        kept += ref in refs
        for record in live:
            if record["id"] == identifier and record["ref"] in refs:
                current.append({"ref": record["ref"], "sha256": record["sha256"]})
    return {"ok": True, "kept": kept == 1, "current": current[0] if len(current) == 1 else None}


def attach(folder: Path, root: Path, listed: list[dict]) -> None:
    """One small index read for the menu, no ROM reads or player sessions."""
    records = _records(folder)
    if not records:
        return
    by_id = {row["id"]: row for row in listed}
    refs = {key: {r for r in row.get("buildRefs", []) if isinstance(r, str)} for key, row in by_id.items()}
    stamp = _stamp(root, game.layout.game_rom(root))
    for record in records:
        row = by_id.get(record["id"])
        if row and record["ref"] in refs[record["id"]]:
            preview = {k: record[k] for k in ("ref", "at", "sha256")}
            if "stamp" in record:
                preview["live"] = stamp is not None and file_identity.same(record["stamp"], stamp)
            row.setdefault("previews", []).append(preview)


def load(folder: Path, library_id: str, identity: str | None, identifier: str, ref: str) -> bytes | None:
    with snapshots._locked(folder):
        if not snapshots._snapshot_id(identifier) or identifier not in snapshots._ids(folder):
            return None
        meta = snapshots._listing_meta(folder / identifier)
        if not meta or meta.get("game") != library_id or meta.get("reason") not in snapshots.REASONS:
            return None
        if snapshots.other_game(meta, identity):
            return None
        if not ref or ref not in snapshots.build_history(meta, "buildRefs"):
            return None
        for row in _records(folder):
            if row["id"] == identifier and row["ref"] == ref:
                return _read(folder, row["sha256"])
    return None
