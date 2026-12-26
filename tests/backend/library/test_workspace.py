"""A recursive search must be safe everywhere it can reach, on every call."""

import os
import unittest
from unittest.mock import patch

from backend.game import descriptors
from backend.library import workspace
from backend.system import engines
from tests.support import CTX, isolated_home, make_c_game, make_library_game, registered_hook


class WorkspaceSearch(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.root = make_c_game(self.home.base)
        self.src = self.root / "src"
        self.folder = self.src / "levels"
        self.folder.mkdir()

    def searchable(self, path):
        return workspace.searchable(self.root, engines.HERMRETRO, str(path))

    def assert_search(self, path, *, allowed, listings):
        with patch.object(os, "scandir", wraps=os.scandir) as scan:
            self.assertIs(self.searchable(path), allowed)
            self.assertEqual(scan.call_count, listings)

    def test_lists_each_directory_once_and_rechecks_files_on_the_next_search(self):
        for i in range(32):
            (self.folder / f"level{i}.c").touch()
        self.assert_search(self.src, allowed=True, listings=2)

        os.link(self.folder / "level31.c", self.home.base / "outside.c")
        self.assertFalse(self.searchable(self.src))

    def test_refuses_descriptor_names_above_and_below_the_requested_folder(self):
        for index, name in enumerate(("gbdk.JSON", "World.GBSPROJ")):
            with self.subTest(name=name):
                outer = self.src / f"outer{index}"
                inner = outer / "game"
                (inner / name).mkdir(parents=True)
                (inner / "code").mkdir()
                self.assertFalse(self.searchable(inner / "code"))
                self.assert_search(outer, allowed=False, listings=3)

    def test_checks_only_the_requested_subtree_for_unreadable_entries(self):
        for index, name in enumerate((".private", "scene.GBSRES", "alias", "pipe")):
            with self.subTest(name=name):
                folder = self.src / f"folder{index}"
                folder.mkdir()
                target = folder / name
                if name == "alias":
                    target.symlink_to(self.folder)
                elif name == "pipe":
                    os.mkfifo(target)
                else:
                    target.touch()
                self.assertFalse(self.searchable(folder))
        self.assert_search(self.folder, allowed=True, listings=2)

    def test_refuses_a_tree_it_cannot_finish_reading(self):
        with patch.object(os, "scandir", side_effect=PermissionError):
            self.assertFalse(self.searchable(self.src))

    def search_while_listing_levels(self, folder, change):
        scan = os.scandir

        def listing(path):
            if os.path.samefile(path, self.folder):
                change()
            return scan(path)

        with patch.object(os, "scandir", listing):
            return self.searchable(folder)

    def test_rechecks_ancestors_if_a_nested_game_appears_during_the_walk(self):
        self.assertFalse(self.search_while_listing_levels(self.folder, (self.src / "gbdk.json").touch))

    def test_refuses_a_second_project_descriptor_added_at_the_game_root(self):
        self.assertFalse(self.search_while_listing_levels(self.src, (self.root / "Other.gbsproj").touch))

    def test_refuses_a_second_descriptor_added_just_after_the_root_listing(self):
        _, root = make_library_game(self.home, chat="trial", c=True)
        hook = registered_hook("pre_tool_call", CTX)
        args = {"path": str(root / "src"), "pattern": "main"}
        self.assertIsNone(hook(session_id="trial", tool_name="search_files", args=args))
        listing = descriptors.project_entries

        def add_descriptor(folder):
            entries = listing(folder)
            if folder == root:
                (root / "Other.gbsproj").touch()
            return entries

        with patch.object(descriptors, "project_entries", side_effect=add_descriptor) as scan:
            result = hook(session_id="trial", tool_name="search_files", args=args)
            scan.assert_called_once_with(root)
        self.assertIsNotNone(result)
        self.assertEqual(result["action"], "block")

    def test_refuses_a_link_added_outside_the_searched_directory_during_the_walk(self):
        def link_main():
            os.link(self.src / "main.c", self.home.base / "other.c")

        self.assertTrue(self.searchable(self.src))
        self.assertFalse(self.search_while_listing_levels(self.src, link_main))
