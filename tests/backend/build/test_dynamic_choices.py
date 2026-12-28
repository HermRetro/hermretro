"""Guided decisions follow live work, in the game's own order, without an Ask now message."""

import json
import unittest

from backend import game
from backend.build import plan_stages
from backend.build.gateway import stage_tools
from backend.hermes import scope
from tests.backend.build.test_plan_previews import art, image
from tests.backend.build.test_plan_stages import BRIEF, CHAT, PlanFixture
from tests.support import encode_png


def sheet(x, y):
    # Four distinct, asymmetric 8x8 tiles. Check orientation as well as the choice of tile.
    return (x * 13, y * 11, (x // 8 + 2 * (y // 8)) * 85, 255)


MAPS = ["Crossroads|Short routes meet in the middle|101/000/101", "Spiral|One long chase|000/110/000"]


class DynamicChoices(PlanFixture, unittest.TestCase):
    def progress(self, *tasks):
        listed = [{"name": name, "state": state} for name, state in tasks]
        return self.call(stage_tools.plan_progress_handler, {"tasks": listed})

    def test_finish_for_me_skips_new_obligations_and_an_illustration_before_creation_waits(self):
        self.review("brief", brief={**BRIEF, "topics": ["Caller"]})
        self.assertTrue(self.approve("brief")["ok"])
        reply = self.ask("Who?", topics=["Caller"], bases=["colors:abc,234"], choices=[MAPS])
        self.assertIn("End your turn", reply["nextStep"])
        self.assertIsNotNone(self.blocked("chromatic_project_create"))
        self.assertTrue(self.answer(1)["ok"])
        self.create_project()
        self.assertTrue(self.review("proposal", topic="Dusk", summary="Start at sunset.")["ok"])
        self.assertTrue(self.approve("proposal", rest=True)["ok"])
        reply = self.progress(("Challenges", "choose"))
        self.assertTrue(reply["ok"])
        self.assertNotIn("nextStep", reply)
        self.assertEqual(self.plan()["openTopics"], [])
        self.assertIsNone(self.blocked("chromatic_build_report"))

    def test_new_topics_never_evict_a_delegated_or_reserved_decision(self):
        self.review("brief", brief={**BRIEF, "topics": list("abcdef")})
        self.approve("brief", topics=["a", "b"])
        self.create_project()
        before = self.plan()
        self.assertEqual(self.progress(("Other", "choose"))["code"], "INVALID")
        self.assertEqual(before, self.plan())
        self.assertTrue(self.ask("Something else?", topics=[""])["ok"])
        self.assertTrue(self.answer(0)["ok"])
        self.assertEqual(self.plan()["openTopics"], ["a", "b"])
        self.assertEqual(self.plan()["delegatedTopics"], list("cdef"))

    def test_new_major_choice_is_first_class_even_after_all_brief_topics_are_settled(self):
        self.to_style(chose=True, topics=["Radio host"])
        self.assertTrue(self.ask("Whose voice?", topics=["Radio host"])["ok"])
        self.assertTrue(self.answer(1)["ok"])
        start = self.plan()["review"]
        reply = self.progress(("Radio host", "done"), ("Signal ending", "choose"))
        self.assertIn("real alternatives are ready", reply["nextStep"])
        self.assertIn('topics=["Signal ending"]', reply["nextStep"])
        self.assertEqual(self.plan()["review"], start + 1)
        self.assertEqual(self.plan()["openTopics"], ["Signal ending"])
        self.assertIn("- Signal ending", (self.root / "docs/game/GAME-BRIEF.md").read_text())
        self.assertIn("Signal ending", self.turn())
        self.assertIn("Signal ending", self.blocked("chromatic_build_report"))
        self.assertEqual(self.progress(("Signal ending", "done"))["code"], "DECISION_REQUIRED")
        self.assertTrue(self.progress(("Antenna animation", "now"))["ok"])
        self.assertEqual(self.plan()["openTopics"], ["Signal ending"])
        self.assertEqual(self.progress(("radio HOST", "choose"))["code"], "SETTLED")
        self.assertIn("Signal ending", self.progress(("signal ending", "now"))["nextStep"])
        self.assertEqual(self.plan()["review"], start + 1)
        self.assertIsNone(self.blocked("chromatic_scene_create"))
        offer = self.ask(
            "How should the broadcast end?",
            topics=["Signal ending"],
            bases=["lines"],
            choices=[
                ["Home|A safe return|I can see our lights.", "Lost|Leave a mystery|The moon vanished. Can you hear me?"]
            ],
        )
        self.assertTrue(offer["ok"], offer)
        self.assertEqual(self.answer(1, review=start)["code"], "STALE")
        self.assertTrue(self.answer(1)["ok"])
        self.assertTrue(self.progress(("Signal ending", "done"))["ok"])
        self.assertFalse(self.plan()["openTopics"])
        self.assertIn("Lost", self.turn())

    def test_progress_prompts_for_the_declared_decision_without_an_order_or_an_extra_step(self):
        self.review("brief", brief={**BRIEF, "topics": ["Gear", "Course", "Cast"]})
        self.assertTrue(self.approve("brief", topics=["Gear", "Course"])["ok"])
        self.create_project()
        self.assertEqual(self.progress(("Cast", "choose"))["code"], "DELEGATED")
        self.assertNotIn("nextStep", self.progress(("Cast", "now")))
        self.assertNotIn("nextStep", self.progress(("Course timer", "done")))
        self.assertEqual(self.progress(("Course", "choose"), ("Gear", "choose"))["code"], "INVALID")
        self.assertEqual(self.progress(("x" * 49, "choose"))["code"], "INVALID")
        self.assertEqual(self.progress(("Gear", "done"), ("Rivals", "choose"))["code"], "DECISION_REQUIRED")
        self.assertEqual(self.plan()["openTopics"], ["Gear", "Course"])
        reply = self.progress(("Gear", "now"), ("Course", "choose"))
        self.assertIn('topics=["Course"]', reply["nextStep"])
        self.assertEqual(self.registry.get(self.game)["stages"]["tasks"][1]["state"], "now")
        self.assertTrue(self.ask("Which course?", topics=["Course"])["ok"])
        self.assertTrue(self.answer(None)["ok"])
        self.assertEqual(self.plan()["openTopics"], ["Gear"])
        self.assertEqual(self.progress(("Course", "choose"))["code"], "SETTLED")
        self.assertTrue(self.progress(("Course", "done"))["ok"])

    def test_map_design_from_real_sheet_is_rendered_once_per_option_and_only_the_pick_is_published(self):
        self.to_style(chose=True, topics=["Board design", "Enemy behavior"])
        source = self.picture("Ruins.png", encode_png(16, 16, sheet))
        base = f"tiles:8:3,1 {source}"
        reply = self.ask("Which board?", choices=[MAPS], topics=["Board design"], bases=[base])
        self.assertTrue(reply["ok"], reply)
        self.assertNotIn("101/000", json.dumps(reply))
        self.assertIn("independent", reply["nextStep"])
        self.assertIsNotNone(self.blocked("chromatic_rom_build"))
        self.assertIsNotNone(self.blocked("chromatic_tilemap_edit"))
        self.assertIsNotNone(self.blocked("chromatic_build_report"))
        access = scope.current(CHAT, CHAT)
        for path in ("art/doodle.png", "scratch/render.py", "docs/notes.md"):
            self.assertTrue(access.writable(str(self.root / path)), path)
        self.assertFalse(access.writable(str(self.root / "assets/sprites/other.png")))
        self.assertEqual(self.progress(("Enemy behavior", "choose"))["code"], "NOT_BUILDING")
        options = self.plan()["choices"][0]
        for i, rows in enumerate(("101000101", "000110000")):
            self.assertNotIn("tiles", options[i])
            w, h, pixels = game.game_cover.decode_png(image(options[i]))
            self.assertEqual((w, h), (24, 24))
            self.assertEqual(
                pixels,
                [
                    sheet(8 + x % 8, (0 if rows[(y // 8) * 3 + x // 8] == "1" else 8) + y % 8)
                    for y in range(h)
                    for x in range(w)
                ],
            )
        self.assertFalse(art(self.root))
        (self.root / source).write_bytes(encode_png(16, 16, lambda x, y: sheet(y, x)))
        self.assertEqual(self.plan()["choices"][0], options)
        self.assertTrue(self.answer(1)["ok"])
        self.assertIsNone(self.blocked("chromatic_tilemap_edit"))
        self.assertEqual(self.plan()["openTopics"], ["Enemy behavior"])
        self.assertEqual(art(self.root), [image(options[1])])
        brief = (self.root / "docs/game/GAME-BRIEF.md").read_text()
        self.assertIn(f"{base} | 000/110/000", brief)
        self.assertNotIn("101/000/101", brief)
        self.assertNotIn("000/110/000", self.turn())

    def test_unavailable_invalid_overlarge_and_indistinguishable_maps_never_replace_the_game(self):
        self.assertEqual(self.ask("Which?", bases=["tiles:8 docs/x.png"], choices=[MAPS])["code"], "INVALID")
        self.to_style(chose=True)
        source = self.picture("Ruins.png", encode_png(16, 16, sheet))
        start = self.plan()
        for spec, bad in [
            ("tiles:0", "010"),
            ("tiles:7", "010"),
            ("tiles:8:4", "010"),
            ("tiles:8:0,0", "010/101/010"),
            ("tiles:8", "010/10"),
            ("tiles:8", "4a0"),
            ("tiles:8", "000/110/000"),
            ("tiles:8", "1" * 513),
            ("tiles:16", "/".join(["0" * 40] * 40)),
            ("tiles:8", "0./10"),
            ("tiles:8:1,,2", "10/01"),
        ]:
            with self.subTest(spec=spec, first=bad[:10]):
                result = self.ask("Which?", bases=[f"{spec} {source}"], choices=[[f"A|Fast|{bad}", MAPS[1]]])
                self.assertEqual(result.get("code"), "INVALID", result)
        self.assertEqual(self.plan(), start)
        self.assertFalse(art(self.root))

    def test_named_layouts_are_competing_directions_and_unnamed_maps_are_a_gallery(self):
        self.to_style(chose=True, topics=["Sky route"])
        options = self.options("Skybridge", "Harbor")
        self.assertEqual(self.review("levels", topic="Sky route", options=options)["stage"], "compare")
        self.assertIsNotNone(self.blocked("chromatic_scene_apply"))
        self.assertEqual(self.approve("compare")["code"], "NO_PICK")
        self.assertTrue(self.approve("compare", pick=1)["ok"])
        self.assertIn("Harbor", self.turn())
        self.assertFalse(self.plan()["openTopics"])
        self.assertEqual(self.review("levels", options=options)["stage"], "levels")
        self.assertTrue(self.approve("levels")["ok"])

    def test_delivered_games_take_fresh_decisions_and_clear_fixes_need_none(self):
        self.to_style(chose=True)
        self.sample()
        self.review("level", levelName="Prologue")
        self.assertTrue(self.approve("level")["ok"])
        self.registry.present(str(self.root))
        self.turn()
        self.assertIsNone(self.blocked("patch"))
        self.assertIsNone(self.blocked("chromatic_build_report"))
        self.assertTrue(self.progress(("Remix stages", "choose"))["ok"])
        self.assertIn("Remix stages", self.blocked("chromatic_build_report"))
        self.assertTrue(
            self.ask("Which remix?", topics=["Remix stages"], bases=["colors:223,ef1"], choices=[MAPS])["ok"]
        )
        self.assertIsNotNone(self.blocked("patch"))
        self.assertTrue(self.answer("Reverse the spiral.")["ok"])
        self.assertIn("Reverse the spiral", self.turn())
        self.assertIsNone(self.blocked("chromatic_build_report"))
        self.assertFalse(plan_stages.required(plan_stages.state(self.registry.get(self.game))))
