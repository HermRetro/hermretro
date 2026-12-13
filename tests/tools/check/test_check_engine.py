"""Mac capture needs an idle runner and still counts toward the engine result."""

import io
import subprocess
import sys
import threading
import unittest
from contextlib import redirect_stdout
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "tools"))

from check import cli, engine


CAPTURE = "tests/engine/native-capture-swift.test.mjs"
SCALER = "tests/engine/native-capture-benchmark.test.mjs"
REPLAY = "tests/engine/native-replay.test.mjs"
SWIFT_BUILDS = [CAPTURE, SCALER, REPLAY]


class EngineSchedule(unittest.TestCase):
    def run_checks(self, platform, names, *, fail_path=None, selected=None):
        calls = []
        owner = threading.current_thread()

        def node(command):
            if "--test" not in command:
                return subprocess.CompletedProcess(command, 0, "bundle ok", "")
            if command[-1] in SWIFT_BUILDS:
                self.assertIs(threading.current_thread(), owner)
            calls.append(command)
            return subprocess.CompletedProcess(command, int(fail_path in command), "", "")

        plan = SimpleNamespace(checks=["engine"], engine=selected, parts=[], report=lambda _: "test selection")
        with (
            patch.object(cli.impact, "plan", return_value=plan),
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
        tests, swift, scaler, replay = [call for call in calls if isinstance(call, list)]
        self.assertEqual(calls[2:], [swift, scaler, replay, "acceptance"])
        self.assertEqual(swift, ["node", *engine.ENGINE_FLAGS, "--test-timeout=300000", CAPTURE])
        self.assertEqual(scaler, ["node", *engine.ENGINE_FLAGS, "--test-timeout=120000", SCALER])
        self.assertEqual(replay, ["node", *engine.ENGINE_FLAGS, "--test-timeout=120000", REPLAY])
        self.assertIn("--test-timeout=120000", tests)
        files = [path.relative_to(ROOT).as_posix() for path in ROOT.glob(engine.ENGINE_TESTS[-1])]
        self.assertCountEqual([arg for arg in tests if arg.endswith(".test.mjs")] + SWIFT_BUILDS, files)

    def test_every_test_using_the_capture_compiler_runs_alone(self):
        users = [
            path.relative_to(ROOT).as_posix()
            for path in ROOT.glob(engine.ENGINE_TESTS[-1])
            if "native-capture/build.mjs" in path.read_text(encoding="utf-8")
        ]
        self.assertCountEqual(users, SWIFT_BUILDS)

    def test_each_swift_failure_fails_the_job_without_hiding_other_results(self):
        for name, path in (("swift", CAPTURE), ("scaler", SCALER), ("replay", REPLAY)):
            with self.subTest(path=path):
                result, calls, output = self.run_checks("darwin", ["engine"], fail_path=path)
                self.assertEqual(result, 1)
                self.assertIn(f"FAILED  {name}", output)
                self.assertIn(path, output)
                self.assertEqual([cmd[-1] for cmd in calls[1:]], SWIFT_BUILDS)

    def test_selected_mac_files_run_once_in_their_own_phase(self):
        plain = "tests/engine/imports.test.mjs"
        for selected in ([CAPTURE], [SCALER], [REPLAY], [plain], [REPLAY, plain, CAPTURE]):
            with self.subTest(selected=selected):
                result, calls, output = self.run_checks("darwin", ["affected"], selected=selected)
                self.assertEqual(result, 0, output)
                expected = ([plain] if plain in selected else []) + [path for path in SWIFT_BUILDS if path in selected]
                self.assertEqual([cmd[-1] for cmd in calls], expected)
                self.assertEqual(
                    [arg for cmd in calls for arg in cmd if arg.endswith(".mjs") and arg.startswith("tests/")], expected
                )
                self.assertIn("bundle ok", output)

    def test_invalid_selection_cannot_launch_a_full_node_run_or_a_partial_swift_run(self):
        for selected in ([], [REPLAY, "tests/engine/gone.test.mjs"]):
            with self.subTest(selected=selected):
                result, calls, output = self.run_checks("darwin", ["affected"], selected=selected)
                self.assertEqual(result, 1)
                self.assertIn("empty or stale engine selection", output)
                self.assertEqual(calls, [])

    def test_selected_linux_files_use_one_node_process(self):
        files = [REPLAY, "tests/engine/imports.test.mjs"]
        result, calls, output = self.run_checks("linux", ["affected"], selected=files)
        self.assertEqual(result, 0, output)
        self.assertEqual(calls, [["node", *engine.ENGINE_TESTS[:-1], *files]])

    def test_mac_unit_only_and_linux_have_no_extra_invocation(self):
        self.assertEqual(self.run_checks("darwin", ["unit"])[0:2], (0, ["unit"]))
        self.assertEqual(self.run_checks("linux", ["engine"])[0:2], (0, [["node", *engine.ENGINE_TESTS]]))
