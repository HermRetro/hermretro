"""The optional comparison runs in isolation and rejects drift without needing a plugin installation here."""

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
            mock.patch.dict(exercise.__globals__, create=mock.Mock(return_value={}), author=mock.Mock(return_value={})),
            mock.patch.dict(exercise.__globals__, EngineProcess=mock.MagicMock(), check_catalog=mock.Mock()),
            mock.patch("shutil.which", return_value="/usr/bin/node"),
        ):
            worker = exercise.__globals__["EngineProcess"]
            worker.return_value.__enter__.return_value.list_tools.return_value = ([], 1)
            for local in (False, True):
                exercise(self.home.base, None, local=local)
            original, local = [call.kwargs["env"] for call in worker.call_args_list]
        self.assertNotEqual(original["HOME"], local["HOME"])
        for env in (original, local):
            self.assertNotIn("HERMES_HOME", env)
            self.assertEqual(env["HOME"], env["GB_STUDIO_TOOLCHAIN_ROOT"])
            self.assertEqual(Path(env["GB_STUDIO_WORKSPACE_ROOT"]).parent, Path(env["HOME"]))
            self.assertFalse(Path(env["HOME"]).exists())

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
