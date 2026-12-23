import sys
import types
import unittest
from unittest import mock

from backend.hermes import api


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
                read.return_value = {"pin": pin}
                self.assertFalse(api.follows_catalog("installed"))
            read.return_value = {"pin": "a" * 40, "sha": "b" * 40}
            self.assertTrue(api.follows_catalog("installed"))  # annotated tag
            read.side_effect = OSError("unavailable")
            self.assertFalse(api.follows_catalog("installed"))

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
        with mock.patch.dict(sys.modules, {"hermes_yaml": module}), mock.patch.object(api, "USED", names):
            self.assertEqual(api.missing(), ["hermes_yaml.gone"])

    def test_a_dotted_name_is_a_method_of_a_class(self):
        plugins = types.SimpleNamespace(PluginContext=type("PluginContext", (), {"set_config": print}))
        names = (("hermes_cli.plugins", "PluginContext.set_config"), ("hermes_cli.plugins", "PluginContext.gone"))
        with mock.patch.dict(sys.modules, {"hermes_cli.plugins": plugins}), mock.patch.object(api, "USED", names):
            self.assertEqual(api.missing(), ["hermes_cli.plugins.PluginContext.gone"])
