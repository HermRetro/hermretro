from __future__ import annotations

import hashlib
import json
import unittest
from unittest import mock

from backend import game, player
from backend.history import hooks, previews, rpcs, snapshots
from tests.support import isolated_home, make_library_game, make_rom


class SavedBuilds(unittest.TestCase):
    def setUp(self):
        home = isolated_home(self)
        self.identifier, self.root = make_library_game(home)
        self.store = home.data / "snapshots"
        self.folder = self.store / self.identifier
        self.rom = self.root / game.layout.game_rom(self.root)
        self.source = self.root / "project" / "scene.gbsres"
        self.preview = rpcs.rpc_build_preview(None)
        self.restore = rpcs.rpc_build_restore(None)
        self.review = rpcs.rpc_build_review(None)

    def history(self):
        return rpcs.rpc_builds(None)({"game": self.identifier})

    def build(self, n, *, expected=None):
        data = make_rom(fill=n)
        self.rom.write_bytes(data)
        ref = f"{n:032x}"
        sha = hashlib.sha256(expected or data).hexdigest()
        hooks.snapshot_after_build(
            tool_name="chromatic_rom_build",
            result=json.dumps(
                {
                    "buildRef": ref,
                    "structuredContent": {
                        "projectRoot": str(self.root),
                        "success": True,
                        "rom": {"sha256": sha},
                        "outputPath": str(self.rom),
                    },
                }
            ),
        )
        return {"game": self.identifier, "id": self.history()["builds"][0]["id"], "buildRef": ref}

    def test_header_checks_only_metadata_and_never_uses_the_last_chat_as_proof(self):
        first = self.build(1)
        second = self.build(2)
        params = {"game": self.identifier, "checkRef": first["buildRef"], "stored": "not-needed"}
        rpc = rpcs.rpc_builds(None)
        with (
            mock.patch.object(snapshots, "public_snapshot", side_effect=AssertionError),
            mock.patch.object(previews, "_read", side_effect=AssertionError),
            mock.patch.object(rpcs.host, "bound_game", side_effect=AssertionError),
        ):
            self.assertEqual(
                rpc(params),
                {
                    "ok": True,
                    "kept": True,
                    "current": {"ref": second["buildRef"], "sha256": hashlib.sha256(make_rom(fill=2)).hexdigest()},
                },
            )
            self.assertFalse(rpc({**params, "checkRef": "missing"})["kept"])
            self.rom.write_bytes(make_rom(fill=3))
            self.assertIsNone(rpc(params)["current"])
        with mock.patch.object(previews, "attach", side_effect=AssertionError):
            self.assertTrue(rpc({"game": self.identifier, "evidenceOnly": True})["builds"])

    def test_remounted_live_output_keeps_its_number_in_header_and_menu(self):
        saved = self.build(1)
        params = {"game": self.identifier, "checkRef": saved["buildRef"]}
        index = self.folder / "previews.json"
        records = json.loads(index.read_text())
        records[0]["stamp"][0] += 1
        index.write_text(json.dumps(records))
        self.assertEqual(rpcs.rpc_builds(None)(params)["current"]["ref"], saved["buildRef"])
        self.assertTrue(self.history()["builds"][0]["previews"][0]["live"])
        records[0]["stamp"][1] += 1
        index.write_text(json.dumps(records))
        self.assertIsNone(rpcs.rpc_builds(None)(params)["current"])
        self.assertFalse(self.history()["builds"][0]["previews"][0]["live"])

    def test_preview_close_is_independent_of_the_game_and_idempotent(self):
        close = {"release": "f" * 32}
        with mock.patch.object(player, "release_preview") as release, mock.patch.object(rpcs.host, "game_root") as root:
            self.assertTrue(self.preview(close)["ok"])
            self.assertTrue(self.preview({"release": []})["ok"])
            root.assert_not_called()
            release.assert_called_once_with(close["release"])

    def test_preview_uses_verified_guest_bytes_even_after_another_build_of_the_same_source(self):
        first = self.build(1)
        second = self.build(2)
        self.assertEqual(first["id"], second["id"])
        with mock.patch.object(player, "guest_url", return_value={"url": "guest"}) as guest:
            history = self.history()
            self.assertTrue(history["canReview"])
            self.assertEqual(
                [p["ref"] for p in history["builds"][0]["previews"]], [second["buildRef"], first["buildRef"]]
            )
            guest.assert_not_called()
            self.assertTrue(self.preview(first)["ok"])
            self.assertEqual(guest.call_args.args[0], make_rom(fill=1))
            self.assertEqual(self.rom.read_bytes(), make_rom(fill=2))
            self.assertFalse(self.preview({**first, "id": "../10"})["ok"])
            self.assertFalse(self.preview({**first, "buildRef": "other"})["ok"])
            self.assertFalse(self.preview({**first, "game": "other"})["ok"])
            guest.assert_called_once()

    def test_repeating_a_rom_identifies_the_file_on_disk_without_storing_the_output_twice(self):
        first = self.build(1)
        replacement = self.rom.with_suffix(".new")
        replacement.write_bytes(self.rom.read_bytes())
        replacement.replace(self.rom)
        second = "f" * 32
        snapshots.take(self.store, self.identifier, self.root, build_ref=second)
        previews.remember(
            self.folder, self.root, first["id"], second, hashlib.sha256(self.rom.read_bytes()).hexdigest()
        )
        records = self.history()["builds"][0]["previews"]
        self.assertEqual([(p["ref"], p["live"]) for p in records], [(second, True), (first["buildRef"], False)])
        self.assertEqual(len(list(self.folder.glob("preview-*.gb"))), 1)
        self.assertNotIn("stamp", records[0])

    def test_a_changed_output_does_not_disable_source_restore_or_attach_another_preview(self):
        first = self.build(3, expected=make_rom(fill=2))
        self.assertNotIn("previews", self.history()["builds"][0])
        self.assertFalse(self.preview(first)["ok"])
        self.source.write_text("changes")
        self.assertTrue(self.restore(first)["ok"])
        self.assertEqual(self.source.read_text(), "{}")

    def test_budget_evicts_old_output_only_and_bad_bytes_never_reach_the_guest(self):
        with mock.patch.object(previews, "_MAX_BYTES", len(make_rom())):
            first = self.build(1)
            self.source.write_text("other")
            second = self.build(2)
        self.assertEqual(len(self.history()["builds"]), 2)
        self.assertNotIn("previews", self.history()["builds"][1])
        (kept,) = self.folder.glob("preview-*.gb")
        kept.write_bytes(make_rom(fill=4))
        with mock.patch.object(player, "guest_url") as guest:
            self.assertFalse(self.preview(first)["ok"])
            self.assertFalse(self.preview(second)["ok"])
            guest.assert_not_called()
        self.assertTrue(self.review(first)["ok"])

    def test_review_excludes_protected_files_in_an_older_snapshot(self):
        protected = self.root / "captures"
        protected.mkdir(exist_ok=True)
        clip = protected / "check.gif"
        clip.write_bytes(b"old")
        with mock.patch.object(snapshots, "EXCLUDED_TOP", snapshots.EXCLUDED_TOP - {"captures"}):
            target = self.build(1)
        clip.write_bytes(b"recent")
        result = self.review(target)
        self.assertEqual((result["changed"], result["removed"]), (0, 0))
        self.assertTrue(self.restore({**target, "review": result["review"]})["ok"])
        self.assertEqual(clip.read_bytes(), b"recent")

    def test_preview_index_damage_does_not_hide_saved_files(self):
        target = self.build(1)
        (self.folder / "previews.json").write_text("not json")
        self.assertNotIn("previews", self.history()["builds"][0])
        self.assertFalse(self.preview(target)["ok"])
        self.assertTrue(self.review(target)["ok"])

    def test_review_never_writes_and_changes_since_review_block_restore_then_undo_preserves_them(self):
        target = self.build(1)
        self.source.write_text("a")
        extra = self.source.with_name("new.png")
        extra.write_bytes(b"art")
        before = snapshots._ids(self.folder)
        result = self.review(target)
        self.assertEqual((result["changed"], result["removed"]), (1, 1))
        self.assertEqual(before, snapshots._ids(self.folder))
        self.source.write_text("b")
        rejected = self.restore({**target, "review": result["review"]})
        self.assertEqual(rejected["code"], "CHANGED")
        self.assertEqual(self.source.read_text(), "b")
        self.assertEqual(before, snapshots._ids(self.folder))
        restored = self.restore({**target, "review": self.review(target)["review"]})
        self.assertTrue(restored["ok"])
        self.assertFalse(extra.exists())
        self.assertEqual(self.source.read_text(), "{}")
        backup = {"game": self.identifier, "id": restored["backup"]}
        self.assertTrue(self.restore({**backup, "review": self.review(backup)["review"]})["ok"])
        self.assertEqual(self.source.read_text(), "b")
        self.assertEqual(extra.read_bytes(), b"art")
        self.assertFalse(self.review({**target, "buildRef": "wrong"})["ok"])
