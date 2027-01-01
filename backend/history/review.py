"""Read-only comparison requested when the user selects Restore."""

from __future__ import annotations

from pathlib import Path

from ..game import layout
from . import snapshots
from .snapshots import SnapshotError


def compare(folder: Path, game: str, root: Path, identifier: str, ref: str | None) -> dict:
    if not snapshots._snapshot_id(identifier):
        raise SnapshotError("MISSING", "That build is no longer kept.")
    with snapshots._locked(folder):
        saved = snapshots._read_snapshot(folder / identifier, game)
        if snapshots.other_game(saved.meta, layout.game_identity(root)) or (
            ref is not None and ref not in snapshots.build_history(saved.meta, "buildRefs")
        ):
            raise SnapshotError("MISSING", "That snapshot no longer matches the selected build.")
        files = snapshots.walk(root)
        if len(files) > snapshots.MAX_FILES:
            raise SnapshotError("TOO_LARGE", "Too many files to back up.")
        total, current = snapshots._measure(files)
        if total > snapshots.MAX_BYTES:
            raise SnapshotError("TOO_LARGE", "The current project is too large to back up.")
        target = saved.restorable(root)
        return {
            "ok": True,
            "review": snapshots._fingerprint(current) + saved.meta["fingerprint"],
            "changed": sum(current.get(name) != value for name, value in target.items()),
            "removed": len(current.keys() - target.keys()),
        }
