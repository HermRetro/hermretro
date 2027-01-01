"""Advisory diagnostics accompany the right replay without changing a verdict or a recording."""

import json
import unittest
from unittest.mock import patch

from backend.hermes import chat_state, playtesting, results
from backend.system import engines
from tests.support import isolated_home

SHA = "a" * 64
OTHER = "b" * 64


class GameQuality(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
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

    def test_v3_opens_with_the_selected_authoring_path(self):
        for foundation in ("runtime", "bare"):
            with self.subTest(foundation=foundation):
                created = self.call(
                    "project_create",
                    {"format": "c"},
                    {"template": "c", "select": True, "foundation": foundation},
                    engine=engines.HERMRETRO_V3,
                )
                notice = created["notice"]
                self.assertIn("README.md and play-routes.json are absent", notice)
                self.assertNotIn("studio.Game", notice)
                for tip in (
                    "hr_run()",
                    "g.helper",
                    "from hermretro import Game",
                    "g.check",
                    "g.build()",
                    "assets/art/make.py",
                ):
                    self.assertEqual(tip in notice, foundation == "runtime", notice)
                for tip in (
                    "src/main.c",
                    '["-:60",{"ready":1}]',
                    "lo0,hi0",
                    "bit 7 left",
                    "bare.md",
                    "src/baked/",
                    "kit:art",
                ):
                    self.assertEqual(tip in notice, foundation == "bare", notice)

    def test_only_v3_gets_text_screen_guidance_once_on_first_build(self):
        for engine in (engines.HERMRETRO_V2, engines.HERMRETRO_V3):
            self.call("project_create", {"format": "c"}, {"template": "c", "select": True}, engine=engine)
            data = {
                "builder": "gbdk",
                "success": True,
                "rom": {"sha256": SHA, "path": "build/game.gbc"},
                "budget": {"fixedRemaining": 72},
            }
            for first in (True, False):
                notice = self.call("rom_build", data, engine=engine)["notice"]
                self.assertIn("72 B", notice)
                for text in ('"view":"screen"', '"view":"symbols"', "feedback:true", '{"romPath":"build/game.gbc"}'):
                    self.assertEqual(text in notice, first and engine == engines.HERMRETRO_V3)

    def test_only_v2_opens_with_legacy_studio_game(self):
        for engine in (engines.HERMRETRO_V2, engines.HERMRETRO, engines.SCRATCH):
            with self.subTest(engine=engine):
                created = self.call("project_create", {"format": "c"}, {"template": "c", "select": True}, engine=engine)
                notice = created.get("notice", "")
                for tip in ("studio.Game", "g.check", "assets/art/make.py"):
                    self.assertEqual(tip in notice, engine == engines.HERMRETRO_V2, notice)

    def test_changed_rom_warns_before_testing_the_previous_session_and_keeps_space_notice(self):
        for engine in (engines.HERMRETRO_V2, engines.HERMRETRO_V3):
            with self.subTest(engine=engine):
                self.call("emulator_run", {"romSha256": SHA}, engine=engine)
                build = {"builder": "gbdk", "success": True, "budget": {"fixedRemaining": 72}}
                for digest in (SHA, OTHER):
                    data = {**build, "rom": {"sha256": digest, "path": "build/game.gbc"}}
                    notice = self.call("rom_build", data, engine=engine)["notice"]
                    self.assertIn("72 B", notice)
                    self.assertEqual(
                        "chromatic_emulator_run" in notice, digest == OTHER and engine == engines.HERMRETRO_V3
                    )
                self.call("emulator_run", {"romSha256": OTHER}, engine=engine)
                self.assertNotIn("chromatic_emulator_run", self.call("rom_build", data, engine=engine)["notice"])

    def test_v2_idle_play_keeps_the_measurement_without_prescribing_controls(self):
        def send(tool, data, args=None):
            return self.call(tool, data, args, engine=engines.HERMRETRO_V2).get("notice", "")

        created = send("project_create", {"format": "c"}, {"template": "c", "select": True, "foundation": "bare"})
        self.assertNotIn("make.py", created)
        self.assertIn("src/main.c", created)
        built = send(
            "rom_build",
            {
                "builder": "gbdk",
                "success": True,
                "rom": {"sha256": SHA, "path": "build/game.gbc"},
                "budget": {"fixedRemaining": 4096},
            },
        )
        self.assertIn("-:60", built)
        self.assertNotIn("tryInput", built)
        send("emulator_run", {"romSha256": SHA})
        gaps = dict(romSha256=SHA, startFrame=120, frames=60, skipped=60, longestGap=60)
        tip = send("emulator_step", {"frame": 180, "inputGaps": gaps}, {"inputs": "-:60"})
        self.assertIn("Expected for passive", tip)
        self.assertEqual(self.summary()["worstInputGaps"]["long"]["skipped"], 60)
        self.assertNotIn("SCORE", self.summary()["layout"])

    def test_v2_route_already_played_the_first_build_and_keeps_space_warnings(self):
        data = {
            "builder": "gbdk",
            "success": True,
            "rom": {"sha256": SHA, "path": "build/game.gbc"},
            "budget": {"fixedRemaining": 72},
            "incremental": {"reused": 0, "compiled": 3},
        }
        for played in (False, True):
            self.call("project_create", {"format": "c"}, {"template": "c", "select": True})
            if played:
                data["routeChecks"] = {"results": [{"name": "go", "status": "played"}]}
            notice = self.call("rom_build", data)["notice"]
            self.assertIn("72 B", notice)
            self.assertEqual("tryInput" in notice, not played)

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

    def test_exploration_is_advisory_and_never_release_evidence(self):
        self.build()
        case = {"romSha256": SHA, "boot": "live", "rows": [[1]]}
        for _ in range(3):
            self.assertNotIn("notice", self.call("emulator_trials", case))
        hint = self.call("emulator_trials", case)["notice"]
        self.assertIn("targets", hint)
        self.assertIn("savePath", hint)
        self.assertNotIn("notice", self.call("emulator_trials", case))

        def explore(status):
            return self.call("emulator_trials", {"romSha256": SHA, "exploration": {"status": status}}, {"explore": {}})

        self.assertIn("Goal not reached", explore("partial")["notice"])
        self.assertIn("No confirmed", explore("diverged")["notice"])
        self.assertIn("chromatic_emulator_step", explore("found")["notice"])
        self.assertNotIn("notice", explore("found"))
        self.assertEqual(self.summary()["copyTrials"], {"live": {"cases": 5}})
        self.assertIn("Unchecked", self.summary()["lastReleaseStart"])

    def test_monitor_notices_and_copy_checks_belong_to_the_build(self):
        self.build()
        self.call("emulator_run", {"romSha256": SHA})
        step = {
            "startFrame": 80,
            "sprites": {"frames": 20, "peak": 14, "frame": 85, "line": 60, "over": 3, "excludedObjects": 1},
            "vsync": {"activeFrames": 19, "longestGap": 1, "firstGaps": [6]},
        }
        monitor = {"steps": [step], "romSha256": SHA}
        result = self.call("emulator_step", {"frame": 100, "monitor": monitor}, {"inputs": "-:20"})
        self.assertIn("Frame 85", result["notice"])
        self.assertIn("frame 87", result["notice"])
        self.assertNotIn("monitor", result["structuredContent"])
        full = self.call("emulator_step", {"frame": 120, "monitor": monitor}, {"inputs": "-:20", "detail": "full"})
        self.assertNotIn("notice", full)
        self.assertEqual(full["structuredContent"]["monitor"], monitor)
        self.assertEqual(self.summary()["sprites"]["overLimit"], 6)
        self.assertIn("Unchecked", self.summary()["lastReleaseStart"])
        test = {"boot": "fresh", "rows": [[123, 2]], "checked": ["release"], "failed": {"release": [0]}}
        self.call("emulator_trials", {**test, "romSha256": OTHER}, {"release": {"stage": 1}})
        self.call("emulator_trials", {**test, "romSha256": SHA, "temporary": True})
        self.assertNotIn("copyTrials", self.summary())
        self.call("emulator_trials", {**test, "romSha256": SHA}, {"release": {"stage": 1}})
        self.assertEqual(self.summary()["lastReleaseStart"]["missed"], 1)
        self.assertIn("humanReview", self.summary())
        self.build(OTHER)
        self.assertNotIn("sprites", self.summary(OTHER))
        self.assertNotIn("copyTrials", self.summary(OTHER))

    def test_slot_hints_and_input_windows_only_for_hermretro_monitors(self):
        self.build()
        self.call("emulator_run", {"romSha256": SHA})
        # Plain C steps can include unmet conditions but don't get the HermRetro monitor.
        plain = {"frame": 40, "route": {"status": "stopped"}}
        self.call("emulator_step", plain)
        self.assertNotIn("routeStops", self.summary())
        self.assertNotIn("followUp", self.summary())
        step = {
            "startFrame": 40,
            "sprites": {
                "frames": 20,
                "peak": 12,
                "frame": 50,
                "line": 84,
                "over": 7,
                "overLineSlots": [24, 25],
                "atRisk": [{"slot": 24, "tile": 36, "bank": 0, "x": 80, "y": 79}],
                "hiddenBlockers": [1],
                "longestOver": 4,
                "overStart": 49,
            },
            "joypad": {
                "activeFrames": 16,
                "longestGap": 3,
                "firstGaps": [2, 7, 8, 9],
                "longestOffset": 7,
                "unpolled": 1,
                "firstUnpolled": {"button": "b", "offset": 8, "frames": 2},
            },
        }
        monitor = {"steps": [step], "romSha256": SHA}
        result = self.call("emulator_step", {**plain, "frame": 60, "monitor": monitor}, {"inputs": "-:8 b:2 -:10"})
        self.assertIn("Frame 50, line 84", result["notice"])
        self.assertIn("OAM [24, 25]", result["notice"])
        self.assertIn("tile 36 bank 0 at (80,79)", result["notice"])
        self.assertIn("OAM [1] vertically", result["notice"])
        self.assertIn("frame 49", result["notice"])
        summary = self.summary()
        self.assertEqual(summary["routeStops"], {"count": 1, "lastFrame": 60})
        self.assertEqual(summary["sprites"]["overStart"], 49)
        self.assertEqual(summary["sprites"]["overLineSlots"], [24, 25])
        pad = summary["copyPacing"]["joypad"]
        self.assertEqual((pad["firstGap"], pad["longestStart"], pad["firstUnpolled"]["frame"]), (43, 48, 49))
        self.assertEqual(len(summary["followUp"]), 3)
        self.build(OTHER)
        self.assertNotIn("followUp", self.summary(OTHER))

    def test_first_risk_has_a_private_optional_picture_separate_from_regular_samples(self):
        from pathlib import Path
        from backend.hermes import image_access

        self.build()
        self.call("emulator_run", {"romSha256": SHA})
        risk = {"frame": 12, "line": 9, "peak": 11, "overLineSlots": [11]}
        sample = {"frames": 30, "frame": 20, "peak": 14, "line": 88, "firstRisk": risk, "over": 2}

        def play(sha=SHA, images=True, *, plan=False):
            data = {"frame": 31, "monitor": {"romSha256": sha, "steps": [{"sprites": sample}]}}
            meta = {"spriteFrame": {"frame": 12, "data": "cGl4ZWxz"}}
            response = {"ok": True, "result": {"structuredContent": data, "_meta": meta}}
            tool = "emulator_replay" if plan else "emulator_step"
            data["romSha256"] = sha
            chat_state.engine_result(tool, {"includeImages": images}, response, **self.ids, project=lambda: None)
            if plan:
                return playtesting.saved(response["result"])
            with image_access.delivering("s"):
                raw = results.encode(response, "chromatic_emulator_step", self.home.base / "frames", True)
            self.assertNotIn("cGl4ZWxz", raw)
            return json.loads(raw)

        self.assertNotIn("spriteFrame", play(OTHER))
        plain = play(images=False)
        self.assertIn("Frame 12, line 9", plain["notice"])
        self.assertNotIn("spriteFrame", plain)
        self.assertEqual(self.summary()["sprites"]["frame"], 20)
        self.assertEqual(self.summary()["sprites"]["firstRisk"], risk)
        self.assertEqual(play(plan=True), [])
        with patch.object(results, "save_images", side_effect=[OSError("disk full"), []]):
            self.assertNotIn("spriteFrame", play())
        result = play()
        self.assertNotIn("images", result)
        self.assertEqual(result["spriteFrame"]["frame"], 12)
        path = Path(result["spriteFrame"]["file"].removeprefix("MEDIA:"))
        self.assertEqual(path.read_bytes(), b"pixels")
        self.assertTrue(image_access.generated("s", path))
        self.assertFalse(image_access.generated("other", path))
        self.assertNotIn("spriteFrame", play())

    def test_temporary_trials_do_not_suggest_real_spawn_or_save_problems(self):
        self.build()
        trial = {
            "romSha256": SHA,
            "rows": [[25]],
            "boot": "retained",
            "checked": ["expect"],
            "failed": {"expect": [0]},
            "warnings": [
                {"case": 0, "frame": 20, "guard": "hp", "before": 4, "after": 2},
                {"case": 0, "hud": {"overlaps": [[0, 1], [1, 2]], "clipped": []}},
            ],
            "warningCount": 2,
        }
        self.call("emulator_trials", {**trial, "temporary": True})
        self.assertNotIn("followUp", self.summary())
        self.call("emulator_trials", trial)
        report = self.summary()
        copy = report["copyTrials"]["retained"]
        self.assertEqual(copy["firstDrop"]["frame"], 20)
        self.assertEqual(copy["firstHud"]["overlaps"], [[0, 1]])
        self.assertIn("retry", " ".join(report["followUp"]))
        self.assertIn("Continue", " ".join(report["followUp"]))
        self.assertNotIn("sprites", report)
