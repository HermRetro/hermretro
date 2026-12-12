import http.client
import tempfile
import unittest
from pathlib import Path
from unittest import mock
from urllib.parse import urlsplit

from backend import catalog
from backend.player import captures, server, skins
from tests.support import isolated_home


def _request(url: str, *, method: str = "GET", headers: dict[str, str] | None = None):
    parts = urlsplit(url)
    conn = http.client.HTTPConnection(parts.hostname, parts.port, timeout=10)
    try:
        target = parts.path + (f"?{parts.query}" if parts.query else "")
        conn.request(method, target, headers=headers or {})
        resp = conn.getresponse()
        body = resp.read()
        return resp.status, dict(resp.getheaders()), body
    finally:
        conn.close()


class PlayerRangeAndCache(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name) / "game"
        self.root.mkdir()
        (self.root / "game.gbsproj").write_text("{}")
        self.gid = catalog.games.game_id(self.root)
        self.srv = server.PlayerServer(lambda ident: self.root if ident == self.gid else None)
        self.addCleanup(self.srv.close)

    def test_capture_supports_http_range_and_etag_304(self):
        folder = captures.captures_dir(self.root, self.gid)
        folder.mkdir(parents=True)
        payload = bytes(range(256))
        media = folder / "clip.webm"
        media.write_bytes(payload)
        cid = captures.capture_id(self.gid, media.name)
        url = self.srv.capture_url(self.gid, cid)

        status, headers, body = _request(url, headers={"Range": "bytes=10-19"})
        self.assertEqual(status, 206)
        self.assertEqual(headers.get("Accept-Ranges"), "bytes")
        self.assertEqual(headers.get("Content-Range"), "bytes 10-19/256")
        self.assertEqual(body, payload[10:20])
        etag = headers.get("ETag")
        self.assertEqual(etag, f'"{cid}"')

        status_304, _, body_304 = _request(url, headers={"If-None-Match": etag})
        self.assertEqual(status_304, 304)
        self.assertEqual(body_304, b"")

    def test_skins_image_for_resolves_directly_without_full_scan(self):
        default = skins.default_skin()
        self.assertTrue(default)
        with mock.patch.object(skins, "skins", side_effect=AssertionError("should not scan all skins")):
            found = skins.image_for(default)
        self.assertIsNotNone(found)
        self.assertTrue(found.is_file())
