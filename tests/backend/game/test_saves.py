import os
import stat
import unittest
from pathlib import Path
from unittest import mock

from backend import game
from backend.library import games
from backend.player import captures_paused
from backend.system import paths
from tests.support import isolated_home

SAVE = b"\7" * 8192


class Saves(unittest.TestCase):
    def setUp(self):
        self.base = isolated_home(self).base
        self.registry = games.Registry(paths.library_dir())
        self.root = self.game("comet")
        self.gid = self.registry.upsert(str(self.root))["id"]
        self.saves = paths.library_dir() / "saves"

    def game(self, name: str) -> Path:
        root = self.base / name
        root.mkdir()
        (root / f"{name}.gbsproj").write_text("{}")
        return root

    def keep(self, data=SAVE, identifier=None):
        identifier = identifier or self.gid
        revision = game.saves.battery_save(self.registry, identifier)[1]
        return game.saves.keep_battery_save(self.registry, identifier, data, revision, game.saves.save_epoch())

    def test_a_forgotten_receipt_cannot_approve_a_stale_save(self):
        receipts = game.saves.SaveReceipts()
        epoch = game.saves.save_epoch()
        revision = game.saves.battery_save(self.registry, self.gid)[1]
        game.saves.keep_battery_save(self.registry, self.gid, SAVE, revision, epoch, receipts, "a" * 32)
        for index in range(32):
            other = self.registry.upsert(str(self.game(f"other-{index}")))["id"]
            empty = game.saves.battery_save(self.registry, other)[1]
            game.saves.keep_battery_save(self.registry, other, SAVE, empty, epoch, receipts, f"{index:032x}")
        with self.assertRaises(game.saves.SaveChanged):
            game.saves.keep_battery_save(self.registry, self.gid, SAVE, revision, epoch, receipts, "a" * 32)
        self.assertEqual(game.saves.battery_save(self.registry, self.gid)[0], SAVE)

    def test_the_save_moves_with_its_game_and_back(self):
        self.keep()
        moved = self.root.rename(self.base / "comet-edited")
        old, new = self.registry.move(str(self.root), str(moved))
        self.assertEqual(game.saves.battery_save(self.registry, new)[0], SAVE)
        self.assertFalse((self.saves / f"{old}.sav").exists())
        moved.rename(self.root)
        self.registry.move(str(moved), str(self.root))
        self.assertEqual(game.saves.battery_save(self.registry, old)[0], SAVE)
        self.assertFalse((self.saves / f"{new}.sav").exists())

    def test_a_late_save_at_the_destination_is_never_replaced(self):
        self.keep()
        destination = self.game("other")
        other = self.registry.upsert(str(destination))["id"]
        self.keep(b"theirs", other)
        with self.assertRaises(FileExistsError):
            self.registry.move(str(self.root), str(destination))
        self.assertEqual(game.saves.battery_save(self.registry, self.gid)[0], SAVE)
        self.assertEqual(game.saves.battery_save(self.registry, other)[0], b"theirs")

    def test_a_move_the_library_could_not_record_leaves_the_save_with_its_game(self):
        self.keep()
        moved = self.root.rename(self.base / "comet-edited")
        with mock.patch.object(games.Registry, "save", side_effect=OSError("disk full")):
            with self.assertRaises(OSError):
                self.registry.move(str(self.root), str(moved))
        self.assertEqual((self.saves / f"{self.gid}.sav").read_bytes(), SAVE)

    def test_an_upload_read_before_a_delete_or_the_games_reset_publishes_nothing_after_it(self):
        revision, epoch = game.saves.battery_save(self.registry, self.gid)[1], game.saves.save_epoch()
        self.registry.remove(self.gid)
        with self.assertRaises(game.saves.SaveChanged):
            game.saves.keep_battery_save(self.registry, self.gid, SAVE, revision, epoch)
        self.registry.upsert(str(self.root))
        revision, epoch = game.saves.battery_save(self.registry, self.gid)[1], game.saves.save_epoch()
        with captures_paused(saves=True):
            pass
        with self.assertRaises(game.saves.SaveChanged):
            game.saves.keep_battery_save(self.registry, self.gid, SAVE, revision, epoch)
        self.assertFalse(self.saves.exists())

    def test_clearing_logs_and_captures_leaves_an_open_players_save_alone(self):
        revision, epoch = game.saves.battery_save(self.registry, self.gid)[1], game.saves.save_epoch()
        with captures_paused():
            pass
        game.saves.keep_battery_save(self.registry, self.gid, SAVE, revision, epoch)
        self.assertEqual(game.saves.battery_save(self.registry, self.gid)[0], SAVE)

    def test_no_save_is_read_written_or_removed_through_a_link(self):
        revision = game.saves.battery_save(self.registry, self.gid)[1]

        def assert_protected():
            with self.assertRaises(OSError):
                game.saves.battery_save(self.registry, self.gid)
            with self.assertRaises(OSError):
                game.saves.keep_battery_save(self.registry, self.gid, SAVE, revision, game.saves.save_epoch())

        outside = self.base / "outside"
        outside.mkdir()
        (outside / f"{self.gid}.sav").write_bytes(b"secret")
        self.saves.symlink_to(outside)
        assert_protected()
        with self.assertRaises(OSError):
            self.registry.remove(self.gid)
        self.assertEqual((outside / f"{self.gid}.sav").read_bytes(), b"secret")
        self.registry.upsert(str(self.root))
        self.saves.unlink()
        self.saves.mkdir()
        save = self.saves / f"{self.gid}.sav"
        target = outside / f"{self.gid}.sav"
        save.symlink_to(target)
        assert_protected()
        self.assertTrue(save.is_symlink())
        save.unlink()
        os.link(target, save)
        assert_protected()
        self.assertTrue(save.samefile(target))
        self.assertEqual(target.read_bytes(), b"secret")

    def test_read_errors_never_authorize_an_empty_slot(self):
        revision = game.saves.battery_save(self.registry, self.gid)[1]
        self.keep()
        save = self.saves / f"{self.gid}.sav"
        original = os.open

        def denied(name, *args, **kwargs):
            if name == save.name:
                raise PermissionError
            return original(name, *args, **kwargs)

        with mock.patch.object(os, "open", side_effect=denied):
            with self.assertRaises(PermissionError):
                game.saves.battery_save(self.registry, self.gid)
            with self.assertRaises(PermissionError):
                game.saves.keep_battery_save(self.registry, self.gid, b"new", revision, game.saves.save_epoch())
        self.assertEqual(save.read_bytes(), SAVE)

    def test_saves_are_this_users_alone(self):
        self.saves.mkdir(mode=0o755)
        self.saves.chmod(0o755)
        previous = os.umask(0o022)
        self.addCleanup(os.umask, previous)
        self.keep()
        self.assertEqual(stat.S_IMODE(self.saves.stat().st_mode), 0o700)
        self.assertEqual(stat.S_IMODE((self.saves / f"{self.gid}.sav").stat().st_mode), 0o600)

    def test_review_matches_removal_and_tracks_live_and_backup_changes(self):
        def review():
            return game.saves.review(self.registry.directory, self.gid)

        self.assertEqual(review(), "")
        self.keep()
        live = review()
        self.assertTrue(live)
        digest = game.saves.snapshot(self.registry.directory, self.gid, backup=True)
        both = review()
        self.assertNotEqual(live, both)
        self.keep(b"more progress")
        self.assertNotEqual(review(), both)
        (self.saves / f"{self.gid}.sav").unlink()
        backup = review()
        self.assertTrue(backup)
        self.assertNotEqual(backup, both)
        (self.saves / f"{self.gid}.{digest}.sav").write_bytes(b"changed")
        self.assertNotEqual(review(), backup)
        current = review()
        other = self.saves / f"{self.gid}.unrelated.sav"
        other.write_bytes(b"other")
        self.assertEqual(review(), current)
        save = self.saves / f"{self.gid}.sav"
        save.symlink_to(other)
        linked = review()
        self.assertNotEqual(linked, current)
        other.write_bytes(b"not the linked save")
        self.assertEqual(review(), linked)
        game.saves.remove(self.registry.directory, self.gid)
        self.assertEqual(review(), "")
        self.assertEqual(list(self.saves.iterdir()), [other])
