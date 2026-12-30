"""A failed V3 project script points at editable lines and keeps the last good game."""

import json
import sys
from pathlib import Path

from backend.library.gateway import project_script

from .plugin_fixture import ComponentCase


class ScriptDiagnostics(ComponentCase):
    def setUp(self):
        super().setUp()
        if sys.platform.startswith("linux") and not Path("/usr/bin/bwrap").is_file():
            self.skipTest("bubblewrap unavailable")
        self.scratch = self.one / "scratch"
        self.scratch.mkdir()

    def failed(self, source):
        (self.scratch / "probe.py").write_text(source)
        result = json.loads(project_script.handle({"script": "scratch/probe.py"}, session_id="one"))
        if "bwrap:" in result.get("error", "") and "permitted" in result["error"]:
            self.skipTest("host disabled user namespaces")
        self.assertEqual(result["code"], "SCRIPT_FAILED", result)
        self.assertFalse(result["ok"])
        return result

    def test_row_and_call_site_survive_noisy_output_without_publishing_changes(self):
        (self.scratch / "tiles.py").write_text("def pack(row):\n    assert len(row) == 8\n")
        result = self.failed(
            "from tiles import pack\nprint('log' * 9000)\nopen('scratch/partial.h', 'w').close()\npack('short')\n"
        )
        error = result["error"]
        self.assertIn("scratch/probe.py:4: pack('short')", error)
        self.assertIn("scratch/tiles.py:2: assert len(row) == 8", error)
        self.assertIn("AssertionError", error)
        self.assertNotIn("runpy", error)
        self.assertLess(len(error), 2100)
        self.assertFalse((self.scratch / "partial.h").exists())

    def test_preserve_key_and_explain_unavailable_build_files(self):
        error = self.failed("glyphs = {}\nprint(glyphs['C'])\n")["error"]
        self.assertIn("scratch/probe.py:2:", error)
        self.assertIn("KeyError: 'C'", error)
        result = self.failed("open('build/game.gbc', 'rb')\n")
        self.assertIn("FileNotFoundError", result["error"])
        self.assertIn("editable project folders", result["nextStep"])
