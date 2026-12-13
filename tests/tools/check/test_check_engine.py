"""Mac capture needs an idle runner and still counts toward the engine result."""

import io
import subprocess
import sys
import threading
import unittest
from contextlib import redirect_stdout
from pathlib import Path
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "tools"))

from check import cli, engine


class EngineSchedule(unittest.TestCase):
    def run_checks(self, platform, names, *, fail_swift=False):
        calls = []
        owner = threading.current_thread()

        def node(command):
            if "--test" not in command:
                return subprocess.CompletedProcess(command, 0, "bundle ok", "")
            isolated = command[-1:] == [engine.SWIFT_TEST]
            if isolated:
                self.assertIs(threading.current_thread(), owner)
            calls.append(command)
            return subprocess.CompletedProcess(command, int(isolated and fail_swift), "", "")

        with (
            patch.object(cli.sys, "platform", platform),
            patch.object(engine, "need", return_value="node"),
            patch.object(engine, "run", node),
            patch.dict(
                cli.CHECKS, {name: lambda _, n=name: calls.append(n) or "ok" for name in ("unit", "acceptance")}
            ),
            patch.object(cli.step_summary, "write"),
            redirect_stdout(io.StringIO()) as output,
        ):
            result = cli.main(names)
        return result, calls, output.getvalue()

    def test_mac_partitions_the_suite_once_after_parallel_checks_before_acceptance(self):
        result, calls, output = self.run_checks("darwin", ["unit", "engine", "engine", "acceptance"])
        self.assertEqual(result, 0, output)
        self.assertIn("unit", calls[:2])
        tests, swift = [call for call in calls if isinstance(call, list)]
        self.assertEqual(calls[2:], [swift, "acceptance"])
        self.assertEqual(swift, ["node", *engine.ENGINE_FLAGS, "--test-timeout=300000", engine.SWIFT_TEST])
        self.assertIn("--test-timeout=120000", tests)
        files = [path.relative_to(ROOT).as_posix() for path in ROOT.glob(engine.ENGINE_TESTS[-1])]
        self.assertCountEqual([arg for arg in tests if arg.endswith(".test.mjs")] + [engine.SWIFT_TEST], files)

    def test_swift_failure_fails_engine(self):
        result, _, output = self.run_checks("darwin", ["engine"], fail_swift=True)
        self.assertEqual(result, 1)
        self.assertIn("FAILED  swift", output)
        self.assertIn(engine.SWIFT_TEST, output)

    def test_mac_unit_only_and_linux_have_no_extra_invocation(self):
        self.assertEqual(self.run_checks("darwin", ["unit"])[0:2], (0, ["unit"]))
        self.assertEqual(self.run_checks("linux", ["engine"])[0:2], (0, [["node", *engine.ENGINE_TESTS]]))
