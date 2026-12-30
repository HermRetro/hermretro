"""A failed V3 project script points at editable lines and keeps the last good game."""

import importlib.util
import json
import shutil
import sys
from pathlib import Path

from backend.library.gateway import project_script
from backend.system import paths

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

    def test_scratch_can_probe_the_installed_game_runtime(self):
        if not importlib.util.find_spec("PIL"):
            self.skipTest("The full V3 converter requires Pillow")
        source = paths.PLUGIN_ROOT / "engine/examples/v3/assets/art/hermretro"
        shutil.copytree(source, self.one / "assets/art/hermretro")
        self.check_imports()

    def test_scratch_imports_stay_local_and_prefer_siblings_even_without_pillow(self):
        package = self.one / "assets/art/hermretro"
        package.mkdir(parents=True)
        (package / "__init__.py").write_text("class Game: pass\n")
        self.check_imports()

    def check_imports(self):
        (self.one / "assets/art/marker.py").write_text("origin = 'art'")
        (self.scratch / "marker.py").write_text("origin = 'local'")
        (self.scratch / "probe.py").write_text(
            "from hermretro import Game\nfrom marker import origin\nprint(Game.__name__, origin)\n"
        )
        args = {"script": "scratch/probe.py"}
        result = json.loads(project_script.handle(args, session_id="one"))
        if "bwrap:" in result.get("error", "") and "permitted" in result["error"]:
            self.skipTest("host disabled user namespaces")
        self.assertTrue(result["ok"], result)
        self.assertEqual(result["output"].strip(), "Game local")
        self.assertEqual(result["changed"], [])
        (self.two / "scratch").mkdir()
        shutil.copyfile(self.scratch / "probe.py", self.two / "scratch/probe.py")
        other = json.loads(project_script.handle(args, session_id="two"))
        self.assertIn("No module named 'hermretro'", other["error"])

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
