from pathlib import Path
import sys
import types
import unittest
from unittest import mock

from backend.hermes import api
from tests.support import isolated_home


class HermesNames(unittest.TestCase):
    def test_wait_only_reports_a_pass_that_hermes_observed(self):
        for busy, ready in [(False, True), (True, True), (True, False)]:

            def install(wait, *, on_wait, busy=busy, ready=ready):
                self.assertEqual(wait, 30)
                if busy:
                    on_wait()
                return ready

            module = types.SimpleNamespace(wait_out_other_pass=install)
            with (
                self.subTest(busy=busy, ready=ready),
                mock.patch.dict(sys.modules, {"hermes_cli.default_plugins": module}),
            ):
                self.assertEqual(api.wait_for_plugin_install(), (ready, busy))

    def test_install_readiness_must_be_explicit(self):
        with mock.patch.dict(sys.modules, {"hermes_cli.default_plugins": None}):
            with self.assertRaisesRegex(RuntimeError, "readiness"):
                api.wait_for_plugin_install()
        module = types.SimpleNamespace(wait_out_other_pass=lambda *_args, **_kwargs: "unknown")
        with mock.patch.dict(sys.modules, {"hermes_cli.default_plugins": module}):
            self.assertEqual(api.wait_for_plugin_install(), (False, False))

    def test_catalog_detection_requires_a_reviewed_pin(self):
        read = mock.Mock()
        module = types.SimpleNamespace(catalog_install_record=read)
        with mock.patch.dict(sys.modules, {"hermes_cli.plugins_cmd_catalog": module}):
            for pin in (None, "", 1, "manual", "z" * 40, "a" * 39):
                read.return_value = {"catalog_name": "studio", "pin": pin}
                self.assertFalse(api.follows_catalog("installed"))
            read.return_value = {"pin": "a" * 40, "sha": "b" * 40}
            self.assertFalse(api.follows_catalog("installed"))
            read.return_value["catalog_name"] = "studio"
            self.assertTrue(api.follows_catalog("installed"))  # annotated tag
            read.side_effect = OSError("unavailable")
            self.assertFalse(api.follows_catalog("installed"))

    def test_standalone_cleanup_can_distinguish_missing_hermes_from_a_broken_home(self):
        with mock.patch.dict(sys.modules, {"hermes_cli.config": None}):
            self.assertIsNone(api.default_hermes_root())
            with self.assertRaises(ImportError):
                api.profile_dir("hermretro")
        with mock.patch.object(api, "_stores") as stores:
            stores.return_value.root.return_value.home = Path("relative")
            with self.assertRaises(ValueError):
                api.profile_dir("hermretro")

    def test_operations_files_use_the_serving_profiles_scratch_only(self):
        home = isolated_home(self)
        profile = home.base / "profiles/other"
        scratch = profile / "cache/scratch"
        with mock.patch.object(api, "_services", types.SimpleNamespace(profile_home=profile)):
            self.assertIsNone(api.scratch_dir())
            self.assertFalse(scratch.exists())
            scratch.mkdir(parents=True)
            self.assertEqual(api.scratch_dir(), scratch)
        with mock.patch.object(api, "_services", None):
            self.assertIsNone(api.scratch_dir())

    def test_raw_settings_do_not_mask_read_errors_or_supply_host_defaults(self):
        profile = isolated_home(self).base
        with mock.patch.object(api, "_stores") as stores:
            store = stores.return_value.for_home.return_value
            store.read_unbuffered.side_effect = ({}, {"custom": False}, PermissionError())
            self.assertEqual(api.read_profile_config(profile), {})
            self.assertEqual(api.read_profile_config(profile), {"custom": False})
            with self.assertRaises(PermissionError):
                api.read_profile_config(profile)
            stores.return_value.for_home.assert_called_with(profile)
            store.read.assert_not_called()

    def test_store_methods_are_checked_even_when_the_class_is_present(self):
        config = types.SimpleNamespace(ConfigStore=types.SimpleNamespace(active=print))
        with mock.patch.dict(sys.modules, {"hermes_cli.config": config}), mock.patch.object(api, "USED", ()):
            self.assertIn("hermes_cli.config.ConfigStore.patch_keys", api.missing())

    def test_only_confirmed_native_vision_accepts_images(self):
        probe = mock.Mock()
        module = types.SimpleNamespace(media=types.SimpleNamespace(accepts_images=probe))
        with mock.patch.object(api, "_services", module):
            for result in (False, None, "unknown", True):
                probe.return_value = result
                self.assertIs(api.tool_results_take_images(), result is True)
            probe.side_effect = RuntimeError("route changed")
            self.assertFalse(api.tool_results_take_images())

    def test_optional_integrations_fail_independently(self):
        with mock.patch.object(api, "_services", None):
            self.assertFalse(api.tool_results_take_images())
            self.assertFalse(api.is_default_soul(b"personal"))
            self.assertFalse(api.is_default_soul(None))

    def test_cleanup_only_releases_the_activation_that_installed_it(self):
        callbacks = []
        with mock.patch.object(api, "_services", None):
            first, second = mock.Mock(), mock.Mock()
            for service in (first, second):
                api.attach(types.SimpleNamespace(services=service, on_cleanup=callbacks.append))
            callbacks[0]()
            api.broadcast("changed", {"game": 1})
            second.events.emit.assert_called_once_with("changed", {"game": 1})
            self.assertIs(api.plugin_data_dir("hermretro"), second.data_dir)
            callbacks[1]()
            self.assertIsNone(api._services)

    def test_a_missing_discovery_notification_leaves_periodic_discovery_available(self):
        with mock.patch.dict(sys.modules, {"hermes_cli.gateway_multiplex_served": None}):
            api.notify_profile_created(types.SimpleNamespace(name="hermretro"))

    def test_a_missing_name_in_the_plain_list_is_reported(self):
        names = (("hermes_yaml", "safe_load"), ("hermes_yaml", "gone"))
        module = types.SimpleNamespace(safe_load=print)
        with mock.patch.dict(sys.modules, {"hermes_yaml": module}):
            self.assertEqual(api._lacking(names), ["hermes_yaml.gone"])

    def test_a_dotted_name_is_a_method_of_a_class(self):
        plugins = types.SimpleNamespace(PluginContext=type("PluginContext", (), {"set_config": print}))
        names = (("hermes_cli.plugins", "PluginContext.set_config"), ("hermes_cli.plugins", "PluginContext.gone"))
        with mock.patch.dict(sys.modules, {"hermes_cli.plugins": plugins}):
            self.assertEqual(api._lacking(names), ["hermes_cli.plugins.PluginContext.gone"])
