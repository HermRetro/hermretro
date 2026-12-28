"""The player authors the design before any build. Every example belongs to this chat."""

import json
import unittest
from unittest.mock import patch

from backend import game
from backend.build import plan_stages
from backend.build.gateway import draft_scene, hooks, plan_previews, stage_tools
from backend.library import bindings
from tests.backend.build.interview import complete_interview
from tests.backend.build.test_plan_previews import art, image
from tests.backend.build.test_plan_stages import BRIEF, CHAT, PROFILE, PlanFixture

LIGHT = "ink:.1./121/.1."
LENSES = ["Amber|Warm light|123,c73,fea", "Blue|Cold light|124,58a,bff"]
NAMES = ["Midnight Line|The final train", "Signal Lost|The missing operator"]
SKY = "scene:123,c73,fea t 80 30 16 2 @name"
COVERS = ["Beacon|One lamp|p 68 48 8 @look", "Runway|Twin lamps|p 28 48 8 @look;p 108 48 8 @look"]
START = ["Immediate|Jump to the controls|l 0 72 160 72 2", "Dawn|Watch the sun rise|o 80 100 18 1~o 80 70 18 1"]


class TestPlanInterview(PlanFixture, unittest.TestCase):
    legacy = False

    def revisit(self, index):
        result = self.build(
            {
                "action": "revisit",
                "stored": CHAT,
                "stage": "question",
                "decision": index,
                "review": self.plan()["review"],
            }
        )
        self.assertTrue(result["ok"], result)

    def first(self):
        answer = self.ask(
            "Choose your light",
            "Whose tower is it?",
            "How is the signal played?",
            topics=["LOOK", "Signal source", "play"],
            bases=[LIGHT, "lines", "given"],
            choices=[LENSES, ["Rescue|Find a crew|Mayday!", "Haunted|Find a ghost|I died here."], ["Tune the dial."]],
        )
        self.assertTrue(answer["ok"], answer)
        self.assertLess(len(json.dumps(answer)), 140)
        return self.plan()["choices"][0][1]

    def second(self):
        answer = self.ask(
            "Which cover?",
            "What is it called?",
            "What greets you?",
            topics=["cover", "name", "start"],
            bases=[SKY, "", "scene:123,c73,fea"],
            choices=[COVERS, NAMES, START],
        )
        self.assertTrue(answer["ok"], answer)
        return self.plan()["choices"]

    def test_a_single_answer_cannot_lead_to_a_brief_even_via_direct_tool_calls(self):
        self.assertEqual(self.plan()["interview"], ["play", "look", "name", "cover", "start"])
        self.assertIn("chromatic_plan_ask", self.blocked("chromatic_project_create"))
        self.assertEqual(self.review("brief", brief=BRIEF)["code"], "INTERVIEW")
        self.assertEqual(self.review("proposal", topic="Look", summary="Settle it")["code"], "WRONG_STAGE")
        self.assertFalse(self.approve("brief", rest=True)["ok"])
        self.assertFalse(
            self.call(stage_tools.plan_progress_handler, {"tasks": [{"name": "Art", "state": "now"}]}).get("ok")
        )
        self.assertTrue(self.ask("Rules?", topics=["play"])["ok"])
        held = self.plan()
        self.assertEqual(self.review("brief", brief=BRIEF)["code"], "WAITING")
        plan_stages.answered(self.registry, bindings.plan_in(PROFILE, ids=[CHAT]))
        self.assertEqual(self.plan(), held)
        self.withdraw()
        self.assertEqual(self.plan()["interview"], held["interview"])
        self.assertTrue(self.ask("Rules?", topics=["play"])["ok"])
        self.assertEqual(self.answer(1, review=held["review"])["code"], "STALE")
        self.assertTrue(self.answer(0)["ok"])
        self.assertEqual(self.plan()["interview"], ["look", "name", "cover", "start"])
        self.assertEqual(self.review("brief", brief=BRIEF)["code"], "INTERVIEW")
        self.assertIn("Still open: look, name, cover, start", self.turn())
        self.assertIn("play=Sprint (Beat the clock)", self.turn())
        self.assertNotIn("Show scope", self.turn())
        self.assertEqual(self.ask("More rules?", topics=["Play"])["code"], "SETTLED")
        self.assertEqual(self.plan()["approved"], [])

    def test_unordered_game_specific_batches_keep_words_art_motion_and_user_title(self):
        lamp = self.first()
        self.assertTrue(self.plan()["choices"][2][0]["given"])
        self.assertTrue(self.answer(1, None, "Tune by ear")["ok"])
        self.assertEqual(self.plan()["interview"], ["name", "cover", "start"])
        cover, names, start = self.second()
        self.assertTrue(all(o["wordmark"] and not o.get("image") for o in names))
        self.assertEqual(cover[0]["labels"], [{"text": "@name", "x": 80, "y": 30, "size": 16, "color": "#ffeeaa"}])
        self.assertEqual((start[1]["frames"], start[1]["fps"]), (2, 5))
        self.assertEqual(game.game_cover.png_size(image(start[1])), (160, 288))
        self.assertNotIn("data:image", self.turn())
        self.assertNotIn("iVBOR", self.turn())
        _, _, stamp = game.game_cover.decode_png(image(lamp))
        _, _, screen = game.game_cover.decode_png(image(cover[0]))
        self.assertEqual(screen[56 * 160 + 76], stamp[4])
        self.assertEqual(screen[48 * 160 + 68], (17, 34, 51, 255))
        self.assertFalse(self.answer(0, "x" * 61, 1)["ok"])
        self.assertEqual(len(self.plan()["decisions"]), 3)
        self.assertTrue(self.answer(0, "  Radio   Tides  ", 1)["ok"])
        plan = self.plan()
        self.assertEqual(plan["interview"], [])
        self.assertEqual(plan["gameName"], "Radio Tides")
        self.assertEqual([row["by"] for row in plan["decisions"]], ["user", "agent", "user", "user", "user", "user"])
        self.assertNotIn("iVBOR", json.dumps(plan))
        self.assertIn("chromatic_plan_review", self.turn())
        self.assertTrue(
            self.review("brief", brief={**BRIEF, "topics": ["Cover", "Signal source", "Final message"]})["ok"]
        )
        brief = self.plan()["cards"]["brief"]
        self.assertEqual(self.plan()["briefCover"], cover[0])
        self.assertNotIn(cover[1]["image"], json.dumps(self.plan()))
        self.assertEqual(brief["title"], "Radio Tides")
        self.assertEqual(brief["topics"], ["Final message"])
        self.assertTrue(self.approve("brief")["ok"])
        self.assertNotIn("briefCover", self.plan())
        self.create_project()
        hooks.keep_brief(tool_name="chromatic_project_create", conversation_id=CHAT)
        self.assertEqual(art(self.root), sorted([image(lamp), image(cover[0]), image(start[1])]))
        doc = (self.root / "docs/game/GAME-BRIEF.md").read_text()
        for snippet in (
            "# Radio Tides",
            "“Radio Tides” centered 80,30",
            "2 vertical frames",
            "Tune by ear",
            "Signal source",
        ):
            self.assertIn(snippet, doc)
        self.assertNotIn("Twin lamps", doc)
        self.assertNotIn("iVBOR", json.dumps(self.registry.load()))
        self.assertTrue(self.ask("What do we hear?", topics=["Final message"])["ok"])
        self.assertTrue(self.answer(1)["ok"])
        self.assertEqual(self.plan()["openTopics"], [])

    def test_revisits_reopen_only_dependent_questions_including_implicit_stamps(self):
        self.first()
        self.assertTrue(self.answer(0, 0, 0)["ok"])
        self.second()
        self.assertTrue(self.answer(1, 0, 0)["ok"])
        self.assertTrue(self.ask("Whose face on the poster?", topics=["Portrait"], depends=[["Cover"]])["ok"])
        self.assertTrue(self.answer(1)["ok"])
        self.assertTrue(self.ask("Which edition?", topics=["Edition"], depends=[["Portrait"]])["ok"])
        self.assertTrue(self.answer(None)["ok"])
        self.assertTrue(self.review("brief", brief=BRIEF)["ok"])
        self.revisit(4)
        self.assertTrue(self.answer("Station 7")["ok"])
        self.assertEqual(self.plan()["interview"], [])
        self.assertIsNone(self.plan()["shown"])
        self.revisit(0)
        self.assertTrue(self.answer(0)["ok"])
        self.assertEqual(self.plan()["interview"], [])
        self.revisit(len(self.plan()["decisions"]) - 1)
        self.assertTrue(self.answer(1)["ok"])
        plan = self.plan()
        self.assertEqual(plan["gameName"], "Station 7")
        self.assertEqual(plan["interview"], ["cover", "Portrait", "Edition"])
        self.assertEqual(
            [row["value"] for row in plan["decisions"]], ["Rescue", "Tune the dial.", "Immediate", "Station 7", "Blue"]
        )
        self.assertEqual([row["value"] for row in plan["history"]][-3:], ["Runway", "Tour", "Decide for me"])
        self.assertEqual(self.review("brief", brief=BRIEF)["code"], "INTERVIEW")
        self.assertTrue(self.ask("Cover again?", topics=["cover"], bases=[SKY], choices=[COVERS])["ok"])
        self.assertTrue(self.answer(0)["ok"])
        self.assertEqual(self.plan()["interview"], ["Portrait", "Edition"])
        self.assertTrue(self.ask("Portrait?", "Edition?", topics=["portrait", "Edition"])["ok"])
        self.assertTrue(self.answer(None, 0)["ok"])
        self.assertTrue(self.review("brief", brief=BRIEF)["ok"])

    def test_back_restores_the_unapproved_brief_and_unsent_topics_only_for_that_revision(self):
        complete_interview(CHAT)
        self.assertTrue(self.review("brief", brief={**BRIEF, "topics": ["Twilight"]})["ok"])
        current = self.plan()
        action = {"action": "revisit", "stored": CHAT, "review": current["review"]}
        self.assertTrue(self.build({**action, "stage": "question", "decision": 2, "topics": ["Forecast"]})["ok"])
        editing = self.plan()
        self.assertTrue(editing["backToBrief"])
        self.assertEqual(editing["subjects"], ["name"])
        self.assertNotIn("briefCover", editing)
        self.assertFalse(self.approve("brief")["ok"])
        self.assertIn("has not answered", self.blocked("chromatic_project_create"))
        self.assertEqual(self.build({**action, "stage": "brief"})["code"], "STALE")
        back = self.build({**action, "stage": "brief", "review": editing["review"]})
        self.assertTrue(back["ok"], back)
        restored = self.plan()
        self.assertNotIn("backToBrief", restored)
        self.assertEqual(restored["shown"], "brief")
        self.assertEqual(restored["approved"], [])
        self.assertEqual(restored["decisions"], current["decisions"])
        self.assertEqual(restored["cards"]["brief"]["draftTopics"], ["Forecast"])
        self.assertTrue(self.approve("brief")["ok"])
        self.assertEqual(self.plan()["openTopics"], ["Forecast"])
        self.assertNotIn("draftTopics", self.plan()["cards"]["brief"])

    def test_an_older_caller_omitting_topics_cannot_reintroduce_default_design_questions(self):
        complete_interview(CHAT)
        brief = {key: value for key, value in BRIEF.items() if key != "topics"}
        self.assertTrue(self.review("brief", brief=brief)["ok"])
        self.assertEqual(self.plan()["cards"]["brief"]["topics"], [])
        self.assertTrue(self.approve("brief")["ok"])
        self.assertEqual(self.plan()["openTopics"], [])

    def test_a_changed_title_replaces_the_original_in_the_switcher_and_project_instructions(self):
        with self.registry.locked():
            data = self.registry.load()
            data["pending"][CHAT]["name"] = "Old title"
            self.registry.save(data)
        self.assertIn('called "Old title"', self.turn())
        complete_interview(CHAT, "Radio Tides")
        self.assertEqual(bindings.pending(self.registry, PROFILE)[0]["name"], "Radio Tides")
        self.assertIn('called "Radio Tides"', self.turn())
        self.assertNotIn("Old title", self.turn())
        self.revisit(2)
        self.assertTrue(self.answer(None)["ok"])
        self.assertIsNone(bindings.pending(self.registry, PROFILE)[0]["name"])
        self.assertTrue(self.review("brief", brief=BRIEF)["ok"])
        self.assertTrue(self.approve("brief")["ok"])
        self.assertEqual(bindings.pending(self.registry, PROFILE)[0]["name"], BRIEF["title"])

    def test_conflicting_topics_and_speculative_dependencies_fail_before_any_media(self):
        with patch.object(plan_previews, "prepare", side_effect=AssertionError("prepared too soon")):
            for fields in (
                {},
                {"topics": []},
                {"topics": [""]},
                {"topics": [42]},
                {"topics": ["A", "B"]},
                {"topics": ["look"], "depends": [["start"]]},
                {"topics": ["play"], "depends": [1]},
                {"topics": ["look"], "depends": []},
            ):
                self.assertEqual(self.ask("Art?", **fields)["code"], "INVALID")
            self.assertEqual(self.ask("A?", "B?", topics=["Play", "play"])["code"], "INVALID")
        self.assertEqual(self.plan()["review"], 0)

    def test_no_filler_or_unselected_assets(self):
        for topic, base, group in (
            ("cover", "lines", ["Sky|Blue|Nice day!", "Earth|Green|Look down!"]),
            ("look", "given", []),
            ("play", "given", ["Two", "choices"]),
            ("name", "", ["Name|Cause"]),
            ("name", "", ["x" * 61 + "|Cause", "Title|Here"]),
            ("cover", "", NAMES),
            ("cover", SKY, COVERS),
            ("start", SKY, ["A|First|o 12 12 5 1", "B|Second|o 12 12 5 1"]),
            ("start", SKY, ["A|First|b 0 0 1 1 0", "B|Second|o 12 12 5 1"]),
        ):
            with self.subTest(topic=topic, base=base):
                self.assertEqual(self.ask("Do we?", topics=[topic], bases=[base], choices=[group])["code"], "INVALID")
                self.assertFalse(self.plan()["questions"])
        self.first()
        self.assertTrue(self.answer("Violet", None, 0)["ok"])
        self.assertEqual(self.ask("Art?", topics=["cover"], bases=[SKY], choices=[COVERS])["code"], "INVALID")

    def test_can_still_delegate_the_build_and_revisit_the_name_after_delivery(self):
        complete_interview(CHAT, "Signal Lost")
        self.assertTrue(self.review("brief", brief=BRIEF)["ok"])
        self.assertTrue(self.approve("brief", rest=True)["ok"])
        self.create_project()
        hooks.keep_brief(tool_name="chromatic_project_create", conversation_id=CHAT)
        self.registry.present(str(self.root))
        self.revisit(2)
        self.assertTrue(self.answer("Tide Charts")["ok"])
        self.assertEqual(self.plan()["gameName"], "Tide Charts")
        self.assertEqual(self.plan()["cards"]["brief"]["title"], "Tide Charts")
        self.assertIn("“Tide Charts”", (self.root / "docs/game/GAME-BRIEF.md").read_text())
        self.assertTrue(self.plan()["guided"])
        self.assertNotIn("Still open:", self.turn())
        self.assertTrue(self.ask("Which new ending?")["ok"])


