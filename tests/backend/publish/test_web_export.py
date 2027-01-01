"""The offline cartridge goes through the same review, scan and no-overwrite path as source."""

import base64
import hashlib
import re
import zipfile
from pathlib import Path
from unittest import mock

from backend.publish.gateway import web_export
from tests.backend.publish.publish_fakes import PublishBase


class WebExport(PublishBase):
    def setUp(self):
        super().setUp()
        self.runtime = self.enterContext(mock.patch.object(web_export.player_runtime, "runtime", return_value=b"wasm"))

    def preview(self, **options):
        return self.call(action="preview", mode="web", destination=str(self.home.base), **options)

    def test_folder_and_archive_only_contain_the_reviewed_standalone_document(self):
        before = self.folder_bytes()
        for fmt in ("folder", "zip"):
            with self.subTest(fmt):
                result = self.preview(format=fmt)
                self.assertTrue(result["ok"], result)
                self.assertEqual(result["mode"], "web")
                (item,) = result["manifest"]
                self.assertEqual(item["path"], "index.html")
                out = self.call(action="export", review=result["review"])
                path = Path(out["path"])
                if fmt == "folder":
                    self.assertEqual(list(path.iterdir()), [path / "index.html"])
                    content = (path / "index.html").read_bytes()
                else:
                    with zipfile.ZipFile(path) as archive:
                        self.assertEqual(archive.namelist(), ["index.html"])
                        content = archive.read("index.html")
                self.assertEqual(hashlib.sha256(content).hexdigest(), item["sha256"])
                self.assertEqual(len(content), item["size"])
                self.assertIn(base64.b64encode((self.root / "build/game.gbc").read_bytes()), content)
                self.assertIn(base64.b64encode(b"wasm"), content)
                self.assertNotIn(b"<script src", content)
                self.assertNotIn(b"Hello Color", content)
                self.assertNotIn(str(self.home.base).encode(), content)
                self.assertIn(b"Copyright", content)
                self.assertFalse(self.preview(format=fmt)["ok"])
        self.assertEqual(self.folder_bytes(), before)

    def test_a_different_runtime_or_a_stale_build_cannot_be_exported_under_a_review(self):
        checked = self.preview()
        self.runtime.return_value = b"changed"
        out = self.call(action="export", review=checked["review"])
        self.assertEqual(out.get("code"), "REVIEW_CHANGED")
        self.assertFalse(Path(checked["path"]).exists())
        self.runtime.return_value = None
        missing = self.preview()
        self.assertEqual(missing["blocking"][0]["code"], "NO_PLAYER")
        self.assertNotIn("review", missing)
        self.runtime.return_value = b"wasm"
        (self.root / "build/game.gbc").write_bytes(b"replaced")
        self.assertFalse(self.preview()["ok"])

    def test_export_has_no_github_mode_and_never_evaluates_game_metadata(self):
        self.assertEqual(self.call(action="check", changes="First.", mode="web")["code"], "INVALID_ARGUMENTS")
        injected = "</title><script>throw 123;</script>"

        def page(identity, rom=b"abc"):
            source = self.home.base / "test.gbc"
            source.write_bytes(rom)
            target = self.home.base / f"{identity}-{len(rom)}.html"
            web_export.write(target, source, b"wasm", injected, identity, injected)
            return target.read_text()

        def key(html):
            return re.search('data-cartridge="([a-f0-9]+)"', html)[1]

        doc = page("one")
        self.assertNotIn(injected, doc)
        self.assertIn("&lt;/title&gt;", doc)
        self.assertIn("default-src 'none'", doc)
        executable = re.findall(r"<script>(.*?)</script>", doc, re.S)
        self.assertEqual(len(executable), 1)
        hashes = [base64.b64encode(hashlib.sha256(script.encode()).digest()).decode() for script in executable]
        self.assertEqual(hashes, re.findall(r"'sha256-(.*?)'", doc))
        self.assertNotIn("script-src 'unsafe-inline'", doc)
        self.assertEqual(key(doc), key(page("one", b"new ROM")))
        self.assertNotEqual(key(doc), key(page("two")))
