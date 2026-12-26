"""Check a trusted Chromatic distribution against the pages a ModRetro Build It chat can actually read."""

from __future__ import annotations

import argparse
import difflib
import re
import sys
from pathlib import Path
from unittest.mock import patch

sys.path.insert(0, str(Path(__file__).resolve().parent))
from engine_dev import paths
from backend.build import modes
from backend.hermes import guides
from backend.system import engines

SKILLS = {
    "modretro-chromatic-authoring": "game-development",
    "modretro-chromatic-pixel-art": "pixel-art",
    "modretro-chromatic-rom-debugging": "rom-debugging",
    "modretro-chromatic-setup": "setup",
    "chromatic-deployment": "deployment",
}
RENAMED = {
    "references/prompting-grid-animation.md": "references/chromatic-grid-animation.md",
    "references/prompting-recoverable-grids.md": "references/chromatic-recoverable-grids.md",
}


def served(skill, page):
    args = {"name": f"hermretro:{skill}", "file_path": page}
    if not guides.allowed(engines.MODRETRO, args, mode=modes.BUILD):
        raise ValueError(f"Unavailable in ModRetro Build It: {skill}/{page}")
    path = paths.PLUGIN_ROOT / "skills" / skill / page
    return guides.filter_view({"content": path.read_text(encoding="utf-8")}, args, engines.MODRETRO, True, modes.BUILD)[
        "content"
    ]


def headings(text):
    return re.findall(r"^#{1,6} .+$", text, re.MULTILINE)


def compare(plugin, show_diff=False):
    source = plugin / "skills"
    installed = {p.parent.name for p in source.glob("*/SKILL.md")}
    if installed != set(SKILLS):
        raise ValueError(f"Unexpected skill inventory difference: {sorted(installed ^ set(SKILLS))}")
    labels = guides.descriptions(engines.MODRETRO)
    count = sections = 0
    for original, skill in SKILLS.items():
        folder = source / original
        for file in [folder / "SKILL.md", *sorted((folder / "references").rglob("*.md"))]:
            page = file.relative_to(folder).as_posix()
            other = RENAMED.get(page, page)
            actual = served(skill, other)
            expected = file.read_text(encoding="utf-8")
            if page == "SKILL.md":
                header, sep, expected = expected.partition("\n---\n")
                if not sep or f"description: {labels[skill]}" not in header.splitlines():
                    raise ValueError(f"Description changed: {original}")
                expected = expected.lstrip()
            if show_diff:
                print(
                    "".join(
                        difflib.unified_diff(
                            expected.splitlines(True), actual.splitlines(True), f"{original}/{page}", f"{skill}/{other}"
                        )
                    ),
                    end="",
                )
            # Local sections may explain host-specific controls. Keep the original reading order.
            remaining = iter(headings(actual))
            for heading in headings(expected):
                if heading not in remaining:
                    raise ValueError(f"Missing or reordered section in {skill}/{other}: {heading}")
                sections += 1
            count += 1
            print(
                f"{skill}/{other}: {len(headings(expected))} sections, {len(expected.split())} → {len(actual.split())} words"
            )
    print(f"{len(labels)} descriptions, {count} pages and {sections} ordered headings checked.")
    return count, sections


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("plugin", type=Path)
    parser.add_argument("--diff", action="store_true", help="Show every wording and example difference.")
    options = parser.parse_args()
    # Compare the full deployment guide on every host, without inspecting a real Recorder installation.
    with patch.object(guides.recorder, "available", return_value=True):
        compare(options.plugin, options.diff)
