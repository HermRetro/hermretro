"""Discover access belongs to the request. Background observations cannot authorize an install."""

import threading
from pathlib import Path
from unittest import mock

from backend.system import flags, paths
from backend.game import game_id, layout, play, release, saves
from backend.install import discover, install_github, install_source, install_updates
from backend.install.gateway import install_rpcs, install_steps, install_update
from backend.library.gateway import jobs, studio_rpcs

from .test_discover import DiscoverFixture, digest
from .test_install_rpcs import INSTALL, settle


class DiscoverAccess(DiscoverFixture):
    def setUp(self):
        super().setUp()
        self.enterContext(mock.patch.dict(jobs._jobs, clear=True))
        self.enterContext(mock.patch.object(install_rpcs.game_workers, "BrokerWorkers", return_value=self.workers))
        self.enterContext(mock.patch.object(studio_rpcs, "broadcast", None))
        self.enterContext(mock.patch.object(install_rpcs, "broadcast", None))

    def call_rpc(self, method, enabled, params):
        selected = flags.Selection(("discover",)) if enabled else flags.Selection()
        with mock.patch.object(flags, "read", return_value=selected):
            return method(self.ctx)(params)

    def job(self, method, enabled, request, **params):
        answer = self.call_rpc(method, enabled, {"requestId": request, **params})
        self.assertTrue(answer["ok"], answer)
        settle()
        [job] = jobs.status({request})
        return job

    def installed(self):
        preview = self.preview()
        job = self.job(
            install_rpcs.rpc_game_install,
            True,
            "install-" + self.entry["id"],
            reviewedSource=preview["source"],
            identity=preview["id"],
            commit=preview["commit"],
            mode="game",
            title=preview["title"],
        )
        self.assertEqual(job["state"], "succeeded", job)
        return Path(job["result"]["root"])

    def test_off_refuses_direct_fetch_cached_review_and_installed_source(self):
        preview = self.preview()
        root = self.installed()
        source = discover.source("123")
        self.open.reset_mock()
        self.refused("FLAG_OFF", lambda: install_steps.fetch(source, self.home.base))
        self.refused("FLAG_OFF", lambda: install_steps.fetch_discover(source, self.home.base))
        self.refused("FLAG_OFF", lambda: self.accept(preview))
        self.refused("FLAG_OFF", lambda: self.update(root, repair=True))
        self.refused("FLAG_OFF", lambda: self.update(root, source=INSTALL["source"]))
        for fetch in (lambda: install_updates.remote_tip(release.installed(root)), lambda: install_updates.look(root)):
            with self.assertRaises(install_source.SourceError) as error:
                fetch()
            self.assertEqual(error.exception.code, "FLAG_OFF")
        self.open.assert_not_called()
        self.assertTrue(play.verified(root))

    def test_shelf_repair_and_holder_read_the_installed_source_even_if_the_request_omits_it(self):
        root = self.installed()
        game = game_id(root)
        self.open.reset_mock()
        for key in ("id", "updateId"):
            for repair in (True, False):
                params = {"requestId": "request-update", key: game, "repair": repair}
                self.assertEqual(self.call_rpc(install_rpcs.rpc_game_update, False, params)["code"], "FLAG_OFF")
        self.assertEqual(
            self.call_rpc(install_rpcs.rpc_game_install, False, {**INSTALL, "holder": game})["code"], "FLAG_OFF"
        )
        self.assertEqual(len(jobs.status()), 1)
        self.open.assert_not_called()

    def test_choice_source_is_checked_after_it_replaces_the_ordinary_source(self):
        root = self.installed()
        old = release.installed(root)
        current = release.record_install(
            root, source=INSTALL["source"], commit=old["commit"], mode="game", rom=old["rom"]
        )
        expect = {
            "baseline": install_update.baseline(root, self.registry, current),
            "source": old["source"],
            "commit": old["commit"],
        }
        self.open.reset_mock()
        self.refused(
            "FLAG_OFF",
            lambda: self.update(root, source=current["source"], choice="take_theirs", expect=expect),
        )
        self.open.assert_not_called()

    def test_an_admitted_ordinary_update_rechecks_the_real_record_in_the_worker(self):
        root = self.installed()
        actual = release.installed(root)
        self.open.reset_mock()
        # A different installation now occupies the path the gateway admitted.
        with mock.patch.object(release, "installed", side_effect=[{**actual, "source": INSTALL["source"]}, actual]):
            job = self.job(install_rpcs.rpc_game_update, False, "repair-request", id=game_id(root), repair=True)
        self.assertEqual(job["error"]["code"], "FLAG_OFF")
        self.open.assert_not_called()

    def test_disabled_save_choice_cannot_update_but_offline_rollback_still_restores_progress(self):
        root = self.installed()
        game = game_id(root)
        self.save(game, b"old")
        self.version("b", 2)
        params = {"updateId": game, "advertised": {"commit": self.entry["commit"], "romSha256": digest(self.rom)}}
        update = install_rpcs.rpc_game_update
        asked = self.job(update, True, "update-choice", **params)
        self.assertEqual(asked["state"], "needsChoice")
        params.update(choice="take_theirs", expect=asked["expect"])
        self.open.reset_mock()
        self.assertEqual(self.call_rpc(update, False, {"requestId": "take-update", **params})["code"], "FLAG_OFF")
        self.open.assert_not_called()
        self.assertEqual(self.job(update, True, "take-update", **params)["state"], "succeeded")
        self.save(game, b"new")
        self.open.reset_mock()
        back = install_rpcs.rpc_game_go_back
        asked = self.job(back, False, "restore-choice", id=game)
        self.assertEqual(asked["expect"]["saveWarning"], "restore")
        done = self.job(back, False, "take-restore", id=game, choice="take_theirs", expect=asked["expect"])
        self.assertEqual(done["state"], "succeeded", done)
        self.assertEqual(saves.battery_save(self.registry, game)[0], b"old")
        self.assertEqual(saves.read_backup(self.registry.directory, game, digest(b"new")), b"new")
        self.assertEqual(release.installed(root)["commit"], "a" * 40)
        self.assertTrue(play.verified(root))
        self.open.assert_not_called()

    def save(self, game, data):
        _, revision = saves.battery_save(self.registry, game)
        saves.keep_battery_save(self.registry, game, data, revision, saves.save_epoch())

    def scan(self, enabled, method=install_rpcs.rpc_game_check_updates):
        answer = self.call_rpc(method, enabled, {})
        for thread in threading.enumerate():
            if thread.name == "hermretro-updates":
                thread.join()
        self.assertTrue(answer["ok"], answer)
        return answer["checking"]

    def test_both_scan_rpcs_skip_disabled_games_before_the_floor_even_when_a_worker_finds_a_new_source(self):
        root = self.installed()
        self.open.reset_mock()
        for method in (install_rpcs.rpc_game_check_updates, install_rpcs.rpc_game_updates):
            self.assertFalse(self.scan(False, method))
            with mock.patch.object(install_updates, "_due", return_value=([root], [])):
                self.assertTrue(self.scan(False, method))
        self.assertEqual(install_updates.read(), {})
        self.open.assert_not_called()
        self.assertTrue(self.scan(True, install_rpcs.rpc_game_updates))
        self.assertFalse(self.scan(True))
        self.assertEqual(self.open.call_count, 1)

    def test_disabled_discover_does_not_stop_github_checks(self):
        first = self.installed()
        second = self.second_game()
        record = release.installed(second)
        release.record_install(
            second, source=INSTALL["source"], commit=record["commit"], mode="game", rom=record["rom"]
        )
        self.open.reset_mock()
        with (
            mock.patch.object(install_github, "remote_commit", return_value="b" * 40) as remote,
            mock.patch.object(install_updates, "remote_version", return_value="2.0.0"),
        ):
            self.assertTrue(self.scan(False))
        remote.assert_called_once()
        self.assertNotIn(self.card(first)["id"], install_updates.read())
        self.assertTrue(install_updates.update_info(second)["available"])
        self.open.assert_not_called()

    def second_game(self):
        self.entry = {**self.entry, "id": "456", "title": "Another game"}
        self.listed.append(self.entry)
        return self.installed()

    def test_one_snapshot_per_due_batch_including_outages_and_delistings(self):
        first, second = self.installed(), self.second_game()
        self.version("b", 2)
        self.listed = [self.entry]
        self.open.reset_mock()
        self.assertTrue(self.scan(True))
        self.assertEqual(self.open.call_count, 1)
        data = install_updates.read()
        missing = data[self.card(first)["id"]]["delisted"]
        seen = data[self.card(second)["id"]]["seen"]
        self.assertEqual(missing["at"], seen["at"])
        self.assertTrue(install_updates.update_info(second)["available"])
        self.open.side_effect = OSError("offline")
        with mock.patch.object(install_updates, "FLOOR_SECONDS", -1):
            self.assertTrue(self.scan(True))
        self.assertEqual(self.open.call_count, 2)
        after = install_updates.read()
        self.assertEqual(after[self.card(first)["id"]]["delisted"], missing)
        self.assertEqual(after[self.card(second)["id"]]["seen"], seen)
        for identity, entry in after.items():
            self.assertGreater(entry["attemptAt"], data[identity]["attemptAt"])
        self.open.side_effect = self.read
        self.listed = []
        with discover.install_access(True):
            self.refused("NOT_LISTED", lambda: self.update(second))
        self.assertFalse(install_updates.update_info(second)["available"])

    def test_a_newer_delisting_wins_while_the_batch_is_still_reading(self):
        root = self.installed()
        self.version("b", 2)

        def stale(request, timeout):
            answer = self.read(request, timeout)
            install_updates.observe(root, install_updates.delisted(discover.source("123")))
            return answer

        self.open.side_effect = stale
        self.assertTrue(self.scan(True))
        entry = install_updates.read()[self.card(root)["id"]]
        self.assertIsNone(entry["seen"])
        self.assertIn("delisted", entry)

    def test_one_write_before_the_request_and_one_before_any_notification(self):
        roots = self.installed(), self.second_game()
        ids = {self.card(root)["id"] for root in roots}
        cache = paths.library_dir() / install_updates.CACHE
        cache.write_text("{not json")
        self.listed = [self.entry]
        notices = []
        writes = []
        write = paths.write_json_atomic

        def save(path, data, **kwargs):
            write(path, data, **kwargs)
            if path == cache:
                writes.append(install_updates.read())

        def notify(event, payload):
            notices.append((event, payload["game"], install_updates.read()))
            if len(notices) == 1:
                raise OSError("the first notification failed")

        with (
            mock.patch.object(paths, "write_json_atomic", save),
            mock.patch.object(install_rpcs, "broadcast", notify),
            self.assertLogs(install_updates.__name__, level="ERROR"),
        ):
            self.assertTrue(self.scan(True))
        attempts, results = writes
        self.assertEqual(attempts.keys(), ids)
        self.assertTrue(all(row["attemptAt"] and row["seen"] is None for row in attempts.values()))
        self.assertIn("delisted", results[self.card(roots[0])["id"]])
        self.assertEqual(results[self.card(roots[1])["id"]]["seen"]["commit"], self.entry["commit"])
        self.assertCountEqual(notices, [("updates", identity, results) for identity in ids])

    def test_a_dropped_catalogue_leaves_the_whole_batch_on_the_floor(self):
        roots = self.installed(), self.second_game()
        ids = {self.card(root)["id"] for root in roots}
        before = []

        def offline():
            before.append(install_updates.read())
            raise ConnectionResetError()

        with (
            mock.patch.object(discover, "catalogue", offline),
            mock.patch.object(paths, "write_json_atomic", wraps=paths.write_json_atomic) as write,
            mock.patch.object(install_rpcs, "broadcast") as notify,
        ):
            self.assertTrue(self.scan(True))
            self.assertFalse(self.scan(True))
        self.assertEqual(write.call_count, 1)
        self.assertEqual(before, [install_updates.read()])
        self.assertEqual(before[0].keys(), ids)
        notify.assert_not_called()

    def test_the_batch_does_not_credit_a_new_identity_at_the_same_path(self):
        first, second = self.installed(), self.second_game()
        original = self.card(first)["id"]
        replacement = "f" * 32

        def replaced():
            layout.write_state(first, layout.IDENTITY_FILE, {"id": replacement})
            return self.listed

        with (
            mock.patch.object(discover, "catalogue", replaced),
            mock.patch.object(install_rpcs, "broadcast") as notify,
        ):
            self.assertTrue(self.scan(True))
        other = self.card(second)["id"]
        saved = install_updates.read()
        self.assertEqual(saved.keys(), {original, other})
        self.assertIsNotNone(saved[original]["attemptAt"])
        self.assertIsNone(saved[original]["seen"])
        notify.assert_called_once_with("updates", {"game": other})

    def test_the_batch_does_not_recreate_an_attempt_forgotten_during_the_request(self):
        root = self.installed()
        identity = self.card(root)["id"]

        def forgotten():
            install_updates.forget(identity)
            return self.listed

        with (
            mock.patch.object(discover, "catalogue", forgotten),
            mock.patch.object(install_rpcs, "broadcast") as notify,
        ):
            self.assertTrue(self.scan(True))
        self.assertEqual(install_updates.read(), {})
        notify.assert_not_called()

    def test_a_failed_attempt_write_blocks_the_request_and_a_failed_result_write_blocks_notifications(self):
        roots = self.installed(), self.second_game()
        cache = paths.library_dir() / install_updates.CACHE
        write = paths.write_json_atomic
        writes = []

        def fail(path, data, **kwargs):
            if path == cache:
                writes.append(path)
                if len(writes) == fail_at:
                    raise OSError("disk full")
            write(path, data, **kwargs)

        with (
            mock.patch.object(paths, "write_json_atomic", fail),
            mock.patch.object(discover, "catalogue", return_value=self.listed) as fetch,
            mock.patch.object(install_rpcs, "broadcast") as notify,
        ):
            fail_at = 1
            with self.assertLogs(install_updates.__name__, level="ERROR"):
                self.assertTrue(self.scan(True))
            fetch.assert_not_called()
            self.assertEqual(install_updates.read(), {})
            writes.clear()
            fail_at = 2
            with self.assertLogs(install_updates.__name__, level="ERROR"):
                self.assertTrue(self.scan(True))
            fetch.assert_called_once()
            notify.assert_not_called()
        saved = install_updates.read()
        self.assertEqual(saved.keys(), {self.card(root)["id"] for root in roots})
        self.assertTrue(all(row["attemptAt"] and row["seen"] is None for row in saved.values()))

    def test_failed_attempt_and_result_writes_affect_only_their_own_groups(self):
        first, second = self.installed(), self.second_game()
        self.entry = {**self.entry, "id": "789", "title": "Third game"}
        self.listed.append(self.entry)
        ids = {self.card(root)["id"] for root in (first, second, self.installed())}
        write = paths.write_json_atomic
        failed_attempt, failed_result, at_fetch = [], [], []
        notices = []

        def save(path, data, **kwargs):
            if path == paths.library_dir() / install_updates.CACHE:
                if not failed_attempt:
                    failed_attempt.extend(data)
                    raise OSError("attempt write failed")
                if at_fetch and not failed_result:
                    failed_result.extend(key for key, row in data.items() if row["seen"])
                    raise OSError("result write failed")
            write(path, data, **kwargs)

        def fetch():
            at_fetch.append(install_updates.read())
            return self.listed

        def notify(event, payload):
            notices.append((payload["game"], install_updates.read()))

        with (
            mock.patch.object(install_updates, "DISCOVER_GROUP", 1),
            mock.patch.object(paths, "write_json_atomic", save),
            mock.patch.object(discover, "catalogue", fetch),
            mock.patch.object(install_rpcs, "broadcast", notify),
            self.assertLogs(install_updates.__name__, level="ERROR"),
        ):
            self.assertTrue(self.scan(True))
        self.assertEqual(len(at_fetch), 1)
        [attempts] = at_fetch
        [skipped] = failed_attempt
        [unsaved] = failed_result
        [accepted] = ids - {skipped, unsaved}
        self.assertEqual(attempts.keys(), {unsaved, accepted})
        self.assertTrue(all(row["attemptAt"] and row["seen"] is None for row in attempts.values()))
        saved = install_updates.read()
        self.assertNotIn(skipped, saved)
        self.assertEqual(saved[unsaved], attempts[unsaved])
        self.assertEqual(saved[accepted]["seen"]["commit"], self.entry["commit"])
        self.assertEqual(notices, [(accepted, saved)])

    def test_a_transient_cache_read_error_does_not_erase_a_concurrent_observation(self):
        root = self.installed()
        identity = self.card(root)["id"]
        read = install_updates.read
        before = []

        def fetch():
            install_updates.observe(root, install_updates.delisted(discover.source("123")))
            before.append(read())
            return self.listed

        def unavailable():
            if before:
                raise OSError("cache temporarily unavailable")
            return read()

        with (
            mock.patch.object(discover, "catalogue", fetch),
            mock.patch.object(install_updates, "read", unavailable),
            mock.patch.object(install_rpcs, "broadcast") as notify,
            self.assertLogs(install_updates.__name__, level="ERROR"),
        ):
            self.assertTrue(self.scan(True))
            self.assertIn("delisted", before[0][identity])
            self.assertEqual(read(), before[0])
        notify.assert_not_called()

    def test_a_later_group_sees_a_newer_observation_between_saves(self):
        first, second = self.installed(), self.second_game()
        roots = {self.card(root)["id"]: root for root in (first, second)}
        notices = []

        def notify(event, payload):
            notices.append(payload["game"])
            [other] = roots.keys() - {payload["game"]}
            source = install_source.resolve(release.installed(roots[other])["source"])
            install_updates.observe(roots[other], install_updates.delisted(source))

        with (
            mock.patch.object(install_updates, "DISCOVER_GROUP", 1),
            mock.patch.object(install_rpcs, "broadcast", notify),
        ):
            self.assertTrue(self.scan(True))
        self.assertEqual(len(notices), 1)
        [announced] = notices
        [other] = roots.keys() - {announced}
        saved = install_updates.read()
        self.assertIsNotNone(saved[announced]["seen"])
        self.assertIn("delisted", saved[other])
