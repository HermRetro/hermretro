import json
import os
import sys
import unittest
from pathlib import Path
from unittest.mock import patch

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "tools"))
sys.path.insert(0, str(ROOT / "tools/ci"))
import coverage_ids
import release_gate as gate

SHA = "a" * 40
OLD = "b" * 40
BRANCH = f"release-candidates/v1.0.1/{OLD}/{'c' * 40}/fresh/0123456789abcdef"


def jobs(names):
    return [
        {"id": index, "name": name, "conclusion": "success", "run_attempt": 1, "head_sha": SHA}
        for index, name in enumerate(sorted(names), 1)
    ]


class ReleaseGate(unittest.TestCase):
    def test_branch_holds_immutable_revisions(self):
        match = gate.CANDIDATE.fullmatch(BRANCH)
        self.assertEqual(match.group("tag", "baseline", "hermes", "apple"), ("v1.0.1", OLD, "c" * 40, "fresh"))
        self.assertIsNotNone(gate.CANDIDATE.fullmatch(BRANCH.replace("1.0.1", "1.0.1-rc.1").replace("fresh", "153")))
        for broken in (BRANCH + "/other", BRANCH.replace(OLD, "main"), "dev", BRANCH.replace("fresh", "0")):
            self.assertIsNone(gate.CANDIDATE.fullmatch(broken))

    def test_every_required_job_must_be_present_once_and_successful(self):
        names = gate.required_release("fresh")
        self.assertIn("Audit / Dependency advisories", names)
        self.assertIn("Apple unit and engine", names)
        self.assertIn("Intel unit 2/2", names)
        self.assertIn("Compatibility / Newest Hermes (macos-latest)", names)
        self.assertIn("Installed studio", names)
        report = jobs(names)
        self.assertEqual(set(gate.require(report, names, SHA, 2)), names)
        for replacement in (
            [],
            [*report[:1], *report[:1]],
            *[[dict(report[0], conclusion=value)] for value in (None, "failure", "skipped", "cancelled")],
            [dict(report[0], head_sha=OLD)],
            [dict(report[0], run_attempt=3)],
        ):
            with self.subTest(replacement=replacement), self.assertRaises(ValueError):
                gate.require(replacement + report[1:], names, SHA, 2)

    def test_linux_requires_both_python_versions_and_one_engine_suite(self):
        names = gate.required_linux(OLD)
        suites = {"Unit tests (Python 3.11)", "Unit and engine tests (Python 3.14)"}
        self.assertEqual({name for name in names if name.startswith("Unit")}, suites)
        for missing in suites:
            with self.subTest(missing=missing), self.assertRaisesRegex(ValueError, "missing required jobs"):
                gate.require(jobs(names - {missing}), names, SHA, 1)

    def test_push_evidence_is_bound_to_the_run_and_the_actual_previous_release(self):
        run = dict(
            head_sha=SHA,
            path=".github/workflows/ci.yml",
            event="push",
            head_branch="dev",
            id=15,
            head_repository={"full_name": gate.REPOSITORY},
            status="completed",
            conclusion="success",
            run_attempt=2,
        )
        expected = gate.required_linux(OLD)
        with patch.object(gate, "jobs", return_value=jobs(expected)):

            def evidence(data, baseline=OLD):
                return gate.evidence(data, SHA, "ci", "push", "dev", gate.required_linux(baseline))

            self.assertEqual(evidence(run)["attempt"], 2)
            with self.assertRaises(ValueError):
                evidence(run, SHA)
            for key, value in (
                ("head_sha", OLD),
                ("event", "pull_request"),
                ("status", "in_progress"),
                ("head_branch", BRANCH),
                ("path", "other.yml"),
                ("head_repository", {"full_name": "other/repo"}),
            ):
                with self.subTest(key=key), self.assertRaises(ValueError):
                    evidence({**run, key: value})

    def test_rehearsal_requires_the_selected_intel_jobs_and_no_prior_push(self):
        env = {
            "APPLE": "fresh",
            "JOB_SHA": SHA,
            "GITHUB_RUN_ATTEMPT": "1",
            "GITHUB_RUN_ID": "15",
        }
        with (
            patch.dict(os.environ, env),
            patch.object(gate, "jobs") as fetch,
            patch.object(gate, "previous_checks") as previous,
        ):

            def rehearse(compare, result):
                outputs = {} if compare is None else {"compare": compare}
                os.environ["RESULTS"] = json.dumps(
                    {
                        "revisions": {"result": "success", "outputs": outputs},
                        "sequential": {"result": result},
                    }
                )
                gate.ready(OLD, "123/merge", True)

            fetch.return_value = jobs(gate.required_release("fresh"))
            with self.assertRaisesRegex(ValueError, "missing required jobs"):
                rehearse("false", "skipped")
            fetch.return_value = jobs({gate.REHEARSAL + n for n in gate.required_release("fresh")})
            rehearse("false", "skipped")
            for decision, result in (
                ("true", "success"),  # missing the actual job
                ("true", "skipped"),
                ("false", "success"),
                ("false", "cancelled"),
                (None, "skipped"),
                ("unknown", "skipped"),
            ):
                with self.subTest(decision=decision, result=result), self.assertRaises(ValueError):
                    rehearse(decision, result)
            fetch.return_value = jobs({gate.REHEARSAL + n for n in gate.required_release("fresh", compare=True)})
            rehearse("true", "success")
            previous.assert_not_called()

    def test_only_the_previous_published_commit_can_be_the_upgrade_baseline(self):
        with (
            patch.object(gate.subprocess, "check_output", return_value="[[]]"),
            patch("published_baseline.choose", return_value=SHA),
            self.assertRaisesRegex(ValueError, "preceding published"),
        ):
            gate.revisions(BRANCH, False)

    def test_release_parts_match_the_gate(self):
        from ci import selection

        linux = (ROOT / ".github/workflows/ci.yml").read_text()
        self.assertIn("parts: ${{ toJSON(fromJSON(needs.gate.outputs.plan).parts) }}", linux)
        self.assertEqual(selection.impact.PARTS, gate.LINUX)
        lines = (ROOT / ".github/workflows/release.yml").read_text().splitlines()
        value = next(line.split("'", 2)[1] for line in lines if line.strip().startswith("parts:"))
        self.assertEqual(json.loads(value), list(gate.INTEL))
        self.assertCountEqual([part for group in gate.INTEL for part in group.split("+")], gate.LINUX)
        for group in gate.INTEL:
            self.assertEqual(group.split("+"), [part for part in gate.LINUX if part in group.split("+")])


