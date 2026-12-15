"""The game's one ROM: every build of a project writes ``build/game.gbc`` (``build/game.gb`` for a monochrome
project), and the library reads that file as the game, never another ROM left in ``build/``."""

import json
import unittest
from unittest import mock

from backend.game import project
from backend.library import games
from tests.support import isolated_home, make_project


class GameRom(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.root = make_project(self.home.base, "Rom Game")

    def color_mode(self, mode):
        (self.root / "project" / "settings.gbsres").write_text(json.dumps({"colorMode": mode}))

    def test_the_rom_is_named_by_the_projects_colour_mode(self):
        self.assertEqual(project.canonical_rom(self.root), "build/game.gbc")
        for mode, rom in (("mono", "build/game.gb"), ("mixed", "build/game.gbc"), ("color", "build/game.gbc")):
            with self.subTest(mode=mode):
                self.color_mode(mode)
                self.assertEqual(project.canonical_rom(self.root), rom)

    def test_an_older_single_file_project_names_its_rom_from_its_own_settings(self):
        descriptor = self.root / "rom-game.gbsproj"
        descriptor.write_text(json.dumps({"name": "Rom Game", "settings": {"colorMode": "mono"}}))
        self.assertEqual(project.canonical_rom(self.root), "build/game.gb")

    def test_a_c_game_names_its_colour_rom_whatever_gb_studio_settings_it_holds(self):
        (self.root / "gbdk.json").write_text(json.dumps({"name": "Rom Game"}))
        for descriptor in self.root.glob("*.gbsproj"):
            descriptor.unlink()
        self.color_mode("mono")
        self.assertEqual(project.canonical_rom(self.root), "build/game.gbc")

    def test_a_game_without_a_project_file_names_its_rom_without_reading_its_card(self):
        for descriptor in self.root.glob("*.gbsproj"):
            descriptor.unlink()
        (self.root / "game.json").write_text(json.dumps({"kind": "gbdk"}))
        with mock.patch.object(project, "json_object", wraps=project.json_object) as read:
            self.assertEqual(project.canonical_rom(self.root), "build/game.gbc")
        self.assertNotIn(self.root / "game.json", [call.args[0] for call in read.call_args_list])

    def test_the_registry_records_the_rom_the_build_wrote(self):
        registry = games.Registry(self.home.base / "library")
        rom = self.root / "build" / "game.gbc"
        registry.observe(
            "rom_build",
            {},
            {"success": True, "outputPath": str(rom)},
            False,
            lane_root=str(self.root),
            conversation_id="c",
        )
        self.assertEqual(registry.get(project.game_id(self.root))["lastBuild"]["rom"], str(rom))
