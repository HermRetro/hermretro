"""Engine tests run once per platform, reject stale selections and name a file that never ends."""

import io
import shutil
import subprocess
import sys
import tempfile
import time
import unittest
from contextlib import redirect_stdout
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "tools"))

from check import cli, engine


CAPTURE = "tests/engine/device/native-capture-session.test.mjs"


class EngineSchedule(unittest.TestCase):
    def run_checks(self, platform, names, *, fail_path=None, selected=None):
        calls = []

        def node(command):
            if engine.ENGINE_RUNNER not in command:
                return subprocess.CompletedProcess(command, 0, "bundle ok", "")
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

    def test_engine_selection_on_both_platforms(self):
        files = [CAPTURE, "tests/engine/imports.test.mjs"]
        for platform in ("linux", "darwin"):
            with self.subTest(platform=platform):
                result, calls, output = self.run_checks(platform, ["affected"], selected=files)
                self.assertEqual(result, 0, output)
                self.assertEqual(calls, [["node", engine.ENGINE_RUNNER, str(engine.DEADLINE), *files]])
                self.assertIn("bundle ok", output)
                result, calls, output = self.run_checks(platform, ["unit", "engine", "engine", "acceptance"])
                self.assertEqual(result, 0, output)
                every = sorted(path.relative_to(ROOT).as_posix() for path in ROOT.glob(engine.ENGINE_TESTS[-1]))
                self.assertCountEqual(calls[:2], ["unit", ["node", engine.ENGINE_RUNNER, str(engine.DEADLINE), *every]])
                self.assertEqual(calls[2:], ["acceptance"])

    def test_capture_failure_fails_the_job(self):
        result, _, output = self.run_checks("darwin", ["affected"], selected=[CAPTURE], fail_path=CAPTURE)
        self.assertEqual(result, 1)
        self.assertIn("FAILED  engine", output)
        self.assertIn(CAPTURE, output)

    def test_empty_glob_cannot_pass_the_full_suite(self):
        with patch.object(engine, "ROOT") as root:
            root.glob.return_value = []
            result, calls, output = self.run_checks("darwin", ["engine"])
        self.assertEqual(result, 1)
        self.assertIn("no engine tests match", output)
        self.assertEqual(calls, [])

    def test_invalid_selection_cannot_start_node(self):
        for selected in ([], [CAPTURE, "tests/engine/gone.test.mjs"]):
            with self.subTest(selected=selected):
                result, calls, output = self.run_checks("darwin", ["affected"], selected=selected)
                self.assertEqual(result, 1)
                self.assertIn("empty or stale engine selection", output)
                self.assertEqual(calls, [])


@unittest.skipUnless(shutil.which("node"), "node is missing")
class EngineDeadline(unittest.TestCase):
    def test_a_file_that_never_ends_stops_the_run_and_is_named(self):
        with tempfile.TemporaryDirectory() as tmp:
            ended = Path(tmp, "ended.test.mjs")
            ended.write_text("import test from 'node:test'\ntest('ends', () => {})\n")
            hung = Path(tmp, "hung.test.mjs")
            hung.write_text(
                "import test from 'node:test'\ntest('leaves a timer', () => { setInterval(() => {}, 1000) })\n"
            )
            files = [str(ended), str(hung)]
            started = time.monotonic()
            with patch.object(engine, "DEADLINE", 2), self.assertRaises(AssertionError) as failed:
                engine.run_tests(shutil.which("node"), files, files)
        self.assertLess(time.monotonic() - started, 30)
        said = str(failed.exception)
        self.assertIn(f"unfinished after 2 s: {hung}", said)
        fix = said.splitlines()[-1]
        self.assertTrue(fix.startswith("FIX: node --import ./tests/engine/register.mjs"), fix)
        self.assertIn(str(hung), fix)
        self.assertNotIn(str(ended), fix)
