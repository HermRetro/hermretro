import json
import os
from contextlib import ExitStack
from pathlib import Path
from unittest import mock

from backend.install import install_carry
from backend.install.gateway import install_swap
from backend.install import install_previous
from backend.game import layout
from backend.install.gateway.install_swap import SwapError
from backend.system import capture_lock, capture_staging
from tests.backend.install.swap_fixture import FakeRegistry, SwapCase, files_everywhere, tree


class Replacing(SwapCase):
    def test_the_users_folders_merge_and_conflicts_keep_both_copies(self):
        (self.root / "build" / "game.sym").write_text("symbols")
        theirs = (self.staged / "build" / "game.gbc").read_bytes().decode("latin-1")
        (self.root / "build" / "web").mkdir()
        (self.root / "build" / "web" / "index.html").write_text("old export")
        (self.root / "captures" / "SHOT.png").write_text("mine")
        (self.staged / "captures").mkdir()  # a new version with a file of that name, letter case aside
        (self.staged / "captures" / "shot.png").write_text("theirs")
        (self.staged / "Docs").mkdir()  # and a folder of that name (letter case aside)
        (self.staged / "Docs" / "plan.md").write_text("theirs")
        result = install_swap.replace(self.root, self.staged, FakeRegistry(), slot=self.slot)
        files = tree(self.root)
        self.assertEqual((files["Docs/plan.md"], files["Docs/plan (yours).md"]), ("theirs", "plan"))
        self.assertEqual((files["build/game.sym"], files["build/game.gbc"]), ("symbols", theirs))
        self.assertEqual((files["captures/shot.png"], files["captures/SHOT (yours).png"]), ("theirs", "mine"))
        self.assertNotIn("build/web/index.html", files)
        self.assertEqual(files["project/scene.gbsres"], '{"v": 2}')
        self.assertEqual(len(result["kept"]), 2)
        self.assertEqual(os.listdir(self.recovered), [])  # the change's folder is gone

    def test_the_old_version_is_kept_as_the_previous_one_and_the_one_before_is_retired(self):
        older = install_previous.slot_folder(self.games, "ab" * 16)
        older.mkdir(parents=True)
        (older / "marker").write_text("the version before")
        registry = FakeRegistry()
        install_swap.replace(self.root, self.staged, registry, slot=self.slot)
        self.assertEqual([call[0] for call in registry.calls], ["forget_builds", "upsert"])
        self.assertEqual(json.loads((older / "project" / "scene.gbsres").read_text()), {})  # the old version
        self.assertEqual(layout.state(older, layout.SLOT_FILE), self.slot)
        self.assertFalse((older / "marker").exists() or (older / "docs").exists())  # the user's files are in the game
        self.assertFalse((self.root / ".hermretro" / layout.SLOT_FILE).exists())
        self.assertEqual(os.listdir(self.recovered), [])

    def test_update_carries_published_captures_and_cancels_only_recorded_private_copies(self):
        folder = self.root / "captures"
        (folder / "shot.png").write_bytes(b"published capture")
        info = folder.stat()
        matching_name = f"{capture_staging.COPY_STAGE_PREFIX}{info.st_dev:x}-{info.st_ino:x}-" + "a" * 32
        user_folder = folder / matching_name
        user_folder.mkdir(mode=0o700)
        (user_folder / "media").write_bytes(b"the user's unrelated file")
        self.assertFalse((self.staged / "captures").exists())
        with (
            capture_staging.open_directory(folder) as capture_dir,
            capture_staging.runtime_directory() as records,
            ExitStack() as copy,
        ):
            with capture_lock.capture_changes():
                local = copy.enter_context(
                    capture_staging.stage_directory(capture_dir, capture_staging.COPY_STAGE_PREFIX, records=records)
                )
                stream = copy.enter_context(capture_staging.new_file(local, "media", "wb"))
            stream.write(b"private stage")
            install_swap.replace(self.root, self.staged, FakeRegistry(), slot=self.slot)
            stream.write(b"the open file can finish after unlink")
            self.assertEqual({path.name for path in folder.iterdir()}, {matching_name, "shot.png"})
            self.assertEqual((user_folder / "media").read_bytes(), b"the user's unrelated file")
            self.assertEqual((folder / "shot.png").read_bytes(), b"published capture")

    def test_unrelated_copy_does_not_stop_an_update_with_a_search_only_captures_folder(self):
        folder = self.root / "captures"
        media = folder / "shot.png"
        media.write_bytes(b"published capture")
        unrelated = self.games / "unrelated-captures"
        unrelated.mkdir()
        mode = folder.stat().st_mode & 0o777
        with (
            capture_staging.open_directory(unrelated) as capture_dir,
            capture_staging.runtime_directory() as records,
            ExitStack() as copy,
        ):
            with capture_lock.capture_changes():
                copy.enter_context(
                    capture_staging.stage_directory(capture_dir, capture_staging.COPY_STAGE_PREFIX, records=records)
                )
            folder.chmod(0o300)
            try:
                install_swap.replace(self.root, self.staged, FakeRegistry(), slot=self.slot)
                self.assertEqual(media.read_bytes(), b"published capture")
                self.assertEqual(len(list(unrelated.iterdir())), 1)
            finally:
                folder.chmod(mode)

    def test_a_version_that_cannot_play_is_not_kept_for_go_back(self):
        (self.root / "build" / "game.gbc").unlink()  # its ROM was deleted (Delete Game)
        install_swap.replace(self.root, self.staged, FakeRegistry(), slot=self.slot)
        self.assertFalse(install_previous.slot_folder(self.games, "ab" * 16).exists())

    def test_reinstall_keeps_no_previous_version(self):
        install_swap.replace(self.root, self.staged, FakeRegistry(), slot=None)
        self.assertFalse(install_previous.slot_folder(self.games, "ab" * 16).exists())
        self.assertEqual(os.listdir(self.recovered), [])

    def test_the_lock_file_held_while_changing_follows_the_game(self):
        before = os.stat(self.root / ".hermretro" / "folder.lock").st_ino
        install_swap.replace(self.root, self.staged, FakeRegistry(), slot=self.slot)
        self.assertEqual(os.stat(self.root / ".hermretro" / "folder.lock").st_ino, before)

    def test_a_file_written_after_the_carry_is_carried_by_the_second_pass(self):
        real_carry = install_swap.carry

        def carry(old, new, moved, kept):
            real_carry(old, new, moved, kept)
            if old == self.root:  # the old folder gets a new file between step 1 and step 2
                (self.root / "late.txt").write_text("late")

        with mock.patch.object(install_swap, "carry", side_effect=carry):
            install_swap.replace(self.root, self.staged, FakeRegistry(), slot=self.slot)
        self.assertEqual((self.root / "late.txt").read_text(), "late")


