import json
import re
import sys
import tempfile
import unittest
from contextlib import redirect_stdout
from http.client import IncompleteRead
from io import StringIO
from pathlib import Path
from unittest.mock import Mock, patch

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "tools"))

from ci import selection, verify_selection as verify
from check import impact, paths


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
        base = selection.prior("ci", "9", ["cancelled", "old"], api)
        self.assertTrue(
            api.call_args_list[0].args[0].startswith("actions/workflows/ci.yml/runs?branch=dev&event=push&")
        )
        return base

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
                self.assertEqual(selection.comparison_base("ci", env), "")
            prior.side_effect = AssertionError("unexpected history lookup")
            for changed in (
                {"GITHUB_EVENT_NAME": "pull_request", "HEAD_REPO": "fork"},
                {"PUSH_FORCED": "true"},
                {"GITHUB_EVENT_NAME": "workflow_dispatch"},
            ):
                self.assertEqual(selection.comparison_base("ci", {**env, **changed}), "")

    def test_only_a_verified_mac_summary_covers_a_gap(self):
        run = dict(self.run, path=".github/workflows/macos.yml")
        for name in (selection.release_gate.MAC_PARTIAL, selection.release_gate.MAC_SUMMARY):
            api = Mock(side_effect=[{"workflow_runs": [run]}, {"jobs": [dict(self.job, name=name)], "total_count": 1}])
            self.assertEqual(selection.prior("macos", "9", ["new", "old"], api), "old")

    def test_workflows_use_selection_and_keep_reporter_separate(self):
        for name in ("ci", "macos"):
            workflow = (ROOT / f".github/workflows/{name}.yml").read_text()
            step = workflow.split("- name: Select affected checks", 1)[1].split("\n      - ", 1)[0]
            self.assertNotIn("continue-on-error", step)
            self.assertIn(f"tools/ci/selection.py {name}", step)
            self.assertIn(f"tools/ci/verify_selection.py {name}", workflow)
        reporter = workflow.split("  report:", 1)[1]
        self.assertNotIn("actions/checkout", reporter)
        self.assertIn("needs.summary.result", reporter)
        self.assertNotIn("pull_request:", workflow)
        self.assertIn("workflow_call:", (ROOT / ".github/workflows/release.yml").read_text())

    def test_generated_allowlist_matches_finish(self):
        action = (ROOT / ".github/actions/finished/action.yml").read_text()
        generated = action.split('generated="', 1)[1].split('"', 1)[0].split()
        self.assertIn("backend/hermes/rpc_index.py", generated)
        self.assertCountEqual(generated, paths.GENERATED_FILES)


