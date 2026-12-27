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

TEMPLATE = Path(__file__).resolve().parents[4] / "engine/examples/v3"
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
