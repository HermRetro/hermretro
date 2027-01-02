import unittest
from unittest.mock import patch

from backend import library
from backend.broker import original
from backend.broker.dispatch import worker_options
from backend.broker.lane import Denied
from backend.build import modes
from backend.hermes import authoring
from backend.system import engines, modretro
from tests.backend.broker.bare import bare_broker
from tests.support import isolated_home


class OriginalWorker(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.broker = bare_broker()
        self.broker.node = "node"
        self.manager = self.broker.lanes
        self.lane = self.manager.lane_for(("studio", "trial"), True)
        self.shared = self.enterContext(patch.object(self.manager, "new_engine"))
        self.prepare = self.enterContext(
            patch.object(original.toolchain, "prepare_original", return_value=self.home.base)
        )
        self.worker = self.enterContext(patch.object(original, "EngineProcess")).return_value
        self.worker.list_tools.return_value = (modretro.published(), 1)
        self.worker.ready_seconds = 0.01

    def test_independent_contract_and_restart(self):
        self.assertIs(self.manager.ensure_engine(self.lane, release=engines.of(engines.ORIGINAL).release), self.worker)
        self.worker.alive.return_value = False
        self.manager.ensure_engine(self.lane, release=engines.of(engines.ORIGINAL).release)
        self.assertEqual(self.prepare.call_count, 2)
        with self.assertRaises(Denied):
            self.manager.ensure_engine(self.lane)
        self.shared.assert_not_called()

    def test_original_server_has_no_hardware_or_host_environment(self):
        with patch.dict("os.environ", {"HERMRETRO_CHROMATIC_CLI_DIR": "/cli", "HERMRETRO_RECORDER_SHA256": "recorder"}):
            self.manager.ensure_engine(self.lane, release=engines.of(engines.ORIGINAL).release)
        env = original.EngineProcess.call_args.kwargs["env"]
        self.assertNotIn("CHROMATIC_DEVICE_SKINS", env)
        self.assertFalse(any(name.startswith("HERMRETRO_") for name in env))
        self.assertTrue(env["GB_STUDIO_TOOLCHAIN_ROOT"].endswith("/toolchain"))

    def test_missing_runtime_or_schema_drift_never_falls_back(self):
        self.prepare.side_effect = FileNotFoundError()
        with self.assertRaises(Denied) as error:
            self.manager.ensure_engine(self.lane, release=engines.of(engines.ORIGINAL).release)
        self.assertEqual(error.exception.code, "ORIGINAL_UNAVAILABLE")
        self.prepare.side_effect = None
        self.worker.list_tools.return_value = (modretro.published()[1:], 1)
        with self.assertRaises(Denied) as error:
            self.manager.ensure_engine(self.lane, release=engines.of(engines.ORIGINAL).release)
        self.assertEqual(error.exception.code, "ENGINE_PIN_MISMATCH")
        self.worker.close.assert_called_once()
        self.shared.assert_not_called()

    def test_standalone_contract_describes_the_saved_recipe(self):
        profile = engines.for_creation(engines.ORIGINAL, "gbdk")
        access = library.Access(profile, mode=modes.BUILD, release=engines.of(profile).release)
        schema = authoring.of(profile).schema
        build = schema("chromatic_rom_build", {}, access)["parameters"]["properties"]
        self.assertNotIn("captureDebugArtifacts", build)
        self.assertIn("gbdk.json", build["projectPath"]["description"])
        self.assertFalse(access.permits("rom_build", {"captureDebugArtifacts": True}))
        self.assertFalse(access.permits("emulator_run", {"debugMode": "source"}))
        self.assertTrue(access.permits("emulator_run", {"debugMode": "rom"}))

    def test_all_authoring_commands_are_accounted_for(self):
        setup = {"device", "device_capture", "flash", "play", "setup", "toolchain_prepare"}
        upstream = {tool["name"] for tool in modretro.published()}
        choice = engines.of(engines.ORIGINAL)
        self.assertEqual(upstream - choice.tools, setup | {modretro.extension()["name"]})
        self.assertIn("engine_call", choice.tools)
        access = library.Access(engines.ORIGINAL, mode=modes.BUILD, release=choice.release)
        self.assertTrue(
            access.permits(
                "project_create", {"template": "wrecklight", "templateSourcePath": str(modretro.wrecklight())}
            )
        )
        self.assertFalse(access.permits("project_create", {"template": "wrecklight", "templateSourcePath": "/tmp"}))
        schema = authoring.of(engines.ORIGINAL).schema("chromatic_rom_build", {}, access)
        self.assertIn("sourcePath", schema["parameters"]["properties"])

    def test_studio_advertises_only_supported_calls_and_sends_native_arguments(self):
        access = library.Access(engines.ORIGINAL, mode=modes.BUILD)
        self.assertTrue(access.permits("project_create", {"template": "starter"}))
        self.assertFalse(access.permits("project_create", {"template": "c"}))
        for name in ("flash", "device_capture", "toolchain_prepare", "graphics_grid", "project_resource"):
            self.assertFalse(access.visible("chromatic_" + name))
            self.assertFalse(access.permits(name, {}))
        schema = authoring.of(engines.ORIGINAL).schema("chromatic_project_create", {}, access)
        self.assertEqual(schema["parameters"]["properties"]["template"]["enum"], ["starter", "wrecklight"])
        self.assertEqual(worker_options(access, {}, "rom_build", {}), ({}, {}))
        self.assertFalse(engines.of(engines.ORIGINAL).accepts("project_create", {"template": "c"}))
