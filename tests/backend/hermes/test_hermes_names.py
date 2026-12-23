import json
import os
import sys
import types
import unittest
from unittest import mock

from backend.hermes import api
from tests.support import isolated_home


class HermesNames(unittest.TestCase):
    def test_install_lock_is_observed_without_creating_or_replacing_it(self):
        root = isolated_home(self).base
        lock = root / "cache/default-plugins.lock"
        with mock.patch.object(api, "_profile_root", return_value=root):
            self.assertEqual(api.wait_for_plugin_install(), (True, False))
            self.assertFalse(lock.exists())
            with api.locks.file_lock(lock):
                with mock.patch.object(api.locks, "file_lock", wraps=api.locks.file_lock) as acquire:
                    acquire.side_effect = [api.locks.LockBusy(), api.locks.LockBusy()]
                    self.assertEqual(api.wait_for_plugin_install(), (False, True))
                    self.assertEqual(acquire.call_args.kwargs["timeout"], 30)
            self.assertEqual(api.wait_for_plugin_install(), (True, False))
            self.assertEqual(lock.read_bytes(), b"")

    def test_catalog_detection_requires_a_reviewed_pin(self):
        root = isolated_home(self).base
        plugin = root / "plugins/studio"
        plugin.mkdir(parents=True)
        metadata = plugin.parent / ".install-metadata.json"
        with mock.patch.object(api, "_services", types.SimpleNamespace(profile_home=root)):
            for pin in (None, "", 1, "manual", "z" * 40, "a" * 39):
                metadata.write_text(json.dumps({"studio": {"catalog": {"name": "studio", "pin": pin}}}))
                self.assertFalse(api.follows_catalog(plugin))
            metadata.write_text(json.dumps({"studio": {"catalog_name": "studio", "revision": "a" * 40}}))
            self.assertTrue(api.follows_catalog(plugin))
            self.assertFalse(api.follows_catalog(root / "other/studio"))
            metadata.rename(root / "outside")
            metadata.symlink_to(root / "outside")
            self.assertFalse(api.follows_catalog(plugin))

    def test_ambiguous_home_is_never_a_profile_target(self):
        with mock.patch.dict(os.environ, HERMES_HOME="relative"):
            self.assertIsNone(api.default_hermes_root())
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
        self.assertEqual(api.read_profile_config(profile), {})
        with mock.patch.object(api.safe_io, "read_nofollow", side_effect=PermissionError):
            with self.assertRaises(PermissionError):
                api.read_profile_config(profile)

    def test_only_sdk_symbols_are_in_the_runtime_inventory(self):
        self.assertTrue(api.USED)
        for module, _ in api.USED:
            self.assertEqual(module.split(".")[0], "hermes_sdk")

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
        with mock.patch.object(api, "run_profile_command", side_effect=OSError):
            api.notify_profile_created(isolated_home(self).base / "profiles/hermretro")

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
