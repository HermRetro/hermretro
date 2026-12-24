"""OAM pressure and copy timing remain observational, even with short or partial inputs."""

import unittest
from collections import Counter

from engine.scripts.emulator_worker import frame_profile, quality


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
