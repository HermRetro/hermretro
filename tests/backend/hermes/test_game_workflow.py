"""Studio instructions, recovery and the skills that own delivery and testing."""

import json
import os
import tempfile
import unittest
from pathlib import Path
from unittest import mock

from backend.hermes import workflow
from backend.hermes import host as hermes_host
from backend.hermes import results
from backend.game import game_card
from backend.contributions import hooks as contributions_hooks
from backend.library.gateway import tools as library_tools
from backend.setup.profile import studio_profile
from backend.system import engines

SKILLS = Path(__file__).resolve().parents[3] / "skills"


class OneWorkflow(unittest.TestCase):
    def test_the_prompt_routes_checks_and_delivery_without_teaching_their_procedures(self):
        text = workflow.SYSTEM_PROMPT_SECTION
        self.assertLessEqual(len(text.split()), 150)
        self.assertLessEqual(len(text), 2000)
        for rule in (
            "Never batch local tools in tool_call",
            "Keep that kind even when blocked",
            "Follow the selected engine",
            "after compaction",
            "unknown or missing before execution, tool_search its exact name",
            "Retry once only on exact match. Report unresolved failures",
            "Never replay after timeout, denial or uncertain execution",
            "Answer questions without changing",
            "Never publish or operate hardware",
            "script files",
            "Never edit build/",
            "Never change skills unless asked",
            "hermretro:rom-debugging",
            "hermretro:game-delivery",
        ):
            self.assertIn(rule, text)
        for engine in engines.ENGINES:
            self.assertNotIn(workflow.rules(engine), text)
        for context in (text, workflow.EDIT_GAME, workflow.BUILD_START):
            self.assertNotIn("chromatic_build_report", context)
            self.assertNotIn("finishRun", context)

    def test_testing_depth_and_obligations_are_in_the_playtest_skill(self):
        guide = (SKILLS / "rom-debugging/SKILL.md").read_text()
        for rule in (
            "one nearby regression risk",
            "new games and mechanic changes",
            "Prove completion only on request or for an open F1",
            "Tune difficulty only on request",
            "honor open checks",
        ):
            self.assertIn(rule, guide.replace("\n", " "))

    def test_ordinary_builds_preserve_evidence_without_repeating_instructions(self):
        for player in ({"ready": True}, {"ready": False, "error": "export failed"}, None):
            data = {"success": True, "rom": {"sha256": "a" * 64}}
            response = {"ok": True, "result": {"content": [], "structuredContent": data}, "player": player}
            out = json.loads(
                results.encode(response, "chromatic_rom_build", None, False, extra={"testPlan": {"pending": ["T1"]}})
            )
            self.assertNotIn("nextStep", out)
            self.assertEqual(out["testPlan"]["pending"], ["T1"])
            self.assertEqual(out["structuredContent"]["rom"], data["rom"])

    def context(self, kind, entry, first=True):
        registry = mock.Mock()
        registry.binding_for.return_value = (kind, entry)
        with (
            mock.patch.object(hermes_host, "registry", return_value=registry),
            mock.patch.object(hermes_host, "profile_identity", return_value="p"),
        ):
            return contributions_hooks.build_context(session_id="s", is_first_turn=first)["context"]

    def test_hermretro_names_one_engine_and_its_own_guide_on_creation_and_recovery(self):
        entry = {**engines.snapshot(engines.HERMRETRO), "plan": False}
        self.assertTrue(workflow.rules(engines.HERMRETRO).startswith("HermRetro Engine. "))
        for kind, bound in (("pending", entry), ("game", entry)):
            for resuming in (False, True):
                note = workflow.context(kind, bound, "p", resuming=resuming)
                self.assertEqual(note.count("HermRetro Engine"), 1, note)
                self.assertIn("hermretro:engine-authoring", note)
                if bound is entry:
                    self.assertIn("hr_run()", note)
                self.assertNotIn("hermretro:c-game-development", note)

    def test_build_it_responds_directly_and_previews_without_a_checklist(self):
        for first in (True, False):
            context = self.context(
                "pending", {**engines.snapshot(engines.ORIGINAL), "name": "Robin", "plan": False}, first
            )
            self.assertIn("Act on clear requests directly", context)
            self.assertIn("without editing", context)
            self.assertIn("early playable build", context)
            self.assertIn("chromatic_web_preview", context)
            for unwanted in ("stop for approval", "FIRST-BUILD", "chromatic_plan_", "game-planning"):
                self.assertNotIn(unwanted, context)

    def test_a_games_own_chat_hears_the_steps_and_the_rules(self):
        context = self.context(
            "game", {**engines.snapshot(engines.ORIGINAL), "title": "Robin", "projectRoot": "/g/robin"}
        )
        self.assertIn(workflow.preview(workflow.EDIT_GAME, engines.ORIGINAL), context)
        self.assertNotIn("create the project", context)
        self.assertIn(workflow.rules(engines.ORIGINAL), context)

    def test_missing_guided_state_never_becomes_a_direct_build(self):
        for kind in ("pending", "game"):
            game = {"initialPlan": True, "presented": {"t": 2}}
            self.assertIn("Stop authoring", self.context(kind, game))

    def test_project_documents_cannot_select_a_mode(self):
        with tempfile.TemporaryDirectory() as directory:
            brief = Path(directory, "docs", "game", "GAME-BRIEF.md")
            brief.parent.mkdir(parents=True)
            brief.write_text("Awaiting approval")
            bound_at = brief.stat().st_mtime - 1
            game = {
                **engines.snapshot(engines.ORIGINAL),
                "projectRoot": directory,
                "session": {"createdAt": bound_at},
                "lastBuild": {"ok": True},
            }
            self.assertIn(workflow.EDIT_GAME, self.context("game", game, first=False))
            self.assertIn(workflow.EDIT_GAME, self.context("game", game, first=True))
            self.assertIn(workflow.EDIT_GAME, self.context("game", {**game, "presented": {"t": 2}}, first=False))
            self.assertIn(workflow.BUILD_BOUND, self.context("game", {**game, "initialPlan": False}, first=False))

            previously_built = {**game, "lastBuild": {"ok": True, "t": bound_at - 1}}
            self.assertIn(workflow.EDIT_GAME, self.context("game", previously_built, first=False))
            os.utime(brief, (bound_at - 2, bound_at - 2))
            self.assertIn(workflow.EDIT_GAME, self.context("game", game, first=False))

    def test_art_instructions_live_with_the_art(self):
        self.assertIn("sprite", workflow.rules(engines.ORIGINAL))
        self.assertIn("MEDIA:<absolute path>", (SKILLS / "pixel-art/SKILL.md").read_text())
        self.assertNotIn("MEDIA:", self.context("game", {"projectRoot": "/game"}))


