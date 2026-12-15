import unittest

from backend.game import game_files
from tests.support import isolated_home, make_project


class GameFiles(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.root = make_project(self.home.base, "Layout Game")

    def test_only_its_own_marker_line_makes_a_file_replaceable(self):
        path = self.root / "README.md"
        path.write_text(f"# Notes: {game_files.GENERATED} is what hermretro puts in its files\n")
        self.assertFalse(game_files.replaceable(path))
        path.write_text(f"{game_files.MARKERS[0]}\n# Space Game\n")
        self.assertTrue(game_files.replaceable(path))
