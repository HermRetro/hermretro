import json
import os
import unittest
from pathlib import Path
from unittest import mock

from backend.history import snapshots
from tests.support import isolated_home, make_project


def metadata(build):
    return json.dumps({"game": "g", "reason": "build", "builds": [build]})


class SnapshotListing(unittest.TestCase):
    def setUp(self):
        home = isolated_home(self)
        self.store = home.data / "snapshots"
        self.root = make_project(home.base)
        self.path = self.store / "g" / "1000" / "snapshot.json"

    def listed(self, **kwargs):
        return snapshots.list_snapshots(self.store, "g", **kwargs)

    def test_only_new_or_reused_snapshots_are_read_again(self):
        snapshots.take(self.store, "g", self.root, now_ms=1000)
        original = Path.open
        reads = []

        def track(path, *args, **kwargs):
            reads.append(path)
            return original(path, *args, **kwargs)

        with mock.patch.object(Path, "open", track):
            first = self.listed()
            self.assertEqual(self.listed(), first)
        self.assertEqual(reads, [self.path])
        self.assertEqual(
            set(snapshots._listing_meta(self.path.parent)), {"game", "at", "builds", "files", "bytes", "reason"}
        )
        snapshots.take(self.store, "g", self.root, now_ms=2000, build_ref="a" * 32, build_call=("chat", "call"))
        self.assertEqual(self.listed(stored="chat")[0]["buildCalls"], [{"id": "call", "ref": "a" * 32}])
        (self.root / "project" / "scene.gbsres").write_text("changed")
        snapshots.take(self.store, "g", self.root, now_ms=3000)
        reads.clear()
        with mock.patch.object(Path, "open", track):
            self.assertEqual([item["id"] for item in self.listed()], ["3000", "1000"])
        self.assertEqual(reads, [self.path.parents[1] / "3000" / "snapshot.json"])

    def test_cached_fields_are_private_to_each_listing_and_filtered_again(self):
        snapshots.take(self.store, "g", self.root, now_ms=1000, identity="first")
        for chat in ("one", "two"):
            snapshots.take(self.store, "g", self.root, identity="first", build_ref=chat, build_call=(chat, "id"))
        meta = json.loads(self.path.read_text())
        meta["backup"] = {"at": 2000, "from": "900"}
        self.path.write_text(json.dumps(meta))
        [one] = self.listed(identity="first", stored="one")
        self.assertEqual(one["buildCalls"], [{"id": "id", "ref": "one"}])
        one["builds"].clear()
        one["buildRefs"].clear()
        one["backup"]["from"] = "changed"
        with mock.patch.object(Path, "open", side_effect=AssertionError("read unchanged snapshot")):
            self.assertEqual(self.listed(identity="second"), [])
            self.assertNotIn("buildCalls", self.listed()[0])
            [two] = self.listed(identity="first", stored="two")
        self.assertEqual(two["builds"], [1000])
        self.assertEqual(two["buildRefs"], ["one", "two"])
        self.assertEqual(two["buildCalls"], [{"id": "id", "ref": "two"}])
        self.assertEqual(two["backup"], {"at": 2000, "from": "900"})

    def test_dated_restore_candidates_require_this_games_own_build_or_backup_metadata(self):
        snapshots.take(self.store, "g", self.root, now_ms=1000, build_ref="1" * 32)
        original = json.loads(self.path.read_text())
        self.assertEqual(len(self.listed()), 1)
        for changed in ({"reason": "unknown"}, {"game": "other"}):
            self.path.write_text(json.dumps({**original, **changed}))
            self.assertEqual(self.listed(), [])
        elsewhere = self.path.with_suffix(".moved")
        self.path.rename(elsewhere)
        elsewhere.write_text(json.dumps(original))
        self.path.symlink_to(elsewhere)
        self.assertEqual(self.listed(), [])

    def test_same_size_edits_replacements_and_deletion_with_the_original_mtime(self):
        self.path.parent.mkdir(parents=True)
        self.path.write_text(metadata(1))
        info = self.path.stat()
        original = info.st_mtime_ns
        # Make ctime distinct even when both writes fall in one filesystem clock tick.
        before = os.stat_result(info, {"st_mtime_ns": original, "st_ctime_ns": 1})
        with mock.patch.object(Path, "stat", return_value=before), mock.patch.object(os, "fstat", return_value=before):
            self.assertEqual(self.listed()[0]["builds"], [1])
        self.path.write_text(metadata(2))
        os.utime(self.path, ns=(original, original))
        self.assertEqual(self.listed()[0]["builds"], [2])
        replacement = self.path.with_suffix(".part")
        replacement.write_text(metadata(3))
        os.utime(replacement, ns=(original, original))
        replacement.replace(self.path)
        self.assertEqual(self.listed()[0]["builds"], [3])
        with mock.patch.object(Path, "open", side_effect=AssertionError("read unchanged replacement")):
            self.assertEqual(self.listed()[0]["builds"], [3])
        self.path.unlink()
        self.assertEqual(self.listed(), [])

    def test_a_different_file_opened_after_stat_triggers_a_fresh_read(self):
        self.path.parent.mkdir(parents=True)
        self.path.write_text(metadata(1))
        replacement = self.path.with_suffix(".part")
        replacement.write_text(metadata(2))
        latest = self.path.with_suffix(".next")
        latest.write_text(metadata(3))
        original = Path.open

        def replace(path, *args, **kwargs):
            if replacement.exists():
                replacement.replace(path)
                source = original(path, *args, **kwargs)
                latest.replace(path)
                return source
            return original(path, *args, **kwargs)

        with mock.patch.object(Path, "open", replace):
            self.assertEqual(self.listed()[0]["builds"], [3])
        self.assertEqual(self.listed()[0]["builds"], [3])