class Proven(unittest.TestCase):
    head, base, tree, older = "a" * 40, "b" * 40, "c" * 40, "e" * 40
    env = dict(GITHUB_EVENT_NAME="push", GITHUB_REPOSITORY=selection.REPO, GITHUB_SHA=head)

    def setUp(self):
        self.names = ["backend/library/core.py"]
        git = {"HEAD^1": self.base, "HEAD^{tree}": self.tree}
        for patcher in (
            patch.object(
                impact,
                "git",
                side_effect=lambda root, *args: git.get(
                    args[-1], f"{self.head}\n{self.base}\n{self.older}" if "rev-list" in args else self.head
                ),
            ),
            patch.object(selection.changes, "changed", side_effect=lambda *_: self.names),
            patch.object(selection.changes, "hermes_checks", return_value="full"),
        ):
            patcher.start()
            self.addCleanup(patcher.stop)
        self.pull = dict(merge_commit_sha=self.head, head=dict(sha="d" * 40, repo=dict(full_name=selection.REPO)))
        self.run = dict(
            id=7,
            run_attempt=2,
            path=".github/workflows/ci.yml",
            event="pull_request",
            conclusion="success",
            head_repository=dict(full_name=selection.REPO),
        )
        self.step = dict(name=f"Passed {self.tree} on {self.base}", conclusion="success")
        self.job = dict(id=4, head_sha="d" * 40, run_id=7, run_attempt=1, name="All checks pass", conclusion="success")

    def passed(self, base=base, **env):
        newest = f"actions/workflows/ci.yml/runs?head_sha={'d' * 40}&event=pull_request&per_page=1"
        answers = {
            f"commits/{self.head}/pulls": [dict(self.pull, merge_commit_sha="another open pull request"), self.pull],
            newest: dict(workflow_runs=[self.run]),
            "actions/runs/7/jobs?per_page=100": dict(jobs=[dict(self.job, steps=[self.step])], total_count=1),
        }
        return selection.passed_on_pull_request(base, {**self.env, **env}, answers.__getitem__)

    def test_the_same_tree_and_parent_are_not_tested_again(self):
        self.assertTrue(self.passed())

    def test_another_parent_or_event_a_version_bump_and_a_ci_change_keep_their_own_run(self):
        self.assertFalse(self.passed(base=""))
        self.assertFalse(self.passed(GITHUB_EVENT_NAME="workflow_dispatch"))
        with patch.dict(self.step, name=f"Passed {self.tree} on {self.older}"):
            self.assertFalse(self.passed(base=self.older))
        for names in (["plugin.yaml"], [".github/workflows/ci.yml", "AGENTS.md"], ["tools/ci/changes.py"]):
            with self.subTest(names=names):
                self.names = names
                self.assertFalse(self.passed())

    def test_only_the_newest_green_run_of_this_repository_counts(self):
        for name, change in (
            ("run", dict(conclusion="failure")),
            ("run", dict(conclusion="cancelled")),
            ("run", dict(path=".github/workflows/other.yml")),
            ("run", dict(event="push")),
            ("run", dict(head_repository=dict(full_name="fork/hermretro"))),
            ("pull", dict(merge_commit_sha="e" * 40)),
            ("pull", dict(head=dict(sha="d" * 40, repo=dict(full_name="fork/hermretro")))),
            ("job", dict(conclusion="skipped")),
            ("job", dict(run_id=8)),
            ("step", dict(name=f"Passed {'e' * 40} on {self.base}")),
            ("step", dict(name=f"Passed {self.tree} on {'e' * 40}")),
            ("step", dict(conclusion="skipped")),
        ):
            with self.subTest(name=name, change=change):
                kept = getattr(self, name)
                setattr(self, name, {**kept, **change})
                self.assertFalse(self.passed())
                setattr(self, name, kept)

    def test_unavailable_evidence_runs_in_full(self):
        for error in (TimeoutError(), IncompleteRead(b"partial"), KeyError("steps")):
            with self.subTest(error=error):
                self.assertFalse(selection.passed_on_pull_request(self.base, self.env, Mock(side_effect=error)))

    def test_it_keeps_the_repository_tests_and_asks_a_release_for_full_checks(self):
        spec = selection.schedule(selection.proven_plan(), self.base, self.env)
        jobs = verify.expected("ci", spec, self.env)
        self.assertEqual({name for name, needed in jobs.items() if needed}, {"gate", "unit"})
        self.assertEqual(verify.matrix_jobs(spec, False, "f" * 40), {selection.release_gate.LINUX_PARTIAL})
        with patch("check.cli.main", return_value=0) as run:
            selection.execute("unit", {**self.env, "TEST_PLAN": json.dumps(spec)})
        self.assertEqual(run.call_args.args[0], ["unit", "--strict"])
        self.assertTrue(run.call_args.kwargs["selection"].modules)
        self.assertTrue(all(name.startswith("tests.repo.") for name in run.call_args.kwargs["selection"].modules))

    def test_only_ci_takes_the_skip_and_the_mac_run_keeps_its_plan(self):
        usual = selection.impact.full("usual")
        for workflow, proven in (("ci", True), ("macos", False)):
            with (
                self.subTest(workflow=workflow),
                tempfile.TemporaryDirectory() as folder,
                patch.object(selection, "comparison_base", return_value=self.base),
                patch.object(selection, "passed_on_pull_request", return_value=True),
                patch.object(selection, "choose", return_value=usual),
                redirect_stdout(StringIO()),
            ):
                files = {name: f"{folder}/{name}" for name in ("GITHUB_OUTPUT", "GITHUB_STEP_SUMMARY")}
                selection.main(workflow, {**self.env, **files})
                spec = json.loads(Path(files["GITHUB_OUTPUT"]).read_text().removeprefix("plan="))
                self.assertEqual((spec["proven"], spec["apple"]), (proven, not proven))
                said = Path(files["GITHUB_STEP_SUMMARY"]).read_text()
                self.assertEqual("Hermes coverage: covered by the pull request" in said, proven)

    def test_a_worker_refuses_the_skip_anywhere_but_on_a_merge(self):
        spec = selection.schedule(selection.proven_plan(), self.base, self.env)
        pull_request = {**self.env, "GITHUB_EVENT_NAME": "pull_request", "HEAD_REPO": selection.REPO}
        with self.assertRaisesRegex(ValueError, "only a merge"):
            selection.bound(pull_request, spec)
        with self.assertRaisesRegex(ValueError, "only a merge"):
            selection.bound(self.env, {**spec, "base": self.older})

    def test_the_pull_request_records_what_it_tested(self):
        workflow = (ROOT / ".github/workflows/ci.yml").read_text()
        summary = workflow.split("  all-checks-pass:", 1)[1]
        verified, record = summary.index("verify_selection.py ci"), summary.index("- name: Passed ")
        self.assertLess(verified, record)
        plan = "fromJSON(needs.gate.outputs.plan || '{}')"
        self.assertIn(f"Passed ${{{{ {plan}.tree }}}} on ${{{{ {plan}.base }}}}", summary)
        self.assertIn("head.repo.full_name == github.repository", summary[record:])
        scan = workflow.split("  scan:", 1)[1].split("runs-on:", 1)[0]
        self.assertIn(f"!{plan}.proven", scan)


