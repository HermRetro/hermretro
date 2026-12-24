"""Read a bounded inventory from the selected C game. No index files, imports or source execution."""

from __future__ import annotations

import hashlib
import os
import re
import stat

from ...system import capture_staging, engines
from .. import source_files, workspace

FOLDERS = ("src", "art", "assets", "scratch")
TEXT = {".c", ".h", ".s", ".inc", ".py", ".json"}
MAX_ENTRIES = 4096
MAX_BYTES = 8 << 20
PAGE = 16
INCLUDE = re.compile(r'(?m)^[ \t]*#[ \t]*include[ \t]*"([^"\n]{1,160})"')


def _paths(root, selected):
    """Filter each directory before listing it. Never follow links to another game."""
    pending = [root / name for name in FOLDERS if not selected or selected == name]
    remaining = MAX_ENTRIES
    while pending:
        folder = pending.pop()
        if not workspace.allowed(root, engines.HERMRETRO, str(folder), directory=True):
            continue
        with capture_staging.open_path(folder) as parent:
            fd = os.open(".", capture_staging.READ_DIRECTORY, dir_fd=parent)
            try:
                with os.scandir(fd) as entries:
                    for entry in entries:
                        remaining -= 1
                        if remaining < 0:
                            raise ValueError("Too many entries for inventory. Narrow folder.")
                        path = folder / entry.name
                        if entry.name.startswith(".") or len(str(path.relative_to(root))) > 240:
                            continue
                        info = entry.stat(follow_symlinks=False)
                        if stat.S_ISDIR(info.st_mode):
                            pending.append(path)
                        elif stat.S_ISREG(info.st_mode) and workspace.allowed(root, engines.HERMRETRO, str(path)):
                            yield path, info.st_size
            finally:
                os.close(fd)


def inventory(game, *, query="", folder=None, offset=0, revision=None, references=False):
    """Find literal path or source matches. Includes are hints, never an ownership decision."""
    if not isinstance(query, str) or len(query) > 100 or type(offset) is not int or offset < 0:
        raise ValueError("Use a short text query and non-negative offset.")
    if type(references) is not bool or (folder is not None and folder not in FOLDERS):
        raise ValueError("Use a project source folder and boolean references.")
    root = game.root
    owners = {file: name for name, r in game.records.items() for file in r["files"]}
    rows = []
    budget = MAX_BYTES
    skipped = 0
    needle = query.strip().casefold()
    for path, size in sorted(_paths(root, folder)):
        rel = path.relative_to(root).as_posix()
        row = {"path": rel, "bytes": size}
        if rel in owners:
            row["component"] = owners[rel]
        hit = needle in rel.casefold()
        if path.suffix.lower() in TEXT and (references or not hit):
            if size > min(1 << 20, budget):
                skipped += 1
            else:
                data = source_files.read(path, size)
                budget -= len(data)
                text = data.decode(errors="replace")
                if not hit:
                    folded = text.casefold()
                    pos = folded.find(needle)
                    if pos >= 0:
                        hit = True
                        row["line"] = folded.count("\n", 0, pos) + 1
                if references and hit:
                    includes = list(dict.fromkeys(INCLUDE.findall(text)))
                    if includes:
                        row["includes"] = includes[:6]
                        if len(includes) > 6:
                            row["more"] = len(includes) - 6
        if hit:
            rows.append(row)

    stamp = hashlib.sha256(repr((folder, needle, references, rows, skipped)).encode()).hexdigest()[:16]
    if revision is not None and revision != stamp:
        raise ValueError("Inventory changed. Restart without offset or revision.")
    result = {"total": len(rows), "resources": rows[offset : offset + PAGE]}
    if offset + PAGE < len(rows):
        result.update(next=offset + PAGE, revision=stamp)
    if skipped:
        result["unsearched"] = skipped
    return result
