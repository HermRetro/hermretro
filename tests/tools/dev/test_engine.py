"""An SDK author can build a new platform without the first-party engine directory."""

import shutil
import subprocess
import sys
import unittest

from backend.system import paths
from tests.support import isolated_home


class EngineSDK(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.root = self.home.base / "fork"
        for folder in ("backend", "sdk", "tools/dev", "player/portable"):
            shutil.copytree(
                paths.PLUGIN_ROOT / folder,
                self.root / folder,
                ignore=shutil.ignore_patterns("__pycache__"),
            )
        (self.root / ".git").mkdir()  # local fork, never a Marketplace installation
        (self.root / "skills").mkdir()
        for name in ("plugin.yaml", "skills/plugin.yaml"):
            shutil.copyfile(paths.PLUGIN_ROOT / name, self.root / name)

    def cli(self, *args, success=True):
        result = subprocess.run(
            [
                sys.executable,
                "-I",
                "tools/dev",
                "engine",
                *args,
                "--home",
                self.root / "data",
            ],
            cwd=self.root,
            capture_output=True,
            text=True,
            timeout=45,
        )
        self.assertEqual(result.returncode, 0 if success else 1, result.stdout + result.stderr)
        return result.stdout

    def test_clean_fork(self):
        self.assertFalse((self.root / "engine").exists())
        self.cli("create", "screen", "--player-only")
        self.cli("install", "screen")
        installed = self.cli("list")
        self.assertIn("local.screen-player", installed)
        self.cli("create", "stars", "--use-player", installed.split()[-1])
        self.cli("validate", "stars")
        self.cli("package", "stars")
        self.assertIn("already exists", self.cli("package", "stars", success=False))
        self.assertIn("Built ", self.cli("test", "engines/stars.hre"))
        self.assertEqual(self.cli("list"), installed)

    def test_work_in_progress_does_not_replace_the_installed_version(self):
        self.assertIn("reserved", self.cli("create", "playback", success=False))
        self.cli("create", "player")
        self.assertIn("local.player", self.cli("validate", "player"))
        self.cli("install", "player")
        installed = self.cli("list")
        worker = self.root / "engines/player/engine/worker.mjs"
        worker.write_text(worker.read_text() + "\n// New work\n")
        self.assertIn("Built ", self.cli("test", "player"))
        self.assertIn("immutable", self.cli("install", "player", success=False))
        self.assertEqual(self.cli("list"), installed)
