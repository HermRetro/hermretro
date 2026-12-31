import unittest
from unittest.mock import Mock, patch

from backend.library import games, shelf
from backend.hermes import host
from backend import install as installs
from backend.library.gateway import rpcs
from backend.system import paths
from tests.support import direct_receipt, isolated_home, make_installed_game, make_library_game, record_build


class ShelfCatalog(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        ctx = Mock()
        ctx.get_config.return_value = False
        self.read = rpcs.rpc_games(ctx)

    def test_catalog_preserves_membership_and_checks_a_sorted_prefix(self):
        def direct(title):
            identifier, root = make_library_game(self.home, title, web=False)
            record_build(root, directPlayer=direct_receipt(root))
            return identifier, root

        deferred, root = direct("Oldest")
        downloaded, _ = make_installed_game(self.home)
        direct("Newer")
        direct("Newest")
        with (
            patch.object(games, "FIRST_CARDS_PER_SECTION", 2),
            patch.object(shelf, "artifacts_for", wraps=shelf.artifacts_for) as artifacts,
        ):
            catalog = self.read({"summary": True, "catalog": True})
            self.assertTrue(catalog["ok"], catalog)
            self.assertEqual(artifacts.call_count, 3)
            self.assertEqual(catalog["unavailable"], [])

            full = self.read({"summary": True})
            self.assertEqual([game["id"] for game in full["games"]], [game["id"] for game in catalog["games"]])
            self.assertEqual(catalog["games"][:-1], full["games"][:-1])
            self.assertIn(downloaded, {game["id"] for game in catalog["games"]})
            tail = catalog["games"][-1]
            self.assertEqual((tail["id"], tail["state"], tail["rom"], tail["web"]), (deferred, "unchecked", None, None))
            self.assertIn("buildId", full["games"][-1]["web"])

            (root / "build/game.gbc").unlink()
            after = self.read({"summary": True, "catalog": True})
            self.assertEqual(after["games"][-1]["state"], "unbuilt")

    def test_large_first_read_limits_disk_work_and_the_next_read_is_authoritative(self):
        for index in range(70):
            make_library_game(self.home, f"Shelf-{index:02d}")
        request = {"summary": True, "catalog": True}
        with patch.object(shelf, "describe", wraps=shelf.describe) as describe:
            preview = self.read({**request, "initial": True})
            self.assertTrue(preview["partial"])
            self.assertEqual(describe.call_count, 24)
        self.assertEqual(preview["unavailable"], [])
        complete = self.read(request)
        self.assertNotIn("partial", complete)
        self.assertEqual(len(complete["games"]), 70)
        self.assertEqual(preview["games"], complete["games"][:24])
        self.assertEqual(self.read({"summary": True, "initial": True}), self.read({"summary": True}))

    def test_small_catalog_and_legacy_reads_keep_the_complete_shape(self):
        make_library_game(self.home)
        catalog = self.read({"summary": True, "catalog": True})
        self.assertTrue(catalog["ok"], catalog)
        self.assertEqual(catalog, self.read({"summary": True, "catalog": True, "initial": True}))
        self.assertEqual(catalog, self.read({"summary": True}))
        legacy = self.read({"catalog": True})
        self.assertEqual(legacy, self.read({}))
        self.assertIn("thumb", legacy["games"][0])

    def test_studio_recovers_before_the_first_shelf_snapshot(self):
        kept = [str(paths.games_dir() / ".hermretro-installs" / "recovered" / "Orbit-1")]

        def recover(folder, registry, hold):
            self.assertEqual(folder, paths.games_dir())
            self.assertEqual(registry.directory, paths.library_dir())
            self.assertTrue(callable(hold))
            make_library_game(self.home, "Comet")
            return kept

        studio = rpcs.rpc_games(Mock(profile_name="hermretro"))
        with patch.object(installs, "recover", side_effect=recover) as repair:
            answer = studio({"summary": True, "catalog": True})
        repair.assert_called_once()
        self.assertTrue(answer["ok"], answer)
        self.assertEqual([game["title"] for game in answer["games"]], ["Comet"])
        self.assertEqual(answer["recoveryFolders"], kept)

    def test_other_profiles_leave_recovery_to_the_studio(self):
        make_library_game(self.home)
        with patch.dict("os.environ", HERMRETRO_EVERY_PROFILE="0"), patch.object(installs, "recover") as repair:
            answer = rpcs.rpc_games(Mock(profile_name="default"))({"summary": True})
        repair.assert_not_called()
        self.assertTrue(answer["ok"], answer)
        self.assertEqual(len(answer["games"]), 1)
        self.assertEqual(answer["recoveryFolders"], [])

    def test_a_studio_shelf_with_nothing_to_recover_never_starts_the_broker(self):
        ctx = Mock(profile_name="hermretro")
        with patch.object(host, "ensure_broker") as start:
            answer = rpcs.rpc_games(ctx)({"summary": True})
            missing = rpcs.rpc_game_build_status(ctx)({"summary": True, "id": "a" * 12})
        start.assert_not_called()
        self.assertTrue(answer["ok"], answer)
        self.assertEqual(answer["recoveryFolders"], [])
        self.assertEqual(missing["code"], "NO_GAME")

    def test_a_previous_copy_without_a_journal_survives_the_shelf_read(self):
        identifier, _ = make_library_game(self.home)
        folder = paths.games_dir() / ".hermretro-installs" / "recovered" / "Comet-20261229T000000Z"
        (folder / "previous").mkdir(parents=True)
        original = folder / "previous" / "plan.md"
        original.write_text("Plan")
        with patch.object(host, "ensure_broker") as start:
            answer = rpcs.rpc_games(Mock(profile_name="hermretro"))({"summary": True})
        start.assert_not_called()
        self.assertEqual(answer["recoveryFolders"], [str(folder)])
        self.assertEqual([game["id"] for game in answer["games"]], [identifier])
        self.assertEqual(original.read_text(), "Plan")
