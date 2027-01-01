"""Failed batches stay private. A replacement reuses exactly one chat's unapproved input."""

import json
import re
import unittest
from unittest.mock import patch

from backend.build.gateway import plan_previews, preview_repairs, stage_tools
from tests.backend.build.test_plan_stages import CHAT, PlanFixture

BASE = "scene:012,fff"
ART = ["Lantern|Follow a glow|o 10 20 5 1", "Stars|Read the sky|p 7 9 2 .a/a."]
WORDS = ["Wait|Look for clues|Hold on!", "Flee|Run to safety|Flee"]
MAP = ["Tiny|No detour|01/10", "Fork|Cross paths|10/11"]


class Repairs(PlanFixture, unittest.TestCase):
    legacy = False

    def submit(self):
        result = self.ask(
            "Light?",
            "First words?",
            "Which map?",
            topics=["look", "Voice", "play"],
            choices=[ART, WORDS, MAP],
            bases=[BASE, "lines", "colors:00,112"],
        )
        self.assertEqual(result["code"], "INVALID")
        for place in ("1.2", "2.2", "3.0"):
            self.assertIn(place, result["error"])
        self.assertNotIn("Hold on!", json.dumps(result))
        self.assertEqual(self.plan()["review"], 0)
        self.assertEqual(self.plan()["questions"], [])
        return self.token(result)

    def token(self, result):
        return re.search(r'"repair":\["([a-f0-9]+)"', result["nextStep"])[1]

    def repair(self, token, *edits, **fields):
        return self.call(stage_tools.plan_ask_handler, {"repair": [token, *edits], **fields})

    def test_all_issues_at_once_and_only_the_changed_fields_are_resent(self):
        token = self.submit()
        self.assertTrue(self.repair(token, "1.2:.a/a.=.1/1.", "2.2=Run!", "3.0=colors:000,fff")["ok"])
        plan = self.plan()
        self.assertEqual(plan["review"], 1)
        self.assertEqual(plan["questions"], ["Light?", "First words?", "Which map?"])
        art, words, maps = plan["choices"]
        self.assertEqual([option["line"] for option in words], ["Hold on!", "Run!"])
        self.assertEqual([option["name"] for option in art], ["Lantern", "Stars"])
        self.assertEqual([option["note"] for option in maps], ["No detour", "Cross paths"])
        self.assertEqual(art[0]["width"], 160)
        self.assertTrue(self.answer(1, 0, 1)["ok"])
        self.assertEqual(self.plan()["interview"], ["name", "cover", "start"])
        self.assertEqual(self.repair(token, "2.2=Rerun!")["code"], "STALE")

    def test_a_partial_repair_keeps_good_edits_and_rotates_the_id(self):
        token = self.submit()
        result = self.repair(token, "1.2=o 30 20 5 1", "3.0=colors:000,fff")
        self.assertIn("2.2", result["error"])
        self.assertNotIn("1.2", result["error"])
        self.assertNotEqual(token, self.token(result))
        self.assertEqual(self.repair(token, "2.2=Run!")["code"], "STALE")
        self.assertTrue(self.repair(self.token(result), "2.2=Run!")["ok"])

    def test_invalid_targets_and_invalid_graphics_cannot_publish_any_part_of_the_batch(self):
        token = self.submit()
        for edits in ((), ("0.1=x",), ("1.3=x",), ("1.2=x", "1.2=y"), ("1.2:a=1",), ("1.2:missing=y",), (3,)):
            with self.subTest(edits=edits):
                self.assertEqual(self.repair(token, *edits)["code"], "INVALID")
        self.assertEqual(self.repair(token, "1.2=x", questions=["New"])["code"], "INVALID")
        bad = self.repair(token, "1.2=b 0 0 0 0 0", "2.2=Run!", "3.0=colors:000,fff")
        self.assertIn("Blank picture", bad["error"])
        self.assertEqual(self.plan()["questions"], [])

    def test_tokens_do_not_cross_conversations_or_expiry(self):
        token = self.submit()
        other = CHAT + "-other"
        self.assertTrue(self.build({"action": "start", "stored": other, "plan": True})["ok"])
        result = json.loads(stage_tools.plan_ask_handler({"repair": [token, "2.2=Run!"]}, conversation_id=other))
        self.assertEqual(result["code"], "STALE")
        with patch.object(preview_repairs.time, "monotonic", return_value=float("inf")):
            self.assertEqual(self.repair(token, "2.2=Run!")["code"], "STALE")
        self.assertEqual(self.plan()["review"], 0)

    def test_structured_candidate_and_duplicate_checks_follow_the_same_path(self):
        choices = [
            [{"name": "Race", "note": "Fast", "example": "Go!"}, {"name": "Tour", "note": "Calm", "example": "Go!"}]
        ]
        error = self.ask("How?", topics=["play"], bases=["lines"], choices=choices)
        self.assertIn("1.2", error["error"])
        self.assertTrue(self.repair(self.token(error), "1.2=Take it slow.")["ok"])
        self.assertEqual(self.plan()["choices"][0][1]["line"], "Take it slow.")

    def test_changed_decision_cannot_publish_after_slow_work(self):
        original = plan_previews.prepare
        token = self.submit()

        def change_while_rendering(*args):
            original(*args)
            with self.registry.locked():
                data = self.registry.load()
                data["pending"][CHAT]["stages"]["review"] = 1
                self.registry.save(data)

        with patch.object(plan_previews, "prepare", side_effect=change_while_rendering):
            answer = self.repair(token, "1.2=o 30 20 5 1", "2.2=Run!", "3.0=colors:000,fff")
        self.assertEqual(answer["code"], "STALE")
        self.assertEqual(self.plan()["questions"], [])
        self.assertEqual(self.repair(token, "2.2=Run!")["code"], "STALE")
