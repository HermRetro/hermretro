"""No networks or compiler executions in these checks."""

import hashlib
import unittest
from unittest.mock import patch

from backend.toolchain import player_runtime as runtime
from backend.system import paths
from tests.support import isolated_home


class PlayerRuntime(unittest.TestCase):
    def setUp(self):
        isolated_home(self)
        self.root = paths.setup_root()
        self.body = b"emulator fixture"
        self.sha = hashlib.sha256(self.body).hexdigest()
        self.enterContext(patch.object(runtime, "WASM_SHA", self.sha))

    def test_pending_then_verified_cache_then_installed_without_cache(self):
        cache = self.root / "downloads" / (self.sha + "-binjgb.wasm")
        installed = self.root / "toolchain/.local/vendor/gb-studio/appData/wasm/binjgb/binjgb.wasm"
        with patch.object(runtime.subprocess, "run") as command:
            self.assertFalse(runtime.prepare_demo())
            cache.parent.mkdir(parents=True)
            cache.write_bytes(self.body)
            self.assertEqual(runtime.runtime(), self.body)
            self.assertFalse(runtime.prepare_demo())
            command.assert_not_called()
        installed.parent.mkdir(parents=True)
        installed.write_bytes(self.body)
        cache.unlink()
        self.assertEqual(runtime.runtime(), self.body)
        installed.write_bytes(b"bad")
        self.assertIsNone(runtime.runtime())
        cache.write_bytes(self.body)
        self.assertEqual(runtime.runtime(), self.body)
        cache.write_bytes(b"bad")
        self.assertIsNone(runtime.runtime())

    def test_redirected_download_cannot_supply_runtime(self):
        cache = self.root / "downloads" / (self.sha + "-binjgb.wasm")
        cache.parent.mkdir(parents=True)
        outside = self.root / "other"
        outside.write_bytes(self.body)
        cache.symlink_to(outside)
        self.assertIsNone(runtime.runtime())
