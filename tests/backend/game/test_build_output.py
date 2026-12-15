import os
import unittest

from backend.game import build_output
from tests.support import isolated_home, make_project


class BuildOutput(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.root = make_project(self.home.base, "Rom Game")

    def test_a_newer_rom_left_in_build_is_not_the_game(self):
        stray = self.root / "build" / "playtest.gbc"
        stray.write_bytes(b"\4" * 1024)
        later = (self.root / "build" / "game.gbc").stat().st_mtime + 60
        os.utime(stray, (later, later))
        artifacts, _built = build_output.build_artifacts(self.root, {})
        self.assertEqual(artifacts["rom"]["path"], str(self.root / "build" / "game.gbc"))

    def test_the_games_own_rom_wins_over_an_older_recorded_build(self):
        older = self.root / "build" / "project.gb"
        older.write_bytes(b"\5" * 512)
        artifacts, _built = build_output.build_artifacts(self.root, {"ok": True, "rom": str(older)})
        self.assertEqual(artifacts["rom"]["path"], str(self.root / "build" / "game.gbc"))

    def test_a_game_built_before_the_one_rom_keeps_its_recorded_build(self):
        (self.root / "build" / "game.gbc").unlink()
        older = self.root / "build" / "project.gb"
        older.write_bytes(b"\5" * 512)
        stray = self.root / "build" / "playtest.gbc"
        stray.write_bytes(b"\4" * 1024)
        later = older.stat().st_mtime + 60
        os.utime(stray, (later, later))
        artifacts, _built = build_output.build_artifacts(self.root, {"ok": True, "rom": str(older)})
        self.assertEqual(artifacts["rom"]["path"], str(older))

    def test_a_game_built_before_the_one_rom_without_a_record_shows_its_newest_rom(self):
        (self.root / "build" / "game.gbc").unlink()
        newest = self.root / "build" / "project.gb"
        newest.write_bytes(b"\5" * 512)
        older = self.root / "build" / "first.gbc"
        older.write_bytes(b"\4" * 1024)
        earlier = newest.stat().st_mtime - 60
        os.utime(older, (earlier, earlier))
        artifacts, built = build_output.build_artifacts(self.root, {})
        self.assertEqual(artifacts["rom"]["path"], str(newest))
        self.assertEqual(built, newest.stat().st_mtime)

    def test_after_a_colour_mode_change_the_newer_of_the_games_roms_counts(self):
        color = self.root / "build" / "game.gbc"
        mono = self.root / "build" / "game.gb"
        mono.write_bytes(b"\6" * 512)
        later = color.stat().st_mtime + 60
        os.utime(mono, (later, later))
        self.assertEqual(build_output.build_artifacts(self.root, {})[0]["rom"]["path"], str(mono))
        later += 60
        os.utime(color, (later, later))
        self.assertEqual(build_output.build_artifacts(self.root, {})[0]["rom"]["path"], str(color))
