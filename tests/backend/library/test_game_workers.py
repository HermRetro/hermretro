import unittest
from unittest import mock

from backend.catalog import SwapError
from backend.catalog.install import install_locks
from backend.library.gateway import game_workers
from tests.backend.install.swap_fixture import SwapCase, tree
from tests.support import isolated_home


class Client:
    def __init__(self, answer):
        self.answer, self.requests = answer, []

    def __enter__(self):
        return self

    def __exit__(self, *_):
        return False

    def request(self, request):
        self.requests.append(request)
        return self.answer


class Workers(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)

    def test_a_hold_reaches_a_broker_started_for_it_and_a_release_needs_none(self):
        client = Client({"ok": True})
        with mock.patch.object(game_workers.host, "ensure_broker", return_value=client) as started:
            game_workers.BrokerWorkers().hold(self.home.base)
        started.assert_called_once_with()  # a broker that starts meanwhile still finds the game held
        with mock.patch.object(game_workers.host, "try_connect", return_value=(None, None)):
            game_workers.BrokerWorkers().release(self.home.base)  # no broker: no hold left to release
        with mock.patch.object(game_workers.host, "try_connect", return_value=(client, None)):
            game_workers.BrokerWorkers().release(self.home.base)
        self.assertEqual([r["op"] for r in client.requests], ["hold_game", "release_game"])

    def test_a_busy_game_and_an_unreachable_broker_are_refused(self):
        busy = Client({"ok": False, "denied": {"code": "GAME_BUSY", "message": "open"}})
        with (
            mock.patch.object(game_workers.host, "ensure_broker", return_value=busy),
            self.assertRaises(game_workers.WorkersBusy) as refused,
        ):
            game_workers.BrokerWorkers().hold(self.home.base)
        self.assertEqual((refused.exception.code, refused.exception.message), ("GAME_BUSY", "open"))
        with (
            mock.patch.object(game_workers.host, "ensure_broker", side_effect=game_workers.host.BrokerUnavailable("x")),
            self.assertRaises(game_workers.WorkersBusy) as refused,
        ):
            game_workers.BrokerWorkers().hold(self.home.base)
        self.assertEqual(refused.exception.code, "BROKER")


class Reserving(SwapCase):
    def test_a_reservation_takes_the_id_lock_then_the_hold_and_releases_both(self):
        workers = mock.Mock()
        with game_workers.reserve(self.root, workers):
            workers.hold.assert_called_once_with(self.root)
            with self.assertRaises(SwapError) as busy:  # another change of the game, in another thread
                self.in_thread(lambda: install_locks.id_lock(self.games, "ab" * 16, wait=0).__enter__())
            self.assertEqual(busy.exception.code, "GAME_BUSY")
        workers.release.assert_called_once_with(self.root)

    def test_a_refusal_at_either_step_changes_nothing(self):
        before = tree(self.root)
        with install_locks.id_lock(self.games, "ab" * 16):
            workers = mock.Mock()
            with self.assertRaises(SwapError) as busy:
                self.in_thread(lambda: game_workers.reserve(self.root, workers).__enter__())
            self.assertEqual(busy.exception.code, "GAME_BUSY")
            workers.hold.assert_not_called()
        held = mock.Mock(**{"hold.side_effect": type("Busy", (Exception,), {"code": "GAME_BUSY", "message": "open"})()})
        with self.assertRaises(SwapError) as busy, game_workers.reserve(self.root, held):
            pass
        self.assertEqual((busy.exception.code, busy.exception.message), ("GAME_BUSY", "open"))
        held.release.assert_not_called()
        self.assertEqual(tree(self.root), before)
        with game_workers.reserve(self.root, mock.Mock()):
            pass  # the id lock was released

    def test_a_game_away_between_another_changes_renames_is_busy(self):
        away = self.root.with_name("away")
        self.root.rename(away)  # another update has it in its change's folder for an instant
        workers = mock.Mock()
        with self.assertRaises(SwapError) as busy, game_workers.reserve(self.root, workers):
            pass
        self.assertEqual(busy.exception.code, "GAME_BUSY")
        workers.hold.assert_not_called()
        self.assertFalse((self.games / install_locks.STATE / "unknown.lock").exists())