class FailingSteps(SwapCase):
    """A failure injected at each step of the replace table leaves exactly what the table says (README, "Changing
    an installed game"), with every file still on disk."""

    def fail(self, step, *, slot=True, undo_fails=False):
        real_rename, real_replace = os.rename, os.replace
        calls = {"carry": 0}
        real_carry = install_carry.carry

        def rename(source, target):
            source, target = Path(source), Path(target)
            if step == "aside" and source == self.root:
                raise OSError("disk error")
            if step == "into_place" and target == self.root and source.name == "incoming":
                raise OSError("disk error")
            if undo_fails and target == self.root and source.name == "previous":
                raise OSError("disk error")
            if step == "slot" and source.name == "previous" and "previous" in target.parts[-2:-1]:
                raise OSError("disk error")
            return real_rename(source, target)

        def carry(old, new, moved, kept):
            calls["carry"] += 1
            real_carry(old, new, moved, kept)
            if (step == "carry" and calls["carry"] == 1) or (step == "late_carry" and calls["carry"] == 2):
                raise OSError("disk error")

        def write(root, name, data):
            if step == "slot_record" and name == layout.SLOT_FILE:
                raise OSError("disk full")
            return real_write(root, name, data)

        real_write = layout.write_state
        registry = FakeRegistry(fail="upsert" if step == "register" else None)
        with (
            mock.patch.object(install_swap.os, "rename", side_effect=rename),
            mock.patch.object(install_swap.os, "replace", side_effect=real_replace),
            mock.patch.object(install_swap, "carry", side_effect=carry),
            mock.patch.object(install_swap.layout, "write_state", side_effect=write),
            self.assertRaises(SwapError) as failed,
        ):
            install_swap.replace(self.root, self.staged, registry, slot=self.slot if slot else None)
        return failed.exception

    def test_steps_0_to_2_undo_everything_and_say_nothing_was_changed(self):
        for step in ("slot_record", "carry", "aside", "into_place"):
            with self.subTest(step):
                self.setUp()
                before = tree(self.root)
                failure = self.fail(step)
                self.assertEqual(failure.code, "SWAP_FAILED", failure.message)
                self.assertEqual(tree(self.root), before)
                self.assertFalse((self.root / ".hermretro" / layout.SLOT_FILE).exists())
                self.assertEqual(os.listdir(self.recovered), [])

    def test_an_undo_that_fails_keeps_everything_in_the_changes_folder_and_names_it(self):
        failure = self.fail("into_place", undo_fails=True)
        self.assertEqual(failure.code, "RECOVERY_NEEDED")
        kept = Path(failure.details["kept"])
        self.assertIn(str(kept), failure.message)
        self.assertEqual(json.loads((kept / "previous" / "game.json").read_text())["title"], "Space Game")
        self.assertEqual(files_everywhere(self.games, "plan"), 1)  # the user's file, once, in the kept copy

    def test_steps_3_and_4_leave_the_new_game_and_name_the_old_copy(self):
        for step in ("late_carry", "register"):
            with self.subTest(step):
                self.setUp()
                failure = self.fail(step)
                self.assertEqual(failure.code, "RECOVERY_NEEDED")
                self.assertTrue(failure.message.startswith("The update is in place"))
                self.assertEqual(json.loads((self.root / "project" / "scene.gbsres").read_text()), {"v": 2})
                self.assertTrue((Path(failure.details["kept"]) / "previous" / "game.json").is_file())
                self.assertEqual(files_everywhere(self.games, "plan"), 1)

    def test_an_edit_written_during_a_failed_carry_is_never_replaced_by_undo(self):
        (self.staged / "docs").mkdir()

        def fail_after_carry(old, new, moved, kept):
            install_carry.carry(old, new, moved, kept)
            (old / "docs" / "plan.md").write_text("new work")
            raise OSError("out of space")

        with mock.patch.object(install_swap, "carry", fail_after_carry), self.assertRaises(SwapError) as failed:
            install_swap.replace(self.root, self.staged, FakeRegistry(), slot=self.slot)
        self.assertEqual(failed.exception.code, "RECOVERY_NEEDED")
        incoming = Path(failed.exception.details["kept"]) / "incoming"
        self.assertEqual((self.root / "docs" / "plan.md").read_text(), "new work")
        self.assertEqual((incoming / "docs" / "plan.md").read_text(), "plan")

    def test_a_new_file_after_the_late_carry_checks_its_name_survives(self):
        lookup = install_carry.same_name

        def create_conflict(folder, name):
            found = lookup(folder, name)
            if folder == self.root and name == "late.txt":
                (folder / name).write_text("new work")
            return found

        def carry(old, new, moved, kept):
            if new == self.root:
                (old / "late.txt").write_text("late")
            install_carry.carry(old, new, moved, kept)

        with (
            mock.patch.object(install_carry, "same_name", create_conflict),
            mock.patch.object(install_swap, "carry", carry),
            self.assertRaises(SwapError) as failed,
        ):
            install_swap.replace(self.root, self.staged, FakeRegistry(), slot=self.slot)
        self.assertEqual(failed.exception.code, "RECOVERY_NEEDED")
        previous = Path(failed.exception.details["kept"]) / "previous"
        self.assertEqual((self.root / "late.txt").read_text(), "new work")
        self.assertEqual((previous / "late.txt").read_text(), "late")

    def test_a_registration_that_returns_no_entry_never_retires_the_previous_game(self):
        registry = FakeRegistry()
        registry.upsert = mock.Mock(return_value=None)
        with self.assertRaises(SwapError) as failed:
            install_swap.replace(self.root, self.staged, registry, slot=None)
        self.assertEqual(failed.exception.code, "RECOVERY_NEEDED")
        folder = Path(failed.exception.details["kept"])
        self.assertFalse(json.loads((folder / "change.json").read_text()).get("registered"))
        self.assertEqual(json.loads((folder / "previous" / "project" / "scene.gbsres").read_text()), {})

    def test_step_5_leaves_the_new_game_registered_and_names_the_old_copy(self):
        failure = self.fail("slot")
        self.assertEqual(failure.code, "RECOVERY_NEEDED")
        self.assertEqual(json.loads((self.root / "project" / "scene.gbsres").read_text()), {"v": 2})
        self.assertTrue((Path(failure.details["kept"]) / "previous" / "game.json").is_file())
