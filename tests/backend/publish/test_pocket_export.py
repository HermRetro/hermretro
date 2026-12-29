"""Only a companion of the reviewed game and sources can leave the project."""

import hashlib
import json
import os
import zipfile
from pathlib import Path
from unittest.mock import patch

from backend.game.freshness import source_digest
from backend.publish.gateway import pocket_export
from tests.backend.publish.publish_fakes import PublishBase
from tests.backend.publish.test_c_ready import ready_c_game
from tests.support import make_library_game, make_rom


CHAT = "v3-pocket"


def digest(data):
    return hashlib.sha256(data).hexdigest()


class PocketExport(PublishBase):
    def setUp(self):
        super().setUp()
        self.game_id, self.root = make_library_game(self.home, "Dot Run", c=True, chat=CHAT)
        (self.root / "gbdk.json").write_text('{"name":"Dot Run","hermretro":3,"saveKiB":8}')
        ready_c_game(self.root)
        self.rebuild()
        self.image = self.root / pocket_export.IMAGE
        self.receipt = self.root / pocket_export.RECEIPT
        self.receipt.parent.mkdir()
        # A test marker in this synthetic image. The real marker is tested with GBDK.
        data = bytearray(make_rom(kind=0x1B, ram=2))
        data[0x104:0x134] = bytes(range(48))
        data[0x14E:0x150] = bytes(2)
        data[0x14E:0x150] = (sum(data) & 65535).to_bytes(2, "big")
        self.image.write_bytes(data)
        self.enterContext(patch.object(pocket_export, "MARKER", digest(bytes(range(48)))))
        self.proof = {
            "runtime": 3,
            "target": "pocket",
            "romSha256": digest(data),
            "primarySha256": digest((self.root / "build/game.gbc").read_bytes()),
            "sourcesDigest": source_digest(self.root),
        }
        self.receipt.write_text(json.dumps(self.proof))

    def preview(self, **options):
        return self.call(CHAT, action="preview", mode="pocket", destination=str(self.home.base), **options)

    def blocked(self):
        result = self.preview()
        self.assertIn("POCKET_OLD", [item["code"] for item in result["blocking"]], result)
        self.assertNotIn("review", result)
        self.assertFalse(result["manifest"])

    def test_local_only_export_uses_the_reviewed_companion(self):
        result = self.preview(format="zip")
        self.assertTrue(result["ok"], result)
        self.assertEqual(result["rom"], "game.pocket")
        out = self.call(CHAT, action="export", review=result["review"])
        with zipfile.ZipFile(out["path"]) as archive:
            self.assertFalse(set(archive.namelist()) - {"game.pocket", "LICENSE"})
            self.assertEqual(archive.read("game.pocket"), self.image.read_bytes())
        self.assertEqual(self.call(CHAT, action="check", mode="pocket", changes="First.")["code"], "INVALID_ARGUMENTS")
        ordinary = self.call(CHAT, action="preview", mode="source", destination=str(self.home.base))
        self.assertTrue(ordinary["ok"], ordinary)
        self.assertFalse(any(".pocket" in file["path"] for file in ordinary["manifest"]))

    def test_refuses_changed_header_or_content_even_with_a_rewritten_receipt(self):
        image = self.image.read_bytes()
        for offset in (0x104, 0x148, 0x14D, 0x14E, 0x271):
            with self.subTest(offset=offset):
                bad = bytearray(image)
                bad[offset] ^= 1
                self.image.write_bytes(bad)
                self.receipt.write_text(json.dumps({**self.proof, "romSha256": digest(bad)}))
                self.blocked()

    def test_receipt_is_bound_to_the_exact_rom_target_and_source_digest(self):
        result = self.preview()
        for key in self.proof:
            with self.subTest(key=key):
                self.receipt.write_text(json.dumps({**self.proof, key: "changed"}))
                self.blocked()
        self.assertFalse(self.call(CHAT, action="export", review=result["review"])["ok"])
        self.assertFalse(Path(result["path"]).exists())

    def test_links_are_never_accepted_as_the_image_or_receipt(self):
        for path in (self.image, self.receipt):
            with self.subTest(path=path):
                held = path.rename(self.home.base / path.name)
                path.symlink_to(held)
                self.blocked()
                path.unlink()
                os.link(held, path)
                self.blocked()
                held.unlink()
                self.assertTrue(self.preview()["ok"])
