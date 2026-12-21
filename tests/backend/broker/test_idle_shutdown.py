"""The one-shot idle shutdown never implicitly turns into retirement."""

import time
import unittest
from unittest.mock import Mock, patch

from backend.broker.engine import EngineError
from backend.broker.lane import Denied
from tests.backend.broker.bare import bare_broker
from tests.backend.broker.test_broker_guards import FakeEngine, lane
from tests.support import isolated_home


class IdleShutdown(unittest.TestCase):
    def setUp(self):
        self.broker = bare_broker(state_dir=isolated_home(self).runtime, install_busy=lambda: False)
        self.lane = self.worker("a")

    def worker(self, key):
        worker = lane(self.broker, key)
        worker.engine = FakeEngine()
        worker.engine.status.update(emulatorActive=True, webPreviewActive=True)
        worker.last_used = time.monotonic() - 130
        worker.preview_url = "http://localhost/preview"
        worker.engine.call_tool = Mock(
            side_effect=lambda name, *args, **kwargs: {
                "structuredContent": worker.engine.status if name == "session_status" else {"idleClosed": True}
            }
        )
        return worker

    def stop(self):
        return self.broker.control({"op": "shutdown_if_idle"})

    def refused(self):
        with self.assertRaises(Denied) as error:
            self.stop()
        self.assertEqual(error.exception.code, "BUSY")
        self.assertFalse(self.broker.lifecycle.stopping.is_set())
        self.assertFalse(self.broker.lifecycle.retiring)

    def test_idle_browser_and_resident_pyboy(self):
        self.broker.lanes.acquire_writer(self.lane)
        self.assertEqual(self.stop(), {"ok": True, "idle": True})
        self.assertIsNone(self.lane.preview_url)
        call = self.lane.engine.call_tool.call_args
        self.assertEqual(call.args, ("web_preview_close", {}))
        self.assertEqual(
            call.kwargs["meta"],
            {
                "hermretro/idle-only": True,
                "hermretro/switch": True,
                "hermretro/idle-emulator": True,
            },
        )
        self.assertTrue(self.broker.lifecycle.stopping.is_set())
        self.assertTrue(self.broker.lifecycle.notices.get(self.lane.key))
        for op in ("call", "hold_game", "grant_lease", "page_flash"):
            with self.assertRaises(Denied):
                self.broker.lifecycle.admit({"op": op})

    def test_unconfirmed_children_of_dead_launcher_block_shutdown(self):
        self.lane.engine.closed = True
        self.lane.engine.still_running = Mock(return_value=True)
        self.refused()
        self.lane.engine.still_running.return_value = False
        self.assertTrue(self.stop()["idle"])

    def test_new_listener_has_time_to_receive_its_first_browser_request(self):
        self.lane.engine.status["emulatorActive"] = False
        self.lane.last_used = time.monotonic()
        self.refused()
        self.assertEqual(self.lane.engine.call_tool.call_count, 1)
        self.lane.last_used -= 130
        self.assertTrue(self.stop()["idle"])

    def test_recent_or_uncertain_work_protects_all_lanes(self):
        other = self.worker("b")
        for obj, key, value in (
            (other, "last_used", time.monotonic()),
            (other, "inflight", 1),
            (other, "recording_until", time.monotonic() + 90),
            (other, "child_leases", {"child": "read"}),
            (other.engine, "unconfirmed", lambda: True),
            (self.broker.installer, "install_busy", lambda: True),
            (self.broker.device_flash, "session", {"state": "choosing"}),
            (self.broker.holds, "live_holds", lambda: {"game"}),
        ):
            with self.subTest(key=key), patch.object(obj, key, value):
                self.refused()
        for attr in other.engine.status:
            with patch.dict(other.engine.status, {attr: None}):
                self.refused()
        for op in ("hold_game", "grant_lease", "page_flash"):
            self.assertTrue(self.broker.lifecycle.admit({"op": op}))
            self.refused()
            self.broker.lifecycle.answered({}, True)
        self.assertTrue(all(call.args[0] == "session_status" for call in self.lane.engine.call_tool.call_args_list))

    def test_busy_browser_or_failed_acknowledgement_never_schedules_a_stop(self):
        for reply in (
            EngineError("timeout"),
            {},
            {"idleClosed": 1},
            {"idleClosed": False},
            {"success": False, "idleClosed": True},
        ):
            self.lane.engine.call_tool.side_effect = [
                {"structuredContent": self.lane.engine.status},
                reply if isinstance(reply, Exception) else {"structuredContent": reply},
            ]
            self.refused()
            self.assertTrue(self.lane.preview_url)

    def test_clear_only_verified_listener_when_later_worker_refuses(self):
        other = self.worker("b")
        other.engine.call_tool.side_effect = [
            {"structuredContent": other.engine.status},
            {"isError": True},
        ]
        self.refused()
        self.assertIsNone(self.lane.preview_url)
        self.assertTrue(other.preview_url)

    def test_work_during_probe_or_close_invalidates_shutdown(self):
        original = self.lane.engine.call_tool.side_effect
        for when in ("session_status", "web_preview_close"):

            def race(name, *args, when=when, **kwargs):
                if name == when:
                    self.lane.last_used += 1
                return original(name, *args, **kwargs)

            self.lane.engine.call_tool.side_effect = race
            self.refused()
