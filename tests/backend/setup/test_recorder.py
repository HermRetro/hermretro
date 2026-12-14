"""Real staging, digests, receipt and worker leases. No downloads, Macs or helper execution."""

import hashlib
import io
import json
import os
import stat
import unittest
import zipfile
from unittest.mock import Mock, patch

from backend.setup.recorder_rpcs import rpc_recorder
from backend.toolchain import recorder
from tests.support import isolated_home


def archive(version="1.0.0", *, extra=None, link=False):
    binary = b"fixture " + version.encode()
    files = {recorder.NAME: binary, "LICENSE": b"license", "ENGINE-LICENSE": b"engine license", **(extra or {})}
    data = io.BytesIO()
    with zipfile.ZipFile(data, "w") as package:
        for name, contents in files.items():
            entry = zipfile.ZipInfo(name)
            entry.external_attr = ((stat.S_IFLNK if link else stat.S_IFREG) | 0o755) << 16
            package.writestr(entry, contents)
    raw = data.getvalue()
    return {
        "name": recorder.NAME,
        "version": version,
        "protocolVersion": 1,
        "architectures": ["arm64"],
        "minimumMacOS": "13.0",
        "archive": f"hermretro-recorder-{version}-macos-arm64.zip",
        "sha256": hashlib.sha256(raw).hexdigest(),
        "executableSHA256": hashlib.sha256(binary).hexdigest(),
    }, raw


class RecorderPlatform(unittest.TestCase):
    def test_requires_apple_silicon_and_macos_13(self):
        for arch, version, supported in [("arm64", "13.0", True), ("arm64", "12.6", False), ("x64", "15.0", False)]:
            with (
                self.subTest(arch=arch, version=version),
                patch.object(recorder.host_os, "MACOS", True),
                patch.object(recorder.host_os, "native_arch", return_value=arch),
                patch.object(recorder.platform, "mac_ver", return_value=(version, (), "")),
            ):
                self.assertEqual(recorder.supported(), supported)


