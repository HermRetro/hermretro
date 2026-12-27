import os
import unittest
from unittest import mock

from backend.assets import rpcs
from backend.game import ownership
from backend.hermes import host
from tests.support import add_images, isolated_home, make_project


class PreviewOwnership(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.registry = host.registry()
        self.game = make_project(self.home.base, "Frog")
        self.inner = make_project(self.game, "Pond")
        self.image = add_images(self.inner, 1, "ui")[0]
        self.asset = self.checked_read(rpcs.rpc_asset(None))
        self.info = self.checked_read(rpcs.rpc_asset_info(None))

    def checked_read(self, read):
        def request(params):
            with mock.patch.object(ownership, "root_identities", wraps=ownership.root_identities) as lookup:
                answer = read(params)
            lookup.assert_called_once()
            return answer

        return request

    def test_preview_and_info_check_each_folder_without_resolving_each_sibling(self):
        roots = [self.game, self.inner]
        for i in range(8):
            folder = self.game / f"sibling-{i}"
            folder.mkdir()
            roots.append(folder)
        self.registry.save({"games": {f"{i:012x}": {"projectRoot": str(root)} for i, root in enumerate(roots)}})
        for read in (self.asset, self.info):
            with (
                mock.patch.object(os.path, "realpath", wraps=os.path.realpath) as resolve,
                mock.patch.object(os, "lstat", wraps=os.lstat) as inspect,
            ):
                answer = read({"path": str(self.image), "root": str(self.inner)})
            self.assertTrue(answer["ok"], answer)
            self.assertEqual(answer["relative"], "assets/ui/image000.png")
            resolved = {str(call.args[0]) for call in resolve.call_args_list}
            siblings = set(map(str, roots[2:]))
            self.assertTrue(resolved.isdisjoint(siblings), resolved)
            self.assertTrue(siblings.issubset({str(call.args[0]) for call in inspect.call_args_list}))

    def test_case_variants_match_only_when_the_filesystem_agrees(self):
        self.registry.upsert(str(self.inner))
        alias = self.inner.with_name(self.inner.name.swapcase())
        if not alias.exists():
            add_images(alias, 1, "ui")
        image = alias / self.image.relative_to(self.inner)
        for read in (self.asset, self.info):
            answer = read({"path": str(image), "root": str(self.inner)})
            if alias.samefile(self.inner):
                self.assertEqual(answer["relative"], "assets/ui/image000.png")
                self.assertEqual(answer["path"], str(image.resolve()))
            else:
                self.assertEqual(answer["code"], "OUTSIDE")

    def test_nested_link_and_file_changes_are_visible_without_a_registry_write(self):
        alias = self.home.base / "alias"
        self.registry.save(
            {"games": {"a" * 12: {"projectRoot": str(self.game)}, "b" * 12: {"projectRoot": str(alias)}}}
        )
        outer = {"path": str(self.image), "root": str(self.game)}
        self.assertTrue(self.asset(outer)["ok"])
        alias.symlink_to(self.inner)
        self.assertEqual(self.asset(outer)["code"], "OTHER_GAME")
        self.assertEqual(self.info(outer)["code"], "OUTSIDE")
        inside = {**outer, "root": str(alias)}
        original = self.asset(inside)
        self.assertEqual(original["relative"], "assets/ui/image000.png")
        self.assertTrue(self.info(inside)["ok"])
        self.image.write_bytes(self.image.read_bytes() + b"changed")
        self.assertNotEqual(self.asset(inside)["digest"], original["digest"])
        alias.unlink()
        alias.symlink_to(self.game)
        self.assertEqual(self.info(outer)["relative"], "pond/assets/ui/image000.png")
        alias.unlink()
        self.game.rename(self.home.base / "moved")
        self.assertEqual(
            self.asset({**outer, "path": str(self.home.base / "moved/pond/assets/ui/image000.png")})["code"], "OUTSIDE"
        )

    def test_frames_and_replaced_registry_do_not_trust_the_requested_root(self):
        frame = self.home.data / "frames" / "frame.png"
        frame.parent.mkdir()
        frame.write_bytes(self.image.read_bytes())
        params = {"path": str(self.image), "root": str(self.inner)}
        self.registry.upsert(str(self.inner))
        self.assertTrue(self.info(params)["ok"])
        replacement = self.home.base / "replacement.json"
        replacement.write_text('{"games":{}}')
        replacement.replace(self.registry.path)
        for read in (self.asset, self.info):
            self.assertEqual(read(params)["code"], "OUTSIDE")
            self.assertEqual(read({"path": str(frame)})["kind"], "frame")
