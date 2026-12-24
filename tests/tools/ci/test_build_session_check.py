import io
import subprocess
import sys
import tempfile
import unittest
from contextlib import redirect_stderr, redirect_stdout
from pathlib import Path
from unittest import mock

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "tests/integration/hermes"))
import build_session_check as check


class HermesLog(unittest.TestCase):
    """The throwaway home is deleted when the check ends, so a failure prints the end of its Hermes log first."""

    def run_check(self, canonical, log="Plugin discovery complete: 1 found, 0 enabled"):
        def gateway(base, *, sdk):
            if log is not None:
                (base / "hermes-home/logs").mkdir()
                (base / "hermes-home/logs/agent.log").write_text(log)
            return canonical()

        gateway_client = {"hermes_cli": mock.Mock(), "hermes_cli.gateway_client": mock.Mock()}
        out, err = io.StringIO(), io.StringIO()
        with (
            tempfile.TemporaryDirectory() as tmp,
            mock.patch.dict(sys.modules, gateway_client),
            mock.patch.object(check, "work_parent", return_value=Path(tmp)),
            mock.patch.object(check, "canonical", gateway),
            mock.patch.object(check, "sweep", return_value=None),
            redirect_stdout(out),
            redirect_stderr(err),
        ):
            code = check.main([])
            self.assertEqual(list(Path(tmp).iterdir()), [])
        return code, err.getvalue()

    def test_every_kind_of_failure_prints_it_before_the_fix(self):
        refused = [{"error": "unknown_method"} for _ in check.requests()]
        failures = {
            "the run failed": mock.Mock(side_effect=RuntimeError("the canonical gateway run failed")),
            "the run timed out": mock.Mock(side_effect=subprocess.TimeoutExpired("check", 160)),
            "a session was refused": mock.Mock(return_value=refused),
        }
        for name, canonical in failures.items():
            with self.subTest(name):
                code, err = self.run_check(canonical)
                self.assertEqual(code, 1)
                self.assertEqual(err.count("agent.log:\nPlugin discovery complete: 1 found, 0 enabled\nFIX:"), 1)

    def test_only_the_end_of_a_long_log_is_printed(self):
        _code, err = self.run_check(mock.Mock(side_effect=RuntimeError), "start" + "x" * check.LOG_CHARS)
        self.assertIn("agent.log:\n" + "x" * check.LOG_CHARS + "\n", err)

    def test_a_missing_or_unreadable_log_says_none_and_keeps_the_failure(self):
        failed = mock.Mock(side_effect=RuntimeError("the canonical gateway run failed"))
        with mock.patch.object(Path, "read_text", side_effect=PermissionError):
            unreadable = self.run_check(failed)
        for code, err in (self.run_check(failed, None), unreadable):
            self.assertEqual(code, 1)
            self.assertIn("the canonical gateway run failed\nagent.log:\nnone\nFIX:", err)
