import http.client
import tempfile
import unittest
from pathlib import Path
from unittest import mock
from urllib.parse import urlsplit

from backend import game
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
        from tests.backend.player.http_client import player_fixture

        self.wasm, self.demo_bytes = player_fixture(self)
        self.home = isolated_home(self)
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        self.root = Path(self.tmp.name).resolve() / "game"
        self.root.mkdir()
        (self.root / "game.gbsproj").write_text("{}")
        self.gid = game.game_id(self.root)
        self.srv = server.PlayerServer(lambda ident: self.root if ident == self.gid else None)
        self.addCleanup(self.srv.close)

    def test_capture_supports_ranges_without_caching_a_replaced_file(self):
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
        self.assertNotIn("ETag", headers)
        self.assertEqual(headers["Cache-Control"], "no-store")
        media.write_bytes(b"new")
        status, _, body = _request(url, headers={"Range": "bytes=0-1", "If-Range": f'"{cid}"'})
        self.assertEqual((status, body), (200, b"new"))

    def test_only_timeouts_before_the_request_line_are_quiet(self):
        handler = object.__new__(server._Handler)
        with mock.patch.object(server.logger, "warning") as warning:
            handler.raw_requestline = b""
            handler.log_error("Request timed out: %r", TimeoutError())
            warning.assert_not_called()
            handler.raw_requestline = b"GET / HTTP/1.1"
            handler.log_error("Request timed out: %r", TimeoutError())
            warning.assert_called_once()

    def test_skins_image_for_resolves_directly_without_full_scan(self):
        default = skins.default_skin()
        self.assertTrue(default)
        with mock.patch.object(skins, "skins", side_effect=AssertionError("should not scan all skins")):
            found = skins.image_for(default)
        self.assertIsNotNone(found)
        self.assertTrue(found.is_file())
