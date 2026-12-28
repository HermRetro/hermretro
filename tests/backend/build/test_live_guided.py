"""Guided starts with real work and hands each consequential choice to the player."""

import json
import time
import unittest
from unittest import mock

from backend.build.gateway import plan_audio, stage_tools
from backend.library.gateway import tools as library_tools
from tests.backend.build.test_game_clips import ROUTES, frame_buffer
from tests.backend.build.test_plan_previews import LINES, PICKS, ROWS, art, image
from tests.backend.build.test_plan_stages import CHAT, PlanFixture, png
from tests.support import encode_png, make_rom, record_build, write_web_manifest


class LiveGuided(PlanFixture, unittest.TestCase):
    live = True
    legacy = False

    def change(self, action="preferences", **args):
        if action == "preferences":
            args.setdefault("skip", [])
        return self.build({"action": action, "stored": CHAT, "review": self.plan()["review"], **args})

    def progress(self, name, state="now"):
        return self.call(stage_tools.plan_progress_handler, {"tasks": [{"name": name, "state": state}]})

    def voice(self, **args):
        return self.ask("Who greets you?", topics=["Voice"], choices=[LINES], bases=["lines"], **args)

    def test_no_brief_or_illustrations_and_no_early_delivery(self):
        self.assertTrue(self.plan()["live"])
        self.assertTrue(self.plan()["building"])
        self.assertNotIn("brief", self.turn(first=True).lower())
        self.assertIsNone(self.blocked("chromatic_project_create"))
        self.assertEqual(self.voice()["code"], "WRONG_STAGE")
        self.create_project()
        self.assertEqual(self.review("brief")["code"], "WRONG_STAGE")
        self.assertIsNone(self.blocked("chromatic_scene_create"))
        self.assertIn("major", self.blocked("chromatic_build_report"))
        self.assertEqual(self.ask("First?", "Second?", topics=["Rules", "Hero"])["code"], "INVALID")
        for base in [ROWS, "scene:123,abc", "colors:123,fff", "lines"]:
            result = self.ask("Where?", topics=["layout"], bases=[base], choices=[PICKS])
            self.assertEqual(result["code"], "INVALID", result)
        self.assertFalse(self.plan()["questions"])
        self.assertEqual(self.review("level", levelName="Test")["code"], "INVALID")
        self.assertEqual(self.review("sound")["code"], "INVALID")

    def test_playable_comparison_one_capture_no_media_in_context_or_reply(self):
        self.create_project()
        (self.root / "build/game.gbc").write_bytes(make_rom())
        (self.root / "build/web/rom/game.gbc").write_bytes(make_rom())
        write_web_manifest(self.root / "build/web")
        record_build(self.root)
        self.registry.upsert(str(self.root), web_export=time.time())
        presented = self.call(library_tools.present_game_handler, {"unfinished": "Try both routes."})
        self.assertTrue(presented["ok"], presented)
        self.assertIn("chromatic_plan_ask", presented["nextStep"])
        self.assertIn("sample", self.blocked("chromatic_scene_create"))
        with mock.patch.object(plan_audio, "capture", side_effect=frame_buffer) as capture:
            reply = self.ask("First turn?", topics=["Race route"], bases=["play:10:20 -:5"], choices=[ROUTES])
            self.assertTrue(reply["ok"], reply)
            plan = self.plan()
            self.assertTrue(plan["trySample"])
            a, b = plan["choices"][0]
            self.assertNotEqual(image(a), image(b))
            self.assertEqual(a["frames"], 4)
            self.assertNotIn("base64", json.dumps(reply) + self.turn())
            self.assertEqual(self.voice()["code"], "WAITING")
            self.assertTrue(self.answer(1)["ok"])
            capture.assert_called_once()
        self.assertIsNone(self.blocked("chromatic_build_report"))
        self.assertIsNone(self.blocked("chromatic_scene_create"))
        self.assertIn("Race route=Dash", self.turn())
        self.assertEqual(self.review("level", levelName="Old")["code"], "STALE")
        self.sample()
        self.assertTrue(self.review("level", levelName="Next")["ok"])
        record_build(self.root, t=time.time() + 1)
        self.assertEqual(self.approve("level")["code"], "STALE")

    def test_real_art_name_and_revision_invalidate_only_dependent_picks(self):
        self.create_project()
        self.assertTrue(
            self.ask("Title?", topics=["Name"], choices=[["Beacon|Light the pier", "Low Tide|Escape the bay"]])["ok"]
        )
        self.assertTrue(self.plan()["choices"][0][1]["wordmark"])
        self.assertTrue(self.answer(1)["ok"])
        self.assertEqual(self.plan()["gameName"], "Low Tide")
        self.assertIn("major", self.blocked("chromatic_build_report"))
        self.assertEqual(json.loads((self.root / "game.json").read_text())["title"], "Low Tide")

        def cover(shade):
            return encode_png(160, 144, lambda x, y: (shade, (x // 8) % 4, (y // 8) % 4, 255))

        a, b = self.picture("dark.png", cover(0)), self.picture("light.png", cover(9))
        bad = self.picture("gradient.png", png(4))
        self.assertEqual(
            self.ask("Which cover?", topics=["cover"], choices=[[f"Dark|Night|{a}", f"Day|Daylight|{bad}"]])["code"],
            "INVALID",
        )
        picked = self.ask(
            "Which cover?",
            topics=["cover"],
            choices=[[f"Ships|Emphasize escape|{a}", f"Horizon|Set a quiet mood|{b}"]],
            depends=[["name"]],
        )
        self.assertTrue(picked["ok"], picked)
        one = self.plan()["choices"][0][0]
        self.assertFalse(art(self.root))
        self.assertTrue(self.answer(0)["ok"])
        self.assertEqual(art(self.root), [image(one)])
        self.assertEqual((self.root / "cover.png").read_bytes(), image(one))
        self.assertTrue(self.voice()["ok"])
        self.assertTrue(self.answer("A lighthouse keeper.")["ok"])
        design = self.root / "docs/game/GAME-DESIGN.md"
        self.assertIn("art/guided/", design.read_text())
        self.assertFalse((design.parent / "GAME-BRIEF.md").exists())
        self.assertTrue(self.change("revisit", stage="question", decision=0)["ok"])
        self.assertTrue(self.plan()["revisiting"])
        self.assertTrue(self.answer("Beacon Hill")["ok"])
        self.assertEqual(self.plan()["openTopics"], ["cover"])
        self.assertIn("A lighthouse keeper", design.read_text())
        self.assertNotIn("Ships", design.read_text())
        self.assertIn("cover", self.blocked("chromatic_build_report"))

    def test_refresh_keeps_the_old_answer_and_only_reopens_the_requested_subject(self):
        self.create_project()
        self.assertTrue(self.voice()["ok"])
        self.answer(0)
        self.assertTrue(self.ask("How does it end?", topics=["Ending"])["ok"])
        self.answer(1)
        self.assertTrue(self.change("revisit", stage="question", decision=0)["ok"])
        self.withdraw()
        self.assertEqual(self.ask("How does it end?", topics=["Ending"])["code"], "SETTLED")
        self.assertEqual(self.ask("Who greets you?", topics=["Story"])["code"], "SETTLED")
        self.assertIn('Refresh "Voice"', self.turn())
        self.assertTrue(self.ask("Where next?", topics=["Story"])["ok"])
        self.assertTrue(self.answer(1)["ok"])
        self.assertIn('Refresh "Voice"', self.turn())
        self.assertTrue(self.voice()["ok"])
        self.assertNotIn('Refresh "Voice"', self.turn())
        self.assertEqual(self.plan()["decisions"][0]["value"], "Welcome")
        self.assertTrue(self.answer(1)["ok"])
        self.assertEqual(self.plan()["decisions"][-1]["value"], "Alarm")
        self.assertEqual(self.voice()["code"], "SETTLED")

    def test_direct_answer_settles_only_the_matching_refresh(self):
        self.create_project()
        self.assertTrue(self.voice()["ok"])
        self.assertTrue(self.answer(0)["ok"])

        def revisit_voice():
            choices = self.plan()["decisions"]
            index = next(i for i, row in enumerate(choices) if row["subject"] == "Voice")
            self.assertTrue(self.change("revisit", stage="question", decision=index)["ok"])

        for value in ("The harbour master", None):
            revisit_voice()
            self.withdraw()
            if value is not None:
                self.assertTrue(self.ask("What happens?", topics=["Ending"])["ok"])
                self.assertTrue(self.answer(1)["ok"])
            self.assertIn('Refresh "Voice"', self.turn())
            revisit_voice()
            self.assertTrue(self.answer(value)["ok"])
            self.assertNotIn('Refresh "Voice"', self.turn())
            self.assertEqual(self.voice()["code"], "SETTLED")

    def test_refresh_inherits_dependencies_until_explicitly_removed(self):
        self.create_project()
        self.assertTrue(self.voice()["ok"])
        self.answer(0)
        self.assertTrue(self.ask("How does it end?", topics=["Ending"], depends=[["Voice"]])["ok"])
        self.answer(1)
        self.assertTrue(self.change("revisit", stage="question", decision=1)["ok"])
        self.withdraw()
        self.assertTrue(self.ask("How does it end?", topics=["Final scene"])["ok"])
        self.answer(1)
        self.assertTrue(self.change("revisit", stage="question", decision=0)["ok"])
        self.answer(1)
        self.assertEqual(self.plan()["openTopics"], ["Ending"])
        self.assertTrue(self.ask("How does it end?", topics=["Ending"], depends=[["Voice"]])["ok"])
        self.answer(0)
        self.assertTrue(self.change("revisit", stage="question", decision=1)["ok"])
        self.withdraw()
        self.assertTrue(self.ask("How does it end?", topics=["Ending"], depends=[[]])["ok"])
        self.answer(0)
        self.assertTrue(self.change("revisit", stage="question", decision=0)["ok"])
        self.answer(0)
        self.assertEqual(self.plan()["openTopics"], [])

    def test_only_a_changed_example_reopens_dependent_decisions(self):
        self.create_project()
        self.assertTrue(self.voice()["ok"])
        self.answer(0)
        self.assertTrue(self.ask("How does it end?", topics=["Ending"], depends=[["Voice"]])["ok"])
        self.answer(1)
        for i, line in enumerate([LINES[0], "Welcome|A friendly greeting|Come aboard!"]):
            self.assertTrue(self.change("revisit", stage="question", decision=i)["ok"])
            self.withdraw()
            self.assertTrue(
                self.ask("Who greets you?", topics=["Voice"], choices=[[line, LINES[1]]], bases=["lines"])["ok"]
            )
            self.assertTrue(self.answer(0)["ok"])
            self.assertEqual(self.plan()["openTopics"], ["Ending"] if i else [])
            self.assertEqual(len(self.plan()["history"]), 2 if i else 0)

    def test_delegating_one_music_cue_settles_only_music_without_creative_credit(self):
        self.create_project()
        self.assertTrue(self.change(topics=["Music", "Ending"])["ok"])
        with mock.patch.object(plan_audio, "card", return_value={"sounds": {"music": [{"name": "Intro"}]}}):
            self.assertTrue(self.review("sound", topic="Music")["ok"])
        self.assertTrue(self.approve("sound", audio={"music": "auto"})["ok"])
        self.assertEqual(self.plan()["openTopics"], ["Ending"])
        self.assertTrue(self.change(topics=[])["ok"])
        self.assertIn("major", self.blocked("chromatic_build_report"))

    def test_delegated_effects_on_a_mixed_card_settle_the_named_group_only(self):
        self.create_project()
        self.assertTrue(self.change(topics=["Sound effects", "Music", "Ending"])["ok"])
        sounds = {"music": [{"name": "Theme"}], "effects": [{"name": "Leap"}]}
        with mock.patch.object(plan_audio, "card", return_value={"sounds": sounds}):
            self.assertTrue(self.review("sound", topic="Sound effects")["ok"])
        self.assertTrue(self.approve("sound", audio={"music": [0], "effects": "auto"})["ok"])
        self.assertEqual(self.plan()["openTopics"], ["Music", "Ending"])

    def test_comparison_and_delegated_sound_settle_both_reservations(self):
        self.create_project()
        self.assertTrue(self.change(topics=["Music", "Sound effects", "Ending"])["ok"])
        sounds = {"music": [{"name": "Theme"}, {"name": "Remix"}], "effects": [{"name": "Leap"}]}
        with mock.patch.object(plan_audio, "card", return_value={"sounds": sounds}):
            self.assertTrue(self.review("sound", topic="Music")["ok"])
        self.assertTrue(self.approve("sound", audio={"music": [1], "effects": "auto"})["ok"])
        self.assertEqual(self.plan()["openTopics"], ["Ending"])

    def test_playtest_sound_delegation_does_not_settle_the_level_topic(self):
        self.create_project()
        self.assertTrue(self.change(topics=["Sound effects", "Level design"])["ok"])
        self.sample()
        sounds = {"effects": [{"name": "Leap"}]}
        with mock.patch.object(plan_audio, "card", return_value={"sounds": sounds}):
            self.assertTrue(self.review("level", topic="Level design")["ok"])
        self.assertTrue(self.approve("level", audio={"effects": "auto"})["ok"])
        self.assertEqual(self.plan()["openTopics"], ["Level design"])

    def test_player_reservations_progress_and_delegation_are_enforced(self):
        self.create_project()
        self.assertTrue(self.change(topics=["Voice", "Lighting"])["ok"])
        self.assertIn("Voice", self.turn())
        self.assertTrue(self.progress("Voice")["ok"])
        self.assertEqual(self.progress("Pickups")["code"], "DECISION_REQUIRED")
        self.assertEqual(self.progress("Voice", "done")["code"], "DECISION_REQUIRED")
        self.assertTrue(self.voice()["ok"])
        self.assertEqual(self.change(topics=[])["code"], "WAITING")
        self.assertTrue(self.answer(None)["ok"])
        self.assertEqual(self.plan()["openTopics"], ["Lighting"])
        self.assertTrue(self.change(topics=[])["ok"])
        self.assertEqual(self.ask("Tone?", topics=["Lighting"])["code"], "DELEGATED")
        self.assertTrue(self.progress("Map", "choose")["ok"])
        self.assertIn("Map", self.blocked("chromatic_build_report"))
        self.assertTrue(self.change(finish=True)["ok"])
        self.assertEqual(self.ask("One more?", topics=["Ending"])["code"], "DELEGATED")
        self.assertIsNone(self.blocked("chromatic_build_report"))
        self.assertTrue(self.change(finish=False)["ok"])
        self.assertEqual(self.plan()["openTopics"], ["Map"])
        self.assertTrue(self.change(skip=["level"], topics=[])["ok"])
        self.assertIsNone(self.blocked("chromatic_build_report"))

    def test_delegating_from_the_start_only_waives_this_request(self):
        self.assertTrue(self.change(topics=["Music"], finish=True)["ok"])
        self.create_project()
        self.assertIsNone(self.blocked("chromatic_build_report"))
        self.registry.present(str(self.root))
        self.assertTrue(self.plan()["delivered"])
        self.assertIn("precise edits", self.turn())
        self.assertFalse(self.plan()["finish"])
        self.assertFalse(self.plan()["openTopics"])
        self.assertTrue(self.voice()["ok"])

    def test_finished_game_stays_guided_and_precise_edits_can_ship(self):
        self.create_project()
        self.assertTrue(self.progress("Lighthouse")["ok"])
        record_build(self.root)
        self.assertEqual(self.progress("Campaign")["code"], "DECISION_REQUIRED")
        self.assertTrue(self.progress("Voice", "choose")["ok"])
        self.sample()
        self.assertTrue(self.voice()["ok"])
        self.assertTrue(self.answer(1)["ok"])
        self.assertIsNone(self.blocked("chromatic_build_report"))
        self.registry.present(str(self.root))
        self.assertTrue(self.plan()["delivered"])
        self.assertIn("precise edits", self.turn())
        self.assertIsNone(self.blocked("chromatic_build_report"))
        self.assertTrue(self.ask("How should the keeper sound?", topics=["Voice"])["ok"])
        self.assertTrue(self.answer(0)["ok"])
        self.assertEqual([r["subject"] for r in self.plan()["decisions"]], ["Voice"])
        self.assertEqual(self.plan()["history"][0]["value"], "Alarm")