class Coverage(unittest.TestCase):
    def test_fork_comparison_reads_only_the_tested_manifest_from_git(self):
        manifest = {"startup": "S1", "repeat": "NEW", "compiler": "C", "play": "P", "author": "A"}
        report = dict(
            run="123",
            sha=SHA,
            platform=["darwin", "x86_64"],
            part="repeat",
            attempt=1,
            groups=["repeat"],
            checks=[{"id": "S1"}, {"id": "NEW"}],
        )
        with (
            patch.dict(os.environ, GITHUB_SHA=SHA, GITHUB_RUN_ID="123", FORK_MERGE="true"),
            patch.object(coverage_ids.subprocess, "check_output", return_value=json.dumps(manifest)) as read,
        ):
            with self.assertRaises(ValueError):
                coverage_ids.validate(report, "macos-15-intel", "repeat", 1)
            tested = coverage_ids.comparison_manifest()
            read.assert_called_once_with(["git", "cat-file", "blob", SHA + ":tools/ci/acceptance_ids.json"])
            coverage_ids.validate(report, "macos-15-intel", "repeat", 1, manifest=tested)
            with self.assertRaises(ValueError):
                coverage_ids.validate(
                    dict(report, checks=[{"id": "S1"}]), "macos-15-intel", "repeat", 1, manifest=tested
                )
            for invalid in ("null", "{}", json.dumps({**manifest, "repeat": []})):
                read.return_value = invalid
                with self.assertRaises(ValueError):
                    coverage_ids.comparison_manifest()
            read.reset_mock()
            with patch.dict(os.environ, FORK_MERGE="false"):
                self.assertIsNone(coverage_ids.comparison_manifest())
                read.assert_not_called()

    def test_retry_matches_only_the_exact_nested_intel_producer(self):
        name = "Intel / Broker acceptance (macos-15-intel, repeat)"
        job = dict(jobs([name])[0], started_at="start", completed_at="end")
        duplicate = dict(job, name=gate.REHEARSAL + name)
        history = {1: [job, duplicate], 2: [dict(duplicate, id=9)]}
        self.assertEqual(
            coverage_ids.producers(history, "macos-15-intel", ["repeat"], SHA, rehearsal=True), {"repeat": 1}
        )
        with self.assertRaises(ValueError):
            coverage_ids.producers({1: [job]}, "macos-15-intel", ["repeat"], SHA, rehearsal=True)

    def test_common_setup_can_repeat_but_a_missing_check_or_different_machine_fails(self):
        def report(ids):
            return {"sha": SHA, "platform": ["darwin", "x86_64"], "checks": [{"id": name} for name in ids]}

        whole = report("abc")
        coverage_ids.compare(whole, [report("ab"), report("ac")])
        for broken in (
            report("a"),
            report("acd"),
            dict(report("ac"), sha=OLD),
            dict(report("ac"), platform=["darwin", "arm64"]),
        ):
            with self.subTest(broken=broken), self.assertRaises(ValueError):
                coverage_ids.compare(whole, [report("ab"), broken])

    def test_skipped_assertions_do_not_count(self):
        with self.assertRaises(ValueError):
            coverage_ids.record({"checks": [{"id": "1", "passed": True}], "skipped": [{"id": "2"}], "passed": True})
