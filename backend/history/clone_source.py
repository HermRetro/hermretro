"""Fast, stamp-verified clone candidate lookup for build snapshots."""

from __future__ import annotations

import stat
from pathlib import Path

from ..system import file_identity
from .restore_files import Digest, FileStamp, file_stamp


def clone_candidates(
    source: Path,
    meta: dict | None,
    *,
    files_dir_name: str,
    walk_fn,
    fingerprint_fn,
    snapshot_cls,
):
    """Build a clone source from stored per-file digests & stamps without re-hashing the previous tree.

    Returns ``None`` if the metadata lacks stored digests/stamps or if any file on disk changed.
    """
    if meta is None:
        return None
    raw_digests, raw_stamps = meta.get("digests"), meta.get("stamps")
    if not (isinstance(raw_digests, dict) and isinstance(raw_stamps, dict) and raw_digests.keys() == raw_stamps.keys()):
        return None
    try:
        digests: dict[str, Digest] = {
            rel: (int(pair[0]), str(pair[1]))
            for rel, pair in raw_digests.items()
            if isinstance(rel, str) and isinstance(pair, list) and len(pair) == 2
        }
        files_dir = source / files_dir_name
        if (
            len(digests) != len(raw_digests)
            or meta.get("fingerprint") != fingerprint_fn(digests)
            or not stat.S_ISDIR(files_dir.lstat().st_mode)
        ):
            return None
        files = walk_fn(files_dir, stored=True)
        if files.keys() != digests.keys():
            return None
        stamps: dict[str, tuple[FileStamp, Digest]] = {}
        for rel, path in files.items():
            info = path.lstat()
            if not file_identity.same(raw_stamps[rel], file_identity.stamp(info)):
                return None
            stamps[rel] = (file_stamp(info), digests[rel])
        return snapshot_cls(source.name, meta, files, digests, stamps)
    except (OSError, TypeError, ValueError):
        return None
