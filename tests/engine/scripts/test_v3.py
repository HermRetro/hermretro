"""Exercise the portable converter with only files an exported game keeps."""

import hashlib
import importlib.util
import json
import shutil
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

TEMPLATE = Path(__file__).resolve().parents[3] / "engine/examples/v3"
PILLOW = importlib.util.find_spec("PIL") is not None


@unittest.skipUnless(PILLOW, "The game converter needs Pillow")
class PortableGame(unittest.TestCase):
    def setUp(self):
        self.game = Path(self.enterContext(tempfile.TemporaryDirectory()))
        shutil.copytree(TEMPLATE, self.game, dirs_exist_ok=True)
        self.make = self.game / "assets/art/make.py"
        self.index = self.game / "src/baked/index.json"

    def convert(self, code=None, *, fails=None):
        if code is not None:
            self.make.write_text("from hermretro import Game\n" + code)
        result = subprocess.run(
            [sys.executable, "-B", str(self.make)], cwd=self.game, capture_output=True, text=True, timeout=30
        )
        if fails:
            self.assertNotEqual(result.returncode, 0)
            self.assertIn(fails, result.stderr)
            return
        self.assertEqual(result.returncode, 0, result.stderr)
        info = json.loads(self.index.read_text())
        for prefix, group in [("", "inputs"), ("src/baked", "outputs")]:
            for name, digest in info[group].items():
                self.assertEqual(hashlib.sha256((self.game / prefix / name).read_bytes()).hexdigest(), digest, name)
        return info

    def plugin(self, name, **values):
        folder = self.game / "assets/plugins" / name
        folder.mkdir(exist_ok=True)
        (folder / "plugin.json").write_text(json.dumps(dict(id=name, api=1, version="1.2.3", **values)))

    def test_rebake_committed_example_and_remove_all_plugins(self):
        info = json.loads(self.index.read_text())
        rebuilt = self.convert()
        for field in ("game", "inputs", "outputs", "checks"):
            self.assertEqual(info[field], rebuilt[field])
        self.assertEqual(rebuilt["game"]["plugins"], ["drift"])
        result = self.convert("Game().build()")
        self.assertEqual(result["game"]["plugins"], [])
        self.assertFalse(any(self.index.parent.glob("plugin*.c")))

    def test_preflight_diagnoses_dependencies_settings_and_resource_conflicts(self):
        self.plugin("weather", requires=["drift@^2.0.0"])
        use = "Game().use('weather').build()"
        original = self.index.read_bytes()
        self.convert(use, fails="cannot satisfy")
        self.plugin("weather", requires=["rain"])
        self.plugin("rain", requires=["weather"])
        self.convert(use, fails="weather -> rain -> weather")
        self.plugin("rain", exclusive=["lcd"])
        self.plugin("weather", requires=["rain"], exclusive=["lcd"])
        self.convert(use, fails="both own lcd")
        self.plugin("rain", cost={"sprites": 24})
        self.plugin("weather", requires=["rain"], cost={"sprites": 17})
        self.convert(use, fails="above 40")
        self.convert("Game().use('drift', speed=17).build()", fails="from 1 to 8")
        self.convert("Game().use('drift', speeed=1).build()", fails="unknown settings")
        self.convert("Game().use('../../other').build()", fails="lowercase plugin id")
        self.assertEqual(self.index.read_bytes(), original)

    def test_refuse_hand_edited_generated_c_and_keep_stable_source_hashes(self):
        source = self.index.parent / "art.c"
        edited = source.read_bytes() + b"// user edit"
        source.write_bytes(edited)
        self.convert("Game().build()", fails="Preserve edits")
        self.assertEqual(source.read_bytes(), edited)

    def test_deterministic_order_and_transitive_dependencies(self):
        self.plugin("wind", requires=["cloud"], order=-10)
        self.plugin("cloud", order=10)
        self.plugin("bird", order=-5)
        first = self.convert("Game().use('wind').use('bird').build()")
        self.assertEqual(first["game"]["plugins"], ["cloud", "wind", "bird"])
        second = self.convert("Game().use('bird').use('wind').build()")
        self.assertEqual(first["outputs"], second["outputs"])
        self.assertEqual(first["inputs"]["assets/plugins.lock.json"], second["inputs"]["assets/plugins.lock.json"])
