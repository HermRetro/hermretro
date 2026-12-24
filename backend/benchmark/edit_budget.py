"""Estimated cost of HermRetro edits. Classify destinations without reading files or logging paths."""

from __future__ import annotations

import re
from collections import Counter
from pathlib import PurePosixPath

GROUPS = ("source", "assets", "solver", "scripts", "other", "mixed")
SOLVER = re.compile(r"(?:^|[_-])(?:solver?|search|pathfind(?:er)?|bfs|astar)\d*(?:$|[_-])")
ASSET = re.compile(r"(?:^|[_-])(?:art|draw|sprites?|tiles?|music|compose|sound|cover)\d*(?:$|[_-])")


def category(path):
    file = PurePosixPath(path.lower())
    if file.suffix == ".py" and SOLVER.search(file.stem):
        return "solver"
    if "art" in file.parts or "assets" in file.parts or (file.suffix == ".py" and ASSET.search(file.stem)):
        return "assets"
    if file.suffix == ".py":
        return "scripts"
    if file.suffix in (".c", ".h", ".asm", ".s") or "src" in file.parts:
        return "source"
    return "other"


def group(paths):
    kinds = {category(path) for path in paths if isinstance(path, str) and path}
    if not kinds:
        return "other"
    return kinds.pop() if len(kinds) == 1 else "mixed"


class EditBudget:
    def __init__(self):
        self.tokens = Counter()
        self.before = Counter()
        self.files = set()
        self.rewrites = self.rewrite_tokens = self.edits = 0

    def record(self, facts, size, before_build):
        kind = facts.get("edit")
        if kind not in GROUPS:
            return
        self.edits += 1
        self.tokens[kind] += size
        if before_build:
            self.before[kind] += size
        # A later whole-file write can be intentional. Patches are never counted as rewrites.
        path = facts.get("written")
        if isinstance(path, str) and re.fullmatch("[a-f0-9]{24}", path):
            if path in self.files:
                self.rewrites += 1
                self.rewrite_tokens += size
            self.files.add(path)

    def summary(self):
        if not self.edits:
            return {}
        return {
            "edit_tokens": {
                "by_kind": dict(self.tokens),
                "before_build": dict(self.before),
                "edits": self.edits,
                "rewrites": self.rewrites,
                "rewrite_tokens": self.rewrite_tokens,
            }
        }
