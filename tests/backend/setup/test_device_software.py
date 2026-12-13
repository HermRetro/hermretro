"""The Desktop path uses the same installer as the tool, without downloading or touching hardware in tests."""

import unittest
from unittest import mock

from backend.setup.device_rpcs import rpc_device_software
from backend.toolchain import prepared_copies, provision
from tests.support import isolated_home


class DeviceSoftware(unittest.TestCase):
    def setUp(self):
        isolated_home(self)
        self.ctx = mock.Mock(profile_name="hermretro")
        self.ctx.get_config.return_value = False
        self.call = rpc_device_software(self.ctx)
        self.target = self.enterContext(
            mock.patch.object(provision, "host_target", return_value={"target": "darwin-arm64"})
        )
        self.choose = self.enterContext(mock.patch.object(prepared_copies.cli_cache, "choose", return_value=None))
        self.download = self.enterContext(mock.patch.object(provision, "_download", side_effect=AssertionError))
        self.addCleanup(self.ctx.set_config.assert_not_called)

    def test_preview_uses_the_pinned_package_and_reuses_a_verified_copy(self):
        answer = self.call({"action": "prepare"})
        self.assertFalse(answer["hardware_enabled"])
        reviewed = answer["download"]
        self.assertEqual(reviewed["terms"], provision.VENDOR_TERMS_URL)
        self.assertEqual(reviewed["sha256"], provision._pins("darwin-arm64")["package"]["sha256"])
        with mock.patch.object(provision, "install_device_cli") as install:
            result = self.call({"action": "install", "acceptVendorTerms": True, "reviewed": reviewed})
            install.assert_called_once_with(True, reviewed=reviewed)
            self.assertEqual(result, {"ok": True, "installed": True})
        self.choose.return_value = "verified"
        self.assertIsNone(self.call({"action": "prepare"})["download"])
        self.download.assert_not_called()

    def test_no_download_without_current_review_and_literal_consent(self):
        reviewed = self.call({"action": "prepare"})["download"]
        params = {"action": "install", "reviewed": reviewed}
        for consent in (None, False, 1, "true"):
            self.assertEqual(self.call(dict(params, acceptVendorTerms=consent))["code"], "TERMS_NOT_ACCEPTED")
        for value in (None, 1, [], {"action": "install", "acceptVendorTerms": True}):
            self.assertEqual(self.call(value)["code"], "BAD_PARAMS")
        for key in ("terms", "sha256", "version"):
            reviewed_again = dict(reviewed, **{key: "changed"})
            self.assertEqual(
                self.call(dict(params, reviewed=reviewed_again, acceptVendorTerms=True))["code"], "DOWNLOAD_CHANGED"
            )
        self.target.return_value = {"target": "darwin-x64"}
        self.assertEqual(self.call(dict(params, acceptVendorTerms=True))["code"], "DOWNLOAD_CHANGED")
        self.download.assert_not_called()

    def test_unsupported_hosts_and_other_profiles(self):
        self.target.return_value = {"target": None, "reason": "No package"}
        self.assertEqual(self.call({"action": "prepare"})["code"], "UNSUPPORTED_HOST")
        self.ctx.profile_name = "default"
        self.assertEqual(
            self.call({"action": "install", "acceptVendorTerms": True, "reviewed": {}})["code"], "NOT_STUDIO"
        )
        self.choose.assert_not_called()
        self.download.assert_not_called()
