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
from backend.build import plan_stages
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
            "Keep the selected mode",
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
        for context in (text, workflow.EDIT_GAME, workflow.BUILD_START, workflow.PLAN_START):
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

    def planning(self, first=True):
        with mock.patch.object(plan_stages, "answered"):
            return self.context("pending", {"name": "Robin", "plan": True, "stages": {"approved": []}}, first)

    def test_v2_names_one_engine_and_its_own_guide_on_creation_and_recovery(self):
        entry = {**engines.snapshot(engines.HERMRETRO_V2), "plan": False}
        planning = {**entry, "plan": True, "stages": {"approved": []}}
        self.assertTrue(workflow.rules(engines.HERMRETRO_V2).startswith("HermRetro V2. "))
        for kind, bound in (("pending", entry), ("pending", planning), ("game", entry)):
            for resuming in (False, True):
                note = workflow.context(kind, bound, "p", resuming=resuming)
                self.assertEqual(note.count("HermRetro V2"), 1, note)
                self.assertIn("hermretro:engine-v2", note)
                if bound is entry:
                    self.assertIn("quickCheck", note)
                self.assertNotIn("hermretro:c-game-development", note)

    def test_a_planned_new_game_waits_for_the_users_approval(self):
        context = self.planning()
        self.assertLess(context.index("chromatic_plan_ask"), context.index("show the brief with chromatic_plan_review"))
        self.assertIn("Create no project until they approve the brief", context)
        self.assertNotIn(workflow.CONVERSATION, context)

    def test_only_a_mid_turn_restore_waits_for_a_held_brief_or_questions(self):
        for hold in ({"shown": "brief"}, {"questions": ["Which world?"]}):
            bound = {"plan": True, "stages": {"approved": [], "held": True, **hold}}
            note = workflow.context("pending", bound, "p", resuming=True)
            self.assertIn("wait for the user", note)
            self.assertNotIn("chromatic_plan_", note)
            with mock.patch.object(plan_stages, "answered") as answered:
                reply = self.context("pending", bound, first=False)
            answered.assert_called_once()
            self.assertIn(workflow.PLAN_START, reply)

    def test_approved_brief_crosses_creation_until_the_document_exists(self):
        card = {"summary": "Reach the moon.\n" + "x" * 800, "details": [{"text": "not included"}]}
        bound = {"plan": True, "stages": {"approved": ["brief"], "cards": {"brief": card}}}
        with tempfile.TemporaryDirectory() as folder:
            for kind in ("pending", "game"):
                if kind == "game":
                    bound["projectRoot"] = folder
                note = workflow.context(kind, bound, "p", resuming=True)
                self.assertIn("Reach the moon.\\n", note)
                self.assertNotIn("x" * 600, note)
                self.assertNotIn("not included", note)
            docs = Path(folder, "docs", "game")
            docs.mkdir(parents=True)
            (docs / "GAME-BRIEF.md").touch()
            self.assertNotIn("Reach the moon", workflow.context("game", bound, "p"))

    def test_tuning_is_restored_only_after_approval(self):
        stages = {
            "approved": list(plan_stages.STAGES[:5]),
            "cards": {"level": {"tuning": [{"name": "speed", "value": "2 px"}, {"name": "timer", "value": "45s"}]}},
        }
        bound = {"stages": stages}
        self.assertNotIn("2 px", workflow.context("game", bound, "p"))
        stages["approved"].append("level")
        note = workflow.context("game", bound, "p", resuming=True)
        self.assertIn('["speed","2 px"]', note)
        self.assertIn('["timer","45s"]', note)

    def test_build_it_responds_directly_and_previews_without_a_checklist(self):
        for first in (True, False):
            context = self.context("pending", {"name": "Robin", "plan": False}, first)
            self.assertIn("Act on clear requests directly", context)
            self.assertIn("without editing", context)
            self.assertIn("early playable build", context)
            self.assertIn("chromatic_web_preview", context)
            for unwanted in ("stop for approval", "FIRST-BUILD", "chromatic_plan_", "game-planning"):
                self.assertNotIn(unwanted, context)

    def test_planning_consults_design_without_starting_authoring(self):
        for kind in engines.ENGINES:
            note = workflow.context(
                "pending",
                {
                    "plan": True,
                    "kind": engines.of(kind).format,
                    "engine": kind,
                    "stages": {"approved": []},
                },
                "p",
            )
            self.assertIn("hermretro:game-design", note)
            self.assertIn("hermretro:game-planning", note)
            self.assertNotIn("chromatic_project_create", note)
            self.assertNotIn("Use only hermretro:game-planning", note)

    def test_a_planned_game_builds_its_whole_brief(self):
        self.assertIn("finish the whole brief", workflow.PLAN_BUILD)
        approved = {"plan": True, "stages": {"approved": list(plan_stages.STAGES), "finishedAt": 5}}
        with mock.patch.object(plan_stages, "answered"):
            for first in (True, False):
                self.assertIn(workflow.PLAN_BUILD, self.context("pending", approved, first=first))

    def test_a_games_own_chat_hears_the_steps_and_the_rules(self):
        context = self.context("game", {"title": "Robin", "projectRoot": "/g/robin"})
        self.assertIn(workflow.preview(workflow.EDIT_GAME, engines.MODRETRO), context)
        self.assertNotIn("create the project", context)
        self.assertIn(workflow.rules("gbstudio"), context)

    def test_a_planned_game_keeps_waiting_for_approval_on_later_turns(self):
        context = self.planning(first=False)
        self.assertIn("Create no project until they approve the brief", context)
        self.assertNotIn("approve the brief", self.context("pending", {"name": "Robin"}, first=False))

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
            game = {"projectRoot": directory, "session": {"createdAt": bound_at}, "lastBuild": {"ok": True}}
            self.assertIn(workflow.EDIT_GAME, self.context("game", game, first=False))
            self.assertIn(workflow.EDIT_GAME, self.context("game", game, first=True))
            self.assertIn(workflow.EDIT_GAME, self.context("game", {**game, "presented": {"t": 2}}, first=False))
            self.assertIn(workflow.BUILD_BOUND, self.context("game", {**game, "initialPlan": False}, first=False))

            previously_built = {**game, "lastBuild": {"ok": True, "t": bound_at - 1}}
            self.assertIn(workflow.EDIT_GAME, self.context("game", previously_built, first=False))
            os.utime(brief, (bound_at - 2, bound_at - 2))
            self.assertIn(workflow.EDIT_GAME, self.context("game", game, first=False))

    def test_art_instructions_live_with_the_art(self):
        self.assertIn("chromatic_asset_import", workflow.rules("gbstudio"))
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
