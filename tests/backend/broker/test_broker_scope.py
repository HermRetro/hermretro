import os
import subprocess
import tempfile
import unittest
from pathlib import Path
from unittest import mock

from backend.broker import client
from tests.support import PROXY


class BrokerScope(unittest.TestCase):
    def setUp(self):
        client._SCOPE_RUNNER = None

    def tearDown(self):
        client._SCOPE_RUNNER = None

    def test_outside_a_systemd_unit_the_broker_starts_as_before(self):
        with mock.patch.dict(os.environ, {}, clear=False):
            os.environ.pop("INVOCATION_ID", None)
            self.assertEqual(client.own_scope({"PATH": os.environ.get("PATH", "")}), [])

    def test_a_failing_probe_falls_back_to_a_plain_start(self):
        failed = subprocess.CompletedProcess([], 1, b"", b"Failed to connect to bus")
        with (
            mock.patch.dict(os.environ, {"INVOCATION_ID": "x"}),
            mock.patch.object(client.shutil, "which", return_value="/usr/bin/systemd-run"),
            mock.patch.object(client.subprocess, "run", return_value=failed),
        ):
            self.assertEqual(client.own_scope({"PATH": "/usr/bin"}), [])

    def test_inside_a_unit_each_broker_gets_its_own_scope(self):
        ok = subprocess.CompletedProcess([], 0, b"", b"")
        with (
            mock.patch.dict(os.environ, {"INVOCATION_ID": "x"}),
            mock.patch.object(client.shutil, "which", return_value="/usr/bin/systemd-run"),
            mock.patch.object(client.subprocess, "run", return_value=ok) as probe,
        ):
            first = client.own_scope({"PATH": "/usr/bin"})
            second = client.own_scope({"PATH": "/usr/bin"})
        self.assertEqual(first[:5], ["/usr/bin/systemd-run", "--user", "--scope", "--quiet", "--collect"])
        self.assertTrue(first[5].startswith("--unit=hermretro-broker-"))
        self.assertNotEqual(first[5], second[5])  # unit names never collide
        self.assertEqual(probe.call_count, 1)  # probed once per process

    def test_the_startup_budget_bounds_the_probe_without_caching_a_short_timeout(self):
        clock = mock.Mock()
        clock.monotonic.return_value = 0.0  # a real clock can pass the whole budget before the probe on a slow runner
        with (
            mock.patch.object(client, "time", clock),
            mock.patch.dict(os.environ, {"INVOCATION_ID": "x"}),
            mock.patch.object(client.shutil, "which", return_value="/usr/bin/systemd-run"),
            mock.patch.object(
                client.subprocess, "run", side_effect=subprocess.TimeoutExpired("systemd-run", 0.05)
            ) as probe,
            mock.patch.object(client.subprocess, "Popen") as popen,
            tempfile.TemporaryDirectory() as run,
        ):
            with self.assertRaisesRegex(TimeoutError, "scope probe timed out"):
                client.spawn_broker(Path(run), "node", deadline=0.05)
        self.assertGreater(probe.call_args.kwargs["timeout"], 0.0)
        self.assertLessEqual(probe.call_args.kwargs["timeout"], 0.05)
        self.assertIsNone(client._SCOPE_RUNNER)
        popen.assert_not_called()

    def test_ready_pipe_is_bounded_by_startup_budget_and_closed(self):
        reader, writer = os.pipe()
        with (
            os.fdopen(reader, "rb") as pipe,
            os.fdopen(writer, "wb"),
            mock.patch.object(client, "own_scope", return_value=[]),
            mock.patch.object(client.time, "monotonic", return_value=10.0),
            mock.patch.object(client.subprocess, "Popen") as popen,
            mock.patch.object(client.selectors, "DefaultSelector") as selector,
            tempfile.TemporaryDirectory() as run,
        ):
            popen.return_value.stdout = pipe
            process = client.spawn_broker(Path(run), "node", deadline=10.125)
            self.assertIs(process, popen.return_value)
            self.assertTrue(pipe.closed)
            self.assertIn("--notify-ready", popen.call_args.args[0])
            self.assertEqual(popen.call_args.kwargs["stdout"], subprocess.PIPE)
            selector.return_value.__enter__.return_value.select.assert_called_once_with(0.125)

    def test_the_broker_does_not_spawn_if_the_scope_probe_used_the_budget(self):
        clock = mock.Mock()
        clock.monotonic.return_value = 0.05
        with (
            mock.patch.object(client, "time", clock),
            mock.patch.object(client, "own_scope", return_value=[]) as scope,
            mock.patch.object(client.subprocess, "Popen") as popen,
            tempfile.TemporaryDirectory() as run,
            self.assertRaisesRegex(TimeoutError, "deadline expired"),
        ):
            client.spawn_broker(Path(run), "node", deadline=0.05)
        scope.assert_called_once_with(mock.ANY, deadline=0.05)
        popen.assert_not_called()


class ProxySettingsReachDownloads(unittest.TestCase):
    def test_the_broker_gets_them(self):
        with (
            mock.patch.dict(os.environ, PROXY),
            mock.patch.object(client.subprocess, "Popen") as popen,
            mock.patch.object(client, "own_scope", return_value=[]),
            tempfile.TemporaryDirectory() as run,
        ):
            client.spawn_broker(Path(run), "/usr/bin/node")
        env = popen.call_args.kwargs["env"]
        self.assertEqual({k: env.get(k) for k in PROXY}, PROXY)
