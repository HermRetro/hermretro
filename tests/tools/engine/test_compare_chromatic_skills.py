"""Exercise the local skill comparison without depending on an installed Codex plugin."""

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
        descriptions = self.driver["guides"].descriptions(self.driver["engines"].MODRETRO)
        for original, skill in self.driver["SKILLS"].items():
            folder = self.plugin / "skills" / original
            folder.mkdir(parents=True)
            body = self.driver["served"](skill, "SKILL.md")
            (folder / "SKILL.md").write_text(f"---\nname: {original}\ndescription: {descriptions[skill]}\n---\n{body}")
        self.art = self.plugin / "skills/modretro-chromatic-pixel-art/references"
        self.art.mkdir()

    def test_reads_renamed_reference_and_shows_wording_differences(self):
        reference = self.art / "prompting-grid-animation.md"
        text = self.driver["served"]("pixel-art", "references/chromatic-grid-animation.md")
        reference.write_text(text + "\nExtra sentence.\n")
        pages, _ = self.driver["compare"](self.plugin, show_diff=True)
        self.assertEqual(pages, 6)
        self.assertIn("-Extra sentence.", self.output.getvalue())
        reference.write_text("# Omitted heading\n")
        with self.assertRaisesRegex(ValueError, "Omitted heading"):
            self.driver["compare"](self.plugin)

    def test_rejects_unreadable_page_and_description_drift(self):
        with self.assertRaisesRegex(ValueError, "Unavailable"):
            self.driver["served"]("pixel-art", "references/c-graphics.md")
        entry = self.art.parent / "SKILL.md"
        entry.write_text(entry.read_text().replace("description: ", "description: changed "))
        with self.assertRaisesRegex(ValueError, "Description changed"):
            self.driver["compare"](self.plugin)
