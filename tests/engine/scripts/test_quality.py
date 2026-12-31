"""OAM pressure and copy timing remain observational, even with short or partial inputs."""

import unittest
from collections import Counter
from types import SimpleNamespace

from engine.scripts.emulator_worker import frame_profile, input_test, inspect_hw, quality
from engine.scripts.emulator_worker.protocol import RequestValidationError


class InputWindow(unittest.TestCase):
    def test_pending_changes_and_invalid_copy_options_fail_before_taking_a_snapshot(self):
        worker = SimpleNamespace(controller_dirty=True, active_buttons=set(), sampled_buttons={"b"})
        profile = {"frames": 20, "hooks": {}}
        tap = {
            "button": "b",
            "probe": {"address": 0xC000, "length": 1, "signed": False},
            "expected": None,
            "hold": 1,
            "offsets": 16,
            "within": 6,
            "neutralizeHeld": True,
        }
        for options in (profile, tap, {**profile, **tap}):
            with self.assertRaisesRegex(RequestValidationError, "Step one frame"):
                input_test.test_input(worker, options)
        worker.controller_dirty = False
        worker.active_buttons = {"b"}
        for invalid in ({"frames": 601}, {"frames": None}, {"neutralizeHeld": 1}, {"neutralizeHeld": False}):
            with self.assertRaises(RequestValidationError):
                input_test.test_input(worker, {**tap, **invalid})

    def test_single_probe_extension_does_not_multiply_sweep_cost(self):
        options = {"button": "a", "probe": {"address": 0xC000, "length": 1, "signed": False}, "expected": 1, "hold": 4}
        for offsets, within in ((1, 240), (64, 60)):
            input_test.validate({**options, "offsets": offsets, "within": within})
        for offsets, within in ((1, 241), (2, 61), (1, 3)):
            with self.assertRaises(RequestValidationError):
                input_test.validate({**options, "offsets": offsets, "within": within})


class SpritePages(unittest.TestCase):
    def setUp(self):
        self.visible = [0, 3, 5, 16, 20, 21, 22, 35, 38]
        sprites = [
            SimpleNamespace(
                x=8 if i in self.visible else -8, y=4, tile_identifier=i, shape=(8, 8), on_screen=i in self.visible
            )
            for i in range(40)
        ]
        emulator = SimpleNamespace(get_sprite=sprites.__getitem__, memory=bytearray(65536))
        self.worker = SimpleNamespace(require_emulator=lambda: emulator, frame=72)

    def test_every_slot_starts_before_filtering_and_pages_keep_whole_frame_counts(self):
        for offset in range(40):
            remaining = [index for index in self.visible if index >= offset]
            for limit in (1, 4, 40):
                result = inspect_hw.inspect_oam(
                    self.worker, {"visibleOnly": True, "offset": offset, "limit": limit, "includeScanlineSummary": True}
                )
                self.assertEqual([sprite["index"] for sprite in result["objects"]], remaining[:limit])
                self.assertEqual(result.get("next"), remaining[limit] if limit < len(remaining) else None)
                self.assertEqual(result["truncated"], len(remaining) > limit)
                self.assertEqual(result["matchedObjects"], len(self.visible))
                self.assertEqual(result["scanlineSummary"]["peakObjects"], 40)
                self.assertEqual(result["frame"], 72)

    def test_bad_slots_fail_instead_of_wrapping_around(self):
        for offset in (-1, True, 0.5, 40, "1"):
            with self.assertRaisesRegex(ValueError, "offset"):
                inspect_hw.inspect_oam(self.worker, {"offset": offset})


