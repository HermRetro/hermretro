import os
import unittest
from unittest import mock

from backend.hermes import host as hermes_host
from backend.system import host_os
from backend.system import fingerprint, paths
from backend.toolchain import provision
from backend.setup.profile import studio_profile
from backend.setup import rpcs as setup_rpcs
from backend.system import flags as experiments
from tests.support import CTX, FakeBrokerClient, HomeCase


class NodeArchitecture(unittest.TestCase):
    def report(self, machine, node):
        with (
            mock.patch.object(
                host_os,
                "describe",
                return_value={"system": "darwin", "machine": machine, "rosetta": False, "supported": True},
            ),
            mock.patch.object(provision, "node_platform", return_value=node),
        ):
            return setup_rpcs._platform_report()

    def test_an_intel_node_on_apple_silicon_is_reported_and_not_qualified(self):
        report = self.report("arm64", ("darwin", "x64"))
        self.assertEqual(report["node_arch"], "x64")
        self.assertFalse(report["qualified"])

    def test_a_matching_or_unknown_node_is_fine(self):
        self.assertTrue(self.report("arm64", ("darwin", "arm64"))["qualified"])
        self.assertTrue(self.report("arm64", None)["qualified"])


class DoctorReadiness(HomeCase):
    def test_missing_installer_does_not_trigger_repair_but_missing_play_dependencies_do(self):
        components = [
            {"id": name, "status": "ready"} for name in ("node", "runtime", "cli", "gbdk", "python", "pyboy", "pillow")
        ]
        components.append({"id": "uv", "status": "missing", "detectionEvidence": ["absent"]})
        tasks = {"projectBuild": {"ready": True}, "play": {"ready": True}}
        broker = FakeBrokerClient(
            {"ok": True, "result": {"structuredContent": {"components": components, "tasks": tasks}}}
        )
        with mock.patch.object(hermes_host, "ensure_broker", return_value=broker):
            doctor = setup_rpcs.rpc_doctor(CTX)
            healthy = doctor({})
            self.assertEqual(healthy["missing_required"], [])
            self.assertTrue(healthy["components"][-1]["optional"])
            self.assertEqual(healthy["components"][-1]["detail"], "")
            components[-2]["status"] = "missing"
            tasks["play"]["ready"] = False
            self.assertEqual(doctor({})["missing_required"], ["pillow"])


class UpdatedOnDisk(HomeCase):
    def test_only_the_installing_home_can_confirm_catalog_provenance(self):
        owner = hermes_host.profile_home()
        installed = owner / "plugins" / "hermretro"
        status = setup_rpcs.rpc_status(CTX)
        with (
            mock.patch.object(paths, "PLUGIN_ROOT", installed),
            mock.patch.object(setup_rpcs.api, "follows_catalog", return_value=True) as lookup,
        ):
            self.assertTrue(status({"catalog_only": True})["follows_catalog"])
            with mock.patch.object(hermes_host, "profile_home", return_value=owner / "profiles" / "other"):
                self.assertEqual(status({"catalog_only": True}), {"ok": True, "follows_catalog": False})
            lookup.assert_called_once_with(installed.resolve())

    def test_restart_only_checks_both_identities_without_profile_or_tool_discovery(self):
        status = setup_rpcs.rpc_status(CTX)
        params = {"sync": False, "restart_only": True}
        with mock.patch.object(setup_rpcs.node_discovery, "find_node", side_effect=AssertionError):
            self.assertEqual(status(params), {"ok": True, "restart_needed": False})
            with mock.patch.object(fingerprint, "code_fingerprint", return_value="changed"):
                self.assertTrue(status(params)["restart_needed"])
            with mock.patch.object(paths, "ENGINE_IDENTITY", "old"):
                self.assertTrue(status(params)["restart_needed"])

    def test_activation_reads_the_page_stamp_without_starting_the_toolchain(self):
        status = setup_rpcs.rpc_status(CTX)
        with mock.patch.object(setup_rpcs.node_discovery, "find_node", side_effect=AssertionError):
            identity = status({"activation_only": True})
            self.assertTrue(identity["ok"])
            self.assertFalse(identity["restart_needed"])
            self.assertEqual(identity["process"], os.getpid())
            self.assertRegex(identity["desktop_build"], r"^\d+\.\d+\.\d+:[a-f0-9]{64}$")
            bundle = (paths.PLUGIN_ROOT / "desktop" / "plugin.js").read_text()
            self.assertIn(identity["desktop_build"], bundle)
            self.assertNotIn("__HERMRETRO_DESKTOP_BUILD__", bundle)
            self.assertIsNone(setup_rpcs.desktop.desktop_build(paths.PLUGIN_ROOT / "missing"))

    def test_status_says_when_hermes_must_restart(self):
        status = setup_rpcs.rpc_status(CTX)
        self.assertFalse(status({})["restart_needed"])
        self.assertEqual(status({})["plugin"]["root"], str(paths.PLUGIN_ROOT))  # with it, where the code came from
        self.assertEqual(status({})["plugin"]["home"], str(paths.hermretro_home()))
        with mock.patch.object(fingerprint, "code_fingerprint", return_value="changed-on-disk"):
            self.assertTrue(status({})["restart_needed"])
        # Loaded across an engine change: the fingerprint it recorded is the new engine's, its identity the old one.
        with mock.patch.object(paths, "ENGINE_IDENTITY", "loadedbefore"):
            self.assertTrue(status({})["restart_needed"])

    def test_status_says_which_feature_flags_are_on(self):
        self.assertEqual(setup_rpcs.rpc_status(CTX)({})["flags"], [])
        with mock.patch.object(experiments, "read", return_value=experiments.Selection(("benchmark",))):
            self.assertEqual(setup_rpcs.rpc_status(CTX)({})["flags"], ["benchmark"])

    def test_status_ignores_legacy_sync_flag(self):
        status = setup_rpcs.rpc_status(CTX)
        studio = self.base / "hermes" / "profiles" / "hermretro"
        plugins = studio / "plugins"
        plugins.mkdir(parents=True)
        link = plugins / "example"
        link.symlink_to(self.base / "my-provider")
        settings = studio / "config.yaml"
        settings.write_text("model: studio\n")
        (plugins / paths.PLUGIN_ID).mkdir()
        (plugins / paths.PLUGIN_ID / "plugin.yaml").touch()
        marker = studio / studio_profile.MARKER
        marker.parent.mkdir(parents=True, exist_ok=True)
        marker.write_text('{"from_profile":"default"}')
        self.assertTrue(studio_profile.is_finished(studio))
        with (
            mock.patch.object(studio_profile, "studio_dir", return_value=studio),
            mock.patch.object(studio_profile.hermes_api, "profile_is_deleted", return_value=False),
            mock.patch.object(studio_profile.hermes_api, "profile_has_identity", return_value=True) as lookup,
            mock.patch("threading.Thread.start", side_effect=AssertionError("background sync")),
        ):
            for params in ({"sync": False}, {}, {"sync": True}):
                looked = status(params)
                lookup.assert_not_called()
                self.assertEqual((looked["plugin"]["root"], looked["restart_needed"]), (str(paths.PLUGIN_ROOT), False))
                self.assertEqual(settings.read_text(), "model: studio\n")
                self.assertEqual(link.readlink(), self.base / "my-provider")
                self.assertEqual(set(studio.iterdir()), {plugins, settings, studio / "plugin-data"})
