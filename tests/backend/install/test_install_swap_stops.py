"""A gateway that stops in the middle of a change: a child process runs an update's replace or a Keep both and is
killed right after one of its steps. The tables are in backend/install/README.md#changing-an-installed-game."""

import json
import subprocess
import sys
import tempfile
from pathlib import Path

from unittest import mock

from backend.game import layout, project, release, saves
from backend.install import install_locks, install_previous
from backend.install import install_recovery, recover
from backend.library.gateway import game_workers
from backend.library.games import Registry
from backend.system import paths
from backend.system.capture_lock import capture_changes
from tests.backend.install.test_installs import Workers
from tests.backend.install.swap_fixture import SwapCase, files_everywhere

ROOT = Path(__file__).resolve().parents[3]
# The child: patch the step after which it dies (os._exit: no cleanup, as a killed gateway), then run the change.
CHILD = r"""
import json, os, sys
sys.path.insert(0, sys.argv[1])
from pathlib import Path
from unittest import mock
from backend.game import layout, saves
from backend.install.gateway import install_swap
from backend.library.gateway import announce
from backend.library.games import Registry as Library
root, staged, stop, kind = Path(sys.argv[2]), Path(sys.argv[3]), sys.argv[4], sys.argv[5]
slot = json.loads(sys.argv[6])
library = Library(Path(sys.argv[7]))
target = json.loads(sys.argv[8])

def die(*_args, **_kwargs):
    os._exit(0)

class Registry:
    directory = library.directory

    def __getattr__(self, name):
        def record(*args, **kwargs):
            if name == stop:
                die()
            return getattr(library, name)(*args, **kwargs)
        return record

real_carry, real_rename, real_replace, carries = install_swap.carry, os.rename, os.replace, []

def carry(old, new, moved, kept):
    carries.append(old)
    if stop == "carry" and len(carries) == 1:
        die()
    if stop == "late_carry" and len(carries) == 2:
        die()
    real_carry(old, new, moved, kept)
    if stop == "after_carry" and len(carries) == 1:
        die()

def replace(source, target, **kwargs):
    if stop == "between_renames" and Path(source).name == "folder.lock":
        die()
    return real_replace(source, target, **kwargs)

def rename(source, target):
    if stop == "incoming" and Path(source).name == "incoming" and Path(target) == root:
        die()
    return real_rename(source, target)

real_restore = saves.restore_snapshot

def restore_save(*args):
    if stop == "before_save":
        die()
    real_restore(*args)
    if stop == "after_save":
        die()

patches = [
    mock.patch.object(saves, "restore_snapshot", side_effect=restore_save),
    mock.patch.object(install_swap.host, "data_dir", return_value=Path(__file__).parent / "profile"),
    mock.patch.object(install_swap, "carry", side_effect=carry),
    mock.patch.object(install_swap.os, "replace", side_effect=replace),
    mock.patch.object(install_swap.os, "rename", side_effect=rename),
    mock.patch.object(announce, "emit", return_value=0),  # the listeners: test_install_keep_both_transfers
]
named = {"keep_previous": (install_swap, "_keep_previous"), "drop": (install_swap.Change, "drop"),
         "new_identity": (install_swap.layout, "new_identity"), "unique_folder": (install_swap.install_locks, "unique_folder")}
if stop in named:
    patches.append(mock.patch.object(*named[stop], side_effect=die))
for patch in patches:
    patch.start()
if kind == "replace":
    install_swap.replace(root, staged, Registry(), slot=slot)
elif kind == "restore":
    install_swap.restore(root, Registry(), build=lambda root: None, target=target)
else:
    install_swap.keep_both(root, Registry(), staged=staged)
print("finished")
"""


