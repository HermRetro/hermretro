"""The route script a Guided ModRetro game copies from its page, run as the page gives it."""

import re
import subprocess
import sys
import unittest

from tests.backend.hermes.test_skills import SKILLS

PAGE = (SKILLS / "game-planning/references/gb-studio-routes.md").read_text()
SCRIPT = re.search(r"```python\n(.*?)```", PAGE, re.S)[1]


class RoutesPage(unittest.TestCase):
    def run_script(self, text):
        return subprocess.run([sys.executable, "-c", text], capture_output=True, text=True, timeout=60)

    def test_the_printed_holds_reach_each_place_in_the_level(self):
        ran = self.run_script(SCRIPT)
        self.assertEqual(ran.returncode, 0, ran.stderr)
        lines = dict(line.split(": ", 1) for line in ran.stdout.splitlines())
        self.assertEqual(list(lines), ["block", "exit", "at frame 80"])
        game = {}
        exec(SCRIPT.split("# The search")[0], game)  # the level and its movement alone
        state, frame = game["START"], 0
        for name in ("block", "exit"):
            for held, frames in re.findall(r"(\S+):(\d+)", lines[name]):
                keys = () if held == "-" else tuple(held.lower().split("+"))
                for _ in range(int(frames)):
                    frame += 1
                    state = game["step"](state, frame, keys)
            self.assertTrue(game["ROUTE"][name][2](state), (name, state))
        self.assertEqual(frame, 80)

    def test_a_place_out_of_reach_and_a_hold_without_slack_are_named(self):
        high = SCRIPT.replace("JUMP, RISE, FALL, FASTEST = 40, -110", "JUMP, RISE, FALL, FASTEST = 40, -60")
        self.assertIn("Found no way there from State(x=256, y=1280", self.run_script(high).stderr)
        low = SCRIPT.replace("JUMP, RISE, FALL, FASTEST = 40, -110", "JUMP, RISE, FALL, FASTEST = 40, -70")
        self.assertIn("(tight: Right)", self.run_script(low).stdout)
        self.assertIn("(tight: Right)", self.run_script(low.replace("range(150)", "range(12)")).stdout)
        self.assertNotIn("tight", self.run_script(SCRIPT).stdout)

    def test_a_jump_that_needs_a_run_is_found_with_both_buttons_held(self):
        runs = SCRIPT.replace("x = s.x + RUN *", 'x = s.x + RUN * (1 + ("b" in held)) *').replace(
            "= 40, -110", "= 20, -70"
        )
        ran = self.run_script(runs)
        self.assertEqual(ran.returncode, 0, ran.stderr)
        self.assertRegex(ran.stdout, r"block: .*Right\+A\+B:")
        apart = self.run_script(runs.replace(', ("a", "b"))]', ")]"))
        self.assertIn("Found no way there", apart.stderr)


if __name__ == "__main__":
    unittest.main()
