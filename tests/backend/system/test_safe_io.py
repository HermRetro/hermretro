import fcntl
import os
import stat
import tempfile
import threading
import unittest
from pathlib import Path
from unittest import mock

from backend.system import locks, safe_io
from tests.support import isolated_home


class SafeIO(unittest.TestCase):
    def setUp(self):
        self.folder = isolated_home(self).base / "files"
        self.folder.mkdir()
        self.path = self.folder / "file"

    def test_atomic_publication_keeps_the_first_writer_and_cleans_failed_replacements(self):
        safe_io.atomic_write_bytes(self.path, b"original", replace=False)
        safe_io.atomic_write_bytes(self.path, b"other", replace=False)
        with mock.patch.object(os, "replace", side_effect=OSError("full")), self.assertRaises(OSError):
            safe_io.atomic_write_bytes(self.path, b"replacement")
        self.assertEqual(self.path.read_bytes(), b"original")
        self.assertEqual(list(self.folder.iterdir()), [self.path])
        safe_io.atomic_write_bytes(self.path, b"updated")
        self.assertEqual(self.path.read_bytes(), b"updated")

    def test_reads_are_bounded_and_do_not_follow_a_link(self):
        self.path.write_bytes(b"123")
        data, info = safe_io.read_nofollow(self.path, max_bytes=3)
        self.assertEqual((data, info.st_ino), (b"123", self.path.stat().st_ino))
        with self.assertRaises(safe_io.FileTooLarge):
            safe_io.read_nofollow(self.path, max_bytes=2)
        link = self.folder / "link"
        link.symlink_to(self.path)
        with self.assertRaises(OSError):
            safe_io.read_nofollow(link, max_bytes=3)

    def test_a_fifo_is_rejected_without_waiting_for_a_writer(self):
        os.mkfifo(self.path)
        real_open = os.open

        def checked_open(path, flags, *, dir_fd=None):
            self.assertTrue(flags & os.O_NONBLOCK)
            return real_open(path, flags, dir_fd=dir_fd)

        with mock.patch.object(os, "open", side_effect=checked_open), self.assertRaises(OSError):
            safe_io.read_nofollow(self.path, max_bytes=3)

    def test_read_nofollow_closes_descriptor_when_fdopen_fails(self):
        self.path.write_bytes(b"ok")
        real_open, opened = os.open, []

        def tracked_open(*args, **kwargs):
            fd = real_open(*args, **kwargs)
            opened.append(fd)
            return fd

        with (
            mock.patch.object(os, "open", side_effect=tracked_open),
            mock.patch.object(os, "fdopen", side_effect=OSError("fdopen failed")),
            self.assertRaises(OSError),
        ):
            safe_io.read_nofollow(self.path, max_bytes=16)
        [fd] = opened
        with self.assertRaises(OSError):
            os.fstat(fd)

    def test_atomic_write_options_and_json_format(self):
        missing = self.folder / "missing" / "file.json"
        with self.assertRaises(FileNotFoundError):
            safe_io.atomic_write_json(missing, {"a": 1}, create_parent=False)
        safe_io.atomic_write_json(self.path, {"name": "café"}, indent=None, ensure_ascii=False, create_parent=False)
        self.assertEqual(self.path.read_text(encoding="utf-8"), '{"name": "café"}\n')
        events = []
        safe_io.atomic_write_bytes(
            self.path,
            b"mode-kept",
            mode=0o640,
            create_parent=False,
            before_replace=lambda: events.append("before"),
        )
        self.assertEqual(
            (events, self.path.read_bytes(), stat.S_IMODE(self.path.stat().st_mode)), (["before"], b"mode-kept", 0o640)
        )
        with self.assertRaises(RuntimeError):
            safe_io.atomic_write_bytes(
                self.path,
                b"aborted",
                create_parent=False,
                before_replace=mock.Mock(side_effect=RuntimeError("abort")),
            )
        self.assertEqual(self.path.read_bytes(), b"mode-kept")
        self.assertEqual(list(self.folder.iterdir()), [self.path])


class FileLocks(unittest.TestCase):
    def setUp(self):
        self.folder = isolated_home(self).base / "locks"
        self.folder.mkdir()
        self.lock = self.folder / "item.lock"

    def test_nonblocking_and_timeout_raise_lock_busy_when_contended(self):
        with locks.file_lock(self.lock):
            with self.assertRaises(locks.LockBusy):
                locks.file_lock(self.lock, blocking=False).__enter__()
            with self.assertRaises(locks.LockBusy):
                locks.file_lock(self.lock, timeout=0.02, poll=0.01).__enter__()

    def test_timeout_acquires_once_holder_releases(self):
        ready = threading.Event()
        release = threading.Event()
        released = threading.Event()

        def hold():
            with locks.file_lock(self.lock):
                ready.set()
                release.wait(5)
            released.set()

        worker = threading.Thread(target=hold)
        worker.start()
        self.assertTrue(ready.wait(5))
        retries = 0

        def release_on_retry(_seconds):
            nonlocal retries
            retries += 1
            release.set()
            self.assertTrue(released.wait(5))

        try:
            with mock.patch.object(locks.time, "sleep", side_effect=release_on_retry):
                with locks.file_lock(self.lock, timeout=2.0, poll=0.01) as fd:
                    self.assertGreaterEqual(fd, 0)
            self.assertEqual(retries, 1)
        finally:
            release.set()
            worker.join(timeout=5)

    def test_create_parent_false_does_not_create_missing_ancestors(self):
        missing = self.folder / "gone" / ".hermretro-installs" / "id.lock"
        with self.assertRaises(FileNotFoundError):
            with locks.file_lock(missing, create_parent=False):
                pass
        self.assertFalse((self.folder / "gone").exists())

    def test_refuses_symlinks_and_fifos_and_sets_dir_mode(self):
        target = self.folder / "real"
        target.write_text("")
        link = self.folder / "link.lock"
        link.symlink_to(target)
        with self.assertRaises(OSError) as link_err:
            with locks.file_lock(link):
                pass
        self.assertNotIsInstance(link_err.exception, locks.LockBusy)
        fifo = self.folder / "pipe.lock"
        os.mkfifo(fifo)
        with self.assertRaises(OSError) as fifo_err:
            with locks.file_lock(fifo):
                pass
        self.assertNotIsInstance(fifo_err.exception, locks.LockBusy)
        nested = self.folder / "private" / "x.lock"
        with locks.file_lock(nested, dir_mode=0o700):
            self.assertEqual(stat.S_IMODE(nested.parent.stat().st_mode), 0o700)
        with open(self.lock, "a+") as handle:
            fcntl.flock(handle, fcntl.LOCK_EX)
            try:
                with self.assertRaises(locks.LockBusy):
                    with locks.file_lock(self.lock, blocking=False):
                        pass
            finally:
                fcntl.flock(handle, fcntl.LOCK_UN)


class FolderBytes(unittest.TestCase):
    def test_folder_bytes_counts_the_whole_tree_without_following_links(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            for rel, size in (("downloads/a.zip", 100), ("cache/deep/b.bin", 20), ("bin/tool", 3), ("top.txt", 4)):
                (root / rel).parent.mkdir(parents=True, exist_ok=True)
                (root / rel).write_bytes(b"x" * size)
            os.symlink(root / "downloads", root / "link")
            link = (root / "link").lstat().st_size
            self.assertEqual(safe_io.folder_bytes(root), 127 + link)
            self.assertEqual(safe_io.folder_bytes(root / "top.txt"), 4)