def draw(base, candidate, picked):
    return draft_scene.renderer(base, picked)(candidate)


class Scene(unittest.TestCase):
    def test_script_data_is_bounded_and_never_needs_a_project(self):
        for value in (
            "o 10 10 -1 1",
            "b 0 0 1000 1 1",
            "p 5 5 1 00/11/1",
            "l 0 0 32 22 f",
            "p 0 0 2 file://x",
            "while true",
            "t 1 1 63 1 Long",
            "o 1 1 1 1;" * 97,
            "o 1 1 1 1~" * 8,
            "t 12 12 5 1 Hi~o 4 4 4 1",
            "t 2 3 8 1 X;" * 9,
        ):
            with self.subTest(value=value), self.assertRaises(plan_stages.StageError):
                draw("scene:000,fff", value, None)

    def test_animated_instructions_keep_their_own_frame_and_native_type_scale(self):
        scene = "scene:000,fff t 80 10 12 1 @name"
        dive = "o 80 40 3 1;t 80 80 1 1 Hold A"
        soar = "o 80 20 3 1;t 80 80 2 1 Let go"
        picture, labels = draw(scene, dive + "~" + soar, None)
        picture.check()
        self.assertEqual(
            [(label["text"], label["size"], label.get("frame")) for label in labels],
            [("@name", 12, None), ("Hold A", 8, 0), ("Let go", 16, 1)],
        )
        with self.assertRaisesRegex(plan_stages.StageError, "eight labels"):
            draw(scene, dive + "~" + "t 2 3 8 1 X;" * 8, None)

    def test_shared_layers_and_transparency_are_exact(self):
        screen, labels = draw(
            "scene:000,fff,00f\n b 0 0 160 20 2 ; t 40 10 10 1 Departures",
            "p -2 -2 3 .1/1. ; o 80 100 2 1 ; l 0 40 159 40 2 ",
            None,
        )
        self.assertEqual(labels[0]["text"], "Departures")
        self.assertEqual(len(screen.pixels), 160 * 144 * 4)
        self.assertEqual(screen.pixels[:8], bytes.fromhex("0000ffffffffffff"))
        self.assertEqual(screen.pixels[40 * 160 * 4 : 40 * 160 * 4 + 4], bytes.fromhex("0000ffff"))
        self.assertEqual(screen.pixels[-4:], bytes.fromhex("000000ff"))
        screen.check()

    def test_a_reused_screen_keeps_its_pixels_and_counts_towards_the_stamp_limit(self):
        scene = "scene:000,fff"
        screen, _ = draw(scene, "o 30 70 10 1", None)
        stamp = "p 0 0 1 @look;"
        repeated, _ = draw(scene, stamp * 4, lambda key: screen)
        self.assertEqual(repeated.pixels, screen.pixels)
        with self.assertRaises(plan_stages.StageError):
            draw(scene, stamp * 5, lambda key: screen)
