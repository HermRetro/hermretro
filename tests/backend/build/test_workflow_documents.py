"""First-build notes are disposable projections of approved work, unless their owner edits them."""

import os
import unittest
from unittest import mock

from backend.build import documents
from tests.backend.build import test_workflow_delivery as delivery
from tests.backend.build.test_workflow_sessions import BRIEF, Workflow
from tests.support import make_project


class Documents(Workflow):
    def setUp(self):
        super().setUp()
        self.chat = self.brief_approved()
        self.game, self.root = self.create(self.chat)
        self.folder = self.root / "docs/game"
        self.before = self.registry.get(self.game)

    def refresh(self):
        documents.sync(self.registry, self.before)

    def test_registration_and_repeat_sync(self):
        self.assertEqual(
            {path.name for path in self.folder.iterdir()},
            {"GAME-BRIEF.md", "BACKLOG.md", "DECISIONS.md", "TEST-RESULTS.md"},
        )
        brief = (self.folder / "GAME-BRIEF.md").read_text()
        for text in ("Night Shift", "R1", "Steer between lanes.", "8 packages in 60 s", "D-pad"):
            self.assertIn(text, brief)
        with mock.patch.object(documents, "_publish") as write:
            self.refresh()
            write.assert_not_called()

    def test_only_approved_changes_and_latest_snapshot(self):
        self.show_style(self.chat, self.root)
        self.assertTrue(self.approve(self.chat, "style", pick=1)["ok"])
        decisions = self.folder / "DECISIONS.md"
        self.assertIn("Sodium", decisions.read_text())
        self.assertIn("[x] style", (self.folder / "BACKLOG.md").read_text())
        brief = self.folder / "GAME-BRIEF.md"
        self.shown_brief(self.chat, {**BRIEF, "title": "Day Shift", "otherLevels": False})
        self.assertNotIn("Day Shift", brief.read_text())
        self.assertTrue(self.approve(self.chat)["ok"])
        self.refresh()
        self.assertIn("Day Shift", brief.read_text())
        self.assertNotIn("[ ] levels", (self.folder / "BACKLOG.md").read_text())
        for title in ("Night Shift", "Day Shift", "Sodium"):
            self.assertIn(title, decisions.read_text())

    def test_manual_files_edits_and_links_survive(self):
        outside = self.root / "mine"
        outside.write_text("mine")
        brief = self.folder / "GAME-BRIEF.md"
        brief.write_text(brief.read_text() + "my notes")
        backlog = self.folder / "BACKLOG.md"
        backlog.write_text("mine")
        decisions = self.folder / "DECISIONS.md"
        decisions.rename(self.root / "saved")
        decisions.symlink_to(outside)
        plan = self.folder / "TEST-PLAN.md"
        plan.write_text("T1: Play")
        self.shown_brief(self.chat, {**BRIEF, "title": "Day Shift"})
        self.assertTrue(self.approve(self.chat)["ok"])
        self.assertTrue(brief.read_text().endswith("my notes"))
        self.assertEqual(backlog.read_text(), "mine")
        self.assertTrue(decisions.is_symlink())
        self.assertEqual(outside.read_text(), "mine")
        self.assertEqual(plan.read_text(), "T1: Play")
        self.assertIn("T1", (self.folder / "TEST-RESULTS.md").read_text())

    def test_neither_parent_can_redirect_writes(self):
        for path in (self.folder, self.root / "docs"):
            outside = self.home.base / path.name
            outside.mkdir()
            path.rename(self.root / f"saved-{path.name}")
            path.symlink_to(outside)
            self.refresh()
            self.assertEqual(list(outside.iterdir()), [])

    def test_create_and_replace_races(self):
        brief = self.folder / "GAME-BRIEF.md"
        backlog = self.folder / "BACKLOG.md"
        write = documents._publish

        def race(folder, name, *args, **kwargs):
            path = self.folder / name
            if path in (brief, backlog):
                path.write_text("concurrent edit")
            write(folder, name, *args, **kwargs)

        self.shown_brief(self.chat, {**BRIEF, "title": "Day Shift"})
        backlog.rename(self.root / "restored")
        with mock.patch.object(documents, "_publish", race):
            self.assertTrue(self.approve(self.chat)["ok"])
        for path in (brief, backlog):
            self.assertEqual(path.read_text(), "concurrent edit")

    def test_directory_replacement_cannot_redirect_publication(self):
        outside = self.root / "elsewhere"
        outside.mkdir()
        retained = self.root / "previous"
        replace = os.replace

        def moved(src, dst, **kwargs):
            if dst == "GAME-BRIEF.md":
                self.folder.rename(retained)
                self.folder.symlink_to(outside, target_is_directory=True)
            return replace(src, dst, **kwargs)

        self.shown_brief(self.chat, {**BRIEF, "title": "Day Shift"})
        with mock.patch.object(os, "replace", moved):
            self.assertTrue(self.approve(self.chat)["ok"])
        self.assertIn("Day Shift", (retained / "GAME-BRIEF.md").read_text())
        self.assertEqual(list(outside.iterdir()), [])

    def test_disk_error_does_not_undo_approval_and_refresh_retries(self):
        self.shown_brief(self.chat, {**BRIEF, "title": "Day Shift"})
        with mock.patch.object(documents, "_write", side_effect=OSError):
            self.assertTrue(self.approve(self.chat)["ok"])
        brief = self.folder / "GAME-BRIEF.md"
        self.assertNotIn("Day Shift", brief.read_text())
        self.refresh()
        self.assertIn("Day Shift", brief.read_text())

    def test_plain_game_unchanged(self):
        root = make_project(self.home.base, "Other")
        documents.sync(self.registry, self.registry.upsert(str(root)))
        self.assertFalse((root / "docs/game/GAME-BRIEF.md").exists())


