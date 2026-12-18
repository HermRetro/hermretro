"""No networks or compiler executions in these checks."""

import hashlib
import unittest
from pathlib import Path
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

    def test_app_player_and_an_external_sdk_require_pinned_bytes_without_claiming_ownership(self):
        local = self.root / "toolchain/.local"
        app = local / "apps/GB Studio.app/Contents/Resources/app/appData/wasm/binjgb/binjgb.wasm"
        app.parent.mkdir(parents=True)
        app.write_bytes(self.body)
        compiler = local / "gbdk/bin/lcc"
        compiler.parent.mkdir(parents=True)
        compiler.write_bytes(b"fixture")
        self.assertEqual(runtime.runtime(), self.body)
        with patch.object(runtime.subprocess, "run") as command, patch.object(runtime, "_cartridge", None):
            with self.assertRaises(ValueError):
                runtime.prepare_demo()
            command.assert_not_called()
            command.side_effect = lambda *args, **kwargs: (Path(kwargs["cwd"]) / "hello-color.gbc").write_bytes(
                self.body
            )
            digest = hashlib.sha256(b"fixture").hexdigest()
            with patch.object(runtime, "_LCC_DIGESTS", {digest}), patch.object(runtime, "ROM_SHA", self.sha):
                self.assertTrue(runtime.prepare_demo())
                self.assertEqual(runtime.demo(), self.body)
            self.assertFalse((self.root / "receipts/gbdk.json").exists())

    def test_redirected_download_cannot_supply_runtime(self):
        cache = self.root / "downloads" / (self.sha + "-binjgb.wasm")
        cache.parent.mkdir(parents=True)
        outside = self.root / "other"
        outside.write_bytes(self.body)
        cache.symlink_to(outside)
        self.assertIsNone(runtime.runtime())
