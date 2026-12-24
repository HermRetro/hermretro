"""The song script a Guided ModRetro game copies from its page, run as the page gives it."""

import re
import subprocess
import sys
import unittest

from tests.backend.hermes.test_skills import SKILLS
from tests.support import isolated_home


def script() -> str:
    page = (SKILLS / "game-planning/references/gb-studio-sound.md").read_text()
    return re.search(r"```python\n(.*?)```", page, re.S)[1]


class SoundPage(unittest.TestCase):
    def setUp(self):
        self.base = isolated_home(self).base
        self.engine = self.base / "plugins/mygame/engine"

    def run_script(self, text):
        return subprocess.run([sys.executable, "-c", text], cwd=self.base, capture_output=True, text=True, timeout=60)

    def test_it_writes_every_song_and_effect_and_one_header_for_them(self):
        ran = self.run_script(script())
        self.assertEqual(ran.returncode, 0, ran.stderr)
        header = (self.engine / "include/sound.h").read_text()
        names = {path.stem for path in (self.engine / "src").glob("*.c")}
        self.assertEqual(names, {"song_field", "fx_jump", "fx_bell", "fx_hit"})
        self.assertEqual(set(re.findall(r"BANKREF_EXTERN\((\w+)\)", header)), names)
        song = (self.engine / "src/song_field.c").read_text()
        patterns = re.findall(r"static const unsigned char p\d+\[\] = \{(.*)\};", song)
        self.assertEqual([pattern.count("DN(") for pattern in patterns], [64] * 6)
        self.assertIn("length = 6;", song)
        self.assertTrue(patterns[1].startswith("DN(45,1,0),DN(___,0,0),"))  # A5 on the lead, held
        self.assertTrue(patterns[4].startswith("DN(18,1,0),"))  # the kick

    def test_a_line_of_the_wrong_length_says_how_long_it_is(self):
        ran = self.run_script(script().replace("D6:12 x:4", "D6:12"))
        self.assertNotEqual(ran.returncode, 0)
        self.assertIn("60 steps, not 64: A5:4 D6:4", ran.stderr)


if __name__ == "__main__":
    unittest.main()
