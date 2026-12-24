"""Isolated search never returns an unconfirmed sequence or consumes an unbounded budget."""

import unittest
from types import SimpleNamespace
from unittest.mock import patch

from engine.scripts.emulator_worker import explore
from engine.scripts.emulator_worker.protocol import RequestValidationError, SessionCancelled

OPTIONS = {"progress": 0, "lower": False, "depth": 32, "ready": None}
PARAMS = {
    "boot": "live",
    "guard": None,
    "watch": {
        "probes": [{"address": 0xC000, "length": 1, "signed": False}],
        "stops": [{"terms": [{"probe": 0, "op": "eq", "value": 9}]}],
    },
}
MOVES = [([], [{"buttons": set(), "frames": 3}], {})]


class Copy:
    def __init__(self, increment=1):
        self.increment = increment
        self.memory = {}
        self.closed = False

    def set_emulation_speed(self, speed):
        pass

    def load_state(self, stream):
        self.memory[0xC000] = stream.read()[0]

    def save_state(self, stream):
        stream.write(bytes([self.memory[0xC000]]))

    def tick(self):
        self.memory[0xC000] += self.increment

    def stop(self, *, save):
        self.closed = not save


class Search(unittest.TestCase):
    def run_search(self, games, tick=Copy.tick, *, options=OPTIONS, params=PARAMS):
        worker = SimpleNamespace(rom_bytes=b"", cgb=False, runtime={"soundEmulated": True}, sampled_buttons=set())
        watch = explore.validate(options, params, MOVES, False)
        with patch.object(explore, "create_pyboy", side_effect=games):
            return explore.explore(worker, b"\x00", MOVES, options, watch, tick)

    def test_confirm_or_discard_and_close_both_copies(self):
        games = [Copy(), Copy(2)]
        result = self.run_search(games)
        self.assertEqual(result["status"], "diverged")
        self.assertNotIn("inputs", result)
        self.assertTrue(all(game.closed for game in games))

    def test_cancel_closes_without_saving(self):
        def cancel(_game):
            raise SessionCancelled("Stopped")

        game = Copy()
        with self.assertRaises(SessionCancelled):
            self.run_search([game], cancel)
        self.assertTrue(game.closed)

    def test_work_caps_and_partial_prefix(self):
        for field, limit in (("MAX_TICKS", 7), ("MAX_CANDIDATES", 2)):
            with patch.object(explore, field, limit):
                result = self.run_search([Copy(), Copy()])
            self.assertEqual(result["status"], "partial")
            self.assertEqual(result["limit"], "work")
            self.assertEqual(result["inputs"], "-:6")
            self.assertEqual(result["ticks"], 6)

    def test_worker_validates_again_before_search(self):
        for option in ({"depth": 0}, {"depth": 33}, {"ready": 1}, {"progress": True}, {"lower": 1}):
            with self.assertRaises((ValueError, RequestValidationError)):
                explore.validate({**OPTIONS, **option}, PARAMS, MOVES, False)
        with self.assertRaises(RequestValidationError):
            explore.validate(OPTIONS, PARAMS, [([], [], {0xC000: 1})], False)

    def test_merged_holds_keep_ordered_hits_and_ignore_early_until(self):
        options = {**OPTIONS, "targets": [[[0, 2, 3]], [[0, 5, 5]]], "hasUntil": True}
        result = self.run_search([Copy(), Copy()], options=options)
        self.assertEqual(result["inputs"], "-:9")
        self.assertEqual(result["targetFrames"], [2, 5])
        late = {**options, "targets": [[[0, 10, 10]]], "depth": 4}
        self.assertEqual(self.run_search([Copy(), Copy()], options=late)["status"], "partial")

    def test_diverging_waypoint_timing_with_identical_final_values_discards_route(self):
        class Skipped(Copy):
            def tick(self):
                self.memory[0xC000] = {0: 0, 1: 2, 2: 3}.get(self.count, self.count + 1)
                self.count += 1

        replay = Skipped()
        replay.count = 0
        options = {**OPTIONS, "targets": [[[0, 1, 2]]], "hasUntil": True}
        outcome = self.run_search([Copy(), replay], lambda game: game.tick(), options=options)
        self.assertEqual(outcome["status"], "diverged")
        self.assertNotIn("inputs", outcome)
        self.assertNotIn("targetFrames", outcome)

    def test_no_until_with_or_without_exclusion(self):
        params = {**PARAMS, "watch": {"probes": PARAMS["watch"]["probes"], "logs": [0]}}
        options = {**OPTIONS, "targets": [[[0, 9, 9]]], "hasUntil": False}
        found = self.run_search([Copy(), Copy()], options=options, params=params)
        self.assertEqual(found["targetFrames"], [9])
        avoided = self.run_search([Copy(), Copy()], options=options)
        self.assertEqual(avoided["status"], "partial")
        self.assertEqual(avoided["targetFrames"], [])
        self.assertEqual(avoided["inputs"], "-:6")

    def test_invalid_targets_are_rejected_in_the_worker(self):
        for targets in (
            [],
            [[]],
            [[[0, 1]]],
            [[[0, 0, 1]]] * 9,
            *([[term]] for term in ([1, 0, 1], [0, -1, 1], [0, 0, 256], [0, 4, 1], [0, True, 1])),
        ):
            with self.subTest(targets=targets), self.assertRaises((ValueError, RequestValidationError)):
                explore.validate({**OPTIONS, "targets": targets, "hasUntil": True}, PARAMS, MOVES, False)
