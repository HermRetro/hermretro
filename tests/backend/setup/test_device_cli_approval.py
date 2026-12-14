import unittest

from backend.setup.tools import DEVICE_CLI_TOOL
from backend.toolchain import provision
from tests.support import registered_hook


class ApprovalTests(unittest.TestCase):
    def setUp(self):
        class Ctx:
            def get_config(self, key, default=None):
                return default  # hardware off: the install must be gated regardless

        self.hook = registered_hook("pre_tool_call", Ctx())

    def test_installing_the_vendor_cli_always_asks_the_person(self):
        if provision.host_target()["target"] is None:
            self.skipTest("no vendor CLI for this host")
        answer = self.hook(tool_name=DEVICE_CLI_TOOL["name"], args={"action": "install", "acceptVendorTerms": True})
        self.assertEqual(answer["action"], "approve")
        self.assertIn("registry.npmjs.org/@modretro/", answer["message"])
        self.assertIn(provision.VENDOR_TERMS_URL, answer["message"])
        self.assertTrue(answer["rule_key"].startswith("hermretro:device-cli-install:"))

    def test_status_and_other_tools_are_not_interrupted(self):
        self.assertIsNone(self.hook(tool_name=DEVICE_CLI_TOOL["name"], args={"action": "status"}))
        self.assertIsNone(self.hook(tool_name="chromatic_rom_build", args={}))
