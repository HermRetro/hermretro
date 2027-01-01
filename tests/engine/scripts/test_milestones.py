"""Worker-side timing and SRAM validation does not depend on the project converter."""

import unittest

from engine.scripts.emulator_worker.milestones import Milestones, validate
from engine.scripts.emulator_worker.protocol import RequestValidationError
from engine.scripts.emulator_worker.trials import compare_ram


class TestMilestones(unittest.TestCase):
    probes = [{"length": 2, "signed": False}, {"length": 1, "signed": False}]
    options = dict(events=[], screen=False, presses={"start": {"want": 2, "index": 1}})

    def test_rejects_wrong_width_or_out_of_bounds_options(self):
        event = dict(first=1, last=4, values=[None, 255])
        validate({**self.options, "events": [event]}, self.probes, 4)
        for patch in (
            dict(presses={"a": dict(index=0, want=1)}),
            dict(presses={"start": dict(index=True, want=0)}),
            dict(presses={"jump": 1}),
            dict(presses={"a": 5}),
            dict(presses={}),
            dict(events=[event] * 5),
            dict(events=[dict(event, last=5)]),
            dict(events=[dict(event, values=[None, 256])]),
            dict(events=[dict(event, values=[None, None])]),
            dict(events=[dict(event, values=[7])]),
        ):
            with self.subTest(patch=patch), self.assertRaises((RequestValidationError, ValueError)):
                validate({**self.options, **patch}, self.probes, 4)

    def test_count_wraps_and_handles_multiple_updates_between_samples(self):
        timeline = Milestones(self.options, None, 24, 3)
        self.assertFalse(timeline.sample(None, [65535, 255], [1, 1], 25))
        self.assertFalse(timeline.sample(None, [1, 1], [2, 1], 26))
        self.assertFalse(timeline.sample(None, [2, 1], [3, 1], 27))
        self.assertEqual(timeline.counts, {"start": 2})

    def test_comparison_includes_the_last_byte_of_every_bank(self):
        class Banks:
            def __getitem__(self, key):
                bank, address = key
                if isinstance(address, slice):
                    return bytes(address.stop - address.start)
                return bank

        self.assertEqual(compare_ram(Banks(), bytes(32768)), dict(bytes=32768, changed=3, first=16383))
