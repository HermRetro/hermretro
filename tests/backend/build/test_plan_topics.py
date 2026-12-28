"""Guided choices are owned by the player, even after a project, a ROM or a delivery."""

import unittest
from unittest.mock import patch

from backend.build import plan_stages
from backend.build.gateway import plan_previews, stage_tools
from backend.library.gateway import tools as library_tools
from tests.backend.build.test_plan_stages import BRIEF, CHAT, PlanFixture
from tests.support import record_build


class DesignTopics(PlanFixture, unittest.TestCase):
    def revisit(self, stage, **more):
        return self.build(
            {"action": "revisit", "stage": stage, "stored": CHAT, "review": self.plan()["review"], **more}
        )

    def test_two_opening_picks_never_give_the_agent_the_whole_race(self):
        ask = self.ask(
            "Race format?",
            "Who flies?",
            bases=["lines", "colors:124,ffc,db3"],
            choices=[
                ["Sky laps|Race a circuit|Three laps to go!", "Dash|Race the clock|Beat the sunrise!"],
                ["Puffin|Dive for speed|.00./0122/011./.00.", "Swift|Ride the wind|0..0/0110/.00./.00."],
            ],
        )
        self.assertTrue(ask["ok"], ask)
        self.assertTrue(self.answer(0, 0)["ok"])
        brief = {
            "title": "Sky Laps",
            "summary": "Race a puffin around a sky circuit.",
            "plays": ["Race to the finish."],
            "controls": [{"button": "D-pad", "action": "Steer"}],
            "topics": ["World", "Race strategy", "Flight feel"],
        }
        self.assertTrue(self.review("brief", brief=brief)["ok"])
        self.assertEqual(self.plan()["cards"]["brief"]["topics"], brief["topics"])
        chosen = ["World", "Flight feel", "Rival designs"]
        self.assertTrue(self.approve("brief", topics=chosen)["ok"])
        self.create_project()
        self.assertEqual(self.plan()["openTopics"], chosen)
        self.assertEqual(self.plan()["delegatedTopics"], ["Race strategy"])
        self.assertIn("Decide without reviews for Race strategy", self.turn())
        for tool in ("patch", "write_file", "chromatic_asset_import", "chromatic_rom_build"):
            self.assertIsNone(self.blocked(tool), tool)
        self.assertTrue(
            self.call(
                stage_tools.plan_progress_handler, {"changes": [{"section": "World", "text": "Tropical skies."}]}
            )["ok"]
        )
        self.assertTrue(self.review("proposal", topic="World", summary="Set it on a reef.")["ok"])
        self.assertTrue(self.approve("proposal")["ok"])
        self.assertTrue(self.review("style", topic="World", options=self.options("Reef"))["ok"])
        self.assertTrue(self.approve("style", pick=0)["ok"])
        self.assertTrue(self.review("compare", topic="Medal", options=self.options("Silver", "Gold"))["ok"])
        self.assertTrue(self.approve("compare", pick=1)["ok"])
        self.assertEqual(self.plan()["openTopics"], chosen)
        record_build(self.root)
        self.assertEqual(self.call(library_tools.present_game_handler, {})["code"], "REVIEW_REQUIRED")
        self.assertTrue(self.call(library_tools.present_game_handler, {"unfinished": "Try the turns."})["ok"])
        self.assertTrue(self.ask("How should flight feel?", topics=["flight FEEL"])["ok"])
        self.assertTrue(self.plan()["trySample"])
        self.assertEqual(self.plan()["subjects"], ["Flight feel"])
        self.assertTrue(self.answer("Bank slowly and swoop fast.")["ok"])
        self.assertEqual(self.plan()["openTopics"], ["World", "Rival designs"])
        self.assertNotIn("playtest", self.blocked("chromatic_build_report").lower())
        doc = (self.root / "docs/game/GAME-BRIEF.md").read_text()
        self.assertIn("## Ask before deciding\n\n- World\n- Rival designs", doc)
        self.assertIn("## Delegated\n\n- Race strategy", doc)
        self.assertIn("Flight feel · How should flight feel? Bank slowly", doc)
        self.assertTrue(self.review("style", topic="world", options=self.options("Canyon", "Reef"))["ok"])
        self.assertTrue(self.approve("style", pick=1)["ok"])
        self.assertEqual(self.plan()["openTopics"], ["Rival designs"])
        self.assertTrue(self.ask("Which rivals?", topics=["Rival designs"])["ok"])
        self.assertTrue(self.answer(None)["ok"])
        self.assertFalse(self.plan()["openTopics"])
        self.assertIsNone(self.blocked("chromatic_build_report"))
        self.assertTrue(self.call(library_tools.present_game_handler, {})["ok"])
        self.assertTrue(self.plan()["delivered"])
        self.assertIsNone(self.blocked("patch"))
        self.assertTrue(self.revisit("brief")["ok"])
        self.assertEqual(self.plan()["cards"]["brief"]["topics"], ["Race strategy"])
        self.assertTrue(self.approve("brief", topics=["New tournament"])["ok"])
        self.assertIn("New tournament", self.blocked("chromatic_build_report"))
        self.assertTrue(self.ask("Cup rules?", topics=["New tournament"])["ok"])
        self.assertTrue(self.answer(1)["ok"])
        self.assertIsNone(self.blocked("chromatic_build_report"))

    def test_grouped_topics_require_explicit_answers_without_charging_for_invalid_previews(self):
        self.to_style(topics=["Stakes", "Writing", "Pacing"])
        with patch.object(plan_previews, "prepare") as prepare:
            for names in (None, [], "Stakes", ["Stakes"], ["Stakes", "Missing"], ["Stakes", "STAKES"]):
                with self.subTest(names=names):
                    reply = self.ask("Tone?", "Stakes?", topics=names)
                    self.assertEqual(reply["code"], "INVALID")
            prepare.assert_not_called()
        topics = ["Writing", "", "Stakes"]
        self.assertTrue(self.ask("Tone?", "Hero?", "Stakes?", topics=topics)["ok"])
        revision = self.plan()["review"]
        self.assertEqual(self.plan()["subjects"], topics)
        self.assertEqual(self.answer(0, 1)["code"], "INVALID")
        self.withdraw()
        self.assertEqual(self.plan()["openTopics"], ["Stakes", "Writing", "Pacing"])
        self.assertTrue(self.ask("Tone?", "Hero?", "Stakes?", topics=topics)["ok"])
        self.assertEqual(self.answer(0, 0, 0, review=revision)["code"], "STALE")
        self.assertTrue(self.answer(0, 1, None)["ok"])
        self.assertEqual(self.plan()["openTopics"], ["Pacing"])
        self.assertTrue(self.revisit("question", decision=2)["ok"])
        self.assertEqual(self.plan()["subjects"], ["Writing"])
        self.assertTrue(self.answer(1)["ok"])
        self.assertEqual(self.plan()["openTopics"], ["Pacing"])
        self.assertTrue(self.ask("Different question?", topics=[""])["ok"])
        self.assertTrue(self.answer(1)["ok"])
        self.assertEqual(self.plan()["openTopics"], ["Pacing"])

    def test_a_revised_brief_cannot_erase_a_reservation_or_repeat_a_comparison(self):
        self.to_style(topics=["Pace", "City"])
        self.assertTrue(self.review("compare", topic="City", options=self.options("Dusk", "Noon"))["ok"])
        self.assertTrue(self.approve("compare", pick=1)["ok"])
        brief = {**BRIEF, "topics": ["cITY", "Route"]}
        self.assertTrue(self.review("brief", brief=brief)["ok"])
        self.assertEqual(self.plan()["cards"]["brief"]["topics"], ["Pace", "Route"])
        self.assertTrue(self.approve("brief", topics=["Pace"])["ok"])
        self.assertTrue(self.review("brief", brief=BRIEF)["ok"])
        self.assertTrue(self.approve("brief")["ok"])
        self.assertEqual(self.plan()["openTopics"], ["Pace"])
        self.assertEqual(self.plan()["delegatedTopics"], ["Route"])
        revision = {key: value for key, value in BRIEF.items() if key != "topics"}
        self.assertTrue(self.review("brief", brief=revision)["ok"])
        self.assertEqual(self.plan()["cards"]["brief"]["topics"], ["Pace", "Route"])
        self.assertTrue(self.approve("brief")["ok"])
        self.assertTrue(self.review("proposal", topic="Pace", summary="Fast")["ok"])
        self.assertEqual(self.approve("proposal", topics=[])["code"], "INVALID")
        self.assertTrue(self.approve("proposal", delegate=True)["ok"])
        self.assertFalse(self.plan()["openTopics"])
        self.assertIn("playtest", self.blocked("chromatic_build_report"))

    def test_invalid_topic_lists_are_atomic_and_finish_only_skips_this_request(self):
        for topics in ("City", [None], [" "], ["A  B", "a b"], ["x" * 49], list("abcdefg")):
            with self.subTest(topics=topics):
                self.assertEqual(self.review("brief", brief={**BRIEF, "topics": topics})["code"], "INVALID")
        brief = {k: v for k, v in BRIEF.items() if k != "topics"}
        self.assertTrue(self.review("brief", brief=brief)["ok"])
        self.assertEqual(self.plan()["cards"]["brief"]["topics"], ["How it plays", "Art direction", "Game feel"])
        self.assertEqual(self.approve("brief", topics=["A", "a"])["code"], "INVALID")
        self.assertEqual(self.approve("brief", topics=list("abcd"))["code"], "INVALID")
        self.assertEqual(self.plan()["shown"], "brief")
        self.assertTrue(self.approve("brief", rest=True)["ok"])
        self.create_project()
        self.assertEqual(self.plan()["openTopics"], [])
        self.assertIsNone(self.blocked("chromatic_build_report"))
        self.registry.present(str(self.root))
        self.turn()
        self.assertFalse(self.plan()["finish"])
        self.assertTrue(self.ask("New mode?")["ok"])

    def test_old_records_keep_only_their_existing_obligations(self):
        old = {"approved": ["brief"], "guided": True, "required": ["direction", "playtest"]}
        plan = plan_stages.state({"stages": old})
        self.assertEqual(plan_stages.required(plan), {"direction", "playtest"})
        self.assertNotIn("openTopics", plan)
        old["decisions"] = [{"kind": "question", "topic": "How?", "value": "Fast", "by": "user"}]
        self.assertEqual(plan_stages.required(plan_stages.state({"stages": old})), {"playtest"})
        old["required"] = []
        self.assertFalse(plan_stages.required(plan_stages.state({"stages": old})))
