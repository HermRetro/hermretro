import hashlib
import json
import unittest
from unittest.mock import patch

from backend.toolchain import recorder
from tests.support import isolated_home, recorder_archive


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


class RecorderPins(unittest.TestCase):
    def setUp(self):
        isolated_home(self)
        self.pin, _ = recorder_archive()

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
