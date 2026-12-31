"""Agent shorthand must preserve the actions and checks the emulator validates."""

import copy
import unittest
from unittest.mock import patch

from backend.hermes import scope, v3_requests
from backend.library import Access
from backend.system import engines


class Requests(unittest.TestCase):
    def effective(self, name, options, engine=engines.HERMRETRO_V3):
        before = copy.deepcopy(options)
        with patch.object(scope, "current", return_value=Access(engine)):
            result = v3_requests.request(name, options, "chat", None)
        self.assertEqual(options, before)
        return result

    def check(self, name, options, wanted):
        tool = "chromatic_" + name
        self.assertEqual(self.effective(tool, options), wanted)

        def wrap(value):
            return {"calls": [{"name": tool, "arguments": value}]}

        self.assertEqual(self.effective("tool_call", wrap(options)), wrap(wanted))
        for engine in (engines.HERMRETRO_V2, engines.MODRETRO, engines.SCRATCH, None):
            self.assertEqual(self.effective(tool, options, engine), options)

    def test_project_and_emulator_reads(self):
        self.check("project_inspect", {}, {"summary": True})
        self.check("project_inspect", {"summary": False}, {"summary": False})
        self.check("emulator_audio", {"view": "channels"}, {})
        self.check("emulator_inspect", {"symbol": "x"}, {"view": "memory", "symbol": "x"})
        vram = {"view": "vram", "offset": 0, "length": 64}
        self.check("emulator_inspect", vram, {**vram, "region": "vram"})
        conflict = {**vram, "region": "wram"}
        self.check("emulator_inspect", conflict, conflict)
        for args in ({"region": "wram", "symbol": "hp"}, {"symbol": "hp", "view": "oam"}):
            self.check("emulator_inspect", args, args)

    def test_full_screen_and_observed_route_shorthands(self):
        self.check(
            "emulator_inspect", {"view": "screen", "detail": "full"}, {"view": "screen", "rect": [0, 0, 160, 144]}
        )
        debug = {"variableNames": ["lit"]}
        probes = {"debug": debug, "sampleCount": 2, "feedback": True, "watch": debug}
        self.check(
            "emulator_step",
            {**probes, "route": [{"inputs": ["a:2", "-:4"], "expect": {"lit": 1}}]},
            {**probes, "route": [{"inputs": "a:2 -:4", "expect": {"variables": {"lit": 1}}}]},
        )
        for name, value in probes.items():
            mixed = {name: value, "route": [{"inputs": "a:2", "watch": debug}]}
            self.check("emulator_step", mixed, mixed)

    def test_symbols_page_without_dropping_the_filter_or_relaxing_other_limits(self):
        page = {"view": "symbols", "offset": 40, "symbol": "score"}
        self.check("emulator_inspect", {**page, "limit": 200}, {**page, "limit": 40})
        for args in ({"view": "oam", "limit": 200}, {**page, "limit": 0}, {**page, "limit": "200"}):
            self.check("emulator_inspect", args, args)

    def test_each_fixed_step_can_check_a_full_page_of_fields(self):
        expected = {f"flag{i}": i for i in range(16)}
        step = {"inputs": "a:2", "expect": expected}
        self.check("emulator_step", {"route": [step]}, {"route": [{**step, "expect": {"variables": expected}}]})
        extra = {"route": [{**step, "expect": {**expected, "one_more": 1}}]}
        self.check("emulator_step", extra, extra)

    def test_compact_inputs_and_observation_selectors(self):
        debug = {"variableNames": ["g_px", "g_py"]}
        options = {"debug": debug, "includeImages": False}
        self.check(
            "emulator_step",
            {**options, "inputs": ["right+a:8", "right:30"]},
            {**options, "inputs": "right+a:8 right:30"},
        )
        route = [{"inputs": "a:3", "expect": {"won": 1, "lost": 0}}, {"inputs": ["-:2", "b:1"]}]
        self.check(
            "emulator_step",
            {"route": route},
            {
                "route": [
                    {"inputs": "a:3", "expect": {"variables": {"won": 1, "lost": 0}}},
                    {"inputs": "-:2 b:1"},
                ]
            },
        )
        step = {"watch": debug, "inputs": "right:12"}
        images = {"includeImages": True, "imageLayout": "contact-sheet", "detail": "compact"}
        self.check("emulator_step", {**images, "route": [step]}, {**images, **step})

    def test_encoded_input_arrays_still_pass_through_schema_and_step_validation(self):
        encoded = '[{"buttons":["left"],"frames":6},{"buttons":[],"frames":2,"sample":true}]'
        inputs = [{"buttons": ["left"], "frames": 6}, {"buttons": [], "frames": 2, "sample": True}]
        self.check("emulator_step", {"inputs": encoded}, {"inputs": inputs})
        self.check("emulator_step", {"inputs": '["a:2","-:1"]'}, {"inputs": "a:2 -:1"})
        for value in (
            "[bad,",
            "[]",
            "[" * 1500 + "]" * 1500,
            " " * 4096 + encoded,
            '[{"unexpected":1}]',
            '[{"buttons":[],"frames":1,"frames":2}]',
        ):
            self.check("emulator_step", {"inputs": value}, {"inputs": value})
        steps = [{"inputs": "a:1,b:1"}] * 16
        self.check("emulator_step", {"route": steps}, {"route": [{"inputs": "a:1 b:1"}] * 16})
        too_many = {"route": steps + steps[:1]}
        self.check("emulator_step", too_many, too_many)

    def test_comma_delimited_presses_preserve_watches_and_empty_entries_are_refused(self):
        watch = {"variableNames": ["dir_cw", "port_now", "gframe"]}
        args = {"inputs": "-:2,b:2,-:2", "watch": watch, "includeImages": False}
        self.check("emulator_step", args, {**args, "inputs": "-:2 b:2 -:2"})
        for text in ("a:1,,b:2", "a:1,   ,b:2", "s:2", "a:1,", "a:1," * 64 + "a:1"):
            args = {"inputs": text}
            self.check("emulator_step", args, args)

    def test_never_drop_an_assertion_or_merge_incompatible_selectors(self):
        step = {"inputs": "a:1", "watch": {"variableNames": ["won"]}}
        for args in (
            {"inputs": []},
            {"inputs": ["", "a:1"]},
            {"inputs": ["a:1", {"buttons": [], "frames": 1}]},
            {"inputs": ["a:1"] * 65},
            {"route": [{**step, "until": {"variable": "x"}}]},
            {"route": [{**step, "watch": {"scene": True}}]},
            {"route": [step, step]},
            {"route": [step], "debug": {}},
            {"route": [step], "savedRoute": "win"},
            {"route": [step], "inputs": "a:1"},
        ):
            self.check("emulator_step", args, args)
        for expect in ({"scene": 1}, {"variables": 1}, {"won": True}, {"bad name": 1}, {"__proto__": 1}):
            args = {"route": [{"inputs": "a:1", "expect": expect}]}
            self.check("emulator_step", args, args)
        call = {"name": "chromatic_emulator_step", "arguments": {"route": [step]}}
        for bad in ({"calls": [call, call]}, {"calls": [None]}, {"calls": "[]"}):
            self.assertIs(self.effective("tool_call", bad), bad)
