import json
import os
import sys
import unittest
from unittest import mock

from backend.player import capture_hints, captures
from backend.player.server import PlayerServer
from backend.system import host_os, paths
from tests.backend.player.http_client import fetch
from tests.support import isolated_home

GAME = "aaa111aaa111"


class CaptureReadTest(unittest.TestCase):
    def setUp(self):
        self.base = isolated_home(self).base
        self.root = self.base / "projects" / "game"
        self.directory = self.root / "captures"
        self.directory.mkdir(parents=True)

    def test_large_listing_serves_every_url_without_another_scan_on_case_sensitive_storage(self):
        for index in range(1_000):
            name = f"{index}.PNG"
            (self.directory / name).write_bytes(name.encode())
        rows = captures.list_captures(self.root, GAME)
        self.assertEqual(len(rows), 1_000)
        inspect = os.stat

        def case_sensitive(path, *args, **kwargs):
            if kwargs.get("dir_fd") is not None and path.endswith(".png"):
                raise FileNotFoundError(path)
            return inspect(path, *args, **kwargs)

        with (
            mock.patch.object(os, "stat", case_sensitive),
            mock.patch.object(os, "scandir", side_effect=AssertionError("rescanned the gallery")),
            mock.patch.object(captures, "capture_id", side_effect=AssertionError("rehashed listed filenames")),
        ):
            for row in rows:
                with captures.open_capture(self.root, GAME, row["id"], metadata=False) as (name, stream, mime):
                    self.assertEqual((name, stream.read(), mime), (row["file"], row["file"].encode(), "image/png"))

    def test_listed_media_and_metadata_are_checked_again_on_every_open(self):
        media = self.directory / "clip.mp4"
        sidecar = self.directory / "clip.mp4.json"
        media.write_bytes(b"original")
        sidecar.write_bytes(b"{}")
        cid = captures.list_captures(self.root, GAME)[0]["id"]
        # In-place edits and hard links outside the folder do not change its directory stamp.
        media.write_bytes(b"edited")
        sidecar.write_bytes(b'{"kind":"edited"}')
        with mock.patch.object(captures, "capture_id", side_effect=AssertionError("expected a listed name")):
            with captures.open_capture(self.root, GAME, cid, metadata=False) as (_, stream, mime):
                self.assertEqual((stream.read(), mime), (b"edited", "video/mp4"))
            with captures.open_capture(self.root, GAME, cid, metadata=True) as (_, stream, mime):
                self.assertEqual((stream.read(), mime), (sidecar.read_bytes(), "application/json; charset=utf-8"))
            os.link(sidecar, self.base / "shared-sidecar")
            with self.assertRaises(OSError), captures.open_capture(self.root, GAME, cid, metadata=True):
                self.fail("shared metadata was served")
            os.link(media, self.base / "shared-media")
            with self.assertRaises(OSError), captures.open_capture(self.root, GAME, cid, metadata=False):
                self.fail("shared media was served")

    def test_listed_names_are_scoped_to_the_game_and_open_directory(self):
        name = "screen.png"
        (self.directory / name).write_bytes(b"original")
        other = self.base / "other"
        (other / "captures").mkdir(parents=True)
        (other / "captures" / name).write_bytes(b"other")
        cid = captures.list_captures(self.root, GAME)[0]["id"]
        with mock.patch.object(captures, "capture_id", wraps=captures.capture_id) as ids:
            with captures.open_capture(self.root, GAME, cid, metadata=False) as (_, stream, _):
                self.assertEqual(stream.read(), b"original")
            ids.assert_not_called()
            with captures.open_capture(other, GAME, cid, metadata=False) as (_, stream, _):
                self.assertEqual(stream.read(), b"other")
            ids.assert_called_once_with(GAME, name)
            with (
                self.assertRaises(FileNotFoundError),
                captures.open_capture(self.root, "bbb222bbb222", cid, metadata=False),
            ):
                self.fail("another game's ID was accepted")
            self.assertEqual(ids.call_args_list, [mock.call(GAME, name), mock.call("bbb222bbb222", name)])

    def test_evicted_names_and_games_still_scan_on_demand(self):
        for index in range(3):
            (self.directory / f"{index}.png").write_bytes(str(index).encode())
            (self.directory / f"{index}.png.json").write_text(json.dumps({"createdAt": str(index)}))
        with mock.patch.object(capture_hints, "MAX_NAMES", 2):
            newest, _, oldest = captures.list_captures(self.root, GAME)
        with mock.patch.object(captures, "capture_id", wraps=captures.capture_id) as ids:
            with captures.open_capture(self.root, GAME, newest["id"], metadata=False) as (_, stream, _):
                self.assertEqual(stream.read(), b"2")
            ids.assert_not_called()
            with captures.open_capture(self.root, GAME, oldest["id"], metadata=False) as (_, stream, _):
                self.assertEqual(stream.read(), b"0")
            ids.assert_called_with(GAME, oldest["file"])
        for other in ("bbb222bbb222", "ccc333ccc333"):
            captures.list_captures(self.root, other)
        with mock.patch.object(captures, "capture_id", wraps=captures.capture_id) as ids:
            with captures.open_capture(self.root, GAME, newest["id"], metadata=False) as (_, stream, _):
                self.assertEqual(stream.read(), b"2")
            ids.assert_called_with(GAME, newest["file"])

    def test_filename_memory_budget_preserves_newest_and_scans_for_overflow(self):
        names = ["new-🌿.png", "old-🌿.png"]
        for index, name in enumerate(names):
            (self.directory / name).write_bytes(name.encode())
            (self.directory / (name + ".json")).write_text(json.dumps({"createdAt": str(2 - index)}))
        with mock.patch.object(capture_hints, "MAX_NAME_BYTES", sys.getsizeof(names[0])):
            newest, oldest = captures.list_captures(self.root, GAME)
        with mock.patch.object(captures, "capture_id", wraps=captures.capture_id) as ids:
            for row in (newest, oldest):
                with captures.open_capture(self.root, GAME, row["id"], metadata=False) as (name, stream, _):
                    self.assertEqual(stream.read(), row["file"].encode())
                    self.assertEqual(name, row["file"])
                    self.assertEqual(ids.called, row is oldest)

    def test_unchanged_stamp_cannot_serve_an_alias_of_a_renamed_file(self):
        self.enterContext(mock.patch.object(capture_hints, "directory_stamp", return_value=(1, 2, 3, 4)))
        for old, new in (("clip.png", "CLIP.PNG"), ("café.png", "cafe\u0301.png"), ("blocK.png", "blocK.png")):
            with self.subTest(old=old):
                media = self.directory / old
                media.write_bytes(b"original")
                cid = captures.list_captures(self.root, GAME)[0]["id"]
                media.rename(self.directory / "intermediate")
                (self.directory / "intermediate").rename(self.directory / new)
                actual = os.listdir(self.directory)[0]
                self.assertNotEqual(actual, old)

                # Model an aliasing mount even on a case-sensitive disk. Leave enumeration untouched.
                def alias(call, old=old, new=new):
                    def wrapped(path, *args, **kwargs):
                        if kwargs.get("dir_fd") is not None:
                            if path == old:
                                path = new
                            elif path == old.swapcase() and path != new:
                                # Normalization-insensitive storage can still distinguish case.
                                raise FileNotFoundError(path)
                        return call(path, *args, **kwargs)

                    return wrapped

                with mock.patch.object(os, "stat", alias(os.stat)), mock.patch.object(os, "open", alias(os.open)):
                    for metadata in (False, True):
                        with (
                            self.assertRaises(FileNotFoundError),
                            captures.open_capture(self.root, GAME, cid, metadata=metadata),
                        ):
                            self.fail("the previous spelling still resolves")
                with captures.open_capture(self.root, GAME, captures.capture_id(GAME, actual), metadata=False) as (
                    name,
                    stream,
                    _,
                ):
                    self.assertEqual((name, stream.read()), (actual, b"original"))
                (self.directory / actual).unlink()

    def test_alias_probe_requires_an_exact_entry_when_the_reported_name_is_unreliable(self):
        name = "clip.png"
        media = self.directory / name
        media.write_bytes(b"clip")
        cid = captures.list_captures(self.root, GAME)[0]["id"]
        inspect, open_fd = os.stat, os.open

        def alias(path):
            return name if path == name.swapcase() else path

        with (
            mock.patch.object(host_os, "MACOS", True),
            mock.patch.object(os, "stat", lambda path, *a, **kw: inspect(alias(path), *a, **kw)),
            mock.patch.object(os, "open", lambda path, *a, **kw: open_fd(alias(path), *a, **kw)),
            mock.patch.object(host_os, "open_file_name", side_effect=[name, name.swapcase(), OSError("unavailable")]),
            mock.patch.object(os, "scandir", wraps=os.scandir) as scans,
        ):
            for expected_scans in (0, 1, 2):
                with captures.open_capture(self.root, GAME, cid, metadata=False) as (_, stream, _):
                    self.assertEqual(stream.read(), b"clip")
                self.assertEqual(scans.call_count, expected_scans)

    def test_stale_hint_respects_removals_and_replacements(self):
        # Exercise hits even if a coarse filesystem does not report a directory change.
        self.enterContext(mock.patch.object(capture_hints, "directory_stamp", return_value=(1, 2, 3, 4)))
        media = self.directory / "screen.png"
        media.write_bytes(b"original")
        cid = captures.list_captures(self.root, GAME)[0]["id"]
        self.enterContext(
            mock.patch.object(captures, "capture_id", side_effect=AssertionError("expected a stale hint"))
        )
        media.unlink()
        with self.assertRaises(FileNotFoundError), captures.open_capture(self.root, GAME, cid, metadata=True):
            self.fail("metadata survived media removal")
        outside = self.base / "outside"
        outside.write_bytes(b"outside")
        media.symlink_to(outside)
        with self.assertRaises(OSError), captures.open_capture(self.root, GAME, cid, metadata=False):
            self.fail("a link replaced listed media")
        media.unlink()
        media.write_bytes(b"new")
        with captures.open_capture(self.root, GAME, cid, metadata=False) as (_, stream, _):
            self.assertEqual(stream.read(), b"new")
        (self.directory / "screen.png.json").symlink_to(outside)
        with self.assertRaises(OSError), captures.open_capture(self.root, GAME, cid, metadata=True):
            self.fail("a link replaced listed metadata")

    def test_case_only_rename_invalidates_listed_name_and_misses_still_apply_exclusions(self):
        media = self.directory / "screen.png"
        media.write_bytes(b"original")
        for name in (".hidden.png", "other.txt"):
            (self.directory / name).write_bytes(b"excluded")
        cid = captures.list_captures(self.root, GAME)[0]["id"]
        renamed = self.directory / "screen.PNG"
        media.rename(renamed)
        # Make a changed directory timestamp deterministic even on coarse filesystems.
        os.utime(self.directory, (1_600_000_000, 1_600_000_000))
        with mock.patch.object(captures, "capture_id", wraps=captures.capture_id) as ids:
            with self.assertRaises(FileNotFoundError), captures.open_capture(self.root, GAME, cid, metadata=False):
                self.fail("the old spelling was accepted")
            ids.assert_called_once_with(GAME, renamed.name)
        rows = captures.list_captures(self.root, GAME)
        self.assertEqual([row["file"] for row in rows], [renamed.name])
        with mock.patch.object(captures, "capture_id", wraps=captures.capture_id) as ids:
            with captures.open_capture(self.root, GAME, rows[0]["id"], metadata=True) as (name, stream, _):
                self.assertEqual((name, stream), (renamed.name, None))
            ids.assert_not_called()
            for name in (media.name, ".hidden.png", "other.txt"):
                with (
                    self.assertRaises(FileNotFoundError),
                    captures.open_capture(self.root, GAME, captures.capture_id(GAME, name), metadata=False),
                ):
                    self.fail(name)

    def test_listing_ignores_nonregular_media_and_sidecars(self):
        other = self.base / "other"
        other.write_text(json.dumps({"kind": "outside"}))
        (self.directory / "link.png").symlink_to(other)
        os.link(other, self.directory / "hardlink.png")
        (self.directory / "directory.png").mkdir()
        os.mkfifo(self.directory / "pipe.png")
        media = self.directory / "screen.png"
        media.write_bytes(b"screen")
        sidecar = self.directory / "screen.png.json"
        sidecar.symlink_to(other)
        self.assertEqual(
            [(row["file"], row["kind"]) for row in captures.list_captures(self.root, GAME)],
            [("screen.png", "screenshot")],
        )

    def test_screenshots_read_the_listed_directory_once_and_skip_large_or_linked_files(self):
        (self.directory / "screen.PNG").write_bytes(b"image")
        (self.directory / "large.png").write_bytes(b"bigger")
        (self.directory / "link.png").symlink_to(self.directory / "screen.PNG")
        replacement = self.base / "replacement"
        replacement.mkdir()
        (replacement / "screen.PNG").write_bytes(b"other")
        scandir = os.scandir

        def move_then_scan(directory):
            self.directory.rename(self.root / "old-captures")
            replacement.rename(self.directory)
            return scandir(directory)

        with mock.patch.object(captures.os, "scandir", side_effect=move_then_scan):
            self.assertEqual(list(captures.screenshot_bytes(self.root, GAME, max_bytes=5)), [b"image"])

    def test_listing_does_not_follow_replaced_directory_components(self):
        (self.directory / "screen.png").write_bytes(b"screen")
        for directory in (self.directory, self.root, self.root.parent):
            with self.subTest(directory=directory):
                moved = directory.with_name(directory.name + "-moved")
                directory.rename(moved)
                directory.symlink_to(moved, target_is_directory=True)
                try:
                    self.assertEqual(captures.list_captures(self.root, GAME), [])
                finally:
                    directory.unlink()
                    moved.rename(directory)

    def test_demo_listing_opens_both_capture_directory_levels(self):
        root = paths.library_dir()
        folder = captures.captures_dir(root, "demo")
        folder.mkdir(parents=True)
        (folder / "screen.png").write_bytes(b"screen")
        self.assertEqual([row["file"] for row in captures.list_captures(root, "demo")], ["screen.png"])
        for directory in (folder, folder.parent):
            with self.subTest(directory=directory):
                moved = directory.with_name(directory.name + "-moved")
                directory.rename(moved)
                directory.symlink_to(moved, target_is_directory=True)
                try:
                    self.assertEqual(captures.list_captures(root, "demo"), [])
                finally:
                    directory.unlink()
                    moved.rename(directory)

    def test_demo_uses_configured_parent_alias_and_handles_a_loop(self):
        library = paths.library_dir()
        directory = captures.captures_dir(library, "demo")
        directory.mkdir(parents=True)
        (directory / "screen.png").write_bytes(b"screen")
        alias = self.base / "library-parent"
        alias.symlink_to(library.parent, target_is_directory=True)
        root = alias / library.name
        server = PlayerServer(lambda _: None)
        self.addCleanup(server.close)
        cid = captures.capture_id("demo", "screen.png")
        url = server.capture_url("demo", cid)
        with mock.patch.dict(os.environ, HERMRETRO_LIBRARY_DIR=str(root)):
            self.assertEqual([row["file"] for row in captures.list_captures(root, "demo")], ["screen.png"])
            self.assertEqual(fetch(url)[2], b"screen")
            alias.unlink()
            alias.symlink_to(alias, target_is_directory=True)
            self.assertEqual(captures.list_captures(root, "demo"), [])
            status, _, body = fetch(url)
            self.assertEqual((status, body), (404, b"This capture is unavailable."))

    def test_a_directory_replaced_during_lookup_does_not_redirect_the_read(self):
        name = "recording.webm"
        (self.directory / name).write_bytes(b"original")
        cid = captures.capture_id(GAME, name)
        replacement = self.base / "new-captures"
        replacement.mkdir()
        (replacement / name).write_bytes(b"replacement")
        scandir = os.scandir

        def move_then_scan(directory):
            self.directory.rename(self.root / "old-captures")
            replacement.rename(self.directory)
            return scandir(directory)

        with (
            mock.patch.object(captures.os, "scandir", side_effect=move_then_scan),
            captures.open_capture(self.root, GAME, cid, metadata=False) as (opened, stream, mime),
        ):
            self.assertEqual((opened, stream.read(), mime), (name, b"original", "video/webm"))

    def test_file_replacement_between_inspection_and_open_is_unavailable(self):
        for metadata in (False, True):
            with self.subTest(metadata=metadata):
                self._assert_replaced_file_unavailable(metadata)

    def _assert_replaced_file_unavailable(self, metadata):
        name = "screen.png"
        (self.directory / name).write_bytes(b"screen")
        selected = name + ".json" if metadata else name
        target = self.directory / selected
        target.write_bytes(b"original")
        replacement = self.base / "new-file"
        replacement.write_bytes(b"replacement")
        open_fd = os.open

        def replace_then_open(path, flags, *args, dir_fd=None):
            if path == selected and dir_fd is not None:
                replacement.replace(target)
            return open_fd(path, flags, *args, dir_fd=dir_fd)

        with (
            mock.patch.object(captures.os, "open", side_effect=replace_then_open),
            self.assertRaises(OSError),
            captures.open_capture(self.root, GAME, captures.capture_id(GAME, name), metadata=metadata),
        ):
            self.fail("a different file passed validation")

    def test_repeated_sidecar_failures_close_the_media_and_directory_descriptors(self):
        name = "screen.png"
        (self.directory / name).write_bytes(b"screen")
        sidecar = self.directory / (name + ".json")
        sidecar.write_bytes(b"{}")
        cid = captures.capture_id(GAME, name)
        open_fd, inspect = os.open, os.fstat
        sidecar_stat = sidecar.stat()
        opened = set()

        def tracked_open(*args, **kwargs):
            fd = open_fd(*args, **kwargs)
            opened.add(fd)
            return fd

        def fail_sidecar(fd):
            info = inspect(fd)
            if (info.st_dev, info.st_ino) == (sidecar_stat.st_dev, sidecar_stat.st_ino):
                raise OSError("Could not inspect sidecar")
            return info

        with (
            mock.patch.object(captures.os, "open", side_effect=tracked_open),
            mock.patch.object(captures.os, "fstat", side_effect=fail_sidecar),
        ):
            for _ in range(12):
                with self.assertRaises(OSError), captures.open_capture(self.root, GAME, cid, metadata=True):
                    self.fail("sidecar inspection should fail")
                self.assertGreaterEqual(len(opened), 3)
                for fd in opened:
                    with self.assertRaises(OSError):
                        inspect(fd)
                opened.clear()

    def test_legacy_and_current_http_responses_for_games_and_demo(self):
        server = PlayerServer({GAME: self.root}.get)
        self.addCleanup(server.close)
        for identifier, root in ((GAME, self.root), ("demo", paths.library_dir())):
            with self.subTest(identifier=identifier):
                directory = captures.captures_dir(root, identifier)
                directory.mkdir(parents=True, exist_ok=True)
                for filename, media_type in (("screen.PNG", "image/png"), ("recording.mp4", "video/mp4")):
                    media = directory / filename
                    media.write_bytes(b"capture")
                    cid = captures.capture_id(identifier, filename)
                    url = server.capture_url(identifier, cid).removesuffix("/media")
                    status, headers, body = fetch(url + "/media")
                    self.assertEqual((status, headers["Content-Type"], body), (200, media_type, b"capture"))
                    status, _, body = fetch(url + "/metadata")
                    self.assertEqual((status, json.loads(body)), (200, {"id": cid, "media": filename}))
                    sidecar = media.with_name(media.name + ".json")
                    sidecar.write_bytes(b'{"kind": "custom", "createdAt": "2026-01-02T00:00:00.000Z"}')
                    status, headers, body = fetch(url + "/metadata")
                    self.assertEqual(
                        (status, headers["Content-Type"], body),
                        (200, "application/json; charset=utf-8", sidecar.read_bytes()),
                    )
                    status, headers, body = fetch(url + "/metadata", method="HEAD")
                    self.assertEqual((status, headers["Content-Length"], body), (200, str(sidecar.stat().st_size), b""))
                    sidecar.write_bytes(b"malformed")
                    self.assertEqual(fetch(url + "/metadata")[2], b"malformed")
                self.assertEqual(
                    {row["file"]: row["kind"] for row in captures.list_captures(root, identifier)},
                    {"screen.PNG": "screenshot", "recording.mp4": "video"},
                )

    def test_http_reports_unavailable_for_missing_media_and_nonregular_metadata(self):
        server = PlayerServer({GAME: self.root}.get)
        self.addCleanup(server.close)
        name = "screen.png"
        cid = captures.capture_id(GAME, name)
        url = server.capture_url(GAME, cid)
        status, _, body = fetch(url)
        self.assertEqual((status, body), (404, b"This capture is unavailable."))

        (self.directory / name).write_bytes(b"screen")
        (self.directory / (name + ".json")).mkdir()
        status, _, body = fetch(url.removesuffix("/media") + "/metadata")
        self.assertEqual((status, body), (404, b"This capture is unavailable."))