class Results(unittest.TestCase):
    def test_changed_header_suppresses_coverage_even_when_row_text_is_unchanged(self):
        game = delivery.Delivery()
        game.setUp()
        self.addCleanup(game.doCleanups)
        game.to_deliver()
        folder = game.root / "docs/game"
        (folder / "TEST-PLAN.md").write_text(delivery.PLAN.replace("Requirement", "Notes"))
        documents.sync(game.registry, game.registry.get(game.game))
        results = (folder / "TEST-RESULTS.md").read_text()
        self.assertIn("T1", results)
        self.assertNotIn("R1", results)
        self.assertNotIn("R2", results)

    def test_current_replays_and_coverage(self):
        game = delivery.Delivery()
        game.setUp()
        self.addCleanup(game.doCleanups)
        game.to_deliver()
        results = game.root / "docs/game/TEST-RESULTS.md"
        for text in ("T1", "passed", game.sha, "R1", "R2", "the van reaches a doorway"):
            self.assertIn(text, results.read_text())
        entry = game.registry.get(game.game)
        proof = entry["workflow"]["proof"]
        with mock.patch.object(game.registry, "entry_for", return_value=entry):
            for kind in ("visual", "state"):
                proof["evidence"] = {"T1": kind}
                documents.sync(game.registry, entry)
                self.assertIn(f"passed ({kind})", results.read_text())
            proof.pop("evidence")
            documents.sync(game.registry, entry)
            self.assertIn("passed", results.read_text())
            self.assertNotIn("(state)", results.read_text())
            proof["replays"]["T1"]["binding"] = "obsolete"
            documents.sync(game.registry, entry)
            self.assertNotIn("R1", results.read_text())
        plan = results.with_name("TEST-PLAN.md")
        plan.write_text("T1: Something different")
        documents.sync(game.registry, entry)
        self.assertIn("stale", results.read_text())
        self.assertNotIn("passed", results.read_text())
        game.rebuild(fill=1)
        documents.sync(game.registry, entry)
        self.assertNotIn(game.sha, results.read_text())
