"""Keep V3 rename requests and all related edits in one guarded Hermes patch."""

import json
import os
import unittest
from dataclasses import replace

from backend.hermes import host, project_files, scope
from backend.library import file_guard
from backend.library.gateway import hooks
from backend.system import engines
from tests.support import isolated_home, make_c_game


class ProjectMoves(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.root = make_c_game(self.home.base, "Beacon")
        self.old = self.root / "art/make_art.py"
        self.old.parent.mkdir()
        self.old.write_text("pass\n")
        self.new = self.old.with_name("make-art.py")
        registry = host.registry()
        row = registry.upsert(str(self.root), engine=engines.HERMRETRO_V3)
        registry.bind(row["id"], "chat", host.profile_identity())
        self.access = scope.current("chat")

    def request(self, args):
        return project_files.request("patch", args, self.access)

    def guard(self, args):
        return hooks.guard_patch(tool_name="patch", session_id="chat", args=args)

    def test_mixed_paths_and_hunks_are_edited_then_moved_in_the_native_patch(self):
        text = (
            "*** Begin Patch\r\n*** Update File: art/make_art.py\r\n"
            f"*** Move to: {self.new}\r\n@@\r\n-pass\r\n+print('ready')\r\n"
            "*** Update File: src/main.c\r\n@@\r\n+/* new */\r\n*** End Patch\r\n"
        )
        original = {"patch": text}
        sent = self.request(original)
        self.assertEqual(
            sent["patch"],
            f"*** Begin Patch\r\n*** Update File: {self.old}\r\n@@\r\n-pass\r\n+print('ready')\r\n"
            f"*** Move File: {self.old} -> {self.new}\r\n"
            f"*** Update File: {self.root}/src/main.c\r\n@@\r\n+/* new */\r\n*** End Patch\r\n",
        )
        self.assertEqual(original, {"patch": text})
        self.assertIs(self.request(sent), sent)
        self.assertEqual(
            file_guard.targets(sent),
            [
                (str(self.old), False),
                (str(self.old), True),
                (str(self.new), True),
                (str(self.new), False),
                (str(self.root / "src/main.c"), False),
            ],
        )
        self.assertIsNone(self.guard(sent))
        self.assertIsNone(hooks.guard_game_record(tool_name="patch", session_id="chat", args=sent))
        self.new.symlink_to(self.old)
        self.assertIn("error", json.loads(project_files.response("patch", sent, original, self.fail, self.access)))
        self.assertEqual(self.guard(sent)["action"], "block")

    def test_standalone_renames_without_hunks_need_no_empty_update(self):
        source = self.root / "src/main.c"
        dest = self.root / "src/code.c"
        args = {
            "patch": f"*** Update File: {self.old}\n*** Move to: {self.new}\n"
            f"*** Update File: {source}\n*** Move to: {dest}"
        }
        sent = self.request(args)
        self.assertEqual(sent, {"patch": f"*** Move File: {self.old} -> {self.new}\n*** Move File: {source} -> {dest}"})
        self.assertIsNone(self.guard(sent))
        for access in [replace(self.access, child=True), replace(self.access, engine=engines.HERMRETRO_V2)]:
            self.assertIs(project_files.request("patch", args, access), args)

    def test_an_unresolved_move_never_falls_through_as_a_successful_update(self):
        folder = self.old.parent
        (folder / "link.py").symlink_to(self.old)
        os.link(self.root / "src/main.c", folder / "hard.py")
        (folder / "game").mkdir()
        (folder / "game/gbdk.json").touch()
        for dest in (
            "",
            "art/new.py",
            self.home.base / "outside",
            self.root / "build/out.py",
            self.root / "gbdk.json",
            folder / "link.py",
            folder / "hard.py",
            folder / "game/file.py",
            folder / ".hidden",
            folder / "../main.py",
            folder / "bad\x00name",
        ):
            with self.subTest(dest=dest):
                args = {"patch": f"*** Update File: {self.old}\n*** Move to: {dest}\n@@\n-pass\n+print(1)"}
                self.assertIs(self.request(args), args)
                self.assertIn("Move File:", self.guard(args)["message"])
        self.assertEqual(self.old.read_text(), "pass\n")

    def test_no_guessing_at_misplaced_moves_or_literals(self):
        update = f"*** Update File: {self.old}\n"
        move = f"*** Move to: {self.new}\n"
        for text in [update + move + move, update + "@@\n" + move, update.replace("Update", "Add") + move]:
            args = {"patch": text}
            self.assertIs(self.request(args), args)
            self.assertEqual(self.guard(args)["action"], "block")
        args = {"patch": move + "*** Begin Patch\n" + update + "@@\n-pass\n+" + move + "*** End Patch\n" + move}
        self.assertIs(self.request(args), args)
        self.assertIsNone(self.guard(args))
