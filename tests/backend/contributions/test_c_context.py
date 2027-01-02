import tempfile
import unittest
from pathlib import Path
from unittest import mock

from backend.hermes import host as hermes_host
from backend.hermes import workflow
from backend.system import engines
from backend.contributions import hooks as contributions_hooks
from tests.support import make_c_game, make_project


class CGameContext(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.base = Path(tmp.name)

    def context(self, root):
        registry = mock.Mock()
        registry.binding_for.return_value = (
            "game",
            {
                "title": "Dot Run",
                "projectRoot": str(root),
                **engines.snapshot(engines.HERMRETRO if (root / "gbdk.json").exists() else engines.ORIGINAL),
            },
        )
        with (
            mock.patch.object(hermes_host, "registry", return_value=registry),
            mock.patch.object(hermes_host, "profile_identity", return_value="p"),
        ):
            return contributions_hooks.build_context(session_id="s", is_first_turn=False)["context"]

    def test_a_c_games_chat_hears_the_rules_for_c(self):
        context = self.context(make_c_game(self.base))
        self.assertIn(workflow.rules(engines.HERMRETRO).removeprefix("HermRetro Engine. "), context)
        self.assertNotIn(workflow.rules(engines.ORIGINAL), context)
        self.assertNotIn(".gbsres", context)

    def test_a_gb_studio_game_or_a_game_gone_from_its_folder_hears_the_rules_it_always_did(self):
        for root in (make_project(self.base), self.base / "gone"):
            with self.subTest(root.name):
                context = self.context(root)
                self.assertIn(workflow.rules(engines.ORIGINAL), context)
                self.assertNotIn(workflow.rules(engines.HERMRETRO).removeprefix("HermRetro Engine. "), context)

    def test_the_rules_for_c_keep_the_game_in_its_folder_and_its_build_tool(self):
        for rule in (
            "src/",
            "chromatic_rom_build",
            "game-relative paths",
            "hermretro:engine-authoring",
        ):
            self.assertIn(rule, workflow.rules(engines.HERMRETRO).removeprefix("HermRetro Engine. "))
        self.assertIn("one project per chat", workflow.SYSTEM_PROMPT_SECTION)
        self.assertIn("Never edit build/", workflow.SYSTEM_PROMPT_SECTION)
        self.assertNotIn(
            workflow.rules(engines.HERMRETRO).removeprefix("HermRetro Engine. "), workflow.SYSTEM_PROMPT_SECTION
        )
        self.assertNotIn(workflow.rules(engines.ORIGINAL), workflow.SYSTEM_PROMPT_SECTION)


if __name__ == "__main__":
    unittest.main()