class SpritePressure(unittest.TestCase):
    def setUp(self):
        self.memory = bytearray(65536)
        self.memory[0xFF40] = 0x82
        self.sprites = quality.Sprites()

    def place(self, slot, x, y):
        start = 0xFE00 + 4 * slot
        self.memory[start : start + 2] = bytes([y + 16, x + 8])

    def test_partial_exclusion_is_distinct_from_losing_the_whole_object(self):
        for i in range(10):
            self.place(i, 12, 0)
        self.place(0, -8, 0)
        self.place(1, 160, 0)
        self.place(20, 0, 7)
        self.memory[0xFE52:0xFE54] = bytes([21, 8])
        self.place(39, 1, 0)
        self.sprites.sample(self.memory, 10)
        result = self.sprites.report()
        self.assertEqual((result["frame"], result["line"], result["peak"]), (10, 7, 12))
        self.assertEqual(result["overLineSlots"], [20, 39])
        self.assertEqual(result["atRisk"][0], {"slot": 20, "tile": 21, "x": 0, "y": 7, "bank": 1})
        self.assertEqual(result["hiddenBlockers"], [0, 1])
        self.assertEqual(result["excludedObjects"], 1)
        self.assertEqual(result["examples"][0]["excluded"], [39])

    def test_lcd_off_breaks_streak_and_new_peak_replaces_hidden_blockers(self):
        for i in range(11):
            self.place(i, 160 if i == 1 else 12, -12)
        for frame, lcd in enumerate((0x82, 0x86, 0x06, 0x86, 0x86), start=10):
            self.memory[0xFF40] = lcd
            self.sprites.sample(self.memory, frame)
        self.place(1, 1, -12)
        self.place(12, 1, -12)
        self.sprites.sample(self.memory, 15)
        result = self.sprites.report()
        self.assertEqual((result["over"], result["longestOver"], result["overStart"]), (4, 3, 13))
        self.assertEqual((result["frame"], result["peak"], result["overLineSlots"]), (15, 12, [10, 12]))
        self.assertNotIn("hiddenBlockers", result)

    def test_first_visible_risk_is_independent_of_offscreen_peak_and_later_rows(self):
        for i in range(13):
            self.place(i, -8, 0)
        self.sprites.sample(self.memory, 10)
        self.assertNotIn("firstRisk", self.sprites.report())
        for i in range(14, 25):
            self.place(i, 22, 30)
        self.place(25, 44, 36)
        self.sprites.sample(self.memory, 11, lambda: None)
        self.place(12, 64, 0)
        self.sprites.sample(self.memory, 12)
        state = self.sprites.report()
        self.assertEqual(state["frame"], 10)
        first = state["firstRisk"]
        self.assertEqual((first["frame"], first["line"], first["overLineSlots"]), (11, 30, [24]))
        self.assertEqual(first["atRisk"][0]["x"], 22)
        self.assertNotIn("partial", state)
        self.assertEqual(state["frames"], 3)

    def test_v2_distinguishes_opaque_rows_from_full_oam_exclusion_with_clipping_and_flips(self):
        for slot in range(10):
            self.place(slot, -8, 0)
        self.memory[0xFF40] = 0x86
        self.place(10, -6, 15)  # Only its top row loses the race, only its rightmost two pixels fit.
        self.memory[0xFE2A:0xFE2C] = bytes([7, 0x68])  # Tile 6, bank 1, flipped both ways.
        tile = bytearray(32)
        ram = self.memory

        class Memory:
            def __getitem__(self, key):
                if not isinstance(key, tuple):
                    return ram[key]
                if key != (1, slice(0x8060, 0x8080)):
                    raise IndexError(key)
                return tile

        monitor = quality.Monitor("spriteRows", 120)
        monitor.sample(Memory(), 121)  # blank
        tile[-1] = 1  # clipped horizontally
        monitor.sample(Memory(), 122)
        tile[-1] = 128  # only the rejected row has a visible pixel
        monitor.sample(Memory(), 123)
        monitor.sample(Memory(), 124)
        key = tile.hex()
        tile[0] = 128  # another opaque pixel survives
        monitor.sample(Memory(), 125)
        data = monitor.report()
        self.assertEqual((data["over"], data["excludedObjects"]), (5, 0))
        self.assertEqual(
            data["spriteRows"],
            {
                "lost": 2,
                "partial": False,
                "byImage": {key: dict(frame=123, slot=10, x=-6, y=15, tile=6, bank=1, count=2)},
            },
        )

    def test_v2_animation_keeps_bounded_examples_and_counts_beyond_them(self):
        for slot in range(11):
            self.place(slot, 158, -7)
        self.memory[0xFE2A] = 3  # 8x8 sprites use odd tile numbers too.
        oam = self.memory
        tile = bytearray(16)
        tile[14] = 64  # visible second pixel, bottom row

        class Memory:
            def __getitem__(self, key):
                if not isinstance(key, tuple):
                    return oam[key]
                if key != (0, slice(0x8030, 0x8040)):
                    raise IndexError(key)
                return tile

        monitor = quality.Monitor("spriteRows", 0)
        for frame in range(1, 41):
            tile[0] = frame
            monitor.sample(Memory(), frame)
        rows = monitor.report()["spriteRows"]
        self.assertEqual((rows["lost"], len(rows["byImage"])), (40, 32))

    def test_missing_vram_keeps_oam_and_does_not_claim_complete_coverage(self):
        for slot in range(11):
            self.place(slot, 0, -3)
        monitor = quality.Monitor("spriteRows", 120)
        monitor.sample(self.memory, 121)
        report = monitor.report()
        self.assertTrue(report["spriteRows"]["partial"])
        self.assertEqual(report["excludedObjects"], 1)
        self.sprites.sample(self.memory, 121)
        self.assertNotIn("spriteRows", self.sprites.report())

    def test_sampling_failure_preserves_prior_observations_and_marks_partial(self):
        self.sprites.sample(self.memory, 5)
        self.sprites.sample(None, 6)
        self.assertEqual(self.sprites.report(), {"frames": 1, "peak": 0, "partial": True})


class Profile(unittest.TestCase):
    def test_only_hermretro_locates_the_longest_gap(self):
        counts = [Counter(joypad=n) for n in (0, 1, 0, 0, 1, 0, 0)]
        hooks = {"joypad": 0x200}
        profile = frame_profile.summarize(counts, hooks)
        self.assertNotIn("longestOffset", profile["joypad"])
        detailed = frame_profile.summarize(counts, hooks, monitor=True)["joypad"]
        self.assertEqual((detailed["firstGaps"][0], detailed["longestOffset"], detailed["longestGap"]), (0, 2, 2))

    def test_only_completed_unpolled_presses_in_the_executed_prefix(self):
        inputs = [
            {"buttons": {"a", "right"}, "frames": 1},
            {"buttons": {"a", "b"}, "frames": 1},
            {"buttons": {"b"}, "frames": 2},
            {"buttons": {"down"}, "frames": 1},
            {"buttons": set(), "frames": 2},
        ]
        counts = [Counter(joypad=n) for n in (0, 0, 1, 0, 0)]
        self.assertEqual(
            frame_profile.unpolled_presses(counts, inputs, {"right"}), [{"button": "a", "offset": 0, "frames": 2}]
        )
        self.assertFalse(frame_profile.unpolled_presses(counts[:2], inputs, {"right"}))
