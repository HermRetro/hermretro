"""Offline rehearsal of slow runners, corrupt restores, retries and incomplete releases."""

import io
import json
import os
import subprocess
import sys
import unittest
from contextlib import redirect_stdout
from pathlib import Path
from unittest.mock import Mock, patch

from tests.acceptance import progress, repeatable, watches
from tests.acceptance.fixture import OWNER_B
from tests.support import isolated_home

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / "tools/ci"))
import coverage_ids
import performance
import toolchain_cache


def job(name="Apple unit and contract", status="success", start="00:01:00", end="00:02:00"):
    return dict(
        id=1,
        name=name,
        head_sha="abc",
        conclusion=status,
        steps=[],
        created_at="2026-01-01T00:00:00Z",
        started_at=f"2026-01-01T{start}Z",
        completed_at=f"2026-01-01T{end}Z",
    )


class Rehearsal(unittest.TestCase):
    def test_retry_copied_jobs_and_a_real_recovery(self):
        original = job()
        failure = job("Apple / acceptance", "failure")
        retry = job("Apple / acceptance", start="00:05:00", end="00:30:00")
        copied = dict(original, id=30, created_at="2026-01-01T00:03:00Z")
        rows = performance.executions({1: [original, failure], 2: [copied, retry]})
        self.assertEqual([r["status"] for r in rows], ["success", "failure", "recovered"])
        self.assertEqual(rows[0]["queue"], 60)
        self.assertIsNone(performance.executions({2: [copied]})[0]["queue"])
        performance.assess(rows, {retry["name"]: [200, 201, 900]}, {})
        self.assertEqual(rows[-1]["median"], 201)
        self.assertEqual(rows[-1]["flags"], ["over budget", "regression", "passed on retry"])
        self.assertEqual(performance.timeline(rows, original["created_at"])[-1]["attempt"], 2)

    def test_history_excludes_retries_failures_and_other_repositories(self):
        repo = "owner/repo"
        runs = [
            dict(
                id=i,
                head_repository={"full_name": repo},
                run_attempt=1,
                conclusion="success",
            )
            for i in range(1, 6)
        ]
        runs[0]["run_attempt"] = 2
        runs[1]["conclusion"] = "failure"
        runs[2]["head_repository"] = None
        failed = dict(job(status="failure"), steps=[dict(name="Set up job", conclusion="failure")])
        with (
            patch.dict(os.environ, GITHUB_EVENT_NAME="push", GITHUB_REPOSITORY=repo),
            patch.object(performance, "api", return_value={"workflow_runs": runs}),
            patch.object(
                performance,
                "attempt_jobs",
                side_effect=lambda n, _: [failed if n == 2 else job()],
            ),
        ):
            samples, incidents = performance.baseline("ci", 5)
        self.assertEqual(samples, {job()["name"]: [60]})
        rows = performance.executions({1: [failed]})
        performance.assess(rows, samples, incidents)
        self.assertIsNone(rows[0]["median"])
        self.assertIn("repeated infrastructure failure", rows[0]["flags"])

    def test_history_leaves_out_merges_that_repeat_their_pull_request(self):
        repo = "owner/repo"
        runs = [
            dict(id=i, head_repository={"full_name": repo}, run_attempt=1, conclusion="success")
            for i in range(20, 0, -1)
        ]
        broken = {**job("Gate", "failure"), "steps": [dict(name="Set up job", conclusion="failure")]}
        short = [job(), job("Install scan", "skipped"), broken]
        with (
            patch.dict(os.environ, GITHUB_EVENT_NAME="push", GITHUB_REPOSITORY=repo),
            patch.object(performance, "api", return_value={"workflow_runs": runs}),
            patch.object(performance, "attempt_jobs", side_effect=lambda n, _: short if n > 7 else [job()]) as read,
        ):
            samples, incidents = performance.baseline("ci", 21)
        self.assertEqual(samples, {job()["name"]: [60] * 6})
        self.assertEqual(incidents, {"Gate": 13})
        self.assertEqual(read.call_count, 19)

    def test_attempt_pages_and_escaped_report(self):
        with patch.object(
            performance,
            "api",
            side_effect=[
                {"total_count": 2, "jobs": [job("<script>")]},
                {"total_count": 2, "jobs": [job()]},
            ],
        ):
            rows = performance.executions({1: performance.attempt_jobs(1, 1)})
        self.assertEqual(len(rows), 2)
        performance.assess(rows, {}, {})
        with redirect_stdout(io.StringIO()):
            report = performance.render(rows, job()["created_at"])
        self.assertNotIn("<script>", report)
        self.assertIn("&lt;script&gt;", report)

    def test_earlier_coverage_requires_the_original_success_on_the_same_sha(self):
        name = "Integration / Broker acceptance (ubuntu-latest, repeat)"
        original = job(name)
        copied = dict(original, id=99)

        def producer(history):
            return coverage_ids.producers(history, "ubuntu-latest", ["repeat"], "abc")

        self.assertEqual(producer({1: [original], 2: [copied]}), {"repeat": 1})
        self.assertEqual(producer({1: [original], 2: [job(name, start="00:01:10")]}), {"repeat": 2})
        for broken in (
            [],
            [original, original],
            [dict(original, head_sha="def")],
            [dict(original, conclusion="failure")],
        ):
            with self.assertRaises(ValueError):
                producer({1: broken})

    def test_only_the_compiler_shard_can_start_without_a_pair_of_roms(self):
        from tests.acceptance import broker_acceptance as suite

        with (
            patch.object(suite, "check_election", return_value=("a", "b", "control")),
            patch.object(suite, "check_missing_identity"),
            patch.object(suite.projects, "create_and_edit", return_value=("status", None)),
            patch.object(suite.projects, "build_roms", return_value=("a.gb", "b.gb", "ha", "hb", {})) as build,
        ):
            run = suite.start(None, None, ("compiler",))
            build.assert_not_called()
            self.assertEqual(run.client_b, "b")
            for parts in (("author",), ("repeat",), ("play",), ("compiler", "play"), tuple(suite.PARTS)):
                with self.subTest(parts=parts):
                    build.reset_mock()
                    self.assertEqual(suite.start(None, None, parts).rom_b, "b.gb")
                    build.assert_called_once_with(None, "a", "b")

    @patch.dict(os.environ, GITHUB_RUN_ID="42", GITHUB_SHA="abc")
    def test_coverage_requires_the_exact_startup_checks_for_each_job(self):
        manifest = json.loads((ROOT / "tools/ci/acceptance_ids.json").read_text())
        for part in (*coverage_ids.GROUPS, "whole"):
            groups = list(coverage_ids.GROUPS) if part == "whole" else [part]
            ids = [name for group in ["startup", *groups] for name in manifest[group].split()]
            if part == "compiler":
                ids.remove("O3")
            report = dict(run="42", sha="abc", platform=["linux", "x86_64"], part=part, attempt=1, groups=groups)
            with self.subTest(part=part):
                checks = [{"id": name} for name in ids]
                coverage_ids.validate(dict(report, checks=checks), "ubuntu-latest", part, 1)
                for bad in (checks[1:], checks + [{"id": "O3"}], checks + [checks[0]]):
                    with self.assertRaises(ValueError):
                        coverage_ids.validate(dict(report, checks=bad), "ubuntu-latest", part, 1)
                if part == "compiler":
                    for startup in (manifest["startup"].replace("O3", ""), manifest["startup"] + " O3"):
                        with self.assertRaises(ValueError):
                            coverage_ids.validate(
                                dict(report, checks=checks),
                                "ubuntu-latest",
                                part,
                                1,
                                manifest=dict(manifest, startup=startup),
                            )
                else:
                    with self.assertRaises(ValueError):
                        without_pair = [item for item in checks if item["id"] != "O3"]
                        coverage_ids.validate(dict(report, checks=without_pair), "ubuntu-latest", part, 1)

    @patch.dict(os.environ, GITHUB_RUN_ID="42", GITHUB_SHA="abc")
    def test_equal_incomplete_suites_and_wrong_attempts_cannot_pass(self):
        manifest = json.loads((ROOT / "tools/ci/acceptance_ids.json").read_text())
        ids = manifest["startup"].split() + manifest["repeat"].split()
        report = dict(
            run="42",
            sha="abc",
            platform=["linux", "x86_64"],
            part="repeat",
            attempt=1,
            groups=["repeat"],
            checks=[{"id": i} for i in ids],
        )

        def verify(data):
            coverage_ids.validate(data, "ubuntu-latest", "repeat", 1)

        verify(report)
        for changes in (
            dict(run="43"),
            dict(attempt=2),
            dict(part="author"),
            dict(groups=["author"]),
            dict(sha="def"),
            dict(checks=report["checks"][:-1]),
            dict(checks=report["checks"] * 2),
        ):
            with self.assertRaises(ValueError):
                verify({**report, **changes})


