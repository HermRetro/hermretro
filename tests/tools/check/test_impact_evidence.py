"""Small fixtures for selection boundaries plus real repository cross-feature contracts."""

import json
import os
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from tests.support import commit_all, git

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "tools"))

from check import impact
from check.impact import ownership, partition, replay, evidence
from ci import capacity, selection, verify_selection


class ImpactEvidence(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.files = {
            p.relative_to(ROOT).as_posix()
            for folder in ("backend", "tests", "page", "art", "desktop", "tools/dev", "tools/ci", "engine/src")
            for p in (ROOT / folder).rglob("*")
            if p.is_file() and "__pycache__" not in p.parts
        }

    def select(self, *names):
        return impact.select(ROOT, set(names), self.files)

    def test_known_development_inputs_keep_their_consumers(self):
        state = self.select("tools/dev/studio/states/builds.json")
        self.assertIn("tests.tools.dev.studio.test_state_files", state.modules)
        self.assertEqual(state.parts, [])
        self.assertNotIn("validate", state.jobs)
        self.assertEqual(self.select("page/pages/build/README.md").jobs, ["unit", "scan"])
        self.assertEqual(self.select("tools/unknown.py").areas, ["full"])
        for tool in ("studio", "bench", "mockup"):
            choice = self.select(f"tools/dev/{tool}/__init__.py")
            self.assertTrue(any(name.startswith("tests.tools.dev." + tool + ".") for name in choice.modules))
        page = self.select("tests/page/harness.mjs")
        self.assertIsNone(page.page)
        self.assertEqual(page.engine, [])
        self.assertEqual(page.parts, [])

    def test_desktop_install_follows_harness_inputs(self):
        for name in ("harness", "art-fixture", "sdk-stub"):
            source = f"tests/page/{name}.mjs"
            self.assertIn("install", self.select(source).jobs)
            self.assertIn("tools/ci/desktop-install.mjs", ownership.observe(ROOT, {source}, self.files)["consumers"])

    def test_dev_imports_reach_mockup(self):
        report = ownership.observe(ROOT, {"tools/dev/studio/snapshots.py"}, self.files)
        self.assertIn("tools/dev/mockup/__init__.py", report["consumers"])

    def test_dynamic_fallback_reason_is_independent_of_file_order(self):
        names = {"tests/backend/benchmark/test_driver.py", "tests/backend/benchmark/test_driver_recovery.py"}
        plans = []
        for order in (sorted(names), sorted(names, reverse=True)):
            files = dict.fromkeys(order).keys()
            plans.append(impact.select(ROOT, names, files, read=lambda path: '__import__("os")'))
        self.assertIn("dynamic Python import", plans[0].reason)
        self.assertEqual(plans[0], plans[1])

    def run_observer(self, root, *names):
        script = Path("tools/check/impact/observe_unit.py")
        (root / script).parent.mkdir(parents=True)
        (root / script).write_bytes((ROOT / script).read_bytes())
        return subprocess.run(
            [sys.executable, "-I", "-B", str(script), *names],
            cwd=root,
            env={**os.environ, "CI_IMPACT_DIR": str(root), "NO_COLOR": "1"},
            text=True,
            capture_output=True,
            timeout=30,
        )

    @unittest.skipUnless(hasattr(sys, "monitoring"), "observer needs Python 3.12+")
    def test_observer_attributes_class_and_module_fixtures_to_their_suite(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "backend").mkdir()
            (root / "backend/__init__.py").write_text("")
            for name in ("setup", "teardown"):
                (root / f"backend/{name}.py").write_text("def helper(): pass\n")
            test = "import unittest\nclass Example(unittest.TestCase):\n    def test_ok(self): pass\n"
            (root / "first.py").write_text(test)
            (root / "third.py").write_text(test)
            (root / "second.py").write_text(
                test
                + "    @classmethod\n    def setUpClass(cls):\n        from backend.setup import helper\n        helper()\n"
                "    @classmethod\n    def tearDownClass(cls):\n        print('class teardown')\n"
                "def tearDownModule():\n    from backend.teardown import helper\n    helper()\n    print('module teardown')\n"
            )
            done = self.run_observer(root, "first", "second", "third")
            self.assertEqual(done.returncode, 0, done.stderr)
            self.assertIn("Ran 3 tests", done.stderr)
            self.assertEqual(done.stdout.splitlines(), ["class teardown", "module teardown"])
            rows = json.loads(next(root.glob("unit-*.json")).read_text())
            for helper in ("backend/setup.py", "backend/teardown.py"):
                self.assertNotIn(helper, rows["first.py"])
                self.assertIn(helper, rows["second.py"])
                self.assertNotIn(helper, rows["third.py"])

    @unittest.skipUnless(hasattr(sys, "monitoring"), "observer needs Python 3.12+")
    def test_observer_preserves_failures_and_skips_across_suites(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            for name, body in (("broken", "self.fail('first failed')"), ("later", "self.skipTest('later skipped')")):
                (root / f"{name}.py").write_text(
                    f"import unittest\nclass Example(unittest.TestCase):\n    def test_case(self): {body}\n"
                )
            done = self.run_observer(root, "broken", "later")
            self.assertEqual(done.returncode, 1, done.stderr)
            self.assertIn("Ran 2 tests", done.stderr)
            self.assertIn("first failed", done.stderr)
            self.assertIn("FAILED (failures=1, skipped=1)", done.stderr)

    def test_ui_css_does_not_request_upgrades(self):
        plan = self.select("page/pages/build/chat/history.js", "desktop/plugin.js", "art/page.css")
        self.assertIn("tests.backend.setup.test_page_art", plan.modules)
        self.assertIn("install", plan.jobs)
        self.assertNotIn("validate", plan.jobs)
        self.assertEqual(self.select("art/page.css").areas, ["full"])
        self.assertEqual(self.select("art/page.css", "page/pages/build/README.md").areas, ["full"])

    def test_imported_and_bundled_consumers_are_both_visible(self):
        report = ownership.observe(ROOT, {"page/pages/build/chat/history.js"}, self.files)
        self.assertIn("page/pages/benchmark", report["features"])
        self.assertIn("tests/page/pages/benchmark/page-benchmark-run.test.mjs", report["tests"])
        self.assertIn("tests/page/pages/build/transcript/build-transcript-unit.test.mjs", report["tests"])

    def test_only_isolated_tests_outside_the_feature_can_drop_out(self):
        selected = self.select("page/pages/discover/covers.js")
        self.assertIn("tests/page/pages/discover/page-discover.test.mjs", selected.page)
        self.assertIn("tests/page/pages/benchmark/page-benchmark-run.test.mjs", selected.page)
        self.assertNotIn("tests/page/pages/build/build-helpers-unit.test.mjs", selected.page)
        self.assertIsNone(self.select("page/core/background.js").page)
        source = "engine/src/web-annotations/input-owner.js"
        plan = self.select(source)
        self.assertLess(len(plan.engine), plan.coverage()["engine"]["total"])
        self.assertIn("tests/engine/entry.test.mjs", plan.engine)
        self.assertIn(
            "tests/page/frame/player-bootstrap.test.mjs", ownership.observe(ROOT, {source}, self.files)["tests"]
        )
        self.assertEqual(plan.parts, list(partition.PARTS))
        self.assertIsNone(plan.page)

    def test_runtime_edges_do_not_require_an_import(self):
        edges = ownership.runtime_edges(ROOT, self.files)
        self.assertTrue(
            any(
                {"backend/assets/listeners.py", "backend/history/listeners.py"} <= targets for targets in edges.values()
            )
        )
        self.assertTrue(any(t.startswith("page/") for ts in edges.values() for t in ts))
        self.assertEqual(
            list(ownership.declarations("example.py", "@rpc('ping')\ndef f():\n emit('games.saved')")),
            [("rpc", "ping"), ("emit", "games.saved")],
        )

    def test_replay_uses_old_tree_and_current_rules(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            git(root, "init")
            for name in ("tests/__init__.py", "tests/repo/__init__.py", "tests/repo/test_a.py", "README.md"):
                file = root / name
                file.parent.mkdir(parents=True, exist_ok=True)
                file.write_text("")
            commit_all(root, "base")
            (root / "README.md").write_text("updated")
            commit_all(root, "update")
            (root / "other").write_text("uncommitted")
            plan, names = replay.historical(root, "HEAD", lambda oid: self.fail("docs need no code"))
            self.assertEqual(names, {"README.md"})
            self.assertEqual(plan.modules, ["tests.repo.test_a"])
            self.assertEqual(plan.areas, ["docs"])

    def test_observations_report_unexpected_consumers(self):
        with tempfile.TemporaryDirectory() as tmp:
            path = Path(tmp)
            test = "tests/backend/library/test_read.py"
            source = "backend/other/util.py"
            (path / "unit-1.json").write_text(json.dumps({test: [source, source, "/untracked"], "unknown": [source]}))
            files = {test, source}
            for name in files:
                (path / name).parent.mkdir(parents=True)
                (path / name).write_text("")
            observed = evidence.aggregate(path, files)
            self.assertEqual(observed, {source: [test]})
            self.assertEqual(evidence.audit(path, files, observed), observed)
            (path / test).write_text("from backend.other import util")
            self.assertEqual(evidence.audit(path, files, observed), {})

    def test_active_audit_distinguishes_real_omissions_from_mirror_gaps(self):
        test = "tests/page/pages/build/build-helpers-unit.test.mjs"
        source = "page/pages/discover/covers.js"
        broad = "backend/player/__init__.py"
        observations = {source: [test], broad: [test]}
        self.assertEqual(evidence.selection_gaps(ROOT, self.files, observations), {source: [test]})

    def test_coverage_and_runner_layout_are_separate(self):
        groups = list(partition.PARTS)
        self.assertEqual(partition.batches(groups, pr=False), groups)
        self.assertEqual(partition.batches(["play"], pr=True), ["play"])
        with self.assertRaises(ValueError):
            partition.batches(["play", "play"], pr=True)
        pairs = partition.batches(groups, pr=True)
        self.assertEqual(len(pairs), 2)
        self.assertCountEqual(groups, [p for pair in pairs for p in pair.split("+")])
        env = dict(GITHUB_EVENT_NAME="pull_request", HEAD_REPO="fork", GITHUB_REPOSITORY="repo", GITHUB_SHA="a" * 40)
        spec = selection.schedule(impact.full("fallback"), "", env, fork_fallback=True)
        names = verify_selection.matrix_jobs(spec, True, None)
        for pair in pairs:
            self.assertIn(f"Integration / Broker acceptance (ubuntu-latest, {pair})", names)

    def test_demand_preserves_cancelled_work_and_excludes_retries(self):
        start = "2026-01-01T00:00:00Z"
        run = dict(id=1, run_attempt=1, event="pull_request", created_at=start, conclusion="cancelled")
        runs = [run, {**run, "id": 2, "run_attempt": 2}, {**run, "event": "workflow_dispatch"}]
        job = dict(
            id=7,
            head_sha="a" * 40,
            name="Mac tests (macos-latest)",
            conclusion="cancelled",
            created_at=start,
            started_at="2026-01-01T00:00:30Z",
            completed_at="2026-01-01T00:01:30Z",
        )
        with (
            patch.object(capacity, "api", return_value={"workflow_runs": runs}),
            patch.object(capacity, "attempt_jobs", return_value=[job]) as jobs,
        ):
            report = capacity.recent()
        jobs.assert_called_once_with(1, 1)
        self.assertEqual(report["groups"]["Cancelled runs"]["runner_minutes"], 1)
        self.assertEqual(report["groups"]["PR"]["apple_peak"], 1)
        self.assertEqual(report["runs"][0]["p95_queue"], 30)
        self.assertIsNone(report["runs"][0]["first_failure"])

    def test_capacity_counts_concurrent_intervals_once(self):
        rows = [
            dict(start=a, end=b, runtime=b - a, queue=a, system=system)
            for a, b, system in [(1, 61, "Linux"), (61, 121, "Apple"), (4, 64, "Apple")]
        ]
        self.assertEqual(
            capacity.summarize(rows), dict(runner_minutes=3, jobs=3, peak=2, apple_peak=2, median_queue=4, p95_queue=61)
        )