class Scheduling(unittest.TestCase):
    env = dict(
        GITHUB_EVENT_NAME="pull_request",
        GITHUB_REPOSITORY=selection.REPO,
        HEAD_REPO=selection.REPO,
        GITHUB_SHA="a" * 40,
        BASE_SHA="b" * 40,
    )

    def setUp(self):
        directory = tempfile.TemporaryDirectory()
        self.addCleanup(directory.cleanup)
        self.root = Path(directory.name)
        self.files = {
            "tests/__init__.py",
            "tests/repo/__init__.py",
            "tests/repo/test_layout.py",
            *impact.CAPTURE_TESTS,
            "page/app/test-plan-view.jsx",
        }
        for name in self.files:
            path = self.root / name
            path.parent.mkdir(parents=True, exist_ok=True)
            path.touch()

    def schedule(self, name, *, hermes="full"):
        with (
            patch.object(selection.changes, "changed", return_value=[name]),
            patch.object(selection.changes, "hermes_checks", return_value=hermes),
        ):
            plan = impact.select(self.root, {name}, self.files | {name})
            return selection.schedule(plan, self.env["BASE_SHA"], self.env)

    def test_integration_and_acceptance_tests_run_every_linux_group_without_a_rehearsal(self):
        for name, hermes, partial in (
            ("tests/integration/hermes/discovery_check.py", "full", False),
            ("tests/acceptance/broker_acceptance.py", "scan", True),
            ("tools/ci/acceptance_ids.json", "full", False),
        ):
            with self.subTest(name=name):
                path = self.root / name
                path.parent.mkdir(parents=True, exist_ok=True)
                path.touch()
                spec = self.schedule(name, hermes=selection.hermes_for({name}))
                self.assertFalse(spec["rehearsal"])
                self.assertEqual(spec["hermes"], hermes)
                self.assertEqual(spec["partial"], partial)
                self.assertEqual(spec["parts"], list(impact.PARTS))

    def test_docs_do_not_start_the_page_node_or_mac_jobs(self):
        spec = self.schedule("AGENTS.md", hermes="scan")
        jobs = verify.expected("ci", spec, self.env)
        self.assertEqual({n for n, run in jobs.items() if run}, {"unit", "scan", "gate"})
        self.assertEqual(spec["python"], ["3.14"])
        self.assertFalse(spec["apple"])
        self.assertEqual(verify.matrix_jobs(spec, True, None), {selection.release_gate.LINUX_PARTIAL})

    def test_changed_tests_run_under_load_on_pull_requests_alone(self):
        def flake(event, names):
            env = {**self.env, "GITHUB_EVENT_NAME": event}
            with (
                patch.object(selection.changes, "changed", return_value=names),
                patch.object(selection.changes, "hermes_checks", return_value="scan"),
            ):
                spec = selection.schedule(impact.full("usual"), env["BASE_SHA"], env)
            self.assertEqual(verify.expected("ci", spec, env)["flake"], spec["flake"])
            return spec["flake"]

        self.assertTrue(flake("pull_request", ["backend/library/read.py", "tests/backend/library/test_read.py"]))
        self.assertFalse(flake("pull_request", ["backend/library/read.py"]))
        self.assertFalse(flake("push", ["tests/backend/library/test_read.py"]))
        fork = {**self.env, "HEAD_REPO": "fork"}
        self.assertTrue(selection.schedule(impact.full("fallback"), "", fork, fork_fallback=True)["flake"])

    def test_apple_silicon_waits_for_the_merge_unless_the_change_rehearses(self):
        for name in ("engine/native/capture/macos/recorder.json", "unknown"):
            spec = self.schedule(name)
            self.assertFalse(spec["rehearsal"])
            self.assertTrue(spec["apple"])
            self.assertFalse([job for job in verify.matrix_jobs(spec, True, None) if "mac" in job.lower()])
            self.assertTrue(verify.expected("macos", spec, self.env)["unit"])
        spec = self.schedule("tools/check/impact/features.py")
        self.assertTrue(spec["rehearsal"])
        self.assertTrue(spec["compare"])
        self.assertEqual(spec["parts"], list(impact.PARTS))
        self.assertIn("Rehearsal / Release ready", verify.matrix_jobs(spec, True, None))

    def test_the_summary_names_a_mac_job_only_where_one_runs(self):
        for event, named in (("pull_request", False), ("push", True)):
            with self.subTest(event=event), tempfile.TemporaryDirectory() as folder:
                files = {name: f"{folder}/{name}" for name in ("GITHUB_OUTPUT", "GITHUB_STEP_SUMMARY")}
                with (
                    patch.object(selection, "comparison_base", return_value=""),
                    patch.object(selection, "choose", return_value=impact.full("usual")),
                    patch.object(impact, "git", return_value=self.env["GITHUB_SHA"]),
                    redirect_stdout(StringIO()),
                ):
                    selection.main("ci", {**self.env, "GITHUB_EVENT_NAME": event, **files})
                [jobs] = re.findall("Jobs: (.*)", Path(files["GITHUB_STEP_SUMMARY"]).read_text())
                self.assertEqual("macos" in jobs, named)
                self.assertTrue(json.loads(Path(files["GITHUB_OUTPUT"]).read_text().removeprefix("plan="))["apple"])

    def test_no_extra_hermes_or_acceptance_jobs_for_page_changes(self):
        spec = self.schedule("page/app/test-plan-view.jsx", hermes="install")
        self.assertTrue(spec["page"])
        self.assertEqual(spec["hermes"], "install")
        self.assertFalse(spec["parts"])
        self.assertFalse(spec["compare"])

    def test_selected_acceptance_part_requires_its_matrix_member(self):
        spec = self.schedule("skills/rom-debugging/references/plan-replay.md")
        self.assertEqual(spec["parts"], ["play"])
        names = verify.matrix_jobs(spec, True, None)
        self.assertIn("Integration / Broker acceptance (ubuntu-latest, play)", names)
        self.assertNotIn("Integration / Broker acceptance (ubuntu-latest, compiler)", names)
        with (
            patch.object(selection.changes, "changed", return_value=["tools/check/impact/features.py"]),
            self.assertRaises(ValueError),
        ):
            selection.schedule(impact.select(self.root, {"AGENTS.md"}, {"AGENTS.md"}), "old", self.env)

    def test_fork_rehearsal_uses_the_original_merge_paths_and_keeps_full_coverage(self):
        env = {**self.env, "HEAD_REPO": "fork"}
        for names, rehearse in (
            (["tools/ci/selection.py"], True),
            (["tests/acceptance/fixture.py"], False),
            (["backend/player/server.py"], False),
            (None, True),
        ):
            with (
                self.subTest(names=names),
                patch.object(selection, "fork_paths", return_value=names),
                patch.object(impact, "plan", side_effect=AssertionError("contributor plan")),
            ):
                spec = selection.schedule(selection.choose("", env), "", env)
                self.assertEqual(spec["rehearsal"], rehearse)
                self.assertEqual(spec["parts"], list(impact.PARTS))
                self.assertTrue(verify.expected("ci", spec, env)["finish"])
                self.assertFalse(spec["partial"])

    def test_full_fork_fallback_survives_recovery_but_narrower_plan_requires_paths(self):
        env = {**self.env, "HEAD_REPO": "fork"}
        plan = selection.choose("", env)
        with patch.object(impact, "git", return_value=env["BASE_SHA"]):
            with patch.object(selection, "fork_paths", return_value=None):
                fallback = selection.schedule(plan, "", env)
            with patch.object(selection, "fork_paths", return_value=["README.md"]):
                selection.bound(env, fallback)
                narrow = selection.schedule(plan, "", env)
                for field in ("rehearsal", "compare"):
                    with self.assertRaises(ValueError):
                        selection.bound(env, {**fallback, field: False})
            with patch.object(selection, "fork_paths", return_value=None), self.assertRaises(ValueError):
                selection.bound(env, narrow)

    def test_only_verified_documentation_and_ui_sources_can_reduce_a_fork(self):
        env = {**self.env, "HEAD_REPO": "fork"}
        for names, expected in [
            (["README.md"], "scan"),
            (["page/pages/build/chat/history.js", "art/page.css"], "install"),
            (["page/core/tool-words.js"], "full"),
            (["desktop/plugin.js"], "full"),
            (["page/pages/build/chat/history.js", "tools/check/impact/planner.py"], "full"),
            (["tests/page/harness.mjs"], "full"),
            (["page/pages/build/secret.js", "tests/page/x.test.mjs"], "full"),
        ]:
            with (
                self.subTest(names=names),
                patch.object(selection, "fork_paths", return_value=names),
                patch.object(selection.changes, "hermes_checks", return_value=expected),
                patch.object(impact, "plan", side_effect=AssertionError("untrusted code")),
                patch.object(impact, "git", return_value=env["BASE_SHA"]),
            ):
                spec = selection.schedule(selection.choose("", env), "", env)
                selection.bound(env, spec)
                self.assertEqual(spec["hermes"], expected)
                self.assertTrue(verify.expected("ci", spec, env)["finish"])
                self.assertEqual(bool(spec["parts"]), expected == "full")
                self.assertEqual(spec["page"], expected != "scan")
                if expected != "full":
                    with (
                        patch.object(selection.changes, "changed", return_value=["engine/dist/server.js"]),
                        self.assertRaises(ValueError),
                    ):
                        selection.execute("unit", {**env, "TEST_PLAN": json.dumps(spec)})
        with (
            patch.object(selection, "fork_paths", return_value=["README.md"]),
            patch.object(selection.changes, "hermes_checks", return_value="full"),
        ):
            self.assertEqual(selection.choose("", env).areas, ["full"])

    def test_finished_fork_rechecks_original_and_amended_commits(self):
        from tests.support import git, commit_all

        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            git(root, "init")
            (root / "README.md").write_text("before")
            base = commit_all(root, "base")
            source = root / "page/pages/build/view.js"
            source.parent.mkdir(parents=True)
            source.write_text("export const name = 'test'")
            original = commit_all(root, "change")
            env = {**self.env, "HEAD_REPO": "fork", "BASE_SHA": base, "GITHUB_SHA": original}
            with (
                patch.object(impact, "ROOT", root),
                patch.object(selection.changes, "git", side_effect=lambda *args: git(root, *args, strip=False)),
                patch("check.cli.main", return_value=0) as run,
            ):
                spec = selection.schedule(selection.choose("", env), "", env)
                self.assertEqual(spec["hermes"], "install")
                env["TEST_PLAN"] = json.dumps(spec)
                output = root / "art/page.css"
                output.parent.mkdir()
                output.write_text("/* regenerated */")
                git(root, "add", "-A")
                git(root, "commit", "--amend", "--no-edit")
                self.assertEqual(selection.execute("page", env), 0)
                self.assertEqual(run.call_args.args[0], ["bundle", "lint", "page", "--strict"])
                self.assertIsNone(run.call_args.kwargs["selection"].page)
                (root / "plugin.yaml").write_text("unexpected")
                git(root, "add", "-A")
                git(root, "commit", "--amend", "--no-edit")
                with self.assertRaises(ValueError):
                    selection.execute("unit", env)
                run.assert_called_once()

    def test_fork_paths_are_bound_to_the_event_base(self):
        with patch.object(impact, "git", return_value="wrong"), patch.object(impact, "paths") as changed:
            self.assertIsNone(selection.fork_paths(self.env))
            changed.assert_not_called()
        with (
            patch.object(impact, "git", return_value=self.env["BASE_SHA"]),
            patch.object(impact, "paths", return_value=["README.md"]) as changed,
        ):
            self.assertEqual(selection.fork_paths(self.env), ["README.md"])
            self.assertEqual(changed.call_args.args[-3:], (self.env["BASE_SHA"], self.env["GITHUB_SHA"], "--"))

    def test_retries_and_finished_rehearsals_have_independent_inputs(self):
        ci = (ROOT / ".github/workflows/ci.yml").read_text()
        self.assertIn("github.run_attempt == 1 && (github.event.pull_request.number", ci)
        rehearsal = ci.split("  rehearsal:", 1)[1].split("  all-checks-pass:", 1)[0]
        self.assertIn("needs: [gate, finish]", rehearsal)
        self.assertIn("finished: ${{ needs.finish.result == 'success' }}", rehearsal)
        release = (ROOT / ".github/workflows/release.yml").read_text()
        for job in ("apple", "compatibility", "audit", "apple-unit", "studio"):
            with self.subTest(job=job):
                block = release.split(f"\n  {job}:\n", 1)[1].split("\n\n", 1)[0]
                self.assertIn("inputs.finished", block)
                self.assertTrue("finished: " in block or "uses: ./.github/actions/finished" in block)

    def test_fork_requires_the_patch_full_coverage_and_no_contributor_planner(self):
        paths = patch.object(selection, "fork_paths", return_value=["backend/library/unknown.py"])
        paths.start()
        self.addCleanup(paths.stop)
        env = {**self.env, "HEAD_REPO": "fork"}
        spec = selection.schedule(selection.choose("", env), "", env)
        self.assertEqual(spec["hermes"], "full")
        self.assertFalse(spec["partial"])
        self.assertEqual(spec["parts"], list(impact.PARTS))
        with patch.object(impact, "git", return_value=env["BASE_SHA"]):
            selection.bound(env, spec)
        expected = verify.expected("ci", spec, env)
        self.assertTrue(expected["finish"])
        results = {name: {"result": "success" if enabled else "skipped"} for name, enabled in expected.items()}
        verify.verify_results(results, expected)
        for name in expected:
            for result in ("failure", "cancelled", "skipped" if expected[name] else "success"):
                with self.subTest(name=name, result=result), self.assertRaises(ValueError):
                    verify.verify_results({**results, name: {"result": result}}, expected)
            with self.assertRaises(ValueError):
                verify.verify_results({k: v for k, v in results.items() if k != name}, expected)

    def test_mismatched_plan_base_or_commit_never_runs_a_consumer(self):
        base = self.env["BASE_SHA"]
        plan = impact.select(self.root, {"AGENTS.md"}, {"AGENTS.md"})
        with (
            patch.object(selection.changes, "changed", return_value=["AGENTS.md"]),
            patch.object(selection.changes, "hermes_checks", return_value="scan"),
            patch.object(impact, "plan", return_value=plan),
            patch.object(
                impact, "git", side_effect=lambda *args: base if args[-1] == "HEAD^1" else self.env["GITHUB_SHA"]
            ),
            patch("check.cli.main", return_value=0) as run,
        ):
            spec = selection.schedule(plan, base, self.env)

            def execute(**overrides):
                return selection.execute("unit", {**self.env, "TEST_PLAN": json.dumps({**spec, **overrides})})

            for field in ("digest", "base", "head", "parts", "partial", "python"):
                with self.subTest(field=field), self.assertRaises(ValueError):
                    execute(**{field: "wrong"})
            run.assert_not_called()
            self.assertEqual(execute(), 0)
            run.assert_called_once_with(["unit", "--strict"], selection=plan)

    def test_mac_intentional_skip_and_failed_planner(self):
        spec = self.schedule("AGENTS.md", hermes="scan")
        expected = verify.expected("macos", spec, self.env)
        results = {"gate": {"result": "success"}, "unit": {"result": "skipped"}}
        verify.verify_results(results, expected)
        with self.assertRaises(ValueError):
            verify.verify_results({**results, "gate": {"result": "failure"}}, expected)
        with self.assertRaises(ValueError):
            verify.verify_results(results, {**expected, "unit": True})
