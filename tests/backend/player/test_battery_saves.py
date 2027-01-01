import base64
import http.client
import json
import re
import unittest
from pathlib import Path
from unittest.mock import patch

from backend.library import games
from backend.player import captures_paused, server as player_server
from backend.system import paths
from tests.backend.player.http_client import fetch
from tests.backend.player.test_player_server import make_export
from tests.support import isolated_home, make_c_game, make_rom

SAVE = bytes(range(256)) * 32


class BatterySaves(unittest.TestCase):
    def setUp(self):
        from tests.backend.player.http_client import player_fixture

        self.wasm, self.demo_bytes = player_fixture(self)
        self.base = isolated_home(self).base
        self.root = make_export(self.base)
        self.gid = games.Registry(paths.library_dir()).upsert(str(self.root))["id"]
        self.server = player_server.get_server(lambda i: self.root if i == self.gid else None)

    def opened(self, identifier=None) -> tuple[bytes, str] | None:
        """The save and revision a new frame of the game starts on."""
        status, _headers, body = fetch(self.server.url(identifier or self.gid))
        self.assertEqual(status, 200)
        found = re.search(r'<script data-save="([A-Za-z0-9+/=]*)" data-save-revision="([0-9a-f]{64})">', body.decode())
        return found and (base64.b64decode(found.group(1)), found.group(2))

    def post(self, body: bytes, revision: str, rel="codex-save", identifier=None, *, write=None):
        url = f"{self.server.base(identifier or self.gid)}{rel}?revision={revision}"
        status, _headers, answer = fetch(url if write is None else f"{url}&write={write}", "POST", body)
        return status, answer

    def saved(self) -> Path:
        return paths.library_dir() / "saves" / f"{self.gid}.sav"

    def test_shell_seeds_only_a_new_cartridge_without_writing_a_save(self):
        for code, size in ((0, 0), (2, 8192), (3, 32768), (4, 131072), (5, 65536)):
            with self.subTest(size=size):
                self.root = make_c_game(self.base, f"Cart {code}")
                (self.root / "build/game.gbc").write_bytes(make_rom(kind=0x1B if size else 0x19, ram=code))
                self.gid = games.Registry(paths.library_dir()).upsert(str(self.root))["id"]
                data, revision = self.opened()
                self.assertEqual(len(data), size)
                self.assertEqual(data, bytes(size))
                self.assertFalse(self.saved().exists())
                if size:
                    save = bytes(range(256)) * (size // 256)
                    self.assertEqual(self.post(save, revision)[0], 200)
                    self.assertEqual(self.opened()[0], save)

    def test_what_the_player_writes_starts_the_next_frame_of_the_game(self):
        none, first = self.opened()
        self.assertEqual(none, b"")
        status, _answer = self.post(SAVE, first)
        self.assertEqual(status, 200)
        self.assertEqual(self.saved().read_bytes(), SAVE)
        kept, revision = self.opened()
        self.assertEqual(kept, SAVE)
        self.assertEqual(self.post(b"\1" * 512, revision, f"rom-{'0' * 64}/codex-save")[0], 200)
        self.assertEqual(self.opened()[0], b"\1" * 512)
        self.assertEqual([path.name for path in self.root.rglob("*.sav")], [])

    def test_reply_lost_after_commit_only_acknowledges_the_exact_same_write(self):
        revision = self.opened()[1]
        write = "a" * 32
        with patch.object(player_server._Handler, "_json", side_effect=BrokenPipeError):
            with self.assertRaises(http.client.RemoteDisconnected):
                self.post(SAVE, revision, write=write)

        saved = self.saved().stat()
        status, answer = self.post(SAVE, revision, write=write)
        self.assertEqual(status, 200)
        kept, current = self.opened()
        self.assertEqual((kept, current), (SAVE, json.loads(answer)["revision"]))
        self.assertEqual(self.saved().stat().st_ino, saved.st_ino)
        self.assertEqual(self.post(SAVE, revision)[0], 409)
        self.assertEqual(self.post(SAVE, f"{revision}&revision={current}", write=write)[0], 409)
        self.assertEqual(self.post(SAVE, revision, write="b" * 32)[0], 409)
        self.assertEqual(self.post(b"other", revision, write=write)[0], 409)
        self.assertEqual(self.post(b"other", current, write=write)[0], 409)
        self.assertEqual(self.post(b"next", current, write="b" * 32)[0], 200)
        self.assertEqual(self.post(SAVE, revision, write=write)[0], 409)
        self.assertEqual(self.saved().read_bytes(), b"next")

    def test_closing_frame_can_replace_its_own_unacknowledged_write_only_while_current(self):
        revision = self.opened()[1]
        prior, final = "a" * 32, "b" * 32
        self.assertEqual(self.post(SAVE, revision, write=prior)[0], 200)
        self.assertEqual(self.post(b"wrong receipt", revision, write=final + "&after=" + "c" * 32)[0], 409)
        self.assertEqual(self.post(b"wrong base", "0" * 64, write=final + "&after=" + prior)[0], 409)
        closing = final + "&after=" + prior
        self.assertEqual(self.post(b"latest", revision, write=closing)[0], 200)
        self.assertEqual(self.post(b"latest", revision, write=closing)[0], 200)
        self.assertEqual(self.post(SAVE, revision, write=prior)[0], 409)
        self.assertEqual(self.opened()[0], b"latest")
        self.assertEqual(self.post(b"another player", self.opened()[1])[0], 200)
        self.assertEqual(self.post(b"latest", revision, write=closing)[0], 409)
        self.assertEqual(self.saved().read_bytes(), b"another player")

    def test_final_upload_can_arrive_first_even_when_ram_returned_to_the_original_bytes(self):
        self.assertEqual(self.post(SAVE, self.opened()[1])[0], 200)
        revision = self.opened()[1]
        prior, final = "a" * 32, "b" * 32
        self.assertEqual(self.post(SAVE, revision, write=final + "&after=" + prior)[0], 200)
        self.assertEqual(self.post(b"late", revision, write=prior)[0], 409)
        self.assertEqual(self.saved().read_bytes(), SAVE)

    def test_a_retry_cannot_cross_a_reset_or_replaced_game_even_with_the_same_bytes(self):
        revision = self.opened()[1]
        write = "a" * 32
        self.assertEqual(self.post(SAVE, revision, write=write)[0], 200)
        with captures_paused(saves=True):
            pass
        self.assertEqual(self.post(SAVE, revision, write=write)[0], 409)
        self.assertEqual(self.post(b"late", revision, write="c" * 32 + "&after=" + write)[0], 409)
        revision = self.opened()[1]
        write = "b" * 32
        self.assertEqual(self.post(b"next", revision, write=write)[0], 200)
        self.root.rename(self.base / "old-game")
        make_export(self.base)
        self.assertEqual(self.post(b"next", revision, write=write)[0], 409)
        self.assertEqual(self.saved().read_bytes(), b"next")

    def test_malformed_write_ids_do_not_start_a_save(self):
        revision = self.opened()[1]
        self.assertEqual(self.post(b"ram", revision + "&after=" + "a" * 32)[0], 400)
        for write in ("", "x" * 32, "f" * 33, "a" * 32 + "&write=" + "b" * 32, "a" * 32 + "&after=" + "a" * 32):
            self.assertEqual(self.post(b"ram", revision, write=write)[0], 400)
        self.assertFalse(self.saved().exists())

    def test_only_a_library_game_keeps_a_save_not_the_demo_or_a_guest(self):
        self.assertEqual(self.opened()[0], b"")
        status, _headers, body = fetch(self.server.url("demo"))
        self.assertEqual(status, 200)
        self.assertNotIn("data-save", body.decode())
        self.assertEqual(self.post(SAVE, "0" * 64, identifier="demo")[0], 404)
        guest = player_server.guest_url(make_rom(), True, "Guest")["url"]
        self.assertNotIn("data-save", fetch(guest)[2].decode())
        self.assertFalse((paths.library_dir() / "saves").exists())

    def test_a_save_is_never_empty_or_larger_than_a_cartridges_ram(self):
        revision = self.opened()[1]
        self.assertEqual(self.post(b"", revision)[0], 400)
        # The server rejects the length before reading the body. Sending it anyway can race the socket close.
        limit = 128 * 1024
        url = f"{self.server.base(self.gid)}codex-save?revision={revision}"
        headers = {"Expect": "100-continue", "Content-Length": str(limit + 1)}
        self.assertEqual(fetch(url, "POST", headers=headers)[0], 413)
        self.assertFalse(self.saved().exists())

        full = b"\0" * limit
        self.assertEqual(self.post(full, revision)[0], 200)
        self.assertEqual(self.saved().read_bytes(), full)

    def test_an_invalid_save_blocks_open_and_writes_until_it_can_be_read(self):
        revision = self.opened()[1]
        self.saved().parent.mkdir()
        for invalid in (b"", b"x" * (128 * 1024 + 1)):
            self.saved().write_bytes(invalid)
            status, _headers, body = fetch(self.server.url(self.gid))
            self.assertEqual(status, 503)
            self.assertIn(b"Could not read the game save.", body)
            self.assertIn(b"Retry", body)
            self.assertNotIn(b"data-save", body)
            self.assertEqual(self.post(SAVE, revision)[0], 503)
            self.assertEqual(self.saved().read_bytes(), invalid)

        self.saved().write_bytes(SAVE)
        self.assertEqual(self.opened()[0], SAVE)
        self.assertEqual(self.post(b"another save", revision)[0], 409)

    def test_a_game_removed_from_the_library_takes_its_save(self):
        self.assertEqual(self.post(SAVE, self.opened()[1])[0], 200)
        games.Registry(paths.library_dir()).remove(self.gid)
        self.assertFalse(self.saved().exists())

    def test_an_older_players_write_or_the_bytes_already_kept_publish_nothing(self):
        first, second = self.opened()[1], self.opened()[1]
        status, answer = self.post(SAVE, first)
        self.assertEqual(status, 200)
        newer = re.search(rb'"revision": "([0-9a-f]{64})"', answer).group(1).decode()
        kept = self.saved().stat()
        self.assertEqual(self.post(b"\2" * 512, second)[0], 409)
        self.assertEqual(self.saved().read_bytes(), SAVE)
        status, answer = self.post(SAVE, newer)
        self.assertEqual((status, newer), (200, re.search(rb'"revision": "([0-9a-f]{64})"', answer).group(1).decode()))
        self.assertEqual(self.saved().stat().st_ino, kept.st_ino, "the same bytes are not written again")

    def test_an_open_player_never_writes_into_the_game_that_took_its_place(self):
        revision = self.opened()[1]
        self.root.rename(self.base / "moved-away")
        make_export(self.base)
        self.assertEqual(self.post(SAVE, revision)[0], 409)
        self.assertFalse(self.saved().exists())
