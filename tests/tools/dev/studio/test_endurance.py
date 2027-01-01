"""Exercise the sandbox playback probe without a browser, ROM or audio device."""

import shutil
import subprocess
import unittest
from pathlib import Path


@unittest.skipUnless(shutil.which("node"), "needs Node")
class EnduranceTest(unittest.TestCase):
    def test_synthetic_frame(self):
        probe = Path(__file__).with_name("endurance.mjs")
        result = subprocess.run(["node", "--test", str(probe)], capture_output=True, text=True, timeout=20)
        self.assertEqual(result.returncode, 0, result.stdout + result.stderr)
