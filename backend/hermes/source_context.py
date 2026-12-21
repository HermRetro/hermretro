"""Reuse only source lines visible in this model request. Nothing survives compaction."""

from __future__ import annotations

import re

_LOOP = re.compile(r"\b(?:main|game_loop|vsync|wait_vbl_done)\s*\(")
_NUMBERED = re.compile(r"([1-9][0-9]{0,8})\|(.*)")
EARLY_BUILD = (
    "If the loop is playable, try chromatic_rom_build {} and test one action before polish. "
    "For unfinished sources, chromatic_c_check can check individual files."
)


REUSE = (
    "For further edits patch only changed lines. For bulk moves or repeated data use a short "
    "scratch/ or art/ Python helper via chromatic_project_script."
)


class SourceContext:
    def __init__(self, *, hints=True):
        self.lines = {}
        self.offered = not hints
        self.reuse_offered = not hints

    def edit(self, path, text, *, written):
        if written:
            self.lines[path] = dict(enumerate(text.split("\n"), 1))
        if not self.offered and path.endswith(".c") and _LOOP.search(text):
            self.offered = True
            return EARLY_BUILD
        if written and not self.reuse_offered and len(text) >= 8192 and path.endswith((".c", ".h", ".py")):
            self.reuse_offered = True
            return REUSE
        return None

    def reuse(self, path, content):
        """Compare the actual returned characters, never infer freshness from timestamps or edits."""
        rows = []
        for line in content.split("\n"):
            match = _NUMBERED.fullmatch(line)
            if not match:
                return content
            number = int(match[1])
            if rows and number != rows[-1][0] + 1:
                return content
            rows.append((number, match[2]))

        visible = self.lines.setdefault(path, {})
        result = []
        start = 0
        for i, (number, text) in enumerate(rows):
            if visible.get(number) == text:
                continue
            result.extend(_unchanged(rows[start:i]))
            result.append(f"{number}|{text}")
            visible[number] = text
            start = i + 1
        result.extend(_unchanged(rows[start:]))
        return "\n".join(result)


def _unchanged(rows):
    if sum(len(text) for _, text in rows) >= 180:
        return [f"[lines {rows[0][0]}-{rows[-1][0]} unchanged here, read_file limit<=16 for text]"]
    return [f"{number}|{text}" for number, text in rows]
