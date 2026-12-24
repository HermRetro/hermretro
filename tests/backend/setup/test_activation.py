"""A serving studio can prove its own no-op repair. Everything else retains full recovery."""

import json
from types import SimpleNamespace
from unittest.mock import patch

from backend.setup import first_run
from backend.setup.profile import studio_profile
from backend.system import paths
from tests.backend.setup.test_first_run import FirstRunFixture


class Activation(FirstRunFixture):
    def setUp(self):
        super().setUp()
        self.create_selected_studio()
        self.enable_verification()
        self.commands.clear()
        self.enterContext(patch.object(studio_profile, "run_hermes", self.run_command))
        self.plugin = SimpleNamespace(
            name="hermretro", key="hermretro", enabled=True, version=paths.studio_package_version()
        )
        self.services = SimpleNamespace(
            profile="hermretro",
            profile_home=self.target,
            policy=SimpleNamespace(is_managed=lambda key: False),
            inventory=lambda: SimpleNamespace(plugins=[self.plugin]),
        )
        self.enterContext(patch.object(studio_profile.hermes_api, "_services", self.services))
        self.config = self.read_config(self.target)
        self.config["plugins"] = {"enabled": ["hermretro"], "disabled": []}
        self.save()

    def save(self):
        (self.target / "config.yaml").write_text(json.dumps(self.config))

    def repair(self):
        status = self.rpc({})
        self.assertTrue(status["studio_route"], status)
        result = self.rpc({"action": "repair_profile", "session": status["session"], "snapshot": status["snapshot"]})
        self.assertTrue(result["ok"], result)
        return result

    def test_current_studio_reuses_activation_and_writes_nothing(self):
        marker = self.target / studio_profile.MARKER
        before = marker.stat()
        self.assertTrue(self.repair()["already"])
        self.assertEqual(marker.stat(), before)
        self.assertEqual(self.commands, [])

    def test_inventory_cannot_override_a_saved_disable_or_stale_version(self):
        self.config["plugins"]["disabled"] = ["hermretro"]
        self.save()
        self.repair()
        self.assertEqual(self.commands[0][1], ("plugins", "enable", "hermretro"))
        self.commands.clear()
        self.config["plugins"]["disabled"] = []
        self.save()
        self.plugin.version = "0.0.0"
        self.repair()
        self.assertEqual(self.commands[0][1], ("plugins", "enable", "hermretro"))

    def test_ambiguous_or_missing_evidence_falls_back(self):
        for override in [
            {"profile": "work"},
            {"profile_home": self.home},
            {"inventory": lambda: SimpleNamespace(plugins=[self.plugin, self.plugin])},
            {"inventory": None},
            {"policy": SimpleNamespace(is_managed=lambda key: True)},
        ]:
            with self.subTest(override=override), patch.dict(vars(self.services), override):
                self.commands.clear()
                self.repair()
                self.assertEqual(self.commands[0][1], ("plugins", "enable", "hermretro"))

    def test_changed_code_cannot_reuse_the_running_registration(self):
        with patch("backend.setup.rpcs.LOADED_FINGERPRINT", "previous"):
            self.repair()
        self.assertEqual(self.commands[0][1], ("plugins", "enable", "hermretro"))

    def test_repair_still_restores_changed_defaults(self):
        self.config["curator"]["enabled"] = True
        self.save()
        self.repair()
        self.assertIs(self.read_config(self.target)["curator"]["enabled"], False)
        self.assertTrue(self.commands)

    def test_receiving_the_call_in_the_wrong_profile_is_not_proof(self):
        self.ctx.profile_name = "work"
        self.rpc = first_run.handler(self.ctx, self.doctor, self.ensure)
        status = self.rpc({})
        self.assertFalse(status["studio_route"])
        self.assertTrue(
            self.rpc({"action": "repair_profile", "session": status["session"], "snapshot": status["snapshot"]})["ok"]
        )
        self.assertTrue(self.commands)
