"""Check Hermes V4A operations without importing its private parser.

Read Update, Add, Delete and Move File between Begin Patch and End Patch, or from
the top if Begin is absent. Only V3 translates inline renames before authorization.
"""

from __future__ import annotations

import re
from itertools import pairwise
from pathlib import Path

FILE_WRITE_TOOLS = frozenset({"write_file", "patch"})
_BEGIN = re.compile(r"^\*\*\*\s*Begin\s+Patch\s*$")
_END = re.compile(r"^\*\*\*\s*End\s+Patch\s*$")
_WRITE = re.compile(r"\*\*\*\s*(?:Update|Add)\s+File:\s*(.+)")
_DELETE = re.compile(r"\*\*\*\s*Delete\s+File:\s*(.+)")
_MOVE = re.compile(r"\*\*\*\s*Move\s+File:\s*(.+?)\s*->\s*(.+)")
_MOVE_TO = re.compile(r"\*\*\*\s*Move\s+to:\s*(.*)")
_UPDATE = re.compile(r"\*\*\*\s*Update\s+File:\s*(.+)")


def _active(lines):
    start, end = -1, len(lines)
    for index, line in enumerate(lines):
        if _BEGIN.match(line):
            start = index
        elif _END.match(line):
            end = index
            break
    return range(start + 1, end)


def _headers(lines):
    """Yield only active operation headers, retaining positions for lossless path replacement."""
    for index in _active(lines):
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


def _inline_moves(lines):
    return {i: match.group(1).strip() for i in _active(lines) if (match := _MOVE_TO.match(lines[i]))}


def unsupported_move(args):
    """Hermes treats an unconverted Move to directive as context and can report a partial edit as success."""
    text = args.get("patch")
    return isinstance(text, str) and bool(_inline_moves(text.split("\n")))


def _translate_moves(lines, moves, access):
    """Emit native Update then Move so Hermes checks, locks and validates both endpoints together."""
    boundaries = [index for index, _ in _headers(lines)] + [_active(lines).stop]
    translated = []
    start = 0
    for index, end in pairwise(boundaries):
        if index + 1 not in moves or not (update := _UPDATE.match(lines[index])):
            continue
        source, dest = update.group(1).strip(), moves.pop(index + 1)
        if (
            not Path(dest).is_absolute()
            or source.endswith("/")
            or dest.endswith("/")
            or "->" in source
            or any(ord(c) < 32 for c in source + dest)
            or not access.readable(source)
            or not access.writable(source, entry=True)
            or not access.writable(dest, entry=True)
            or not access.writable(dest)
        ):
            return None
        translated.extend(lines[start:index])
        hunks = lines[index + 2 : end]
        if any(line.removesuffix("\r") for line in hunks):
            translated.append(lines[index])
            translated.extend(hunks)
        cr = "\r" if lines[index + 1].endswith("\r") else ""
        translated.append(f"*** Move File: {source} -> {dest}{cr}")
        start = end
    return None if moves else translated + lines[start:]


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
    if moves := _inline_moves(lines):
        translated = None if "path" in args else _translate_moves(lines, moves, access)
        if translated is None:
            return args
        lines = translated
    effective = {**args, "patch": "\n".join(lines)}
    effective.pop("path", None)
    return effective if effective != args else args
