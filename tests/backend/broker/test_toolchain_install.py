import shutil
import tempfile
import threading
import time
import unittest
from pathlib import Path
from unittest import mock

from backend.broker import toolchain_install as broker_install
from backend.broker.broker import Denied
from tests.backend.broker.bare import bare_broker


class FakeEngine:
    def __init__(self, answer, gate=None):
        self.answer, self.gate, self.closed, self.calls = answer, gate, False, []

    def call_tool(self, tool, arguments, timeout, cancel=None):
        self.calls.append((tool, arguments))
        if self.gate:
            self.gate.wait(5)
        return self.answer

    def still_running(self):
        return not self.closed

    def close(self, grace=None):
        self.closed = True


def install_broker(engine):
    return bare_broker(
        new_engine=lambda name: engine,
        last_activity=0,
    )


class BrokerInstall(unittest.TestCase):
    def setUp(self):
        self.root = Path(tempfile.mkdtemp()) / "toolchain"
        self.addCleanup(shutil.rmtree, self.root.parent, ignore_errors=True)
        patches = [
            mock.patch.object(broker_install.paths, "setup_root", return_value=self.root),
            mock.patch.object(broker_install.toolchain, "seed_toolchain_cache", return_value={"seeded": False}),
            # The journal (recovery.py) goes beside the toolchain, in this test's folder; any disk has room.
            mock.patch.object(broker_install.paths, "DEPS_ROOT", self.root.parent / ".cache"),
            mock.patch.object(broker_install.toolchain, "free_space", return_value={"enough": True}),
        ]
        for item in patches:
            item.start()
            self.addCleanup(item.stop)

    def wait_finished(self, broker):
        for _ in range(200):
            if not broker.installer.install_running():
                return
            time.sleep(0.01)
        self.fail("install did not finish")

    def test_runs_toolchain_prepare_for_build_and_emulator_without_a_chat(self):
        gate = threading.Event()
        engine = FakeEngine({"structuredContent": {"success": True, "stage": "ready"}}, gate)
        broker = install_broker(engine)
        self.assertEqual(broker.installer.start_install()["state"], "running")
        self.assertTrue(broker.installer.install_running())
        self.assertEqual(
            broker.installer.start_install()["state"], "running", "a second start joins the running install"
        )
        gate.set()
        self.wait_finished(broker)
        self.assertEqual(engine.calls, [("toolchain_prepare", {"components": ["build", "emulator"]})])
        self.assertTrue(engine.closed)
        self.assertEqual(broker.installer.state["state"], "done")
        self.assertFalse(broker.installer.prepare_lock.locked(), "the setup lock is released")

    def test_a_failed_prepare_reports_the_component_error(self):
        engine = FakeEngine(
            {
                "isError": False,
                "structuredContent": {
                    "success": False,
                    "stage": "incomplete",
                    "result": {
                        "components": [
                            {"id": "gbdk", "status": "prepared"},
                            {
                                "id": "cli",
                                "status": "failed",
                                "error": {"message": "yarn: ENOTFOUND registry.npmjs.org"},
                            },
                        ]
                    },
                },
            }
        )
        broker = install_broker(engine)
        broker.installer.start_install()
        self.wait_finished(broker)
        self.assertEqual(broker.installer.state["state"], "failed")
        # An unreachable download source is named as such, with what to do about it.
        self.assertEqual(broker.installer.state["code"], "NETWORK")
        self.assertEqual(broker.installer.state["error"], "cli: yarn: ENOTFOUND registry.npmjs.org")
        self.assertIn("internet connection", broker.installer.state["hint"])

    def test_refused_while_a_chat_is_preparing(self):
        broker = install_broker(FakeEngine({}))
        broker.installer.prepare_lock.acquire()
        with self.assertRaises(Denied) as refused:
            broker.installer.start_install()
        self.assertEqual(refused.exception.code, "OPERATION_IN_PROGRESS")
        self.assertEqual(broker.installer.state["state"], "idle")

    def test_a_thread_that_cannot_start_releases_the_lock(self):
        broker = install_broker(FakeEngine({}))
        with mock.patch.object(broker_install.threading, "Thread", side_effect=RuntimeError("can't start new thread")):
            with self.assertRaises(RuntimeError):
                broker.installer.start_install()
        self.assertFalse(broker.installer.prepare_lock.locked())
        self.assertFalse(broker.installer.install_running())
        self.assertEqual(broker.installer.state["state"], "failed")

    def test_a_stopping_broker_closes_the_install_worker(self):
        gate = threading.Event()
        engine = FakeEngine({"structuredContent": {"success": True}}, gate)
        broker = install_broker(engine)
        broker.installer.start_install()
        for _ in range(200):
            if broker.installer.engine is not None:
                break
            time.sleep(0.01)
        broker.controller.close_all()
        self.assertTrue(engine.closed)
        gate.set()
        self.wait_finished(broker)
        self.assertIsNone(broker.installer.engine)

    def test_a_running_install_keeps_the_broker_alive(self):
        gate = threading.Event()
        broker = install_broker(FakeEngine({"structuredContent": {"success": True}}, gate))
        broker.lifecycle.stopping = threading.Event()
        broker.installer.start_install()
        with self.assertRaises(Denied):
            broker.control({"op": "shutdown"})
        self.assertFalse(broker.lifecycle.stopping.is_set())
        gate.set()
        self.wait_finished(broker)
