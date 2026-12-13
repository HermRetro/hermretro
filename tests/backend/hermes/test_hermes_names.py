import sys
import types
import unittest
from unittest import mock

from backend.hermes import api


class HermesNames(unittest.TestCase):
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
