import json
import os
import tempfile
import unittest
from pathlib import Path
from unittest import mock

from backend.game import descriptors, project, shelf_reads
from backend.library import bindings, registry_store
from backend.history import snapshots
from backend.runs import batches
from tests.support import isolated_home


class CatalogAndStoragePerfCaches(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)

    def test_descriptor_scan_is_scoped_to_an_unchanged_shelf_row(self):
        root = self.home.base / "game"
        root.mkdir()
        first, studio = root / "gbdk.json", root / "Puzzle.GBSPROJ"
        first.touch()
        with mock.patch.object(descriptors, "project_entries", wraps=descriptors.project_entries) as scan:
            with shelf_reads.reading():
                for _ in range(12):
                    self.assertEqual(descriptors.game_project_file(root), first)
                self.assertEqual(scan.call_count, 1)
                self.assertIsNone(descriptors.game_project_file(root, max_entries=0))
                with shelf_reads.reading(False):
                    self.assertEqual(descriptors.game_project_file(root), first)
                self.assertEqual(scan.call_count, 3)
                studio.touch()
                os.utime(root, (1, 1))  # also invalidate on filesystems with coarse timestamps
                self.assertEqual(descriptors.game_project_file(root), studio)
                self.assertEqual(scan.call_count, 4)
            with shelf_reads.reading():
                self.assertEqual(descriptors.game_project_file(root), studio)
            self.assertEqual(scan.call_count, 5)

    def test_hash_cache_evicts_lru_without_clearing_all_entries(self):
        with tempfile.TemporaryDirectory() as tmp:
            files = []
            for idx in range(5):
                p = Path(tmp) / f"f{idx}.txt"
                p.write_text(f"payload-{idx}")
                files.append(p)
            with mock.patch.object(project, "_HASH_CACHE_MAX", 3):
                with project._hash_lock:
                    project._hash_cache.clear()
                for p in files[:3]:
                    project.file_sha256(p)
                # Touch f0 so f1 becomes LRU.
                project.file_sha256(files[0])
                project.file_sha256(files[3])
                with project._hash_lock:
                    cached_paths = {key[0] for key in project._hash_cache}
                self.assertEqual(len(cached_paths), 3)
                self.assertIn(str(files[0]), cached_paths)
                self.assertNotIn(str(files[1]), cached_paths)

    def test_shelf_reads_record_text_hits_cache_across_separate_opens(self):
        with tempfile.TemporaryDirectory() as tmp:
            p = Path(tmp) / "record.json"
            p.write_text('{"ok": true}\n')
            with shelf_reads.reading(True):
                first = shelf_reads.record_text(p, 1024)
                occupied = os.open(tmp, os.O_RDONLY)
                try:
                    with mock.patch.object(os, "open", wraps=os.open) as opened:
                        second = shelf_reads.record_text(p, 1024)
                    self.assertEqual([c.args[0] for c in opened.call_args_list], [p.parent])
                finally:
                    os.close(occupied)
            self.assertEqual(first, p.read_text())
            self.assertEqual(first, second)

    def test_chat_kind_skips_exclusive_lock_for_already_recorded_chat(self):
        with tempfile.TemporaryDirectory() as tmp:
            reg = registry_store.RegistryStore(Path(tmp))
            first = bindings.chat_kind(reg, "hermretro", "chat-1", lambda: "original_modretro", max_kept=10)
            self.assertEqual(first, "original_modretro")
            with mock.patch.object(reg, "locked", side_effect=AssertionError("should not lock on fast path")):
                second = bindings.chat_kind(reg, "hermretro", "chat-1", lambda: "hermretro_engine", max_kept=10)
            self.assertEqual(second, "original_modretro")

    def test_snapshots_persist_digests(self):
        with tempfile.TemporaryDirectory() as tmp:
            base = Path(tmp) / "snaps"
            root = Path(tmp) / "game"
            root.mkdir()
            (root / "a.txt").write_bytes(b"hello world" * 1000)
            taken = snapshots.take(base, "game1", root, now_ms=1000)
            self.assertTrue(taken["created"])
            meta = json.loads((base / "game1" / "1000" / "snapshot.json").read_text())
            self.assertIn("digests", meta)
            self.assertIn("a.txt", meta["digests"])

    def test_incremental_tool_counts_decode_only_new_events(self):
        batch = batches.create(
            "req-1",
            {"id": "p1", "title": "Prompt", "text": "Make a game"},
            [{"provider": "p", "model": "m"}],
            "medium",
            50,
            kind="original_modretro",
        )
        folder = batch["runs"][0]["folder"]
        batches.write_run(batch["id"], folder, batches.RUN, {"started": 1})
        batches.append_event(batch["id"], folder, {"tool": "t1", "status": "ok"})
        self.assertEqual(batches.tool_counts(batch["id"], folder), ({"t1": 1}, 0))
        batches.append_event(batch["id"], folder, {"tool": "t1", "status": "error"})
        batches.append_event(batch["id"], folder, {"tool": "t2", "status": "ok"})
        with mock.patch.object(batches, "mistake", wraps=batches.mistake) as decoded:
            self.assertEqual(batches.tool_counts(batch["id"], folder), ({"t1": 2, "t2": 1}, 1))
        self.assertEqual([c.args[0]["status"] for c in decoded.call_args_list], ["error", "ok"])

    def test_registry_store_cache_hits_and_isolates_mutations(self):
        with tempfile.TemporaryDirectory() as tmp:
            store = registry_store.RegistryStore(Path(tmp))
            store.save(
                {"version": 1, "games": {"aaaaaaaaaaaa": {"title": "Alpha"}}, "presentations": [], "pending": {}}
            )
            first = store.load()
            first["games"]["aaaaaaaaaaaa"]["title"] = "Mutated"
            with mock.patch.object(Path, "read_text", side_effect=AssertionError("expected cache hit")):
                second = store.load()
            self.assertEqual(second["games"]["aaaaaaaaaaaa"]["title"], "Alpha")

    def test_benchmark_cover_cache_keys_only_by_sha(self):
        from backend.benchmark import results

        results._COVER_CACHE.clear()
        with mock.patch.object(results.game_cover, "cover_image", return_value="data:image/png;base64,abc") as render:
            self.assertEqual(results._cached_cover_image("deadbeef", b"raw-bytes"), "data:image/png;base64,abc")
            self.assertEqual(results._cached_cover_image("deadbeef", b"different-unused"), "data:image/png;base64,abc")
        render.assert_called_once()
        self.assertEqual(list(results._COVER_CACHE.keys()), ["deadbeef"])

    def test_supports_file_clone_caches_per_device(self):
        from backend.system import host_os

        with tempfile.TemporaryDirectory() as tmp:
            folder = Path(tmp)
            key = (os.stat(folder).st_dev, host_os.LINUX, host_os.MACOS)
            with host_os._CLONE_SUPPORT_LOCK:
                host_os._CLONE_SUPPORT.pop(key, None)
            first = host_os.supports_file_clone(folder)
            with mock.patch.object(host_os.tempfile, "TemporaryDirectory", side_effect=AssertionError("reprobed")):
                second = host_os.supports_file_clone(folder)
            self.assertEqual(first, second)
