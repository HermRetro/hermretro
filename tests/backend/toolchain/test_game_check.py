import subprocess
import unittest
from pathlib import Path
from unittest.mock import patch

from backend.system import paths
from backend.toolchain import FirstRunError, game_check
from tests.support import isolated_home


class CheckGame(unittest.TestCase):
    def setUp(self):
        isolated_home(self)
        self.build = self.enterContext(patch.object(game_check.player_runtime, "demo_build", return_value=b"rom"))
        self.play = self.enterContext(patch.object(game_check.subprocess, "run"))

    def test_isolated_player_receives_the_fresh_rom_and_leaves_no_game(self):
        game_check.check_game()
        self.build.assert_called_once_with()
        args, kwargs = self.play.call_args
        self.assertEqual(Path(args[0][0]), paths.toolchain_local().resolve() / "pyboy-venv/bin/python")
        self.assertIn("-I", args[0])
        self.assertEqual(kwargs["input"], b"rom")
        self.assertEqual(kwargs["env"]["HOME"], kwargs["cwd"])
        self.assertFalse(Path(kwargs["cwd"]).exists())
        self.assertFalse((paths.hermretro_home() / "games").exists())

    def test_build_and_play_failures_are_distinct_and_recoverable(self):
        for problem in [None, ValueError(), subprocess.TimeoutExpired("build", 10)]:
            self.build.return_value = None
            self.build.side_effect = problem
            with self.assertRaises(FirstRunError) as failed:
                game_check.check_game()
            self.assertEqual(failed.exception.code, "TEST_BUILD_FAILED")
        self.play.assert_not_called()
        self.build.side_effect = None
        self.build.return_value = b"rom"
        self.play.side_effect = subprocess.TimeoutExpired("test", 15)
        with self.assertRaises(FirstRunError) as failed:
            game_check.check_game()
        self.assertEqual(failed.exception.code, "PLAYTEST_FAILED")
