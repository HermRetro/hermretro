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
        self.check("emulator_status", {"action": "status"}, {})
        for options in ({"actions": ["status", "doctor"], "checkOnly": True}, {"action": "status", "restart": True}):
            self.check("emulator_status", options, options)
        self.check("emulator_inspect", {"symbol": "x"}, {"view": "memory", "symbol": "x"})
        vram = {"view": "vram", "offset": 0, "length": 64}
        self.check("emulator_inspect", vram, {**vram, "region": "vram"})
        conflict = {**vram, "region": "wram"}
        self.check("emulator_inspect", conflict, conflict)
        for args in ({"region": "wram", "symbol": "hp"}, {"symbol": "hp", "view": "oam"}):
            self.check("emulator_inspect", args, args)

    def test_scale_requests_a_boot_image_unless_the_agent_explicitly_disables_it(self):
        boot = {"romPath": "build/game.gbc", "restart": True, "scale": 2}
        self.check("emulator_run", boot, {**boot, "includeImages": True})
        for conflict in ({"includeImages": False}, {"scale": True}, {"scale": 7}, {"verify": "dark"}):
            options = {**boot, **conflict}
            self.check("emulator_run", options, options)

    def test_empty_route_default_preserves_every_real_assertion(self):
        route = [{"inputs": "a:8 -:24", "expect": {"variables": {"level": 5, "moves": 7}}}]
        args = {"detail": "full", "feedback": True, "includeImages": False, "route": route}
        self.check("emulator_step", {**args, "expect": {}}, args)
        for bad in ({"level": 6}, {"variables": {}}, [], False):
            conflicting = {**args, "expect": bad}
            self.check("emulator_step", conflicting, conflicting)
        step = {"inputs": "-:30", "includeImages": False, "debug": {"variableNames": ["moves"]}}
        self.check("emulator_step", {**step, "feedback": False}, step)
        for other in (True, 0, None, "false"):
            probe = {**step, "feedback": other}
            self.check("emulator_step", probe, probe)

    def test_component_self_envelope_cannot_redirect_or_drop_options(self):
        body = {"names": ["kit:art"]}
        call = {"name": "chromatic_component_add", "arguments": body}
        self.check("component_add", call, body)
        for other in (
            {"name": "chromatic_component_save"},
            {"arguments": {**body, "replace": True}},
            {"arguments": call},
            {"names": ["kit:lettering"]},
            {"arguments": []},
        ):
            malformed = {**call, **other}
            self.check("component_add", malformed, malformed)
        for policy in (Access(engines.HERMRETRO_V3, child=True), Access(engines.HERMRETRO_V3, components=False)):
            with patch.object(scope, "current", return_value=policy):
                self.assertIs(v3_requests.request(call["name"], call, "chat", None), call)

    def test_only_an_explicit_sprite_request_means_oam(self):
        self.check("emulator_inspect", {"sprites": True}, {"view": "oam"})
        for args in ({"sprites": 1}, {"sprites": False}, {"sprites": True, "view": "screen"}):
            self.check("emulator_inspect", args, args)

    def test_route_wait_keeps_the_time_bound_and_any_final_checks(self):
        for key, value in (("ready", 1), ("state", 0), ("speed", -1)):
            leg = {"inputs": "-:180", "expect": {"variables": {"won": 1}}}
            args = {"route": [{**leg, "until": {key: value}}], "scale": 4}
            expected = {**leg, "until": {"variable": key, "equals": value}}
            self.check("emulator_step", args, {"route": [expected], "scale": 4})
        for stop in (
            {"ready": True},
            {"ready": "1"},
            {"ready": 1, "lost": 0},
            {"__proto__": 1},
            {"a b": 1},
            {"scene": 1},
            {"player": 1},
            {"below": 1},
            {"variable": 1},
            {"changes": 1},
            {"variable": "ready", "equals": 1},
            None,
            [],
        ):
            args = {"route": [{"inputs": "-:180", "until": stop}]}
            self.check("emulator_step", args, args)

    def test_graphics_analysis_uses_the_requested_asset_only(self):
        self.check("graphics_analyze", {"path": "art/cover.png"}, {"assetPath": "art/cover.png"})
        args = {"path": "art/cover.png", "assetPath": "art/tiles.png"}
        self.check("graphics_analyze", args, args)
        self.check("graphics_analyze", {}, {})

    def test_script_path_keeps_the_exact_target_and_conflicts_for_validation(self):
        for target in ("scratch/fix.py", "/games/one/art/draw.py", "../outside.py", None):
            self.check("project_script", {"path": target}, {"script": target})
            args = {"path": target, "script": "scratch/run.py"}
            self.check("project_script", args, args)
        self.check("project_script", {}, {})

    def test_raw_byte_ranges_use_one_count_without_truncating_or_changing_banks(self):
        vram = {"view": "vram", "region": "vram", "offset": 0}
        self.check("emulator_inspect", {**vram, "limit": 20}, {**vram, "length": 20})
        self.check("emulator_inspect", {**vram, "limit": 64, "length": 64}, {**vram, "length": 64})
        for region in ("wram", "hram"):
            address = {"region": region, "offset": 336, "length": 40}
            self.check("emulator_inspect", {"view": region, **address}, {"view": "memory", **address})
        self.check(
            "emulator_inspect",
            {"view": "wram", "offset": 12, "bank": 4, "limit": 257},
            {"view": "memory", "region": "wram", "offset": 12, "bank": 4, "length": 257},
        )
        for args in (
            {**vram, "limit": 4, "length": 5},
            {**vram, "limit": True, "length": 1},
            {**vram, "limit": 1, "length": True},
            {**vram, "limit": 4, "region": "wram"},
            {**vram, "limit": 4, "view": "wram"},
            {**vram, "limit": 4, "view": ["vram"]},
            {"view": "oam", "limit": 10},
            {"view": "memory", "symbol": "hp", "limit": 1},
            {"view": "sram", "offset": 0, "limit": 4},
        ):
            self.check("emulator_inspect", args, args)

    def test_cpu_addresses_must_be_inside_the_named_region_without_a_bank(self):
        for region, start, end in (
            ("vram", 0x8000, 0xA000),
            ("wram", 0xC000, 0xE000),
            ("oam", 0xFE00, 0xFEA0),
            ("hram", 0xFF80, 0xFFFF),
        ):
            raw = {"view": "memory", "region": region, "length": 32}
            for offset in (start, start + 32, end - 1):
                self.check("emulator_inspect", {**raw, "offset": offset}, {**raw, "offset": offset - start})
            for offset in (0, start - 1, end, 0xFF40, 0xFFFF):
                args = {**raw, "offset": offset}
                self.check("emulator_inspect", args, args)
            banked = {**raw, "bank": 1, "offset": start}
            self.check("emulator_inspect", banked, banked)

    def test_redundant_step_name_never_changes_the_target_or_removes_other_options(self):
        name = "chromatic_emulator_step"
        step = {"inputs": "right:4 -:6", "debug": {"variableNames": ["cursor"]}}
        self.check("emulator_step", {**step, "name": name}, step)
        invalid = {**step, "startFrame": 0}
        self.check("emulator_step", {**invalid, "name": name}, invalid)
        for args in ({"name": name}, {**step, "name": "chromatic_emulator_run"}, {**step, "name": ["tap"]}):
            self.check("emulator_step", args, args)

    def test_single_assertion_keeps_all_inputs_images_and_probes(self):
        inputs = [{"buttons": ["b"], "frames": 4}, {"buttons": [], "frames": 8}]
        step = {"inputs": inputs, "expect": {"variables": {"peeking": 1}}}
        probes = {"includeImages": True, "feedback": True, "debug": {"variableNames": ["peeking"]}}
        self.check("emulator_step", {**step, **probes}, {"route": [step], **probes})
        self.check(
            "emulator_step",
            {"inputs": ["b:4", "-:8"], "expect": {"peeking": 1}},
            {"route": [{**step, "inputs": "b:4 -:8"}]},
        )
        for other in ({"route": [step]}, {"frames": 12}, {"find": {}}, {"until": {"variable": "peeking"}}):
            args = {**step, **other}
            self.check("emulator_step", args, args)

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
            {"inputs": ["x" * 2048, "y" * 2048]},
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