class Compile(unittest.TestCase):
    def setUp(self):
        self.root = isolated_home(self).base
        self.log = progress.Progress(self.root)
        self.enterContext(patch.dict(os.environ, GITHUB_RUN_ATTEMPT="1"))

    def test_prior_output_never_authorizes_a_failed_build(self):
        path = self.root / "old.gb"
        path.write_bytes(b"previous")
        result = {
            "outputPath": str(path),
            "rom": {"sha256": repeatable.sha256(path)},
            "success": False,
        }
        with (
            patch.dict(os.environ, HERMRETRO_STOP_DEPENDENTS="false"),
            patch.object(repeatable, "sha256") as digest,
        ):
            self.assertEqual(repeatable.current_rom(result, self.root, "outputPath"), (None, None))
            digest.assert_not_called()
        with patch.dict(os.environ, HERMRETRO_STOP_DEPENDENTS="true"):
            with self.assertRaisesRegex(AssertionError, "incomplete"):
                repeatable.current_rom(result, self.root, "outputPath")
            result["success"] = True
            self.assertEqual(repeatable.current_rom(result, self.root, "outputPath")[0], str(path))
            path.write_bytes(b"different")
            with self.assertRaisesRegex(AssertionError, "identity"):
                repeatable.current_rom(result, self.root, "outputPath")

    def test_watch_checks_stop_before_emulation_on_stale_roms(self):
        project = self.root / "project"
        project.mkdir()
        path = project / "previous.gb"
        path.write_bytes(b"previous")
        other = self.root / "other.gb"
        other.write_bytes(path.read_bytes())
        built = {"success": True, "outputPath": str(path), "rom": {"sha256": repeatable.sha256(path)}}
        suite = Mock(project_b=project)
        for name, check in (("M25", watches.check_step_watch), ("M26", watches.check_step_watch_position)):
            for change in ({"success": False}, {"rom": {"sha256": "0" * 64}}, {"outputPath": str(other)}):
                with self.subTest(check=name, change=change):
                    client = Mock()
                    client.call.side_effect = [{"result": {"structuredContent": {**built, **change}}}]
                    with self.assertRaisesRegex(AssertionError, name):
                        check(suite, client)
                    client.call.assert_called_once_with(OWNER_B, "rom_build", {})

    def test_progress_preserves_explicit_and_default_timeouts(self):
        reply = {"success": True, "cached": False, "stderr": "private details", "execution": {"status": "started"}}
        call = Mock(return_value={"result": {"structuredContent": reply}})
        measure = self.log.observe(call)

        def invoke(**extra):
            measure(None, None, "web_build", dict(force=True, **extra))
            return call.call_args.args[3].get("timeoutMs")

        self.assertEqual(invoke(timeoutMs=600000), 600000)
        self.assertEqual(invoke(timeoutMs=1000), 1000)
        with patch.dict(reply, success=False, diagnostics=[{"code": "BUILD_TIMEOUT"}]):
            self.assertIsNone(invoke())
        self.assertIsNone(invoke())
        self.assertIn("timeout", self.log.path.read_text())
        self.assertNotIn("private details", self.log.path.read_text())
        self.assertEqual(
            progress.outcome({"execution": {"child": {"stopReason": "timeout"}}}),
            "timeout",
        )

    def test_preview_and_c_deadlines_stay_fixed(self):
        call = Mock(return_value={"result": {"structuredContent": {"success": True, "cached": True}}})
        measured = self.log.observe(call)
        for options in ({}, {"action": "open"}, {"action": "open", "timeoutMs": 1000}):
            measured(None, None, "web_preview", options)
            self.assertEqual(call.call_args.args[3], options)
        for action in ("status", "recover", "capture_state"):
            measured(None, None, "web_preview", {"action": action})
            self.assertEqual(call.call_args.args[3], {"action": action})
        measured(None, None, "rom_build", {"sourcePath": "main.c"})
        self.assertNotIn("timeoutMs", call.call_args.args[3])
        self.log.part = "compiler"
        measured(None, None, "rom_build")
        self.assertNotIn("timeoutMs", call.call_args.args[3])
        self.assertEqual(progress.outcome({"exitCode": 2}), "compiler error")
        self.assertEqual(
            progress.outcome({"execution": {"child": {"stopReason": "output-limit"}}, "exitCode": 2}), "output limit"
        )

    def test_player_failure_is_separate_from_native_build(self):
        native = {"success": True, "builder": "gb-studio-cli"}
        player = {"ready": False, "error": "private details", "url": "private URL"}
        call = Mock(return_value={"result": {"structuredContent": native}, "player": player})
        with patch.object(progress, "compiled", return_value={"engine": 57, "game": 20}):
            self.log.observe(call)(None, None, "rom_build", policy={"live_player": True})
        records = [json.loads(line) for line in self.log.path.read_text().splitlines()]
        self.assertEqual(records[-1]["status"], "success")
        self.assertEqual(records[-2]["event"], "player")
        self.assertFalse(records[-2]["ready"])
        self.assertNotIn("private", self.log.path.read_text())

    def test_an_install_a_cache_unpacked_is_the_one_it_packed(self):
        folder = self.root / "hermretro-deps"
        lock = folder / "toolchain" / ".lock"
        lock.parent.mkdir(parents=True)
        lock.touch()
        lock.chmod(0o666)
        env = dict(HERMRETRO_DEPS_ROOT=str(folder), RUNNER_TEMP=str(self.root), TOOLCHAIN_CACHE_ID="v2")
        with patch.dict(os.environ, env):
            toolchain_cache.main("seal")
        archive, restored = self.root / "cache.tar", self.root / "restored"
        restored.mkdir()
        subprocess.run(["tar", "-cf", archive, "-C", self.root, folder.name], check=True)
        subprocess.run(["tar", "-xf", archive, "--no-same-permissions", "-C", restored], check=True, umask=0o022)
        self.assertEqual((restored / folder.name / "toolchain/.lock").stat().st_mode & 0o777, 0o644)
        self.assertTrue(toolchain_cache.check(restored / folder.name, "v2"))

    def test_corrupt_install_is_never_prepared(self):
        folder = self.root / "hermretro-deps"
        tool = folder / "toolchain" / "compiler"
        tool.parent.mkdir(parents=True)
        tool.write_bytes(b"first")
        link = tool.with_name("link")
        link.symlink_to("compiler")
        env = dict(
            HERMRETRO_DEPS_ROOT=str(folder),
            RUNNER_TEMP=str(self.root),
            TOOLCHAIN_CACHE_ID="v2",
            CACHE_HIT="true",
            GITHUB_STEP_SUMMARY=str(self.root / "summary"),
            GITHUB_ENV=str(self.root / "env"),
            GITHUB_OUTPUT=str(self.root / "out"),
        )
        with patch.dict(os.environ, env):
            toolchain_cache.main("seal")
            self.assertTrue(toolchain_cache.check(folder, "v2"))
            self.assertFalse(toolchain_cache.check(folder, "old"))
            tool.write_bytes(b"other")
            self.assertFalse(toolchain_cache.check(folder, "v2"))
            tool.write_bytes(b"first")
            for mode in (0o755, 0o666):
                tool.chmod(mode)
                self.assertFalse(toolchain_cache.check(folder, "v2"))
            with redirect_stdout(io.StringIO()):
                toolchain_cache.main("verify")
            self.assertIn("hermretro-cold", Path(env["GITHUB_ENV"]).read_text())
            self.assertIn("rejected", Path(env["GITHUB_OUTPUT"]).read_text())
