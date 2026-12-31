"""A ``patch`` is read with Hermes's own V4A grammar (``tools/patch_parser.py``, reimplemented here: it is not plugin
API): ``*** Update File:``, ``*** Add File:``, ``*** Delete File:`` and ``*** Move File: a -> b``, with flexible
whitespace, between ``*** Begin Patch`` and ``*** End Patch`` (from the top when there is no Begin).
"""

from __future__ import annotations

import re

FILE_WRITE_TOOLS = frozenset({"write_file", "patch"})
_BEGIN = re.compile(r"^\*\*\*\s*Begin\s+Patch\s*$")
_END = re.compile(r"^\*\*\*\s*End\s+Patch\s*$")
_WRITES = (re.compile(r"\*\*\*\s*Update\s+File:\s*(.+)"), re.compile(r"\*\*\*\s*Add\s+File:\s*(.+)"))
_DELETE = re.compile(r"\*\*\*\s*Delete\s+File:\s*(.+)")
_MOVE = re.compile(r"\*\*\*\s*Move\s+File:\s*(.+?)\s*->\s*(.+)")


def patch_targets(text: str) -> list[tuple[str, bool]]:
    """``(path, entry)`` for every file a V4A patch names; ``entry`` when the operation acts on the directory entry
    (a delete, a move's source and destination)."""
    lines = [line.removesuffix("\r") for line in text.split("\n")]
    start, end = -1, len(lines)
    for index, line in enumerate(lines):
        if _BEGIN.match(line):
            start = index
        elif _END.match(line):
            end = index
            break
    found: list[tuple[str, bool]] = []
    for line in lines[start + 1 : end]:
        if match := next((m for pattern in _WRITES if (m := pattern.match(line))), None):
            found.append((match.group(1).strip(), False))
        elif match := _DELETE.match(line):
            found.append((match.group(1).strip(), True))
        elif match := _MOVE.match(line):
            found += [(match.group(1).strip(), True), (match.group(2).strip(), True), (match.group(2).strip(), False)]
    return [(path, entry) for path, entry in found if path]


def targets(args: dict) -> list[tuple[str, bool]]:
    found = [(args["path"], False)] if isinstance(args.get("path"), str) and args["path"] else []
    if isinstance(args.get("patch"), str):
        found += patch_targets(args["patch"])
    return found


def project_patch(args, access):
    """Accept a redundant path only for a patch naming that one writable file.

    Keep the V4A text intact. In particular, a single path must never override a
    move, delete or multi-file operation. The library guards still parse the text.
    """
    if args.keys() != {"path", "patch"} or not isinstance(args["patch"], str):
        return args
    path = args["path"]
    if isinstance(path, str) and patch_targets(args["patch"]) == [(path, False)] and access.writable(path):
        return {"patch": args["patch"]}
    return args
