import json
import threading
import unittest
from concurrent.futures import ThreadPoolExecutor
from unittest import mock

from backend.broker.dispatch import needs_playtesting
from backend.broker.lane import Denied
from backend.system import paths
from backend.toolchain import first_run_store as store, progress, recovery
from tests.backend.broker.test_install_ownership import BlockedEngine
from tests.backend.broker.test_install_recovery import bare_broker
from tests.support import isolated_home


class StagedInstall(unittest.TestCase):
    def setUp(self):
        isolated_home(self)
        self.root = paths.setup_root()
        self.root.mkdir(parents=True)
        self.engine = BlockedEngine()
        self.installer = bare_broker(self.engine).installer
        for name, value in [("free_space", {"enough": True}), ("seed_toolchain_cache", {})]:
            patch = mock.patch("backend.broker.toolchain_install.toolchain." + name, return_value=value)
            patch.start()
            self.addCleanup(patch.stop)
        self.addCleanup(self.engine.release.set)

    def journal(self, operation, emulator="installing"):
        (self.root / "last-run.json").write_text(
            json.dumps(
                {
                    "operation": operation,
                    "runId": "distinct",
                    "components": [
                        {"id": "cli", "status": "reused"},
                        {"id": "gbdk", "status": "prepared"},
                        {"id": "uv", "status": "prepared"},
                        {"id": "emulator", "status": emulator},
                    ],
                }
            )
        )

    def test_probe_reserves_a_matching_run_across_installer_exit(self):
        operation = self.installer.start_install()["run_id"]
        self.journal("older")
        self.assertIsNone(self.installer.install_status()["run"])
        with self.assertRaises(Denied), self.installer.verification_guard(operation):
            self.fail()
        self.journal(operation)
        with self.assertRaises(Denied), self.installer.verification_guard():
            self.fail()
        with self.installer.verification_guard(operation):
            self.engine.release.set()
            self.assertTrue(self.installer.finished.wait(3))
            with self.assertRaises(Denied):
                self.installer.start_install()
        self.assertFalse(self.installer.prepare_lock.locked())
        with self.installer.verification_guard(operation):
            self.assertTrue(self.installer.prepare_lock.locked())

    def test_verified_compiler_retry_does_not_touch_build(self):
        self.engine.call_tool = mock.Mock(return_value={"structuredContent": {"success": True}})
        record = {"operation": "a" * 16, "build_verified": store.tool_identity(build_only=True)}
        with mock.patch("backend.broker.toolchain_install.toolchain.save_first_run"):
            self.assertTrue(self.installer.start_install(first_run=record)["play_only"])
        self.assertTrue(self.installer.finished.wait(3))
        self.assertEqual(self.engine.call_tool.call_args.args[1], {"components": ["emulator"]})

    def test_playtesting_wait_rechecks_run_and_does_not_hold_lock(self):
        for outcome in ("done", "failed", "cancelled", "replaced", "build-failed"):
            with self.subTest(outcome=outcome), ThreadPoolExecutor(1) as pool:
                self.installer.state = {"state": "running", "run_id": "current", "correlated": True}
                self.journal("current", "reused" if outcome == "build-failed" else "installing")
                finished = self.installer.finished = threading.Event()
                entered = threading.Event()
                wait = finished.wait

                def barrier(timeout, entered=entered, wait=wait):
                    entered.set()
                    return wait(timeout)

                finished.wait = barrier
                result = pool.submit(self.installer.wait_for_playtesting, 2)
                self.assertTrue(entered.wait(1))
                with self.installer.lock:
                    self.installer.state["state"] = "failed" if outcome == "build-failed" else outcome
                    if outcome == "replaced":
                        self.installer.state["state"] = "done"
                        self.installer.finished = threading.Event()
                    finished.set()
                if outcome in ("done", "build-failed"):
                    result.result()
                else:
                    self.assertIsInstance(result.exception(), Denied)
        self.installer.state["state"] = "running"
        self.installer.finished = threading.Event()
        with self.assertRaises(Denied):
            self.installer.wait_for_playtesting(0)

    def test_paused_playtesting_reports_recovery_only_for_the_current_run(self):
        self.installer.state = {"state": "cancelled", "run_id": "current"}
        self.journal("previous")
        self.installer.wait_for_playtesting()
        self.journal("current")
        with self.assertRaises(Denied) as raised:
            self.installer.wait_for_playtesting()
        self.assertEqual(raised.exception.code, "PLAYTEST_UNAVAILABLE")

    def test_recovered_failure_checks_the_emulator_outcome(self):
        for state in ("cancelled", "failed", "running"):
            with self.subTest(state=state):
                recovery.write_journal({"state": state, "broker": "old", "run_id": "current", "correlated": True})
                self.journal("current", "failed")
                with self.assertRaises(Denied) as raised:
                    self.installer.wait_for_playtesting(0)
                self.assertEqual(raised.exception.code, "PLAYTEST_UNAVAILABLE")
                self.journal("current", "prepared")
                self.installer.wait_for_playtesting(0)

    def test_only_calls_that_start_python_wait(self):
        for name in ("emulator_run", "emulator_replay"):
            self.assertTrue(needs_playtesting(name, {}))
        for name in ("emulator_review", "emulator_clip"):
            self.assertTrue(needs_playtesting(name, {"recordingPath": "recording"}))
            self.assertFalse(needs_playtesting(name, {}))
        for action in ("status", "export", "stop", "archive", "restore", "retrieve", "access_diagnostic"):
            self.assertEqual(
                needs_playtesting("emulator_recording", {"action": action, "recordingPath": "recording"}),
                action in ("status", "export"),
            )
        for name in ("web_preview", "rom_build", "emulator_close", "toolchain_doctor"):
            self.assertFalse(needs_playtesting(name, {}))

    def test_progress_accounts_for_both_downloads_without_double_counting(self):
        (self.root / "last-run.json").write_text(
            json.dumps({"components": [{"id": name, "status": "installing"} for name in ("uv", "gbdk")]})
        )
        result = progress.progress({"state": "running", "started_at": 1, "downloaded_bytes": 20_000_000}, self.root)
        self.assertEqual(result["active"], ["gbdk", "uv"])
        self.assertEqual(result["fraction"], round(20_000_000 / progress.manifest()["bytes"], 4))
