"""Overwrite and Rename, against real git repositories in a temporary folder and the test's own trash."""

import os
from pathlib import Path
from unittest import mock

from backend.hermes import host
from backend.system import trash
from backend.game import game_card, layout, release, saves
from backend.install.gateway import install_conflict, installs
from backend.install.gateway.install_conflict import Conflict
from backend.install.gateway.installs import InstallError
from backend.game.project import game_id
from backend.system import paths
from tests.backend.library.delete_case import DeleteCase
from tests.support import make_game_repo


class ConflictCase(DeleteCase):
    with_source = False

    def setUp(self):
        super().setUp()
        self.games = paths.games_dir(create=True)
        self.repos = self.home.base / "repos"
        _, mine = make_game_repo(self.repos, source=self.with_source)
        self.mine = self.install(mine, mode="game+source" if self.with_source else "game")
        _, self.elsewhere = make_game_repo(self.repos, name="copy")
        self.holder = self.inspect(self.elsewhere)["conflict"]["holder"]

    def inspect(self, link):
        return installs.inspect(link, registry=self.registry, allow_local=True)

    def install(self, link, conflict=None, mode=None):
        found = self.inspect(link)
        return installs.install(
            found["source"], found["commit"], workers=self.workers, registry=self.registry, games_dir=self.games,
            allow_local=True, conflict=conflict, step=self.steps.append, mode=mode,
        )  # fmt: skip

    def overwrite(self, revision=None):
        root = Path(self.holder["root"])
        revision = revision or self.plan(self.holder["id"], root)["revision"]

        return self.install(self.elsewhere, Conflict("overwrite", self.holder["id"], revision=revision))

    def refused(self, code, step):
        with self.assertRaises(InstallError) as caught:
            step()
        self.assertEqual(caught.exception.code, code, caught.exception.details)
        return caught.exception

    def visible(self):
        return sorted(name for name in self.games.iterdir() if not name.name.startswith("."))


class Reading(ConflictCase):
    def test_inspect_names_the_game_you_have_and_what_overwrite_would_change(self):
        found = self.inspect(self.elsewhere)
        self.assertEqual(found["conflict"]["holder"]["title"], "Space Game")
        self.assertEqual(found["conflict"]["holder"]["root"], self.mine["root"])
        self.assertEqual(found["conflict"]["changes"]["game"], {"deleted": [], "replaced": [], "added": []})
        self.assertIsNone(found["conflict"]["changes"]["game+source"])  # it has no source to install
        taken = [{"id": self.holder["id"], "title": "Space Game"}]
        self.assertEqual(found["conflict"]["rename"], {"title": "Space Game (1)", "taken": taken})

    def test_nothing_chosen_is_refused_and_changes_nothing(self):
        self.refused("ALREADY_HAVE", lambda: self.install(self.elsewhere))
        self.assertEqual(self.visible(), [self.games / "Space Game"])

    def test_a_choice_about_another_game_is_refused(self):
        self.refused("CHANGED", lambda: self.install(self.elsewhere, Conflict("rename", "0" * 12)))
        self.assertEqual(self.visible(), [self.games / "Space Game"])


class Renaming(ConflictCase):
    def test_rename_installs_a_numbered_game_of_its_own_beside_yours(self):
        first = self.install(self.elsewhere, Conflict("rename", self.holder["id"]))
        second = self.install(self.elsewhere, Conflict("rename", self.holder["id"]))
        self.assertEqual((first["title"], second["title"]), ("Space Game (1)", "Space Game (2)"))
        self.assertEqual(
            self.visible(), [self.games / "Space Game", self.games / "Space Game (1)", self.games / "Space Game (2)"]
        )
        copy = Path(first["root"])
        card = game_card.load(copy)
        self.assertNotEqual(card["id"], "ab" * 16)
        self.assertEqual(card["remixOf"], {"id": "ab" * 16, "version": "0.1.0"})
        self.assertIsNone(release.installed(copy))  # a game of its own: no updates from the link
        self.assertEqual(
            layout.state(copy, layout.IMPORTED_FILE)["source"]["canonical"],
            self.inspect(self.elsewhere)["source"]["canonical"],
        )
        self.assertEqual(game_card.load(Path(self.mine["root"]))["title"], "Space Game")

    def test_rename_installs_as_the_title_the_user_chose(self):
        done = self.install(self.elsewhere, Conflict("rename", self.holder["id"], title="Comet Drift"))
        self.assertEqual(done["title"], "Comet Drift")
        self.assertEqual(game_card.load(Path(done["root"]))["title"], "Comet Drift")
        self.assertEqual(self.visible(), [self.games / "Comet Drift", self.games / "Space Game"])
        offer = self.inspect(self.elsewhere)["conflict"]["rename"]
        taken = [
            {"id": game_id(done["root"]), "title": "Comet Drift"},
            {"id": self.holder["id"], "title": "Space Game"},
        ]
        self.assertEqual(offer, {"title": "Space Game (1)", "taken": taken})

    def test_a_title_another_library_game_has_is_refused_and_changes_nothing(self):
        for title in ("Space Game", "space GAME", "SPACE GAME"):
            conflict = Conflict("rename", self.holder["id"], title=title)
            with self.subTest(title=title):
                self.refused("TITLE_TAKEN", lambda conflict=conflict: self.install(self.elsewhere, conflict))
        self.assertEqual(self.visible(), [self.games / "Space Game"])

    def test_a_chosen_title_a_stray_folder_has_goes_into_a_numbered_folder(self):
        (self.games / "Comet Drift").mkdir()
        done = self.install(self.elsewhere, Conflict("rename", self.holder["id"], title="Comet Drift"))
        self.assertEqual((done["title"], Path(done["root"]).name), ("Comet Drift", "Comet Drift (1)"))

    def test_a_copy_title_skips_every_title_and_folder_taken(self):
        taken = {"Space Game", "space game (1)", "Space Game (3)"}
        self.assertEqual(install_conflict.copy_title("Space Game", taken), "Space Game (2)")
        self.assertEqual(install_conflict.copy_title("A" * 60, set()), "A" * 56 + " (1)")

    def test_letter_case_is_set_aside_as_the_page_sets_it_aside(self):
        self.assertEqual(install_conflict.fold("Straße"), install_conflict.fold("STRASSE"))
        self.assertEqual(install_conflict.fold("Maß"), install_conflict.fold("MAẞ"))
        self.assertEqual(install_conflict.copy_title("Kır", {"KIR (1)"}), "Kır (2)")  # the page folds ı to i too


