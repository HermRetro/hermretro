import io
import os
import sys
import unittest
from threading import Barrier
from unittest.mock import call, patch

from tools.ci import install_matrix

RUNTIME = "/hermes/python"
CLI = [sys.executable, "tools/ci/clean_install_check.py", "--hermes-python", RUNTIME]
DESKTOP = [RUNTIME, "-I", "tools/ci/desktop_install_check.py"]


@patch.dict(os.environ, HERMES_RUNTIME_PY=RUNTIME, GITHUB_SHA="a" * 40)
class InstallMatrix(unittest.TestCase):
    def test_clean_installs_overlap_and_use_the_finished_checkout(self):
        ready = Barrier(2, timeout=10)

        def check(name, command):
            ready.wait()
            return True

        with patch.object(install_matrix, "check", side_effect=check) as run:
            self.assertEqual(install_matrix.main(["--clean-only"]), 0)
        self.assertCountEqual(
            run.call_args_list, [call("Clean install", CLI), call("Desktop Install from Git", DESKTOP)]
        )

    def test_either_failure_fails_the_job_and_both_results_are_collected(self):
        for failed in (CLI, DESKTOP):
            with (
                self.subTest(failed=failed),
                patch.object(
                    install_matrix, "check", side_effect=lambda name, command, failed=failed: command != failed
                ) as run,
                patch("sys.stdout", new_callable=io.StringIO) as output,
            ):
                self.assertEqual(install_matrix.main(["--clean-only"]), 1)
                self.assertEqual(run.call_count, 2)
                self.assertIn("FIX:", output.getvalue())

    def test_compatibility_keeps_the_upgrade_and_event_sha(self):
        with patch.object(install_matrix, "check", return_value=True) as run:
            self.assertEqual(install_matrix.main(["--baseline", "v1.0.0"]), 0)
        self.assertCountEqual(
            run.call_args_list,
            [
                call("Clean install", CLI),
                call("Desktop Install from Git", [*DESKTOP, "--expected-sha", "a" * 40]),
                call("Update from v1.0.0", [*CLI, "--update-from", "v1.0.0"]),
            ],
        )

    def test_compatibility_pins_the_finished_commit_only_on_a_pull_request(self):
        finished = "b" * 40
        with (
            patch.dict(os.environ, GITHUB_EVENT_NAME="pull_request", FINISHED_SHA=finished),
            patch.object(install_matrix, "check", return_value=True) as run,
        ):
            self.assertEqual(install_matrix.main(["--baseline", "v1.0.0"]), 0)
            self.assertIn(call("Desktop Install from Git", [*DESKTOP, "--expected-sha", finished]), run.call_args_list)
            run.reset_mock()
            for event, sha in (("push", finished), ("workflow_dispatch", finished), ("pull_request", "HEAD")):
                with (
                    patch.dict(os.environ, GITHUB_EVENT_NAME=event, FINISHED_SHA=sha),
                    patch("sys.stderr", io.StringIO()),
                    self.assertRaises(SystemExit),
                ):
                    install_matrix.main(["--baseline", "v1.0.0"])
            run.assert_not_called()

    @patch.object(install_matrix, "check", side_effect=AssertionError("unexpected install"))
    def test_invalid_modes_never_silently_skip_the_upgrade(self, check):
        for args in ([], ["--baseline", ""], ["--clean-only", "--baseline", "v1.0.0"]):
            with self.subTest(args=args), patch("sys.stderr", io.StringIO()), self.assertRaises(SystemExit) as error:
                install_matrix.main(args)
            self.assertEqual(error.exception.code, 2)
