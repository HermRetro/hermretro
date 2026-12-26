"""The optional comparison runs in isolation and rejects drift without needing a plugin installation here."""

import hashlib
import json
import runpy
import sys
import unittest
from pathlib import Path
from unittest import mock

from tests.support import isolated_home


class CompareModRetro(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        script = Path(__file__).resolve().parents[3] / "tools/engine/compare_modretro.py"
        with mock.patch.object(sys, "path", sys.path.copy()):
            self.driver = runpy.run_path(str(script))

    def test_checks_original_contract_and_local_availability_separately(self):
        check = self.driver["check_catalog"]
        pin = json.loads(self.driver["PIN"].read_text())
        check([{**tool, "annotations": {}} for tool in pin], local=False)
        changed = [{**pin[0], "inputSchema": {}}, *pin[1:]]
        with self.assertRaisesRegex(ValueError, pin[0]["name"]):
            check(changed, local=False)
        with self.assertRaisesRegex(ValueError, "order"):
            check(pin[::-1], local=False)
        local = [{"name": row["name"]} for row in pin if row["name"] != "native_graphics_update"]
        check(local, local=True)
        with self.assertRaisesRegex(ValueError, local[0]["name"]):
            check(local[1:], local=True)

    def test_only_local_worker_receives_mode_and_defaults(self):
        engine = mock.Mock()
        engine.call_tool.return_value = {"structuredContent": {}}
        for local in (False, True):
            call = self.driver["call_server"](engine, local=local)
            call("emulator_step", buttons=["left"], frames=24)
            expected = {"buttons": ["left"], "frames": 24}
            if local:
                expected.update(detail="full", sampleCount=4)
            engine.call_tool.assert_called_with(
                "emulator_step", expected, meta={"hermretro/modretro": True} if local else None
            )
        engine.call_tool.return_value = {"structuredContent": {"code": "STALE_PROJECT"}, "isError": True}
        with self.assertRaisesRegex(ValueError, "STALE_PROJECT"):
            call("scene_apply")
        self.assertEqual(call("scene_apply", expect_error=True)["code"], "STALE_PROJECT")

    def test_different_homes_per_server_and_no_inherited_user_configuration(self):
        exercise = self.driver["exercise"]
        with (
            mock.patch.dict(
                exercise.__globals__,
                scenarios=mock.Mock(return_value={}),
                reopen=mock.Mock(return_value={}),
                require_coverage=mock.Mock(),
                EngineProcess=mock.MagicMock(),
                check_catalog=mock.Mock(),
            ),
            mock.patch("shutil.which", return_value="/usr/bin/node"),
        ):
            worker = exercise.__globals__["EngineProcess"]
            worker.return_value.__enter__.return_value.list_tools.return_value = ([], 1)
            for local in (False, True):
                exercise(self.home.base, None, local=local)
            original, reopened_original, local, reopened_local = [call.kwargs["env"] for call in worker.call_args_list]
        self.assertEqual(original, reopened_original)
        self.assertEqual(local, reopened_local)
        self.assertNotEqual(original["HOME"], local["HOME"])
        for env in (original, local):
            self.assertNotIn("HERMES_HOME", env)
            self.assertEqual(env["HOME"], env["GB_STUDIO_TOOLCHAIN_ROOT"])
            self.assertEqual(Path(env["GB_STUDIO_WORKSPACE_ROOT"]).parent, Path(env["HOME"]))
            self.assertFalse(Path(env["HOME"]).exists())

    def test_requires_every_applicable_tool_with_and_without_a_compiler(self):
        excluded = {"device", "device_capture", "play", "setup", "flash", "native_graphics_update", "toolchain_prepare"}
        self.assertEqual(self.driver["EXCLUDED"], excluded)
        tools = {row["name"] for row in json.loads(self.driver["PIN"].read_text())} - excluded
        authoring = tools - self.driver["TOOLCHAIN"]
        coverage = self.driver["require_coverage"]
        coverage(tools, self.home.base)
        coverage(authoring, None)
        with self.assertRaisesRegex(ValueError, "web_preview"):
            coverage(tools - {"web_preview"}, self.home.base)
        with self.assertRaisesRegex(ValueError, "scene_create"):
            coverage(authoring - {"scene_create"}, None)

    def test_blocks_excluded_operations_and_only_counts_successful_calls(self):
        engine = mock.Mock()
        reached = set()
        call = self.driver["call_server"](engine, False, reached)
        for tool in self.driver["EXCLUDED"]:
            with self.subTest(tool=tool), self.assertRaisesRegex(ValueError, "excluded"):
                call(tool)
        engine.call_tool.assert_not_called()
        engine.call_tool.return_value = {"structuredContent": {"success": False, "error": "no export"}}
        call("web_build", expect_error=True, cacheOnly=True)
        self.assertEqual(reached, set())
        engine.call_tool.return_value = {"structuredContent": {"success": True}}
        call("web_build")
        self.assertEqual(reached, {"web_build"})

    def test_blank_game_must_move_stop_and_turn(self):
        def movement(xs):
            replies = [{"outputPath": "blank.gbc"}, {}]
            for frame, x in enumerate(xs):
                replies.extend([{"frame": frame}, {"objects": [{"x": x, "y": 8}]}])
            return self.driver["blank_movement"](mock.Mock(side_effect=[*replies, {}]))

        route = movement([4, 24, 24, 17])
        self.assertEqual(route[2]["player"], [{"x": 24, "y": 8}])
        for bad in ([4, 4, 4, 1], [4, 24, 25, 17], [4, 24, 24, 24]):
            with self.subTest(bad=bad), self.assertRaisesRegex(ValueError, "boundary"):
                movement(bad)

    def test_every_blank_game_has_a_playthrough_when_the_compiler_is_available(self):
        scenarios = self.driver["scenarios"]
        games = ("TOPDOWN", "PLATFORM", "ADVENTURE", "SHMUP", "POINTNCLICK")
        stubs = {
            name: mock.Mock(return_value={})
            for name in ("play", "blank_movement", "create", "gameplay", "workshop", "author", "recording", "web")
        }
        call = mock.Mock(return_value=dict(mode="local", readinessBasis="", requestedTasks=[], ready=True))
        with mock.patch.dict(scenarios.__globals__, stubs), mock.patch("shutil.copyfile"):
            scenarios(call, self.home.base, None)
            stubs["gameplay"].assert_not_called()
            trace = scenarios(call, self.home.base, self.home.base / "toolchain")
        self.assertEqual(stubs["gameplay"].call_args_list, [mock.call(call, self.home.base / k, k) for k in games])
        self.assertEqual({key for key in trace if key.endswith(" gameplay")}, {f"{k} gameplay" for k in games})

    def test_preview_recovery_checks_build_identity_and_listener_replacement(self):
        rom = self.home.base / "game.gbc"
        rom.write_bytes(b"cartridge")
        digest = hashlib.sha256(rom.read_bytes()).hexdigest()

        def status(listener, sha256):
            return {
                "identity": {"romSha256": sha256},
                "preview": {"listenerId": listener, "kind": "web", "listening": True, "closureState": "open"},
                "players": [],
            }

        def preview(listener, sha256):
            call = mock.Mock(
                side_effect=[
                    {"success": False, "cached": False, "error": "no cache"},
                    {"romPath": str(rom), "builder": "gbstudio", "cached": False, "success": True},
                    {"cached": True},
                    status(1, digest),
                    {"states": []},
                    {"code": "NO_VIEW"},
                    {"closed": True, "hadActiveListener": True, "exportRetained": True},
                    {"success": True, "cached": True},
                    status(listener, sha256),
                    {},
                ]
            )
            return self.driver["web"](call)

        self.assertEqual(preview(2, digest)["missing view"], "NO_VIEW")
        for listener, sha256 in ((1, digest), (2, "stale")):
            with self.subTest(listener=listener), self.assertRaisesRegex(ValueError, "verified build"):
                preview(listener, sha256)

    def test_frame_comparison_ignores_build_stamps_and_checks_the_loaded_rom(self):
        def trace(stamp, pixels, loaded):
            rom = {
                "valid": True,
                "sha256": stamp,
                "colorMode": "gbc",
                "sizeBytes": 32768,
                "mapper": "ROM",
                "declaredRamSizeBytes": 0,
            }
            steps = []
            for n, buttons in enumerate((["right"], ["left"], ["a"], [])):
                samples = [
                    {"frame": 126 + n * 24 + i * 6, "rgbaSha256": pixels, "sampledButtons": buttons} for i in range(4)
                ]
                steps.append({"romSha256": loaded, "samples": samples})
            call = mock.Mock(
                side_effect=[
                    {"outputPath": "game.gbc", "rom": rom},
                    rom,
                    {"frame": 120, "cgb": True, "romSha256": stamp, "debugMode": "rom"},
                    *steps,
                    {},
                ]
            )
            return self.driver["play"](call)

        compare = self.driver["compare"]
        first = trace("a", "same", "a")
        self.assertEqual(compare(first, trace("b", "same", "b")), {})
        self.assertEqual(set(compare(first, trace("b", "other", "b"))), {"right", "left", "a", "neutral"})
        with self.assertRaisesRegex(ValueError, "intended ROM"):
            trace("b", "same", "a")
