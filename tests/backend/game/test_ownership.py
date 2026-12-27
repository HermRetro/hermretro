import os
import unittest
from unittest import mock

from backend.game import ownership
from tests.support import isolated_home


class RootIdentities(unittest.TestCase):
    def setUp(self):
        self.base = isolated_home(self).base

    def check_roots(self, roots):
        games = {f"{i:012x}": {"projectRoot": str(root)} for i, root in enumerate(roots)}
        actual = ownership.root_identities(ownership.root_paths(games))
        self.assertEqual(actual, set(ownership.root_index(games)))

    def test_matches_resolved_index_for_unusual_paths_links_and_loops(self):
        real = self.base / "Pond"
        real.mkdir()
        child = real / "child"
        child.mkdir()
        link = self.base / "link"
        link.symlink_to(child)
        loop = self.base / "loop"
        loop.symlink_to(loop)
        broken = self.base / "broken"
        broken.symlink_to(self.base / "missing")
        file = self.base / "file"
        file.touch()
        for root in (
            real,
            self.base / "pond",
            link,
            loop,
            broken,
            file,
            link / "..",
            link / "../child",
            broken / "../Pond",
            file / "../Pond",
            str(real) + "/.",
            str(real) + "/",
            os.path.relpath(real),
        ):
            with self.subTest(root=root):
                self.check_roots([root])
        for i in range(45):
            previous, link = link, self.base / f"link-{i}"
            link.symlink_to(previous)
        self.check_roots([link])

    def test_parent_or_leaf_lookup_errors_keep_the_resolved_index_behavior(self):
        root = self.base / "game"
        root.mkdir()
        lstat = os.lstat
        for blocked in (self.base, root):

            def denied(path, *args, blocked=blocked, **kwargs):
                if str(path) == str(blocked):
                    raise PermissionError("unavailable")
                return lstat(path, *args, **kwargs)

            with self.subTest(blocked=blocked), mock.patch.object(os, "lstat", denied):
                self.check_roots([root])
