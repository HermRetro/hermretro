import unittest
from unittest.mock import patch

from backend.game import game_card, layout, release, shelf_reads
from backend.hermes import host
from backend.install import discover, install_updates
from backend.library import shelf
from backend.system import paths
from tests.support import isolated_home, make_game_folder, make_library_game


class ShelfUpdates(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.registry = host.registry()
        self.path = paths.library_dir() / install_updates.CACHE

    def download(self, number):
        identity = f"{number:032x}"
        source = discover.source(str(number))
        root = make_game_folder(paths.games_dir(create=True) / str(number), identifier=identity)
        layout.ensure(root, installing=True)
        rom = {"path": "build/game.gbc", "sha256": game_card.load(root)["romSha256"]}
        release.record_install(root, source=source.record(), commit="a" * 40, mode="game", rom=rom)
        self.registry.upsert(str(root))
        return root

    def listing(self, *, summary=True, reads=1):
        with patch.object(shelf_reads, "read_json", wraps=shelf_reads.read_json) as read:
            games, unavailable = self.registry.library_listing(summary=summary, catalog=summary)
        self.assertEqual(unavailable, [])
        self.assertEqual(sum(call.args[0] == self.path for call in read.call_args_list), reads)
        return {game["gameIdentity"]: game["install"]["update"] for game in games if game["install"]}

    def test_one_read_per_listing_on_both_sides_of_the_shelf_cache_limit(self):
        make_library_game(self.home)
        paths.write_json_atomic(self.path, {})
        with self.subTest(shelf="authored"):
            self.assertEqual(self.listing(reads=0), {})
        first, second = self.download(1), self.download(2)
        offer = {"commit": "b" * 40, "version": "0.2.0", "rom": {"sha256": "c" * 64}}
        seen = install_updates.listed(discover.source("1"), offer)
        paths.write_json_atomic(self.path, {layout.game_identity(first): {"seen": seen}})
        expected = {layout.game_identity(root): install_updates.update_info(root) for root in (first, second)}
        self.assertTrue(expected[layout.game_identity(first)]["available"])
        self.assertFalse(expected[layout.game_identity(second)]["available"])
        with self.subTest(shelf="small"):
            self.assertEqual(self.listing(), expected)
        with self.path.open("a") as file:
            file.write(" " * (256 * 1024))
        for summary in (True, False):
            with self.subTest(shelf="large", summary=summary):
                self.assertEqual(self.listing(summary=summary), expected)

    def test_corrupt_updates_are_read_once_and_retried_next_listing(self):
        self.download(1)
        self.download(2)
        missing = {"available": False, "version": "0.1.0", "remoteVersion": None}
        with self.subTest(cache="missing"):
            self.assertEqual(list(self.listing(reads=0).values()), [missing, missing])
        for invalid in ("{broken", "[]"):
            self.path.write_text(invalid)
            for listing in (1, 2):
                with self.subTest(cache=invalid, listing=listing):
                    self.assertEqual(list(self.listing().values()), [None, None])
        paths.write_json_atomic(self.path, {})
        self.assertEqual(list(self.listing().values()), [missing, missing])

    def test_an_install_between_rows_replaces_the_observations(self):
        roots = [self.download(number) for number in (1, 2, 3)]
        data = {}
        for number, root in enumerate(roots, 1):
            record = release.installed(root)
            offer = {"commit": record["commit"], "version": "0.1.0", "rom": record["rom"]}
            data[layout.game_identity(root)] = {"seen": install_updates.listed(discover.source(str(number)), offer)}
        paths.write_json_atomic(self.path, data)
        describe = shelf.describe

        def finish_install(*args, **kwargs):
            game = describe(*args, **kwargs)
            if game["projectRoot"] == str(roots[-1]):
                root = roots[0]
                record = release.installed(root)
                game_card.set_fields(root, {"gameVersion": "0.2.0"})
                release.record_install(root, source=record["source"], commit="b" * 40, mode="game", rom=record["rom"])
                data[layout.game_identity(root)]["seen"].update(commit="b" * 40, version="0.2.0")
                paths.write_json_atomic(self.path, data)
            return game

        with patch.object(shelf, "describe", finish_install):
            updates = self.listing(reads=2)
        current = updates[layout.game_identity(roots[0])]
        self.assertEqual(current, {"available": False, "version": "0.2.0", "remoteVersion": "0.2.0"})
        self.assertEqual(install_updates.update_info(roots[0]), current)