class Recorder(unittest.TestCase):
    def setUp(self):
        isolated_home(self)
        self.ctx = Mock(profile_name="hermretro")
        self.rpc = rpc_recorder(self.ctx)
        self.supported = self.enterContext(patch.object(recorder, "supported", return_value=True))
        self.download = self.enterContext(patch.object(recorder, "_download"))
        self.run = self.enterContext(patch.object(recorder.subprocess, "check_output"))
        self.pin, self.data = archive()
        self.pins = self.enterContext(patch.object(recorder, "_pins", return_value=[self.pin]))
        self.download.return_value = self.data
        self.run.return_value = b"hermretro-recorder 1.0.0 (protocol 1)\n"
        self.folder = recorder.root()
        self.binary = self.folder / recorder.NAME
        self.addCleanup(self.ctx.set_config.assert_not_called)

    def call(self, action="status", **kwargs):
        return self.rpc({"action": action, **kwargs})

    def change(self, action="install"):
        return self.call(action, reviewed=self.call("prepare")["plan"])

    def test_visibility_install_verify_remove_and_stale_requests(self):
        self.assertFalse(recorder.available())
        first = self.call("prepare")["plan"]
        self.assertEqual(first["state"], "missing")
        self.download.assert_not_called()
        self.assertEqual(self.call("install", reviewed=first)["plan"]["state"], "installed")
        self.assertTrue(recorder.available())
        self.assertEqual(self.call("verify")["plan"]["installed"], self.pin)
        self.assertEqual([c.args[0][0] for c in self.run.call_args_list[:2]], ["/usr/bin/codesign", "/usr/sbin/spctl"])
        self.assertEqual(self.run.call_args.args[0][-1], "--version")
        self.assertEqual(self.call("install", reviewed=first)["code"], "PLAN_CHANGED")
        old = self.call()["plan"]
        self.assertEqual(self.change("remove")["plan"]["state"], "missing")
        self.assertFalse(self.folder.exists())
        self.assertFalse(recorder.available())
        self.assertEqual(self.call("remove", reviewed=old)["code"], "PLAN_CHANGED")
        self.download.assert_called_once()

    def test_no_admission_without_a_matching_review_supported_host_and_release(self):
        self.ctx.profile_name = "other"
        self.assertEqual(self.call()["code"], "NOT_STUDIO")
        self.ctx.profile_name = "hermretro"
        self.assertEqual(self.call("install")["code"], "BAD_PARAMS")
        plan = self.call()["plan"]
        self.assertEqual(self.call("install", reviewed={**plan, "url": "other"})["code"], "PLAN_CHANGED")
        self.supported.return_value = False
        self.assertEqual(self.call()["plan"]["state"], "unsupported")
        self.assertFalse(self.change()["ok"])
        self.supported.return_value = True
        self.pins.return_value = []
        self.assertEqual(self.call()["plan"]["state"], "unreleased")
        self.assertFalse(self.change()["ok"])
        self.download.assert_not_called()
        self.run.assert_not_called()

    def test_bad_download_or_untrusted_code_is_never_launched(self):
        for pin, raw in (
            (self.pin, b"bad"),
            (dict(self.pin, executableSHA256="b" * 64), self.data),
            archive(link=True),
            archive(extra={"../escape": b"bad"}),
        ):
            self.pins.return_value = [pin]
            self.download.return_value = raw
            self.assertFalse(self.change()["ok"])
            self.assertFalse(self.folder.exists())
        self.run.assert_not_called()
        self.pins.return_value = [self.pin]
        self.download.return_value = self.data
        self.run.side_effect = OSError()
        self.assertFalse(self.change()["ok"])
        self.run.assert_called_once()
        self.assertFalse(recorder.available())

    def test_worker_lease_and_failed_update_preserve_the_previous_installation(self):
        self.assertTrue(self.change()["ok"])
        newer, self.download.return_value = archive("2.0.0")
        self.pins.return_value = [newer, self.pin]
        self.assertEqual(self.call()["plan"]["state"], "update")
        self.assertEqual(self.change()["code"], "VERIFY_FAILED")
        self.assertEqual(recorder.selected(), self.pin)
        self.run.return_value = b"hermretro-recorder 2.0.0 (protocol 1)"
        pin, fd = recorder.lease()
        try:
            self.assertEqual(pin, self.pin)
            for action in ("remove", "install"):
                self.assertEqual(self.change(action)["code"], "IN_USE")
            self.assertEqual(recorder.selected(), self.pin)
        finally:
            os.close(fd)
        self.assertTrue(self.change()["ok"])
        self.assertEqual(recorder.selected(), newer)
        self.pins.return_value = [self.pin]
        self.assertEqual(self.call()["plan"]["state"], "incompatible")
        self.assertFalse(recorder.available())

    def test_damage_repair_and_refusal_to_replace_an_unowned_folder(self):
        self.assertTrue(self.change()["ok"])
        self.binary.write_bytes(b"tamper")
        self.assertFalse(recorder.available())
        self.assertEqual(self.call()["plan"]["state"], "damaged")
        self.assertTrue(self.change()["ok"])
        self.assertTrue(recorder.available())
        untouched = self.folder / "personal.txt"
        untouched.write_text("keep")
        self.assertEqual(self.call()["code"], "NOT_OWNED")
        self.assertFalse(recorder.available())
        self.assertEqual(self.call("remove", reviewed={})["code"], "NOT_OWNED")
        self.assertEqual(untouched.read_text(), "keep")

    def test_pin_must_match_loaded_engine(self):
        raw = json.dumps({"releases": [self.pin]}).encode()
        digest = hashlib.sha256(raw).hexdigest()
        with (
            patch.object(recorder, "read_nofollow", return_value=(raw, None)),
            patch.object(
                recorder.engine_check, "loaded_entries", return_value=[{"path": recorder.MANIFEST, "sha256": digest}]
            ),
        ):
            self.assertEqual(self.read_pins(), [self.pin])
            with patch.object(recorder, "read_nofollow", return_value=(raw + b" ", None)):
                with self.assertRaises(recorder.ProvisionError):
                    self.read_pins()

    read_pins = staticmethod(recorder._pins)
