"""Model-only play summaries retain all measurements, including misses and warnings."""

import json
import unittest
from unittest.mock import patch

from backend.hermes import catalog
from backend.system import engines


def outgoing(data, *, tool="emulator_trials", engine=engines.HERMRETRO, wrapped=False, **args):
    name = "chromatic_" + tool
    if wrapped:
        name, args = "tool_call", {"calls": [{"name": name, "arguments": args}]}
    raw = json.dumps({"structuredContent": data, "notice": "keep"}, separators=(",", ":"))
    messages = [
        {"type": "function_call", "name": name, "call_id": "1", "arguments": json.dumps(args)},
        {"type": "function_call_output", "call_id": "1", "output": raw},
    ]
    with patch.object(catalog, "_policy", return_value=catalog.Access(engine)):
        answer = catalog.request({"input": messages})["request"]["input"][1]["output"]
    assert messages[1]["output"] == raw
    assert json.loads(answer)["notice"] == "keep"
    return json.loads(answer)["structuredContent"]


class PlayResults(unittest.TestCase):
    def test_only_constant_readouts_fold_and_cases_keep_their_indices(self):
        rows = [[1, 10 + i, 30000, i, -500] for i in range(32)]
        data = {
            "columns": ["hold", "frame", "x:i16", "hp", "y:i16"],
            "rows": rows,
            "failed": {"expect": [0, 31]},
            "warnings": [{"case": 9, "guard": "hp"}],
            "warningCount": 1,
            "temporary": True,
        }
        expected = {
            **data,
            "constants": {"x:i16": 30000, "y:i16": -500},
            "columns": ["hold", "frame", "hp"],
            "rows": [[1, 10 + i, i] for i in range(32)],
        }
        self.assertEqual(outgoing(data, wrapped=True), expected)
        self.assertEqual(outgoing(data), expected)
        self.assertEqual(outgoing(data, detail="full"), data)
        for extra in (
            {"columns": ["x"]},
            {"columns": ["x", "frame", "x", "hp", "y"]},
            {"evidence": []},
            {"observedStart": [[0, 1, 0, 2, 3]]},
            {"rows": rows + [[]]},
        ):
            self.assertEqual(outgoing({**data, **extra}), {**data, **extra})

    def test_debug_values_preserve_zero_and_leave_unrecognized_shapes_intact(self):
        value = {"name": "hp", "value": 0}
        data = {"frame": 90, "debug": {"variables": [value]}, "recordingSpan": {"toActionIndex": 15}}
        self.assertEqual(outgoing(data, tool="emulator_step"), {**data, "debug": {"variables": {"hp": 0}}})
        for engine in (engines.ORIGINAL_C, engines.ORIGINAL):
            self.assertEqual(outgoing(data, tool="emulator_step", engine=engine), data)
        self.assertEqual(outgoing(data, tool="emulator_step", detail="full"), data)
        for values in ([value, value], [{**value, "bank": 1}], [None], [dict(name="hp", value="unreadable")]):
            item = {"debug": {"variables": values}}
            self.assertEqual(outgoing(item, tool="emulator_step"), item)

    def test_route_keeps_live_misses_and_sample_order(self):
        step = {"observed": {"variables": [{"name": "hp", "value": 0}]}, "problem": "expected hp 1"}
        data = {
            "route": {"status": "stopped", "steps": [step]},
            "samples": [{"frame": 100 + i, "inputIndex": i} for i in range(4)],
        }
        short = outgoing(data, tool="emulator_step")
        self.assertEqual(short["sampleFrames"]["inputIndex"], list(range(4)))
        self.assertEqual(short["route"]["steps"], [{"observed": {"variables": {"hp": 0}}, "problem": "expected hp 1"}])
        self.assertEqual(outgoing(data, tool="emulator_step", detail="full"), data)
