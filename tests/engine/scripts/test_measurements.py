"""Game trials measure actual frames, including both ends of an event gap."""

import unittest

from engine.scripts.emulator_worker.measurements import Measurements, validate
from engine.scripts.emulator_worker.protocol import RequestValidationError


class TestMeasurements(unittest.TestCase):
    def test_measurements_capture_landing_danger_and_gaps(self):
        roles = ["x", "y", "cx", "cy", "ground", "alert", "attack", "event", "health", "late", "overflow"]
        spec = dict(signals={role: i for i, role in enumerate(roles)}, landing=[12, 24])
        validate(spec, len(roles))
        data = [10, 50, 0, 0, 0, 0, 0, 0, 5, 65535, 0]
        tracker = Measurements(spec, data, 10)
        for frame in range(11, 111):
            if frame == 14:
                data[5] = data[7] = 1
            if frame == 20:
                data[4] = data[6] = 1
                data[0] = 22
            if frame in (21, 29, 83):
                data[8] -= 1
            if frame == 35:
                data[7] = 2
                data[9] = 1
            if frame == 65:
                data[0] = 180
                data[10] = 3
            tracker.sample(data, frame)
        result = tracker.finish(110)
        self.assertEqual(result["event"], dict(count=2, first=14, shortestGap=21, longestGap=75))
        self.assertEqual(result["reaction"], {"from": 14, "frames": 6})
        self.assertEqual(result["tightestLanding"], dict(frame=20, x=22, margin=2))
        self.assertEqual(result["outsideFrames"], 46)
        self.assertEqual(result["firstOverflow"], 65)
        self.assertEqual(result["damage"]["count"], 3)
        self.assertEqual(result["worst60"], {"from": 21, "hits": 2})
        self.assertEqual(result["late"], 2)

    def test_validation_rejects_unknown_signals_and_invalid_indices(self):
        valid = dict(signals={"ground": 0, "x": 1}, landing=[0, 100])
        for spec in [
            None,
            dict(valid, extra=0),
            dict(valid, signals={"x": 1}),
            dict(valid, signals={"x": -1, "ground": 1}),
            dict(valid, signals={"x": 2, "ground": 1}),
            dict(valid, signals={"x": True, "ground": 0}),
            dict(valid, signals={"extra": 0}),
            dict(valid, landing=[100, 0]),
        ]:
            with self.subTest(spec=spec), self.assertRaises((RequestValidationError, ValueError)):
                validate(spec, 2)
