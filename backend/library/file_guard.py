"""A ``patch`` is read with Hermes's own V4A grammar (``tools/patch_parser.py``, reimplemented here: it is not plugin
API): ``*** Update File:``, ``*** Add File:``, ``*** Delete File:`` and ``*** Move File: a -> b``, with flexible
whitespace, between ``*** Begin Patch`` and ``*** End Patch`` (from the top when there is no Begin).
"""

from __future__ import annotations

import re
from pathlib import Path

FILE_WRITE_TOOLS = frozenset({"write_file", "patch"})
_BEGIN = re.compile(r"^\*\*\*\s*Begin\s+Patch\s*$")
_END = re.compile(r"^\*\*\*\s*End\s+Patch\s*$")
_WRITE = re.compile(r"\*\*\*\s*(?:Update|Add)\s+File:\s*(.+)")
_DELETE = re.compile(r"\*\*\*\s*Delete\s+File:\s*(.+)")
_MOVE = re.compile(r"\*\*\*\s*Move\s+File:\s*(.+?)\s*->\s*(.+)")


def _headers(lines):
    """Yield only active operation headers, retaining positions for lossless path replacement."""
    start, end = -1, len(lines)
    for index, line in enumerate(lines):
        if _BEGIN.match(line):
            start = index
        elif _END.match(line):
            end = index
            break
    for index in range(start + 1, end):
        line = lines[index].removesuffix("\r")
        if match := _WRITE.match(line) or _DELETE.match(line) or _MOVE.match(line):
            yield index, match


def patch_targets(text: str) -> list[tuple[str, bool]]:
    """List every path, tagging deletes and both sides of moves for directory entry checks."""
    found: list[tuple[str, bool]] = []
    for _, match in _headers(text.split("\n")):
        found.append((match.group(1).strip(), match.re is not _WRITE))
        if match.re is _MOVE:
            dest = match.group(2).strip()
            found.extend([(dest, True), (dest, False)])
    return [(path, entry) for path, entry in found if path]


def targets(args: dict) -> list[tuple[str, bool]]:
    found = [(args["path"], False)] if isinstance(args.get("path"), str) and args["path"] else []
    if isinstance(args.get("patch"), str):
        found += patch_targets(args["patch"])
    return found


def project_patch(args, access, resolve):
    """Translate game-relative V4A adds and updates as one unit, before native authorization.

    Never infer the destination of a move or delete. Only discard a redundant
    path when it names the sole target exactly. Keep all hunk text intact.
    """
    text = args.get("patch")
    if not isinstance(text, str) or args.keys() - {"path", "patch", "mode"} or args.get("mode", "patch") != "patch":
        return args
    lines = text.split("\n")
    names = []
    for index, match in _headers(lines):
        if match.re is not _WRITE:
            return args
        name = match.group(1).strip()
        names.append(name)
        if Path(name).is_absolute():
            if not access.writable(name):
                return args
            continue
        target = resolve(name)
        if not target or any(ord(c) < 32 for c in target):
            return args
        line = lines[index]
        lines[index] = line[: match.start(1)] + target + line[match.end(1) :]
    if not names or ("path" in args and names != [args["path"]]):
        return args
    effective = {**args, "patch": "\n".join(lines)}
    effective.pop("path", None)
    return effective if effective != args else args