class Stops(SwapCase):
    @classmethod
    def setUpClass(cls):
        super().setUpClass()
        # Each crash needs a new interpreter. Share only bytecode compiled during this test run.
        cls.child_cache = cls.enterClassContext(tempfile.TemporaryDirectory(prefix="swap-pyc-"))

    def setUp(self):
        super().setUp()
        self.registry = Registry(paths.library_dir())
        self.registry.upsert(str(self.root))
        self.workers = Workers()

    def recover(self, *pending):
        self.assertEqual(
            recover(self.games, self.registry, lambda path: game_workers.hold(path, self.workers)),
            [str(folder) for folder in pending],
        )
        self.assertFalse(self.workers.held)

    def stop_after(self, stop: str, kind: str = "replace", target=None) -> Path | None:
        script = self.home.base / "child.py"
        script.write_text(CHILD)
        done = subprocess.run(
            [sys.executable, "-I", "-X", f"pycache_prefix={self.child_cache}", str(script), str(ROOT),
             str(self.root), str(self.staged), stop, kind, json.dumps(self.slot), str(self.registry.directory),
             json.dumps(target)],
            capture_output=True, text=True, timeout=120,
        )  # fmt: skip
        self.assertEqual((done.returncode, done.stdout.strip()), (0, ""), done.stderr)  # it died where it was told
        self.assertEqual(files_everywhere(self.games, "plan"), 1, "the user's file is on disk, once")
        changes = list((self.games / ".hermretro-installs" / "recovered").iterdir())
        return changes[0] if changes else None

    def scene(self, folder: Path):
        return json.loads((folder / "project" / "scene.gbsres").read_text())

    def test_before_and_during_the_first_carry_the_game_is_the_old_version(self):
        for stop in ("carry", "after_carry"):
            with self.subTest(stop):
                self.setUp()
                change = self.stop_after(stop)
                self.assertEqual(self.scene(self.root), {})
                self.assertEqual(self.scene(change / "incoming"), {"v": 2})
                self.assertTrue(
                    (self.root / ".hermretro" / layout.SLOT_FILE).is_file()
                )  # read by nothing in a live game

    def test_between_the_two_renames_both_copies_are_in_the_changes_folder(self):
        change = self.stop_after("between_renames")
        self.assertFalse(self.root.exists())
        self.assertEqual((self.scene(change / "previous"), self.scene(change / "incoming")), ({}, {"v": 2}))
        self.assertEqual((change / "incoming" / "docs" / "plan.md").read_text(), "plan")

    def test_after_the_swap_the_game_is_the_new_version(self):
        for stop in ("late_carry", "forget_builds", "keep_previous"):
            with self.subTest(stop):
                self.setUp()
                change = self.stop_after(stop)
                self.assertEqual(self.scene(self.root), {"v": 2})
                self.assertEqual(self.scene(change / "previous"), {})  # the old copy, until the slot takes it
                self.assertEqual((self.root / "docs" / "plan.md").read_text(), "plan")

    def test_after_the_slot_step_the_old_version_is_the_previous_one(self):
        self.stop_after("drop")
        slot = self.games / ".hermretro-installs" / "previous" / ("ab" * 16)
        self.assertEqual((self.scene(self.root), self.scene(slot)), ({"v": 2}, {}))

    def test_keep_both_before_the_remix_has_its_own_identity_leaves_the_old_game(self):
        self.stop_after("new_identity", "keep_both")
        self.assertEqual(layout.game_identity(self.root), "ab" * 16)
        self.assertIsNotNone(release.installed(self.root))  # imported.json is ignored while install.json exists
        self.assertTrue(layout.state(self.root, layout.IMPORTED_FILE))

    def test_keep_both_after_each_later_step(self):
        cases = {  # where the edited copy is, and where the other version is (None: not placed yet)
            "unique_folder": lambda change, remix: (self.root, None),
            "move": lambda change, remix: (remix, None),
            "incoming": lambda change, remix: (remix, change / "incoming"),
            "upsert": lambda change, remix: (remix, self.root),
        }
        for stop, where in cases.items():
            with self.subTest(stop):
                self.setUp()
                change = self.stop_after(stop, "keep_both")
                edited, other = where(change, self.games / "Space Game (edited)")
                self.assertNotEqual(layout.game_identity(edited), "ab" * 16)  # the user's own game, a remix
                self.assertIsNone(release.installed(edited))
                self.assertEqual((edited / "docs" / "plan.md").read_text(), "plan")
                if other is not None:
                    self.assertEqual(self.scene(other), {"v": 2})

    def test_recovery_before_the_swap_undoes_only_the_users_moves(self):
        for stop in ("carry", "after_carry", "between_renames", "incoming"):
            with self.subTest(stop):
                self.setUp()
                (self.staged / "Docs").mkdir()
                (self.staged / "Docs" / "plan.md").write_text("theirs")
                lock = (self.root / layout.STATE_DIR / "folder.lock").stat().st_ino
                folder = self.stop_after(stop)
                self.recover()
                self.recover()
                self.assertEqual(self.scene(self.root), {})
                self.assertEqual((self.root / "docs" / "plan.md").read_text(), "plan")
                self.assertEqual((folder / "incoming" / "Docs" / "plan.md").read_text(), "theirs")
                self.assertEqual((self.root / layout.STATE_DIR / "folder.lock").stat().st_ino, lock)
                self.assertFalse((self.root / layout.STATE_DIR / layout.SLOT_FILE).exists())

    def test_recovery_after_the_swap_finishes_the_update_and_preserves_the_slot(self):
        for stop in ("late_carry", "forget_builds", "keep_previous", "drop"):
            with self.subTest(stop):
                self.setUp()
                self.make_slot()
                folder = self.stop_after(stop)
                if stop == "late_carry":
                    (folder / "previous" / "late.txt").write_text("late")
                self.recover()
                self.recover()
                self.assertEqual(self.scene(self.root), {"v": 2})
                self.assertEqual((self.root / "docs" / "plan.md").read_text(), "plan")
                self.assertEqual(install_previous.previous(self.root)["commit"], self.slot["commit"])
                if stop == "late_carry":
                    self.assertEqual((self.root / "late.txt").read_text(), "late")

    def test_go_back_recovers_before_and_after_the_swap(self):
        for stop in ("incoming", "late_carry"):
            with self.subTest(stop):
                self.setUp()
                slot = self.make_slot()
                self.stop_after(stop, "restore")
                self.recover()
                self.recover()
                self.assertEqual(self.scene(self.root), {} if stop == "incoming" else {"v": 0})
                self.assertEqual(slot.exists(), stop == "incoming")
                self.assertEqual((self.root / "docs" / "plan.md").read_text(), "plan")
                self.assertFalse((self.root / layout.STATE_DIR / layout.SLOT_FILE).exists())

    def test_keep_both_recovers_only_after_the_transfer_is_complete(self):
        for stop in ("move", "incoming", "upsert"):
            with self.subTest(stop):
                self.setUp()
                folder = self.stop_after(stop, "keep_both")
                if stop == "move":
                    self.recover(folder)
                    self.assertFalse(self.root.exists())
                    continue
                self.recover()
                self.recover()
                remix = self.games / "Space Game (edited)"
                self.assertEqual((remix / "docs" / "plan.md").read_text(), "plan")
                self.assertEqual(self.scene(self.root), {"v": 2})
                for game in (self.root, remix):
                    self.assertEqual(self.registry.game_for_root(str(game))["identity"], layout.game_identity(game))

    def test_recovery_skips_a_busy_game_then_retries(self):
        folder = self.stop_after("between_renames")
        with install_locks.id_lock(self.games, self.slot["identity"]):
            self.in_thread(self.recover)
            self.assertFalse(self.root.exists())
        self.workers.busy.add(str(self.root))
        self.recover(folder)
        self.assertFalse(self.root.exists())
        self.workers.busy.clear()
        self.recover()
        self.assertEqual(self.scene(self.root), {})

    def test_another_game_an_occupied_path_or_an_unreadable_receipt_needs_attention(self):
        for kind in ("occupied", "identity", "link", "traversal", "invalid"):
            with self.subTest(kind):
                self.setUp()
                folder = self.stop_after("between_renames")
                receipt = folder / "change.json"
                if kind == "occupied":
                    self.root.mkdir()
                elif kind == "identity":
                    layout.write_state(folder / "previous", layout.IDENTITY_FILE, {"id": "de" * 16})
                elif kind == "link":
                    self.root.symlink_to(folder / "previous", target_is_directory=True)
                elif kind == "traversal":
                    receipt.write_text(json.dumps({**json.loads(receipt.read_text()), "root": "../Space Game"}))
                else:
                    receipt.write_text("{")
                self.recover(folder)
                self.assertTrue((folder / "previous").is_dir())
                self.assertEqual((folder / "incoming" / "docs" / "plan.md").read_text(), "plan")

    def test_recovery_never_overwrites_a_new_local_file_or_follows_a_directory_link(self):
        for kind in ("new", "symlink"):
            with self.subTest(kind):
                self.setUp()
                (self.staged / "docs").mkdir()
                folder = self.stop_after("after_carry")
                if kind == "new":
                    (self.root / "docs" / "plan.md").write_text("edited")
                else:
                    (self.root / "docs").rename(self.root / "original")
                    (self.root / "docs").symlink_to(self.home.base, target_is_directory=True)
                self.recover(folder)
                self.assertEqual((folder / "incoming" / "docs" / "plan.md").read_text(), "plan")
                self.assertFalse((self.home.base / "plan.md").exists())
                if kind == "new":
                    self.assertEqual((self.root / "docs" / "plan.md").read_text(), "edited")

    def test_old_changes_are_reported_without_guessing_what_moved(self):
        self.recover()
        self.assertFalse(self.recovered.exists())
        folder = self.recovered / "Stuff-20251230T111111Z-3"
        (folder / "incoming").mkdir(parents=True)
        (folder / "incoming" / "note.txt").write_text("pending")
        (self.recovered / "Other folder").mkdir()
        (self.recovered / "Empty-20251230T111111Z").mkdir()
        (self.recovered / "Link-20251230T111111Z").symlink_to(folder, target_is_directory=True)
        self.recover(folder)
        self.assertEqual((folder / "incoming" / "note.txt").read_text(), "pending")

    def test_go_back_can_stop_again_while_returning_the_slot(self):
        slot = self.make_slot()
        folder = self.stop_after("incoming", "restore")
        move = install_recovery._move

        def interrupt(source, destination):
            move(source, destination)
            if destination == slot:
                raise OSError("lost connection")

        with mock.patch.object(install_recovery, "_move", side_effect=interrupt):
            self.recover(folder)
        self.assertTrue(slot.exists())
        self.recover()
        self.assertEqual(self.scene(self.root), {})
        self.assertEqual(self.scene(slot), {"v": 0})
        self.assertEqual((self.root / "docs" / "plan.md").read_text(), "plan")

    def test_go_back_recovers_the_save_only_when_progress_still_matches(self):
        for stop in ("before_save", "after_save"):
            for newer in (False, True):
                with self.subTest(stop, newer=newer):
                    self.setUp()
                    slot = self.make_slot()
                    library, game = self.registry.directory, project.game_id(self.root)
                    with capture_changes():
                        saves.restore_snapshot(library, game, b"earlier")
                        previous = saves.snapshot(library, game, backup=True)
                        saves.restore_snapshot(library, game, b"current")
                        current = saves.snapshot(library, game)
                    kept = layout.state(slot, layout.SLOT_FILE)
                    layout.write_state(slot, layout.SLOT_FILE, {**kept, "batterySave": previous})
                    target = {"saveRevision": current, "previousSave": previous}
                    folder = self.stop_after(stop, "restore", target)
                    self.assertEqual(saves.snapshot(library, game), previous if stop == "after_save" else current)
                    if newer:
                        with capture_changes():
                            saves.restore_snapshot(library, game, b"new progress")
                        self.recover(folder)
                        self.assertEqual(saves.battery_save(self.registry, game)[0], b"new progress")
                    else:
                        self.recover()
                        self.recover()
                        self.assertEqual(saves.battery_save(self.registry, game)[0], b"earlier")
                    self.assertEqual(saves.read_backup(library, game, current), b"current")

    def test_a_truncated_carry_log_cannot_orphan_files_in_the_hidden_copy(self):
        folder = self.stop_after("between_renames")
        (folder / "carry.jsonl").write_bytes(b"")
        self.recover(folder)
        self.assertFalse(self.root.exists())
        self.assertEqual((folder / "incoming" / "docs" / "plan.md").read_text(), "plan")

    def test_a_truncated_log_before_the_checkpoint_still_needs_attention(self):
        folder = self.stop_after("after_carry")
        self.assertNotIn("carryDigest", json.loads((folder / "change.json").read_text()))
        log = folder / "carry.jsonl"
        header, *_ = log.read_bytes().splitlines(keepends=True)
        log.write_bytes(header)
        self.recover(folder)
        self.assertFalse((folder / "resolved.json").exists())
        self.assertEqual((folder / "incoming" / "docs" / "plan.md").read_text(), "plan")

    def test_an_older_complete_move_log_still_recovers(self):
        folder = self.stop_after("between_renames")
        log = folder / "carry.jsonl"
        log.write_bytes(log.read_bytes().split(b"\n", 1)[1])
        receipt = folder / "change.json"
        receipt.write_text(json.dumps({**json.loads(receipt.read_text()), "version": 1}))
        self.recover()
        self.assertEqual((self.root / "docs" / "plan.md").read_text(), "plan")

    def test_a_different_registry_owner_is_never_replaced(self):
        folder = self.stop_after("between_renames")
        data = self.registry.load()
        data["games"][project.game_id(self.root)]["identity"] = "de" * 16
        self.registry.save(data)
        self.recover(folder)
        self.assertFalse(self.root.exists())
        self.assertEqual(self.registry.game_for_root(str(self.root))["identity"], "de" * 16)

    def test_the_same_filesystem_can_get_a_new_device_number_after_a_restart(self):
        folder = self.stop_after("incoming")
        receipt = folder / "change.json"
        record = json.loads(receipt.read_text())
        for key in ("folder", "old", "incoming", "lock"):
            record[key][0] += 1
        receipt.write_text(json.dumps(record))
        self.recover()
        self.assertEqual((self.root / "docs" / "plan.md").read_text(), "plan")
