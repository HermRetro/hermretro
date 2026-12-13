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
