import json
import re
import sys
import unittest
from pathlib import Path
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "tools"))

from ci import missing_macs

NO_RUNNER = "The job was not acquired by Runner of type hosted even after multiple attempts"
CAPACITY = "Due to capacity constraints, jobs targeting macOS arm64 runners may experience longer queue times."


def job(name, conclusion="success", runner="GitHub Actions 1", system="ubuntu-latest"):
    return dict(id=1, name=name, conclusion=conclusion, runner_name=runner, labels=[system])


MAC = job("Rehearsal / Apple / Broker acceptance (macos-latest)", "cancelled", "", "macos-latest")
SUMMARIES = [job("Rehearsal / Release ready", "failure"), job("All checks pass", "failure")]


class MissingMacs(unittest.TestCase):
    def missing(self, *jobs, said=(CAPACITY, NO_RUNNER)):
        with patch.object(missing_macs, "messages", return_value=list(said)):
            return missing_macs.missing(jobs)

    def test_a_run_that_only_lacked_a_mac_starts_again(self):
        self.assertEqual(
            self.missing(job("Install scan"), job("Update", "skipped", ""), MAC, *SUMMARIES), [MAC["name"]]
        )

    def test_a_job_that_failed_or_a_newer_push_leaves_the_run_alone(self):
        self.assertEqual(self.missing(MAC, job("Unit tests (Python 3.11)", "failure"), *SUMMARIES), [])
        self.assertEqual(self.missing(MAC, job("Apple unit", "cancelled", system="macos-latest"), *SUMMARIES), [])
        self.assertEqual(self.missing(MAC, *SUMMARIES, said=["Canceling since a higher priority request exists"]), [])
        self.assertEqual(self.missing(*SUMMARIES), [])

    def test_a_linux_runner_that_never_came_is_not_a_missing_mac(self):
        linux = job("Plan", "cancelled", "")
        self.assertEqual(self.missing(linux, *SUMMARIES), [])
        self.assertEqual(self.missing(MAC, linux, *SUMMARIES), [])

    def test_only_a_missing_mac_posts_the_retry(self):
        for jobs, posted in (([MAC, *SUMMARIES], 1), ([job("Clean install", "failure")], 0)):
            with (
                self.subTest(posted=posted),
                patch.object(missing_macs.release_gate, "jobs", return_value=jobs),
                patch.object(missing_macs, "messages", return_value=[NO_RUNNER]),
                patch.object(missing_macs, "replaced", return_value=False),
                patch.object(missing_macs, "gh") as gh,
                patch("builtins.print"),
            ):
                missing_macs.main(7)
                self.assertEqual(gh.call_count, posted)
                if posted:
                    gh.assert_called_with(
                        "--method", "POST", "repos/HermRetro/hermretro/actions/runs/7/rerun-failed-jobs"
                    )

    def test_a_commit_its_branch_moved_past_is_left_alone(self):
        run = dict(event="push", head_branch="fix/a", head_sha="a", head_repository=dict(full_name="me/hermretro"))
        for event, refs, replaced in (
            ("push", {"heads/fix/a": "a", "heads/fix/a-2": "b"}, False),
            ("pull_request", {"heads/fix/a": "b"}, True),
            ("pull_request", {"heads/fix/a-2": "a"}, True),
            ("workflow_dispatch", {"heads/fix/a": "b"}, False),
            ("schedule", {"heads/fix/a": "b"}, False),
        ):
            answer = [dict(ref=f"refs/{name}", object=dict(sha=sha)) for name, sha in refs.items()]
            with (
                self.subTest(event=event, refs=refs),
                patch.object(missing_macs.release_gate, "api", return_value={**run, "event": event}),
                patch.object(missing_macs, "gh", return_value=json.dumps(answer)) as gh,
            ):
                self.assertEqual(missing_macs.replaced(7), replaced)
                if event in ("push", "pull_request"):
                    gh.assert_called_once_with("repos/me/hermretro/git/matching-refs/heads/fix/a")
        with (
            patch.object(missing_macs.release_gate, "jobs", return_value=[MAC, *SUMMARIES]),
            patch.object(missing_macs, "messages", return_value=[NO_RUNNER]),
            patch.object(missing_macs, "replaced", return_value=True),
            patch.object(missing_macs, "gh") as gh,
            patch("builtins.print"),
        ):
            missing_macs.main(7)
        gh.assert_not_called()

    def test_the_workflow_names_real_workflows_and_reads_main_alone(self):
        folder = ROOT / ".github/workflows"
        text = (folder / "retry.yml").read_text()
        watched = re.search(r"workflows: \[(.+)\]", text)[1].split(", ")
        names = {re.search(r"^name: (.+)$", path.read_text(), re.M)[1] for path in folder.glob("*.yml")}
        self.assertLessEqual(set(watched), names)
        self.assertIn("ref: main", text)
        self.assertIn("run_attempt < 3", text)
        self.assertIn("release-candidates/", text)


if __name__ == "__main__":
    unittest.main()
