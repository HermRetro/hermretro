"""The studio uses Hermes's image settings and never supplies provider secrets."""

import importlib.util
import os
import unittest
from pathlib import Path
from unittest import mock

from backend.hermes import api
from tests.support import isolated_home


class StudioAccounts(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self).base
        self.enterContext(
            mock.patch.dict(os.environ, {"HOME": str(self.home), "HERMES_HOME": str(self.home / "hermes")})
        )

    def test_fresh_studio_opts_out_before_activation_without_starting_hermes(self):
        staging = self.home / ".studio"
        with mock.patch.object(api, "run_profile_command") as command:
            api.prepare_profile(staging, description="test", soul="test")
            command.assert_not_called()
        api.verify_profile_skills(staging)
        self.assertFalse((staging / "config.yaml").exists())
        with self.assertRaises(ValueError):
            api.prepare_profile(staging, description="test", soul="changed")
        self.assertEqual((staging / "SOUL.md").read_text(), "test")

    @unittest.skipUnless(importlib.util.find_spec("hermes_cli"), "requires the Hermes runtime")
    def test_bootstrap_does_not_seed_the_installing_profiles_model(self):
        staging = self.home / "hermes" / "profiles" / "studio"
        staging.parent.mkdir(parents=True)
        api.prepare_profile(staging, description="test", soul="test")
        self.assertTrue((staging / ".no-bundled-skills").is_file())
        self.assertEqual((staging / "SOUL.md").read_text(), "test")
        self.assertFalse(api.read_profile_config(staging).get("model"))

    @unittest.skipUnless(importlib.util.find_spec("hermes_cli"), "requires the Hermes runtime")
    def test_public_config_exports_work_on_an_unpublished_studio(self):
        from backend.setup.profile import studio_settings

        staging = self.home / "hermes" / "profiles" / ".studio"
        staging.parent.mkdir(parents=True)
        api.prepare_profile(staging, description="test", soul="test")
        self.assertFalse(api.is_default_soul(b"test"))
        defaults = studio_settings.first_defaults(api.read_profile_config(staging), self.home / "workspace")
        with mock.patch.object(api, "_services") as services, mock.patch.object(api, "run_profile_command") as cli:
            services.policy.is_managed.return_value = False
            self.assertTrue(api.seed_profile_config(staging, defaults))
            studio_settings.refresh_memory(staging)
            studio_settings.verify_defaults(staging, defaults)
            cli.assert_not_called()

    def test_provider_settings_belong_to_hermes(self):
        root = Path(__file__).resolve().parents[3]
        image = (root / "page/areas/setup/first-run/image.js").read_text()
        self.assertIn("ToolsetConfigPanel", image)
        self.assertIn("toolset: 'image_gen'", image)
        for folder in ("backend/setup", "backend/hermes", "page/areas/setup"):
            for path in (root / folder).rglob("*"):
                if path.suffix in (".py", ".js", ".jsx"):
                    self.assertNotRegex(
                        path.read_text(),
                        r"\b(?:auth_store|load_auth|save_auth|read_dotenv|dotenv_values|set_env_value|api_key|oauth_token|access_token|refresh_token)\b",
                        str(path),
                    )
