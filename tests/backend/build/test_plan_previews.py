"""A card contains the actual materials that the author can use, independent of game genre."""

import base64
import json
import unittest
from unittest import mock

from backend import game, library
from backend.build import plan_stages
from backend.build.gateway import hooks, plan_previews
from backend.system import engines
from tests.backend.build.test_plan_stages import BRIEF, CHAT, PROFILE, PlanFixture
from tests.support import encode_png

PICKS = ["Soft|Round windows|12a,8ec,ffe", "Embers|Red lanterns|511,d42,ff9"]
ROWS = "ink:.1./010/121"
LINES = ["Welcome|A friendly greeting|Hello,\ncourier!", "Alarm|Warn of danger|The gates are closing!"]


def image(option):
    prefix, data = option["image"].split(",")
    assert prefix == "data:image/png;base64"
    return base64.b64decode(data, validate=True)


def art(root):
    return sorted(p.read_bytes() for p in root.glob("art/guided/*"))


class Examples(PlanFixture, unittest.TestCase):
    def test_pending_legacy_options_retain_their_palette(self):
        group = [{"name": "Dawn", "palette": ["#fff", "#abc"]}, {"name": "Dusk", "palette": ["#123", "#456"]}]
        with self.registry.locked():
            data = self.registry.load()
            data["pending"][CHAT]["stages"].update(questions=["Sky?"], choices=[group], held=True)
            self.registry.save(data)
        self.assertEqual(self.plan()["choices"], [group])

    def test_chat_to_approved_game_preserves_only_selected_content_and_keeps_revisits_private(self):
        result = self.ask("Lantern?", "First words?", bases=[ROWS, "lines"], choices=[PICKS, LINES])
        self.assertTrue(result["ok"], result)
        self.assertLess(len(json.dumps(result)), 140)
        before = self.plan()
        group, lines = before["choices"]
        self.assertEqual(lines[0]["line"], "Hello,\ncourier!")
        w, h, pixels = game.game_cover.decode_png(image(group[1]))
        self.assertEqual((w, h), (3, 3))
        self.assertEqual(pixels[:3], [(0, 0, 0, 0), (221, 68, 34, 255), (0, 0, 0, 0)])
        self.assertEqual(pixels[7], (255, 255, 153, 255))
        self.assertNotIn("data:image", self.turn())
        self.assertNotIn("iVBOR", self.turn())
        self.assertTrue(self.answer(1, 0)["ok"])
        self.assertNotIn("iVBOR", json.dumps(self.plan()))
        self.to_style(chose=True)
        hooks.keep_brief(tool_name="chromatic_project_create", conversation_id=CHAT)
        expected = sorted([image(group[1]), b"Hello,\ncourier!"])
        self.assertEqual(art(self.root), expected)
        self.assertNotIn("iVBOR", json.dumps(self.registry.load()))
        self.assertNotIn("The gates are closing", (self.root / "docs/game/GAME-BRIEF.md").read_text())
        self.assertTrue(
            self.build(dict(action="revisit", stored=CHAT, stage="question", decision=0, review=self.plan()["review"]))[
                "ok"
            ]
        )
        self.assertEqual(self.plan()["choices"][0], group)
        self.assertTrue(self.answer(0)["ok"])
        self.assertEqual(art(self.root), sorted([*expected, image(group[0])]))

    def test_invalid_or_stock_examples_never_open_a_question_or_force_a_path(self):
        for base, choices in [
            (None, ["Fly|Follow wind", "Roll|Keep low"]),
            (None, ["Bay|Along the sea|lagoon", "Road|Race on land|side"]),
            ("lines", ["Gate|Read sign|Read sign", LINES[0]]),
            ("lines", ["Gate|Read sign|Go", "Clock|Warn of danger|Go"]),
            ("ink:01/01", PICKS[:1] + ["Fake|No change|12a,8ec,88f"]),
            ("ink:0./0", PICKS),
            ("ink:....", PICKS),
            ("ink:030", PICKS),
            ("ink:0./10", [PICKS[0], "Blue|The other hue|not-rgb"]),
            ("ink:0./10", [PICKS[0], "Rose|Pink lamps|#1234,#abc"]),
            ("colors:123,fff", ["Red|Run|1/1", "Blue|Jump|0/1"]),
            ("play:5:40", ["Duck|Hide|down:30", "Jump|Leap|a:30"]),
        ]:
            with self.subTest(base=base, choices=choices):
                result = self.ask("How?", choices=[choices], bases=None if base is None else [base])
                self.assertEqual(result.get("code"), "INVALID", result)
                self.assertFalse(self.plan()["questions"])
        self.assertTrue(self.review("brief", brief=BRIEF)["ok"])
        self.assertTrue(self.approve("brief")["ok"])
        self.assertIsNone(self.blocked("chromatic_project_create"))

    def test_visual_reviews_also_reject_placeholder_or_broken_media(self):
        self.to_style()
        for data in (
            b"truncated",
            encode_png(8, 8, lambda _x, _y: (10, 30, 100, 255)),
            encode_png(8, 8, lambda x, y: (x, y, 100, 0)),
        ):
            option = {"name": "Seaside", "image": self.picture("bay.png", data)}
            for stage in ("compare", "style", "levels"):
                response = self.review(stage, topic="Course", options=[option])
                self.assertEqual(response.get("code"), "INVALID", response)
                self.assertIsNone(self.plan()["shown"])

    def test_selected_game_png_is_frozen_and_used_without_reencoding_on_click(self):
        self.to_style()
        path = self.picture("窗.png", encode_png(3, 2, lambda x, y: (40 * x, 40 * x, 40 * x, 255 if y else 0)))
        result = self.ask("Light?", bases=[path], choices=[["Same|Keep it|=", PICKS[1]]])
        self.assertTrue(result["ok"], result)
        choices = self.plan()["choices"]
        original, red = [image(p) for p in choices[0]]
        self.assertEqual(game.game_cover.decode_png(red)[2][-1], (255, 255, 153, 255))
        (self.root / path).write_bytes(b"replaced source")
        self.assertEqual(self.plan()["choices"], choices)
        self.assertTrue(self.answer(1)["ok"])
        self.assertEqual(art(self.root), [red])
        self.assertNotIn(original, art(self.root))
        target = next((self.root / "art/guided").iterdir())
        target.write_bytes(b"user edit")
        self.assertTrue(self.ask("Light again?", bases=[ROWS], choices=[PICKS])["ok"])
        self.assertTrue(self.answer("Leave both alone")["ok"])
        self.assertEqual(art(self.root), [b"user edit"])

    def test_cross_project_links_corruption_and_guesses_never_become_cards(self):
        self.to_style()
        valid = self.picture("one.png")
        other = self.home.base / "unrelated.png"
        other.write_bytes((self.root / valid).read_bytes())
        (self.root / "linked.png").symlink_to(other)
        (self.root / "same.png").hardlink_to(other)
        (self.root / "bad.png").write_bytes(b"png")
        (self.root / "other").symlink_to(other.parent, target_is_directory=True)
        for value in [
            valid,
            str(other),
            "../unrelated.png",
            "same.png",
            "linked.png",
            "bad.png",
            "other/unrelated.png",
            ".hermretro/bad.png",
            "https://example.invalid/a.png",
        ]:
            with self.subTest(value=value):
                reply = self.ask("Show?", choices=[["First|Intro|" + valid, "Last|Ending|" + value]])
                self.assertEqual(reply.get("code"), "INVALID", reply)
                self.assertFalse(self.plan()["questions"])
        self.assertFalse(art(self.root))

    def test_private_media_tampering_does_not_publish_any_files_in_a_batch(self):
        self.to_style()
        self.assertTrue(self.ask("Voice?", "Style?", bases=["lines", ROWS], choices=[LINES, PICKS])["ok"])
        options = self.plan()["choices"][1]
        cache = self.root / game.game_card.RECORD_DIR / "plan"
        file = next(p for p in cache.glob("*.png") if p.read_bytes() == image(options[1]))
        file.write_bytes(b"another picture")
        self.assertTrue(self.plan()["choices"][1][1]["unavailable"])
        self.assertEqual(self.answer(0, 1)["code"], "STALE")
        self.assertEqual(art(self.root), [])
        self.assertTrue(self.answer(None, "Gold")["ok"])
        self.assertEqual(art(self.root), [])

    def test_sprite_transparency_matches_gb_studio_only_in_native_sprite_files(self):
        self.to_style()
        marker = (0x65, 0xFF, 0, 255)
        sheet = encode_png(3, 2, lambda x, y: marker if not x else (x, y, 0, 255))
        for name in ("assets/sprites/bird.png", "art/bird.png"):
            path = self.root / name
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(sheet)
        options = [["Sprite|Native game sheet|assets/sprites/bird.png", "Art|Use green ink|art/bird.png"]]
        response = self.ask("Visual style?", choices=options)
        self.assertTrue(response["ok"], response)
        sprite, art = self.plan()["choices"][0]
        self.assertEqual(game.game_cover.decode_png(image(sprite))[2][0], (0, 0, 0, 0))
        self.assertEqual(game.game_cover.decode_png(image(art))[2][0], marker)

    def test_multi_frame_sheet_is_ordered_and_described_in_the_approved_brief(self):
        self.to_style()
        a = self.picture("turn.png", encode_png(6, 2, lambda x, y: (10 * x, y, 0, 255)))
        b = self.picture("lift.png", encode_png(6, 2, lambda x, y: (y, 10 * x, 0, 255)))
        self.assertTrue(
            self.ask("Move?", bases=["strip:3:8"], choices=[["Wheel|Turn quickly|" + a, "Launch|Fly up|" + b]])["ok"]
        )
        option = self.plan()["choices"][0][0]
        self.assertEqual((option["width"], option["height"], option["frames"], option["fps"]), (2, 2, 3, 8))
        width, height, data = game.game_cover.decode_png(image(option))
        self.assertEqual((width, height), (2, 6))
        self.assertEqual(data[4:6], [(20, 0, 0, 255), (30, 0, 0, 255)])
        self.assertEqual(data[-1], (50, 1, 0, 255))
        self.assertTrue(self.answer(0)["ok"])
        self.assertEqual(art(self.root), [image(option)])
        self.assertIn("3 vertical frames, 2×2 at 8 fps", (self.root / "docs/game/GAME-BRIEF.md").read_text())

    def test_each_engine_accepts_the_same_original_art_contract(self):
        for engine in engines.PROFILES:
            with self.subTest(engine=engine):
                bound = {"engine": engine, "kind": engines.of(engine).format}
                raw = [
                    {"name": str(i), "note": "Choice", "example": value.split("|")[-1]} for i, value in enumerate(PICKS)
                ]
                plan_previews.prepare(None, engine, [ROWS], [raw], bound)
                self.assertEqual(len(plan_previews.public(bound, [raw])[0]), 2)

    def test_a_new_decision_during_preparation_wins_without_overwriting_it(self):
        def prepare(*args):
            self.assertTrue(self.review("brief", brief=BRIEF)["ok"])

        with mock.patch.object(plan_previews, "prepare", prepare):
            result = self.ask("Flight?", bases=[ROWS], choices=[PICKS])
        self.assertEqual(result["code"], "WAITING", result)
        self.assertEqual(self.plan()["shown"], "brief")

    def test_save_failure_rolls_back_only_files_created_by_this_pick(self):
        self.to_style()
        self.assertTrue(self.ask("Old?", bases=[ROWS], choices=[PICKS])["ok"])
        self.assertTrue(self.answer(0)["ok"])
        original = art(self.root)
        self.assertTrue(self.ask("Voice?", "Lantern?", bases=["lines", ROWS], choices=[LINES, PICKS])["ok"])
        plan = self.plan()
        find = library.bindings.plan_in(PROFILE, ids=[CHAT])
        with mock.patch.object(self.registry, "save", side_effect=OSError("full")), self.assertRaises(OSError):
            plan_stages.answer(self.registry, find, plan["review"], CHAT, [0, 0], plan_previews.select)
        self.assertEqual(self.plan(), plan)
        self.assertEqual(art(self.root), original)
        self.assertTrue(self.answer(0, 0)["ok"])
        self.assertIn(b"Hello,\ncourier!", art(self.root))
