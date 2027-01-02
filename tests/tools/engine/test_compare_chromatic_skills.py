"""Exercise the local skill comparison without depending on an installed Codex plugin."""

import hashlib
import json
import re
import runpy
import sys
import unittest
from contextlib import redirect_stdout
from io import StringIO
from pathlib import Path
from unittest.mock import patch

from tests.support import isolated_home


class CompareChromaticSkills(unittest.TestCase):
    def setUp(self):
        self.plugin = isolated_home(self).base
        script = Path(__file__).resolve().parents[3] / "tools/engine/compare_chromatic_skills.py"
        with patch.object(sys, "path", sys.path.copy()):
            self.driver = runpy.run_path(str(script))
        self.enterContext(patch.object(self.driver["guides"].recorder, "available", return_value=True))
        self.output = self.enterContext(redirect_stdout(StringIO()))
        descriptions = {
            **self.driver["guides"].descriptions(self.driver["engines"].ORIGINAL),
            **self.driver["guides"].descriptions(self.driver["engines"].ORIGINAL_C),
        }
        self.entries = {}
        for original, skill in self.driver["SKILLS"].items():
            folder = self.plugin / "skills" / original
            folder.mkdir(parents=True)
            self.entries[skill] = folder / "SKILL.md"
            body = self.original(skill, "SKILL.md")
            self.entries[skill].write_text(f"---\nname: {original}\ndescription: {descriptions[skill]}\n---\n{body}")
            for page in self.driver["REFERENCES"].get(skill, ()):
                reference = folder / "references" / f"{page}.md"
                reference.parent.mkdir(exist_ok=True)
                reference.write_text(self.original(skill, f"references/{page}.md"))
        self.art = self.entries["pixel-art"].parent
        self.script = self.art / "scripts/evaluate-grid.mjs"
        self.script.parent.mkdir()
        self.script.write_bytes(b"fixture")
        self.enterContext(
            patch.dict(
                self.driver["SCRIPTS"], {"pixel-art/scripts/evaluate-grid.mjs": hashlib.sha256(b"fixture").hexdigest()}
            )
        )
        self.chart = self.art / "assets/keyed-grid-32x32.png"
        self.chart.parent.mkdir()
        self.chart.write_bytes((script.parents[2] / "skills/pixel-art/assets" / self.chart.name).read_bytes())

    def original(self, skill, page):
        other = self.driver["RENAMED"].get(page, page)
        return self.driver["served"](skill, other).replace("chromatic_", "")

    def test_reads_renamed_reference_and_shows_wording_differences(self):
        reference = self.art / "references/prompting-grid-animation.md"
        text = reference.read_text()
        reference.write_text(text + "\nExtra sentence.\n")
        pages, _ = self.driver["compare"](self.plugin, show_diff=True)
        self.assertEqual(pages, 15)
        self.assertIn("-Extra sentence.", self.output.getvalue())
        reference.write_text("# Omitted heading\n")
        with self.assertRaisesRegex(ValueError, "Omitted heading"):
            self.driver["compare"](self.plugin)

    def test_rejects_unreadable_page_and_description_drift(self):
        with self.assertRaisesRegex(ValueError, "Unavailable"):
            self.driver["served"]("pixel-art", "references/c-graphics.md")
        entry = self.entries["pixel-art"]
        entry.write_text(entry.read_text().replace("description: ", "description: changed "))
        with self.assertRaisesRegex(ValueError, "Description changed"):
            self.driver["compare"](self.plugin)

    def test_unchanged_headings_cannot_hide_an_incomplete_workflow(self):
        for skill, term in (
            ("game-development", "STALE_CURSOR"),
            ("pixel-art", "native-pixel-tools.md"),
            ("rom-debugging", "imageDelivery"),
            ("setup", "PROJECT_SELECTION_REQUIRED"),
            ("deployment", "deviceToken"),
        ):
            with self.subTest(skill=skill):
                entry = self.entries[skill]
                content = entry.read_text()
                entry.write_text(content.replace(term, "omitted"))
                with self.assertRaisesRegex(ValueError, term):
                    self.driver["compare"](self.plugin)
                entry.write_text(content)

    def test_changed_button_sequence_can_have_a_valid_schema(self):
        entry = self.entries["rom-debugging"]
        body = entry.read_text()
        entry.write_text(body.replace('["right","a"]', '["a"]'))
        with self.assertRaisesRegex(ValueError, "emulator_step"):
            self.driver["compare"](self.plugin)
        entry.write_text(body.replace('["right","a"]', '[ "right", "a" ]'))
        self.driver["compare"](self.plugin)

    def test_the_local_guide_preserves_preview_recovery_and_complete_button_sets(self):
        original = """
web_preview {"action":"status"}
web_preview {"action":"recover"}
web_preview {}
emulator_observe {}
emulator_step {"buttons":["right"],"frames":12,"sampleCount":4}
emulator_step {"buttons":["right","a"],"frames":2,"sampleCount":2}
emulator_step {"buttons":[],"frames":1,"sampleCount":1}
"""
        actual = self.driver["served"]("rom-debugging", "SKILL.md")
        self.assertEqual(self.driver["compare_examples"]("rom-debugging/SKILL.md", original, actual), 7)

    def test_the_local_grid_example_matches_the_keyed_template(self):
        self.assertEqual(
            hashlib.sha256(self.chart.read_bytes()).hexdigest(),
            "a28c2df7107e0fb6570790280c2a792881d04eaa31b1f594e7d16174877f6b25",
        )
        page = self.driver["served"]("pixel-art", "references/chromatic-recoverable-grids.md")
        blocks = [json.loads(body) for body in re.findall(r"```json\n(.*?)\n```", page, re.DOTALL)]
        expected = {
            "grid": "32,32,30,30",
            "cells": 32,
            "guide": "black",
            "palette": "transparent=#ff00ff,ink=#22303a,green=#86c06c,cream=#e0f8cf",
            "transparent": "transparent",
        }
        self.assertTrue(any(expected.items() <= block.items() for block in blocks), blocks)

    def test_missing_reference_changed_template_and_changed_helper_need_review(self):
        reference = self.art / "references/hardware-and-imports.md"
        moved = reference.rename(self.art / reference.name)
        with self.assertRaisesRegex(ValueError, reference.name):
            self.driver["compare"](self.plugin)
        moved.rename(reference)
        for file in (self.chart, self.script):
            with self.subTest(file=file):
                original = file.read_bytes()
                file.write_bytes(b"changed")
                with self.assertRaisesRegex(ValueError, file.name):
                    self.driver["compare"](self.plugin)
                file.write_bytes(original)
