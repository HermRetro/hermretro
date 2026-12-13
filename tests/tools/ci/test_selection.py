import sys
import unittest
from http.client import IncompleteRead
from pathlib import Path
from unittest.mock import Mock, patch

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "tools"))

from ci import selection


class Selection(unittest.TestCase):
    def setUp(self):
        repo = {"full_name": selection.REPO}
        self.run = dict(
            id=7,
            run_attempt=2,
            path=".github/workflows/ci.yml",
            head_sha="old",
            event="push",
            head_branch="dev",
            repository=repo,
            head_repository=repo,
            conclusion="success",
            status="completed",
        )
        self.job = dict(id=4, head_sha="old", run_id=7, run_attempt=1, name="All checks pass", conclusion="success")

    def prior(self, runs, jobs):
        api = Mock(side_effect=[{"workflow_runs": runs}, {"jobs": jobs, "total_count": len(jobs)}])
        return selection.prior("ci", "9", ["cancelled", "old"], api)

    def test_cancelled_gap_and_same_sha_retry(self):
        same = {**self.run, "id": 8, "head_sha": "head"}
        self.assertEqual(self.prior([same, self.run], [self.job]), "old")
        self.assertIsNone(self.prior([same, {**self.run, "id": 9}], []))
        self.assertIsNone(self.prior([self.run, self.run], [self.job]))

    def test_require_same_workflow_branch_and_successful_summary(self):
        for changed in (
            {"path": "other"},
            {"event": "pull_request"},
            {"head_branch": "main"},
            {"repository": {"full_name": "elsewhere"}},
            {"conclusion": "cancelled"},
        ):
            self.assertIsNone(self.prior([{**self.run, **changed}], [self.job]))
        for bad in ("failure", "skipped", "cancelled"):
            with self.assertRaises(ValueError):
                self.prior([self.run], [{**self.job, "conclusion": bad}])
        for jobs in ([], [self.job, self.job], [{**self.job, "head_sha": "other"}], [{**self.job, "run_attempt": 3}]):
            with self.assertRaises(ValueError):
                self.prior([self.run], jobs)

    def test_unavailable_evidence_forks_and_manual_runs_are_full(self):
        env = dict(
            GITHUB_EVENT_NAME="push",
            GITHUB_REPOSITORY=selection.REPO,
            GITHUB_REF="refs/heads/dev",
            GITHUB_SHA="head",
            GITHUB_RUN_ID="9",
            PUSH_FORCED="false",
        )
        with (
            patch.object(selection.impact, "git", return_value="head\nold\n"),
            patch.object(selection, "prior") as prior,
        ):
            for error in (TimeoutError(), IncompleteRead(b"partial")):
                prior.side_effect = error
                self.assertEqual(selection.choose("ci", env).areas, ["full"])
            prior.side_effect = AssertionError("unexpected history lookup")
            for changed in (
                {"GITHUB_EVENT_NAME": "pull_request", "HEAD_REPO": "fork"},
                {"PUSH_FORCED": "true"},
                {"GITHUB_EVENT_NAME": "workflow_dispatch"},
            ):
                self.assertEqual(selection.choose("ci", {**env, **changed}).areas, ["full"])

    def test_shadow_steps_cannot_suppress_the_existing_checks(self):
        for name in ("ci", "macos"):
            workflow = (ROOT / f".github/workflows/{name}.yml").read_text()
            step = workflow.split("- name: Preview affected checks", 1)[1].split("\n      - ", 1)[0]
            self.assertIn("continue-on-error: true", step)
            self.assertIn(f"tools/ci/selection.py {name}", step)

    def test_generated_allowlist_matches_finish(self):
        action = (ROOT / ".github/actions/finished/action.yml").read_text()
        for name in (*selection.impact.GENERATED, "page/app/rpc-names.js", "page/app/tool-words.js"):
            self.assertIn(name, action)
