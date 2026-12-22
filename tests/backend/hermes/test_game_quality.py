"""Advisory diagnostics accompany the right replay without changing a verdict or a recording."""

import json
import unittest

from backend.hermes import chat_state, playtesting, results
from tests.support import isolated_home

SHA = "a" * 64
OTHER = "b" * 64


class GameQuality(unittest.TestCase):
    def setUp(self):
        isolated_home(self)
        chat_state.reset()
        self.addCleanup(chat_state.reset)
        self.ids = {"session_id": "s", "conversation_id": "c"}

    def call(self, tool, data, args=None, error=False, **extra):
        response = {"ok": True, "result": {"structuredContent": data, "isError": error}, **extra}
        chat_state.engine_result(tool, args or {}, response, **self.ids, project=lambda: None)
        return json.loads(results.encode(response, "chromatic_" + tool, None, False))

    def build(self, sha=SHA, free=75):
        return self.call(
            "rom_build",
            {
                "builder": "gbdk",
                "success": True,
                "rom": {"sha256": sha},
                "budget": {"fixedRemaining": 6397, "tightestSwitchable": {"bank": 1, "remaining": free}},
            },
        )

    def summary(self, sha=SHA):
        engine = playtesting.Engine(self.ids)
        return engine.payload({"rom": sha}).get("sessionDiagnostics")

    def step(self, *buttons):
        return self.call("emulator_step", {"frame": 20}, {"buttons": list(buttons), "frames": 3}).get("notice")

    def test_scanline_hint_requires_measured_overflow(self):
        for peak in (10, 11):
            summary = {"peakObjects": peak, "overLimitScanlines": 4 if peak > 10 else 0}
            answer = self.call("emulator_inspect", {"view": "oam", "scanlineSummary": summary})
            self.assertEqual("11/10" in answer.get("notice", ""), peak > 10)

    def test_first_action_offer_survives_compile_failure_but_is_not_repeated(self):
        self.assertNotIn("notice", self.call("project_create", {}, {"template": "starter", "select": True}))
        created = self.call("project_create", {"projectRoot": "/game"}, {"template": "c", "select": True})
        self.assertIn("one real mechanic", created["notice"])
        self.call("rom_build", {"success": False})
        data = {
            "success": True,
            "builder": "gbdk",
            "rom": {"sha256": SHA, "path": "game.gbc"},
            "budget": {"fixedRemaining": 128},
        }
        notice = self.call("rom_build", data)["notice"]
        self.assertIn("chromatic_emulator_step", notice)
        self.assertIn("128 B", notice)
        self.assertNotIn("chromatic_emulator_step", self.call("rom_build", data)["notice"])

    def test_profile_is_scoped_to_the_rom_and_never_counts_as_a_tap(self):
        self.build()
        profile = {"frames": 60, "joypad": {"activeFrames": 30}, "render": [{"calls": 900}]}
        self.call("emulator_input_test", {"romSha256": SHA, "profile": profile})
        summary = self.summary()
        self.assertIn("Unmeasured", summary["input"])
        self.assertEqual(summary["lastProfile"], {"frames": 60, "joypad": {"activeFrames": 30}})
        self.build(OTHER)
        self.assertNotIn("lastProfile", self.summary(OTHER))

    def test_hints_are_contextual_and_bounded_across_rebuilds(self):
        self.build()
        self.call("emulator_run", {"romSha256": OTHER})
        self.assertIsNone(self.step("a"))
        self.call("emulator_run", {"romSha256": SHA})
        self.assertIsNone(self.step("start"))
        tip = self.step("b")
        self.assertIn('chromatic_emulator_input_test {"button":"b"', tip)
        self.assertIn("route", self.step())
        self.assertIsNone(self.step("a"))
        self.build(OTHER)
        self.call("emulator_run", {"romSha256": OTHER})
        for _ in range(6):
            self.assertIsNone(self.step("b"))

    def test_route_users_are_not_prompted_to_batch_or_repeat_probes(self):
        self.build()
        self.call("emulator_run", {"romSha256": SHA})
        self.call("emulator_input_test", {"romSha256": SHA, "missedOffsets": [], "hold": 1})
        route = [{"inputs": [{"buttons": ["a"], "frames": 8}]}]
        self.assertNotIn("notice", self.call("emulator_step", {"frame": 8}, {"route": route}))
        for _ in range(4):
            self.assertIsNone(self.step("a"))

    def test_observations_follow_rom_and_chat_even_through_replay_and_compaction(self):
        self.assertIn("75 B", self.build()["notice"])
        self.assertIn("Unmeasured", self.summary()["input"])
        self.assertIn("layout", self.summary()["layout"])
        data = {"romSha256": SHA, "missedOffsets": [1, 4], "inconclusiveOffsets": [3], "hold": 1}
        self.call("emulator_input_test", data, error=True)
        self.call("emulator_input_test", {**data, "romSha256": OTHER})
        notice = self.call("emulator_input_test", data, notice="Existing.")["notice"]
        self.assertIn("Existing.", notice)
        self.assertIn("hold:2", notice)
        self.call("emulator_input_test", {"romSha256": SHA, "missedOffsets": [], "hold": 2})
        self.call(
            "emulator_observe",
            {"romSha256": SHA, "layout": {"clipped": [{"index": 0, "right": 24}], "overlaps": [[0, 1]]}},
        )
        self.build()
        self.call("emulator_close", {})
        self.assertIsNone(self.summary(OTHER))
        self.assertIsNone(chat_state.quality("child", "different", SHA))
        chat_state.compacted(old_session_id="s", session_id="next")
        self.ids = {"session_id": "next", "conversation_id": ""}
        review = self.summary()
        self.assertEqual(
            review,
            {
                "lowBankFreeBytes": {"1": 75},
                "input": {"tests": 2, "missed": 2, "inconclusive": 1},
                "layout": {"samples": 1, "clipped": 1, "overlaps": 1},
            },
        )
        replay = {"ok": True, "rom": {"sha256": SHA}, "checks": [{"id": "A", "result": "passed"}]}
        self.assertEqual(playtesting.Engine(self.ids).payload(replay), {**replay, "sessionDiagnostics": review})
        self.build(OTHER, free=1200)
        self.assertIsNone(self.summary())
        self.assertNotIn("lowBankFreeBytes", self.summary(OTHER))
        self.assertIn("Unmeasured", self.summary(OTHER)["input"])

    def test_layout_guidance_once_on_observe_only_for_the_running_build(self):
        self.build()
        self.call("emulator_run", {"romSha256": OTHER})
        self.assertNotIn("notice", self.call("emulator_observe", {"frame": 9}))
        self.call("emulator_run", {"romSha256": SHA})
        self.assertIn("layout", self.call("emulator_observe", {"frame": 10})["notice"])
        self.assertNotIn("notice", self.call("emulator_observe", {"frame": 11}))

    def test_staging_is_advisory_and_does_not_overwrite_live_bank_data(self):
        self.assertNotIn("notice", self.build(free=257))
        staged = {"success": True, "budget": {"banks": [{"bank": 0, "remaining": 256}]}}
        self.assertIn("256 B", self.call("c_check", staged)["notice"])
        self.assertNotIn("lowBankFreeBytes", self.summary())
        self.call("project_select", {"projectRoot": "/different"})
        self.assertIsNone(self.summary())
        self.call("rom_build", {"success": True, "builder": "gb-studio-cli", "rom": {"sha256": SHA}})
        self.call("emulator_run", {"romSha256": SHA})
        self.assertIsNone(self.step("a"))
        self.assertIsNone(self.summary())

    def test_gap_warning_once_per_severity_and_scoped_to_rom(self):
        self.build()
        trial = {"button": "right", "variable": "x:i16", "passed": True, "missedOffsets": [], "hold": 2}
        self.call("emulator_run", {"romSha256": SHA, "inputCheck": trial})

        def gap(skipped, longest=1):
            sample = {"startFrame": 200, "frames": 60, "skipped": skipped, "longestGap": longest, "firstGap": 2}
            answer = self.call(
                "emulator_step", {"frame": 260, "inputGaps": {**sample, "romSha256": SHA}}, {"inputs": "right:60"}
            )
            self.assertNotIn("inputGaps", answer["structuredContent"])
            return answer.get("notice", "")

        self.assertIn("intentional transitions", gap(25, 20))
        warning = gap(4)
        self.assertIn("4/60", warning)
        self.assertIn('"variable":"x:i16"', warning)
        self.assertNotIn("joypad", gap(6))
        self.assertEqual(self.summary()["worstInputGaps"]["short"]["skipped"], 6)
        self.assertIn("longest 2", gap(3, 2))
        self.assertNotIn("joypad", gap(7))
        self.assertEqual(self.summary()["input"]["tests"], 1)
        self.build(OTHER)
        self.assertNotIn("worstInputGaps", self.summary(OTHER))

    def test_large_bank_recovery_offered_once(self):
        failure = {"builder": "gbdk", "success": False, "diagnostics": [{"code": "ROM_BANK_OVERFLOW"}]}
        self.assertIn("chromatic_project_script", self.call("rom_build", failure)["notice"])
        self.assertNotIn("notice", self.call("rom_build", failure))
