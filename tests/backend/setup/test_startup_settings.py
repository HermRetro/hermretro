"""A launch can skip all settings writes from one read. An update still rechecks each key."""

import json
import unittest
from unittest.mock import patch

from backend.setup import hooks
from backend.setup.profile import studio_settings as settings
from tests.support import fake_profile_config, isolated_home


class StartupSettings(unittest.TestCase):
    def setUp(self):
        self.profile = isolated_home(self).base / "profiles" / "hermretro"
        self.profile.mkdir(parents=True)
        self.config = self.profile / "config.yaml"
        self.written = fake_profile_config(self)
        self.enterContext(patch.object(hooks.host, "profile_home", return_value=self.profile))
        self.enterContext(patch.object(hooks.studio_profile, "refresh_soul"))

    def test_no_change_reads_configuration_once_per_activation(self):
        user = {
            "compression": {"threshold_tokens": 120000},
            "agent": {"max_turns": 128},
            "memory": {"memory_enabled": True, "user_profile_enabled": False},
        }
        self.config.write_text(json.dumps(user))
        hooks.refresh_studio_profile()
        settings.hermes_api.read_profile_config.assert_called_once_with(self.profile)
        self.assertEqual(self.written, [])
        self.assertEqual(json.loads(self.config.read_text()), user)

        self.config.write_text(json.dumps({"agent": {"max_turns": 1000}}))
        hooks.refresh_studio_profile()
        self.assertEqual(
            json.loads(self.config.read_text()),
            {
                "agent": {},
                "compression": {"threshold_tokens": settings.COMPACT_AT_TOKENS},
                "memory": {"memory_enabled": False, "user_profile_enabled": False},
            },
        )

    def test_failed_precheck_still_allows_independent_migrations(self):
        self.config.write_text(json.dumps({"agent": {"max_turns": 1000}}))
        with patch.object(settings, "defaults_current", side_effect=OSError("busy")):
            hooks.refresh_studio_profile()
        migrated = json.loads(self.config.read_text())
        self.assertNotIn("max_turns", migrated["agent"])
        self.assertEqual(migrated["compression"]["threshold_tokens"], settings.COMPACT_AT_TOKENS)
        self.assertFalse(migrated["memory"]["memory_enabled"])

    def test_change_between_the_preview_and_refresh_is_preserved(self):
        user = {
            "compression": {"threshold_tokens": 150000},
            "agent": {"max_turns": 72},
            "memory": {"memory_enabled": True, "user_profile_enabled": True},
        }
        self.config.write_text(json.dumps(user))
        with patch.object(
            settings.hermes_api, "read_profile_config", side_effect=[{"agent": {"max_turns": 1000}}, user, user, user]
        ):
            hooks.refresh_studio_profile()
        self.assertEqual(self.written, [])
        self.assertEqual(json.loads(self.config.read_text()), user)
