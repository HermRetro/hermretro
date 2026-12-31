import unittest
from pathlib import Path
from unittest import mock

from backend.assets import rpcs as assets_rpcs
from backend.hermes import host
from backend.library import Registry
from tests.support import add_images, isolated_home, make_library_game


class AssetListLimit(unittest.TestCase):
    def setUp(self):
        self.game, self.root = make_library_game(isolated_home(self), "Cap Field")  # its card brings the cover

    def listed(self, images):
        add_images(self.root, images)
        answer = assets_rpcs.rpc_assets(None)({"game": self.game})
        self.assertTrue(answer["ok"], answer)
        return answer

    def test_an_ordinary_game_lists_every_picture(self):
        answer = self.listed(4)
        self.assertEqual([item["name"] for item in answer["assets"]], ["Cover", *(f"image{n:03d}" for n in range(4))])
        self.assertIs(answer["truncated"], False)

    def test_exactly_the_cap_lists_all_and_is_not_truncated(self):
        answer = self.listed(399)  # the cover and 399 images: the list ends at the cap, nothing is left out
        self.assertEqual(len(answer["assets"]), 400)
        self.assertEqual(answer["assets"][-1]["name"], "image398")
        self.assertIs(answer["truncated"], False)

    def test_beyond_the_cap_stops_at_it(self):
        answer = self.listed(450)
        self.assertEqual(len(answer["assets"]), 400)
        self.assertEqual(answer["assets"][-1]["name"], "image398")
        self.assertIs(answer["truncated"], True)

    def test_pages_follow_folder_and_component_order_even_if_the_last_file_disappears(self):
        paths = [
            "sprites/a/old.png",
            "sprites/b/leaf.png",
            "sprites/b.png",
            "backgrounds/a.png",
            "ui/z.png",
            "fonts/a.png",
        ]
        for name in paths:
            path = self.root / "assets" / name
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_bytes(b"picture")
        read = assets_rpcs.rpc_assets(None)
        with mock.patch.object(assets_rpcs, "ASSET_LIST_LIMIT", 3):
            first = read({"game": self.game})
            self.assertEqual(first["next"], "assets/sprites/b/leaf.png")
            (self.root / first["next"]).unlink()
            with mock.patch.object(Path, "iterdir", autospec=True, side_effect=Path.iterdir) as walk:
                second = read({"game": self.game, "after": first["next"]})
            self.assertNotIn(self.root / "assets/sprites/a", [call.args[0] for call in walk.call_args_list])
            third = read({"game": self.game, "after": second["next"]})
        self.assertFalse(third["truncated"])
        self.assertNotIn("next", third)
        self.assertEqual(
            [row["relative"] for page in (first, second, third) for row in page["assets"]],
            ["cover.png", *("assets/" + name for name in paths)],
        )

    def test_cover_cursor_and_nested_game_on_later_page(self):
        add_images(self.root, 2)
        nested = self.root / "assets/sprites/Another"
        add_images(nested, 2)
        self.assertIsNotNone(host.registry().upsert(str(nested)))
        read = assets_rpcs.rpc_assets(None)
        with mock.patch.object(assets_rpcs, "ASSET_LIST_LIMIT", 1):
            first = read({"root": str(self.root)})
            self.assertEqual(first["next"], "cover.png")
            second = read({"root": str(self.root), "after": first["next"]})
            self.assertEqual(second["assets"][0]["name"], "image000")
            third = read({"root": str(self.root), "after": second["next"]})
            self.assertEqual(third["assets"][0]["name"], "image001")
            self.assertFalse(third["truncated"])

    def test_a_sample_can_resume_at_full_size_without_naming_the_rest_of_the_game(self):
        add_images(self.root, 8)
        read = assets_rpcs.rpc_assets(None)
        with mock.patch.object(assets_rpcs, "_gbsres_name", return_value="") as names:
            first = read({"game": self.game, "limit": 2})
        names.assert_called_once()
        self.assertEqual([item["name"] for item in first["assets"]], ["Cover", "image000"])
        rest = read({"game": self.game, "after": first["next"]})
        self.assertEqual([item["name"] for item in rest["assets"]], [f"image{n:03d}" for n in range(1, 8)])
        self.assertFalse(rest["truncated"])
        for bad in (True, 0, -1, "3", 0.5):
            self.assertEqual(read({"game": self.game, "limit": bad})["code"], "INVALID")
        with mock.patch.object(assets_rpcs, "ASSET_LIST_LIMIT", 3):
            self.assertEqual(len(read({"game": self.game, "limit": 1000})["assets"]), 3)

    def test_an_image_replaced_during_listing_does_not_hide_the_rest(self):
        add_images(self.root, 1)
        missing = self.root / "assets/sprites/missing.png"
        images = [(missing, missing, "sprite"), *assets_rpcs.project_images(self.root)]
        with mock.patch.object(assets_rpcs, "project_images", return_value=images):
            answer = assets_rpcs.rpc_assets(None)({"game": self.game, "limit": 2})
        self.assertEqual([item["name"] for item in answer["assets"]], ["Cover", "image000"])
        self.assertFalse(answer["truncated"])

    def test_invalid_cursors_do_not_restart_or_change_the_walk(self):
        for value in [
            "",
            1,
            {},
            "/tmp/art.png",
            "assets/other/ok.png",
            "assets/sprites/../outside.png",
            "assets/ui/a.txt",
        ]:
            with self.subTest(value=value):
                self.assertEqual(assets_rpcs.rpc_assets(None)({"game": self.game, "after": value})["code"], "INVALID")

    def test_the_walk_stops_before_the_next_subtree_and_loads_ownership_once(self):
        sprites = self.root / "assets" / "sprites"
        first, later = sprites / "000", sprites / "zzz"
        first.mkdir(parents=True)
        later.mkdir()
        (first / "nested.png").write_bytes(b"picture")
        (sprites / "000.png").write_bytes(b"picture")
        (later / "later.png").write_bytes(b"picture")
        with (
            mock.patch.object(assets_rpcs, "ASSET_LIST_LIMIT", 2),
            mock.patch.object(Registry, "load", autospec=True, side_effect=Registry.load) as load,
            mock.patch.object(Path, "iterdir", autospec=True, side_effect=Path.iterdir) as iterdir,
        ):
            answer = assets_rpcs.rpc_assets(None)({"game": self.game})
        self.assertTrue(answer["ok"], answer)
        self.assertEqual(
            [item["relative"] for item in answer["assets"]], ["cover.png", "assets/sprites/000/nested.png"]
        )
        self.assertIs(answer["truncated"], True)
        load.assert_called_once()
        walked = [call.args[0] for call in iterdir.call_args_list]
        self.assertIn(first, walked)
        self.assertNotIn(later, walked)

    def test_a_nested_games_art_cannot_fill_or_truncate_the_outer_list(self):
        add_images(self.root, 1)
        nested = self.root / "assets" / "sprites" / "Nested"
        add_images(nested, 2)
        self.assertIsNotNone(host.registry().upsert(str(nested)))
        with mock.patch.object(assets_rpcs, "ASSET_LIST_LIMIT", 2):
            answer = assets_rpcs.rpc_assets(None)({"root": str(self.root)})
        self.assertTrue(answer["ok"], answer)
        self.assertEqual([item["name"] for item in answer["assets"]], ["Cover", "image000"])
        self.assertIs(answer["truncated"], False)

    def test_listing_accepts_a_different_spelling_on_case_insensitive_filesystems(self):
        add_images(self.root, 1)
        alias = self.root.with_name(self.root.name.swapcase())
        if not alias.exists() or not alias.samefile(self.root):
            self.skipTest("the test filesystem is case-sensitive")
        answer = assets_rpcs.rpc_assets(None)({"root": str(alias)})
        self.assertTrue(answer["ok"], answer)
        self.assertEqual([item["relative"] for item in answer["assets"]], ["cover.png", "assets/sprites/image000.png"])
