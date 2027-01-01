"""Tick-aligned probes cannot resume a live cartridge or accept memory edits."""

import unittest
from copy import deepcopy
from types import SimpleNamespace
from unittest.mock import Mock, patch

from engine.scripts.emulator_worker import synchronized, trials
from engine.scripts.emulator_worker.protocol import RequestValidationError
from engine.scripts.emulator_worker.worker import EmulatorWorker


def request():
    return {
        "clock": {"address": 0xC002, "signed": False, "length": 2},
        "entry": 0x820,
        "sync": [
            {
                "inputs": [{"buttons": ["a"], "frames": 1, "samples": 1}],
                "probes": [{"address": 0xC000, "signed": True, "length": 2}],
            }
        ],
    }


class Synchronized(unittest.TestCase):
    def setUp(self):
        self.worker = SimpleNamespace(
            cgb=False,
            runtime={"soundEmulated": False},
            rom_bytes=b"",
            step_inputs=EmulatorWorker.step_inputs,
            cancel_event=SimpleNamespace(is_set=lambda: False),
        )

    def test_sixteen_distinct_tick_boundaries_include_the_final_screen(self):
        sample = request()
        sample["sync"] *= 16
        sample["screens"] = [0, 15]
        _, _, actions, screens, samples = synchronized.prepare(self.worker, sample)
        self.assertEqual(len(actions), 16)
        self.assertEqual(screens, [0, 15])
        self.assertEqual(list(samples), list(range(1, 17)))

    def test_sixteen_fields_can_share_one_tick(self):
        sample = request()
        step = sample["sync"][0]
        step["probes"] = [dict(step["probes"][0], address=0xC100 + 2 * i) for i in range(16)]
        *_, samples = synchronized.prepare(self.worker, sample)
        self.assertEqual(len(samples[1][0]), 16)
        step["probes"].append(step["probes"][0])
        with self.assertRaisesRegex(RequestValidationError, "1 to 16"):
            synchronized.prepare(self.worker, sample)

    def test_rejects_changes_and_malformed_addresses_before_creating_a_cartridge(self):
        sample = request()
        for changes in [
            {"start": [0]},
            {"entry": True},
            {"entry": 0x4000},
            {"clock": {**sample["clock"], "length": 1}},
            {"clock": {**sample["clock"], "address": 0xDFFF}},
            {"clock": {**sample["clock"], "signed": True}},
            {"sync": []},
            {"sync": [None]},
            {"sync": sample["sync"] * 17},
            {"sync": [{**sample["sync"][0], "probes": []}]},
            {"sync": [{**sample["sync"][0], "start": 0}]},
            {"sync": [{**sample["sync"][0], "expect": [True]}]},
            {"sync": [{**sample["sync"][0], "expect": [1, 2]}]},
            {"sync": [{**sample["sync"][0], "expect": [-32769]}]},
            {"screens": True},
            {"screens": [0, 0]},
            {"screens": [False]},
            {"screens": [1]},
        ]:
            with self.subTest(changes=changes), self.assertRaises(RequestValidationError):
                trials.run(self.worker, {**sample, **changes})

    def test_grants_at_most_the_full_budget_across_steps(self):
        sample = request()
        sample["sync"] = [deepcopy(sample["sync"][0]) for _ in range(4)]
        for step in sample["sync"]:
            step["inputs"][0]["frames"] = 3600
        self.assertIn(14400, synchronized.prepare(self.worker, sample)[-1])
        sample["sync"].append(request()["sync"][0])
        with self.assertRaisesRegex(RequestValidationError, "14400"):
            trials.run(self.worker, sample)

    def test_first_bad_expectation_stops_before_later_ticks_can_mask_it(self):
        data = request()
        data["sync"] = [{**data["sync"][0], "expect": [value]} for value in (1, 22, 3)]
        with patch.object(synchronized, "create_pyboy") as create:
            game = create.return_value
            game.memory = bytearray(65536)
            game.frame_count = 0

            def tick(*_):
                game.memory[0xC000] = game.memory[0xC002] = game.frame_count
                game.hook_register.call_args.args[2](None)
                game.frame_count += 1
                return True

            game.tick = Mock(side_effect=tick)
            rows = trials.run(self.worker, data)["rows"]
            self.assertEqual([x["values"] for x in rows], [[1], [2]])
            self.assertEqual(game.frame_count, 3)
            game.screen.image.copy.assert_not_called()
            game.stop.assert_called_once_with(save=False)

    def test_missing_or_stalled_frame_callbacks_close_only_the_private_game(self):
        for startup in (False, True):
            with self.subTest(startup=startup), patch.object(synchronized, "create_pyboy") as create:
                game = create.return_value
                game.memory = bytearray(65536)
                game.frame_count = 0

                def tick(*_, startup=startup, game=game):
                    if startup and not game.frame_count:
                        game.hook_register.call_args.args[2](None)
                    game.frame_count += 1
                    return True

                game.tick = Mock(side_effect=tick)
                reason = "Tick budget" if startup else "No V3 frame"
                with self.assertRaisesRegex(RuntimeError, reason):
                    trials.run(self.worker, request())
                game.stop.assert_called_once_with(save=False)
                self.assertLess(game.frame_count, 1000)