class Overwriting(ConflictCase):
    def test_overwrite_puts_the_game_in_place_of_yours_and_yours_in_the_trash(self):
        done = self.overwrite()
        self.assertNotEqual(done["id"], self.mine["id"])
        self.assertEqual(done["title"], "Space Game")
        self.assertEqual(self.visible(), [self.games / "Space Game (1)"])
        self.assertIsNone(self.registry.get(self.mine["id"]))
        self.assertEqual(self.registry.registered_root(done["id"]), Path(done["root"]))
        self.assertIn("Space Game", self.trashed())
        record = release.installed(Path(done["root"]))
        self.assertEqual(record["source"]["canonical"], self.inspect(self.elsewhere)["source"]["canonical"])
        self.assertIn("deleting", self.steps)
        self.assertEqual(done["replaced"], {"id": self.holder["id"], "deleted": []})

    def test_overwrite_of_a_game_that_changed_since_the_plan_is_refused(self):
        self.refused("CHANGED", lambda: self.overwrite(revision="0" * 64))
        self.assertEqual(self.trashed(), set())
        record = release.installed(Path(self.mine["root"]))
        self.assertNotEqual(record["source"]["canonical"], self.inspect(self.elsewhere)["source"]["canonical"])

    def test_overwrite_of_a_game_open_in_a_chat_is_refused(self):
        self.workers.busy = InstallError("GAME_BUSY", "This game is open in a conversation.")
        self.refused("GAME_BUSY", self.overwrite)
        self.assertEqual(self.trashed(), set())


