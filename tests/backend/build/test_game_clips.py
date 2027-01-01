import hashlib
import json
import unittest
from unittest import mock

from backend import library
from backend.build import plan_stages, tuning
from backend.build.gateway import game_clips, plan_audio, plan_previews
from tests.backend.build.test_plan_stages import CHAT, PROFILE, PlanFixture
from tests.support import make_rom, record_build

ROUTES = ["Left|Hide in the reeds|Left:26", "Dash|Boost to the bridge|Right+A:26"]
VALUES = ["Hover|Hold altitude|2", "Soar|Rise faster|4", "Float|Climb slowly|1"]
TUNE = "tune:10:20 plugins/ship.h SPEED -:5 Up:30"


def frame_buffer(rom, takes, size):
    """Distinct frame content based on the recording and input. A new emulator starts at frame 0 per take."""
    result = bytearray()
    for take in takes:
        color = hashlib.sha256(rom + json.dumps(take).encode()).digest()[:3]
        for n in range(0, take["frames"], take["step"]):
            result += bytes([n, 0, 0, 255]) + (color + b"\xff") * (160 * 144 - 1)
    assert len(result) == size
    return result


class Gameplay(PlanFixture, unittest.TestCase):
    def setUp(self):
        super().setUp()
        self.to_style(chose=True)
        self.path = self.root / "plugins/ship.h"
        self.path.parent.mkdir()
        self.source = b"#define SPEED 2 // pixels\r\n#define WIND -2\r\n"
        self.path.write_bytes(self.source)
        self.rom = self.root / "build/game.gbc"
        self.rom.write_bytes(make_rom())
        record_build(self.root)
        self.capture = self.enterContext(mock.patch.object(plan_audio, "capture", side_effect=frame_buffer))
        self.variants = self.enterContext(
            mock.patch.object(
                game_clips,
                "_variants",
                side_effect=lambda _b, _sha, edits: [make_rom(fill=i + 1) for i, _ in enumerate(edits)],
            )
        )

    def test_collect_invalid_routes_and_art_before_spending_a_build_or_emulator_call(self):
        result = self.ask(
            "Speed?",
            "Route?",
            "Look?",
            bases=[TUNE, "play:10:20", "colors:000,fff"],
            choices=[VALUES, ["Left|Hide|@2000", "Right|Dash|Z:5"], ["Ink|Bold|00/00", "Night|Quiet|00/10"]],
        )
        self.assertEqual(result["code"], "INVALID")
        for position in ("2.1", "2.2", "3.1"):
            self.assertIn(position, result["error"])
        self.capture.assert_not_called()
        self.variants.assert_not_called()
        self.assertFalse(self.plan()["questions"])

    def test_two_routes_in_one_emulator_call_cache_and_restore_independently_of_chat(self):
        self.sample()
        for attempt in range(2):
            result = self.ask("First turn?", bases=["play:10:20 -:5"], choices=[ROUTES])
            self.assertTrue(result["ok"], result)
            self.assertNotIn("image", json.dumps(result))
            plan = self.plan()
            self.assertTrue(plan["trySample"])
            a, b = plan["choices"][0]
            self.assertNotEqual(a["image"], b["image"])
            self.assertEqual([a[k] for k in ("width", "height", "frames", "fps")], [160, 144, 4, 12])
            self.assertFalse("play" in a or "digest" in a or "input" in a)
            self.assertNotIn("base64", self.turn())
            if attempt == 0:
                self.withdraw()
        self.capture.assert_called_once()
        rom, takes, size = self.capture.call_args.args
        self.assertEqual(rom, self.rom.read_bytes())
        self.assertEqual(takes[1], {"input": [([], 5), (["right", "A"], 26)], "start": 10, "frames": 20, "step": 5})
        self.assertEqual(size, 160 * 144 * 4 * 8)
        self.variants.assert_not_called()
        self.assertTrue(self.answer(0)["ok"])
        self.assertIsNone(self.blocked("chromatic_build_report"))
        self.assertFalse((self.root / "art/guided").exists())
        self.assertEqual(self.path.read_bytes(), self.source)

    def test_a_real_still_and_changed_game_do_not_reuse_a_different_build(self):
        for version in range(2):
            self.rom.write_bytes(make_rom(fill=version))
            record_build(self.root)
            self.assertTrue(self.ask("Result?", bases=["play:15:1"], choices=[ROUTES])["ok"])
            option = self.plan()["choices"][0][0]
            self.assertNotIn("frames", option)
            self.assertNotIn("fps", option)
            self.withdraw()
        self.assertEqual(self.capture.call_count, 2)

    def test_an_uncontrolled_world_can_compare_its_own_moments_from_one_build(self):
        group = ["Ebb|Expose tide pools|@360", "High tide|Submerge the sand|@840"]
        reply = self.ask("Opening tide?", bases=["play:0:1"], choices=[group])
        self.assertTrue(reply["ok"], reply)
        _, takes, _ = self.capture.call_args.args
        self.assertEqual([take["start"] for take in takes], [360, 840])
        self.assertEqual([take["input"] for take in takes], [[], []])
        self.variants.assert_not_called()
        self.assertTrue(self.answer(1)["ok"])
        self.assertEqual(self.path.read_bytes(), self.source)
        self.assertEqual(
            self.ask("Next?", bases=["play:0:1"], choices=[[group[0], "Horizon|No water|@1801"]])["code"], "INVALID"
        )

    def test_game_settings_require_an_explicit_pick_and_only_compile_the_differences(self):
        for _ in range(2):
            result = self.ask("How high?", bases=[TUNE], choices=[VALUES])
            self.assertTrue(result["ok"], result)
            self.assertEqual(self.path.read_bytes(), self.source)
            self.assertNotIn("SPEED", json.dumps(self.plan()))
            if _ == 0:
                self.withdraw()
        self.variants.assert_called_once()
        self.assertEqual([e["settings"] for e in self.variants.call_args.args[2]], [{"SPEED": 4}, {"SPEED": 1}])
        self.assertEqual(self.capture.call_count, 3)
        self.assertEqual(self.answer(5)["code"], "NO_PICK")
        self.assertEqual(self.path.read_bytes(), self.source)
        self.assertTrue(self.answer(1)["ok"])
        self.assertEqual(self.path.read_bytes(), self.source.replace(b"SPEED 2", b"SPEED 4"))
        self.assertEqual(self.rom.read_bytes(), make_rom())
        self.assertIn("SPEED=4", (self.root / "docs/game/GAME-BRIEF.md").read_text())
        self.assertIn("Settings applied", self.turn())
        self.assertEqual(self.ask("Again?", bases=[TUNE], choices=[VALUES])["code"], "INVALID")

    def test_custom_answer_or_delegation_leaves_the_game_unchanged(self):
        for i, answer in enumerate(("Use the weather system", None)):
            self.assertTrue(self.ask(f"Climb {i}?", bases=[TUNE], choices=[VALUES])["ok"])
            self.assertTrue(self.answer(answer)["ok"])
            self.assertEqual(self.path.read_bytes(), self.source)

    def test_current_game_cannot_change_between_capture_and_click(self):
        self.assertTrue(self.ask("Climb?", bases=[TUNE], choices=[VALUES])["ok"])
        updated = self.source.replace(b"WIND -2", b"WIND -3")
        self.path.write_bytes(updated)
        self.assertEqual(self.answer(1)["code"], "STALE")
        self.assertEqual(self.path.read_bytes(), updated)
        record_build(self.root)
        self.assertTrue(self.plan()["choices"][0][0]["unavailable"])
        self.assertEqual(self.answer(1)["code"], "STALE")
        self.assertEqual(self.path.read_bytes(), updated)
        self.withdraw()
        self.assertTrue(self.ask("Climb?", bases=[TUNE], choices=[VALUES])["ok"])

    def test_revision_changes_and_private_build_failures_cannot_leak_into_the_chat(self):
        self.variants.side_effect = ValueError("build failed")
        self.assertEqual(self.ask("Climb?", bases=[TUNE], choices=[VALUES])["code"], "INVALID")
        self.assertEqual(self.path.read_bytes(), self.source)
        self.assertFalse(self.plan()["questions"])
        self.variants.side_effect = lambda *_: [b"invalid"] * 2
        self.assertEqual(self.ask("Climb?", bases=[TUNE], choices=[VALUES])["code"], "INVALID")
        self.assertFalse(self.plan()["questions"])

    def test_atomic_setting_and_asset_answer(self):
        self.assertTrue(
            self.ask(
                "Badge?",
                "Climb?",
                bases=["ink:10/01", TUNE],
                choices=[["Ocean|Cool|123,abc", "Dawn|Warm|611,f52"], VALUES],
            )["ok"]
        )
        plan = self.plan()
        find = library.bindings.plan_in(PROFILE, ids=[CHAT])
        with mock.patch.object(self.registry, "save", side_effect=OSError("full")), self.assertRaises(OSError):
            plan_stages.answer(self.registry, find, plan["review"], CHAT, [1, 2], plan_previews.select)
        self.assertEqual(self.plan(), plan)
        self.assertEqual(self.path.read_bytes(), self.source)
        self.assertFalse(list(self.root.glob("art/guided/*")))
        self.assertTrue(self.answer(1, 2)["ok"])
        self.assertTrue(list(self.root.glob("art/guided/*.png")))
        self.assertEqual(self.path.read_bytes(), self.source.replace(b"SPEED 2", b"SPEED 1"))

    def test_independent_settings_in_the_same_source_can_be_selected_together(self):
        for bases in ([TUNE, TUNE], [TUNE, TUNE.replace("SPEED", "WIND")]):
            result = self.ask("Climb?", "Breeze?", bases=bases, choices=[VALUES, VALUES])
            if bases[0] == bases[1]:
                self.assertEqual(result["code"], "INVALID")
            else:
                self.assertTrue(result["ok"], result)
        self.assertTrue(self.answer(1, 2)["ok"])
        self.assertEqual(self.path.read_bytes(), b"#define SPEED 4 // pixels\r\n#define WIND 1\r\n")

    def test_impossible_blank_identical_and_motionless_samples_have_no_card(self):
        for spec in ["play:0:0", "play:0:9", "play:1801:90", "play:2:151", "play:10:20 X:3", "play:10:20 Right:-2"]:
            self.assertEqual(self.ask("Climb?", bases=[spec], choices=[ROUTES])["code"], "INVALID")
        self.variants.assert_not_called()
        self.capture.assert_not_called()
        for sample in (
            lambda _rom, _shots, size: bytes(size),
            lambda _rom, _shots, size: (
                b"\xff\xff\xff\xff" + bytes(size // 2 - 4) + b"\xff\xff\xff\xff" + bytes(size // 2 - 4)
            ),
            lambda _rom, _shots, size: b"\xff\xff\xff\x00\xbb\x22\x77\xff" * (size // 8),
        ):
            self.capture.side_effect = sample
            self.assertEqual(self.ask("Climb?", bases=["play:1:15"], choices=[ROUTES])["code"], "INVALID")
            self.assertFalse(self.plan()["questions"])


class Tuning(unittest.TestCase):
    def test_literal_integer_changes_preserve_includes_comments_and_line_endings(self):
        source = b'#include "motion.h"\r\n  # define RATE   5u  // fps\r\n#define UP -8\n#define RATE_2 4'
        settings = tuning.settings("RATE,UP", "10,-3")
        self.assertEqual(tuning.adjust(source, settings), source.replace(b"5u", b"10u").replace(b"-8", b"-3"))

    def test_refuse_paths_expressions_duplicate_or_ambiguous_definitions_and_non_integer_changes(self):
        for file in [
            None,
            {},
            "src/../game.c",
            "../src/main.c",
            "art/theme.h",
            ".hermretro/values.h",
            "/src/game.c",
            "src/file.js",
        ]:
            self.assertRaises(ValueError, tuning.source, file)
        for names, values in [("SIZE,SIZE", "1,2"), ("WIND", "5,1"), ("RATE", "1.4"), ("RATE", "-"), ("RATE", "1u")]:
            self.assertRaises(ValueError, tuning.settings, names, values)
        for statement in [b"", b"#define N (1<<2)", b"#define N 23\n#define N 9", b"#define N 023", b"#define N 0x3a"]:
            self.assertRaises(ValueError, tuning.adjust, statement, {"N": 2})
        for settings in [{}, {"N": True}, {"N": "2"}, {"N": 65536}, {"N": -32769}, {"N\n": 4}]:
            self.assertRaises(ValueError, tuning.adjust, b"#define N 2", settings)
