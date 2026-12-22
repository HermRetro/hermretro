import tempfile
import unittest
from pathlib import Path
from unittest import mock

from backend.hermes import host as hermes_host
from backend.hermes import workflow
from backend.contributions import hooks as contributions_hooks
from tests.support import make_c_game, make_project


class CGameContext(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.base = Path(tmp.name)

    def context(self, root):
        registry = mock.Mock()
        registry.binding_for.return_value = ("game", {"title": "Dot Run", "projectRoot": str(root)})
        with (
            mock.patch.object(hermes_host, "registry", return_value=registry),
            mock.patch.object(hermes_host, "profile_identity", return_value="p"),
        ):
            return contributions_hooks.build_context(session_id="s", is_first_turn=False)["context"]

    def test_a_c_games_chat_hears_the_rules_for_c(self):
        context = self.context(make_c_game(self.base))
        self.assertIn(workflow.rules("gbdk"), context)
        self.assertNotIn(workflow.rules("gbstudio"), context)
        self.assertNotIn(".gbsres", context)

    def test_a_gb_studio_game_or_a_game_gone_from_its_folder_hears_the_rules_it_always_did(self):
        for root in (make_project(self.base), self.base / "gone"):
            with self.subTest(root.name):
                context = self.context(root)
                self.assertIn(workflow.rules("gbstudio"), context)
                self.assertNotIn(workflow.rules("gbdk"), context)

    def test_the_rules_for_c_keep_the_game_in_its_folder_and_its_build_tool(self):
        for rule in (
            "src/",
            "gbdk.json",
            "Build only with chromatic_rom_build",
            "playtest only with hermretro",
            "hermretro:from-scratch",
        ):
            self.assertIn(rule, workflow.rules("gbdk"))
        self.assertIn("one project per chat", workflow.SYSTEM_PROMPT_SECTION)
        self.assertIn("Never edit build/", workflow.SYSTEM_PROMPT_SECTION)
        self.assertNotIn(workflow.rules("gbdk"), workflow.SYSTEM_PROMPT_SECTION)
        self.assertNotIn(workflow.rules("gbstudio"), workflow.SYSTEM_PROMPT_SECTION)


if __name__ == "__main__":
    unittest.main()
