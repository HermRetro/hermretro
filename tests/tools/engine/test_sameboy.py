"""The optional SameBoy harness must reject malformed inputs and incomplete evidence without a compiler."""

import unittest

from tools.engine.sameboy.core import FAULTS, Run, controller


class HardwareAudit(unittest.TestCase):
    def test_buttons_match_the_native_key_mask(self):
        self.assertEqual(
            controller("-:2 Right+A:3 down+b:1 left+up:1 select+start:1"), bytes([0, 0, 17, 17, 17, 40, 6, 192])
        )
        self.assertEqual(len(controller("a:35999 b:1")), 36000)
        for bad in (
            "",
            "up",
            "-:0",
            "-:-2",
            "up:36001",
            "a:36000 b:1",
            "x:1",
            "a+A:1",
            "-+a:5",
            "up+down:1",
            "right+left:7",
        ):
            with self.subTest(bad=bad), self.assertRaises(ValueError):
                controller(bad)

    def test_observation_needs_a_stack_and_no_faults(self):
        stats = {**dict.fromkeys(FAULTS, 0), "minSP": 0xDE00}
        run = Run(stats, b"", b"", b"", b"", b"")
        run.check()
        for field, value in [("minSP", 0xDDFF), ("minSP", 0xE000), *((key, 1) for key in FAULTS)]:
            prior = stats[field]
            stats[field] = value
            with self.subTest(field=field, value=value), self.assertRaises(ValueError):
                run.check()
            stats[field] = prior

    def test_fault_positions_include_repeated_addresses_only_when_the_byte_changes(self):
        run = Run({"sramWrites": 4}, b"", b"", b"", b"ac", b"\x00\x00a\x01\x00b\x01\x00b\x01\x00c")
        self.assertEqual(run.changing_writes(b"ax"), [2, 4])

    def test_each_cut_is_an_exact_snapshot_and_the_last_matches_the_battery(self):
        run = Run({"sramWrites": 2}, b"", b"", b"", b"ac", b"\x01\x00b\x01\x00c")
        self.assertEqual(list(run.cuts(b"ax")), [b"ax", b"ab", b"ac"])
        with self.assertRaisesRegex(ValueError, "match"):
            list(run.cuts(b"xx"))
        run.stats["sramWrites"] = 3
        with self.assertRaisesRegex(ValueError, "truncated"):
            list(run.cuts(b"ax"))