class CardRulesUpFront(unittest.TestCase):
    """What the card needs is in the schema the agent reads, not only in the refusal it would get."""

    def setUp(self):
        self.schema = library_tools.GAME_INFO_TOOL["parameters"]["properties"]

    def test_the_lengths_and_genre_count_are_the_enforced_ones(self):
        for field in ("title", "tagline", "description"):
            low, high = game_card.LIMITS[field]
            self.assertEqual((self.schema[field]["minLength"], self.schema[field]["maxLength"]), (low, high))
        self.assertEqual(self.schema["genres"]["maxItems"], game_card.MAX_GENRES)
        self.assertNotIn("minItems", self.schema["genres"], "an empty list clears the genres in a partial update")

    def test_the_cover_field_states_every_cover_rule(self):
        rules = self.schema["cover"]["description"]
        for needed in (
            f"{game_card.COVER_WIDTH}x{game_card.COVER_HEIGHT}",
            "opaque",
            f"{game_card.MIN_COVER_COLOURS} to {game_card.MAX_COVER_COLOURS}",
            "not interlaced",
            f"{game_card.MAX_COVER_BYTES // 1024} KB",
            "unchanged copy of an image under assets/",
            "painted and reduced",
        ):
            self.assertIn(needed, rules)
        self.assertIn("placeholder words", library_tools.GAME_INFO_TOOL["description"])


class StudioSoul(unittest.TestCase):
    def test_profiles_with_the_last_shipped_soul_get_this_one(self):
        self.assertIn("6d377ff6cab65ce8e963c86054fba870633afc4bf6f3e8464559741c6438adea", studio_profile.OLDER_SOULS)