class Protection(ConflictCase):
    with_source = True

    def setUp(self):
        super().setUp()
        self.old = Path(self.mine["root"])
        self.key = self.mine["id"]
        self.slot_path = self.slot(self.old)
        self.history = host.data_dir() / "snapshots" / self.key
        self.history.mkdir(parents=True)
        self.registry.upsert(str(self.old), engine="original_modretro")
        self.registry.bind(self.key, "original", self.profile)
        self.hermes.add(self.profile_home, "original")
        self.library = self.registry.directory
        saves.restore_snapshot(self.library, self.key, b"level two")
        self.backup = saves.snapshot(self.library, self.key, backup=True)

    def intact(self):
        self.assertEqual(self.registry.registered_root(self.key), self.old)
        self.assertTrue(self.history.is_dir())
        self.assertTrue(self.slot_path.is_dir())
        self.assertEqual(saves.battery_save(self.registry, self.key)[0], b"level two")
        self.assertEqual(saves.read_backup(self.library, self.key, self.backup), b"level two")
        self.assertEqual(self.hermes.deleted, [])
        self.assertEqual(self.trashed(), set())

    def test_review_covers_a_new_local_file_previous_version_and_new_progress(self):
        review = self.plan(self.key, self.old)
        self.assertTrue(review["saves"])
        self.assertTrue(review["previous"])
        self.assertEqual(self.holder["filesRevision"], review["filesRevision"])
        (self.old / "notes.txt").write_text("keep")
        self.refused("CHANGED", lambda: self.overwrite(review["revision"]))
        review = self.plan(self.key, self.old)
        (self.slot_path / "build" / "game.gbc").write_bytes(b"other")
        self.refused("CHANGED", lambda: self.overwrite(review["revision"]))
        review = self.plan(self.key, self.old)
        saves.restore_snapshot(self.library, self.key, b"level three")
        self.refused("CHANGED", lambda: self.overwrite(review["revision"]))
        self.assertEqual(saves.battery_save(self.registry, self.key)[0], b"level three")
        self.assertEqual(self.visible(), [self.old])
        self.assertEqual(self.trashed(), set())

    def test_target_rename_failure_keeps_everything(self):
        rename = os.rename

        def fail(source, target, *args, **kwargs):
            if isinstance(target, Path) and target.parent == self.games:
                raise OSError("out of space")
            return rename(source, target, *args, **kwargs)

        with mock.patch.object(os, "rename", fail), self.assertRaisesRegex(OSError, "out of space"):
            self.overwrite()
        self.assertEqual(self.visible(), [self.old])
        self.intact()

    def test_verification_failure_keeps_everything(self):
        with mock.patch.object(install_conflict.play, "verified_meta", return_value=None):
            self.refused("CHANGED", self.overwrite)
        self.assertEqual(self.visible(), [self.old])
        self.intact()

    def test_failed_registration_rolls_the_new_folder_back(self):
        with mock.patch.object(self.registry, "upsert", side_effect=OSError("disk full")), self.assertRaises(OSError):
            self.overwrite()
        self.assertEqual(self.visible(), [self.old])
        self.intact()

    def test_slot_edits_during_registration_preserve_the_original(self):
        register = self.registry.upsert

        def changed(root, **options):
            entry = register(root, **options)
            (self.slot_path / "notes.txt").write_text("preserve this")
            return entry

        with mock.patch.object(self.registry, "upsert", changed):
            done = self.overwrite()
        self.assertNotIn("replaced", done)
        self.assertIn("warning", done)
        self.assertEqual((self.slot_path / "notes.txt").read_text(), "preserve this")
        self.intact()

    def test_chat_becoming_busy_during_registration_preserves_both_games(self):
        register = self.registry.upsert

        def started(root, **options):
            self.hermes.busy.add("original")
            return register(root, **options)

        with mock.patch.object(self.registry, "upsert", started):
            done = self.overwrite()
        self.assertNotIn("replaced", done)
        self.assertEqual(self.registry.registered_root(done["id"]), Path(done["root"]))
        self.intact()

    def test_replacement_changed_during_registration_keeps_both(self):
        register = self.registry.upsert

        def changed(root, **options):
            entry = register(root, **options)
            (Path(root) / "build" / "game.gbc").write_bytes(b"unexpected")
            return entry

        with mock.patch.object(self.registry, "upsert", changed):
            self.refused("CHANGED", self.overwrite)
        self.assertEqual(len(self.visible()), 2)
        self.intact()

    def test_no_longer_a_conflict_cannot_apply_a_stale_choice(self):
        revision = self.plan(self.key, self.old)["revision"]
        self.registry.remove(self.key)
        self.old.rename(self.home.base / "moved-out")
        self.refused("CHANGED", lambda: self.overwrite(revision))
        self.assertEqual(self.visible(), [])

    def test_stop_after_registration_keeps_both_on_the_shelf_and_all_original_data(self):
        class Stopped(BaseException):
            pass

        with mock.patch.object(trash, "move", side_effect=Stopped), self.assertRaises(Stopped):
            self.overwrite()
        self.intact()
        self.assertEqual(len(self.visible()), 2)
        for folder in self.visible():
            self.assertEqual(self.registry.registered_root(game_id(folder)), folder)

    def test_trash_failure_preserves_both_copies_and_reports_it(self):
        with mock.patch.object(trash, "move", side_effect=OSError("no trash")):
            done = self.overwrite()
        self.assertIn("warning", done)
        self.assertNotIn("replaced", done)
        self.assertEqual(self.registry.registered_root(done["id"]), Path(done["root"]))
        self.intact()

    def test_success_cleans_only_reviewed_data_and_skips_a_stray_save(self):
        stray = game_id(self.games / "Space Game (1)")
        saves.restore_snapshot(self.library, stray, b"unrelated")
        done = self.overwrite()
        self.assertEqual(done["replaced"], {"id": self.key, "deleted": ["original"]})
        self.assertIn(self.old.name, self.trashed())
        self.assertFalse(self.history.exists())
        self.assertEqual(saves.review(self.library, self.key), "")
        self.assertNotEqual(done["id"], stray)
        self.assertTrue(saves.snapshot(self.library, stray))
        self.assertEqual(saves.battery_save(self.registry, done["id"])[0], b"")


class Comparing(DeleteCase):
    def test_changes_name_each_file_and_each_folder_only_one_side_has(self):
        old, new = self.home.base / "old", self.home.base / "new"
        for root, files in (
            (
                old,
                {"game.json": "1", "notes.md": "x", "project/a.txt": "a", "build/game.gbc": "rom", ".hermretro/i": "1"},
            ),
            (new, {"game.json": "2", "build/game.gbc": "rom", "build/web/index.html": "w", "LICENSE": "MIT"}),
        ):
            for name, text in files.items():
                (root / name).parent.mkdir(parents=True, exist_ok=True)
                (root / name).write_text(text)
        self.assertEqual(
            install_conflict.changes(old, new),
            {"deleted": ["notes.md", "project/"], "replaced": ["game.json"], "added": ["LICENSE", "build/web/"]},
        )
