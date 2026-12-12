import json
import importlib.util
import io
import os
import subprocess
import tempfile
import unittest
from contextlib import redirect_stdout, nullcontext
from pathlib import Path
from unittest import mock
from types import SimpleNamespace

ROOT = Path(__file__).resolve().parents[2]
_spec = importlib.util.spec_from_file_location("release", ROOT / "tools" / "release.py")
release = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(release)
from releasing import versions


class Versions(unittest.TestCase):
    def test_the_last_stable_release_ignores_candidates_and_other_tags(self):
        tags = ["v1.2.3", "v1.2.10", "v1.2.11-rc.1", "v1.3", "nightly", "v1.2.9"]
        self.assertEqual(release.last_stable(tags), "1.2.10", "compared as numbers, not text")
        self.assertIsNone(release.last_stable(["v1.2.11-rc.1"]))

    def test_the_next_version_is_a_patch(self):
        self.assertEqual(release.next_patch("1.2.9"), "1.2.10")
        with self.assertRaises(release.Stop):
            release.next_patch("1.2")

    def test_a_candidate_takes_the_next_number_for_its_version(self):
        tags = ["v1.2.4-rc.1", "v1.2.4-rc.2", "v1.2.5-rc.7", "v1.2.3"]
        self.assertEqual(release.next_rc(tags, "1.2.4"), "v1.2.4-rc.3")
        self.assertEqual(release.next_rc(tags, "1.2.6"), "v1.2.6-rc.1")
        self.assertEqual(versions.last_rc(tags, "1.2.4"), "v1.2.4-rc.2")
        self.assertIsNone(versions.last_rc(tags, "1.2.6"))

    def test_the_version_change_touches_only_the_version_line(self):
        manifest = "name: hermretro\nversion: 1.2.3  # the one version\ndescription: version: not this one\n"
        self.assertEqual(release.manifest_version(manifest), "1.2.3")
        changed = release.with_version(manifest, "1.2.4")
        self.assertEqual(changed, manifest.replace("1.2.3", "1.2.4"))
        self.assertRegex(release.manifest_version((ROOT / "plugin.yaml").read_text()), r"^\d+\.\d+\.\d+$")


class Rehearsal(unittest.TestCase):
    """Real local Git transactions, with only the GitHub API and Desktop replaced."""

    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        root = Path(folder.name)
        self.repo = root / "repo"
        self.repo.mkdir()
        for context in (
            mock.patch.dict(os.environ, {"GIT_CONFIG_GLOBAL": os.devnull, "GIT_CONFIG_NOSYSTEM": "1"}),
            mock.patch.object(release.remote, "ROOT", self.repo),
            redirect_stdout(io.StringIO()),
        ):
            context.__enter__()
            self.addCleanup(context.__exit__, None, None, None)
        self.git("init", "-q", "-b", "main")
        self.git("config", "user.name", "Rehearsal")
        self.git("config", "user.email", "test@example.invalid")
        self.git("init", "-q", "--bare", "-b", "main", str(root / "origin"))
        self.git("remote", "add", "origin", str(root / "origin"))
        workflow = self.repo / ".github/workflows/ci.yml"
        workflow.parent.mkdir(parents=True)
        workflow.write_text(f"env:\n  HERMES_REF: {'a' * 40}\n")
        self.old = self.commit("87.43.15", "initial")
        self.git("tag", "v87.43.15")
        self.git("switch", "-q", "-c", "dev")
        self.sha = self.commit("87.43.16", "feat(testing): safer releases (#1)")
        self.git("push", "-q", "origin", "main", "dev", "--tags")
        self.made = {"v87.43.15": dict(tag_name="v87.43.15", draft=False, prerelease=False, published_at="then")}
        self.evidence = {"qualification": dict(id=100, attempt=1, jobs={"Release ready": [1, 1]})}
        self.actions = []

        def fake_run(*cmd, **kwargs):
            if cmd[:3] == ("git", "ls-remote", "--exit-code"):
                return "b" * 40 + "\trefs/heads/main"
            if cmd[0] == "git":
                return release.remote.run(*cmd, **kwargs)
            if cmd[:3] == ("gh", "repo", "view"):
                return json.dumps(dict(nameWithOwner=release.gate.REPOSITORY, defaultBranchRef={"name": "main"}))
            if cmd[:2] == ("gh", "api"):
                if "--input" in cmd:
                    payload = json.loads(kwargs["data"])
                    if "PATCH" in cmd:
                        self.actions.append("publish")
                        item = next(r for r in self.made.values() if r.get("id") == 1)
                        item.update(draft=False, published_at="now")
                    else:
                        self.actions.append("draft")
                        item = dict(payload, id=1, published_at=None, html_url="draft")
                        self.made[item["tag_name"]] = item
                    return json.dumps(item)
                if ".tag_name" in cmd:
                    return release.stable(self.made)
                return json.dumps([list(self.made.values())])
            raise AssertionError(cmd)

        for context in (
            mock.patch.object(release, "run", fake_run),
            mock.patch.object(versions, "run", fake_run),
            mock.patch.object(release.checks, "apple_source", return_value="fresh"),
            mock.patch.object(
                release.checks, "verified", side_effect=lambda *args: json.loads(json.dumps(self.evidence))
            ),
            mock.patch.object(release.checks, "qualify", side_effect=lambda *args: self.evidence),
            mock.patch.object(release.public, "prepared", side_effect=lambda *args: nullcontext("script")),
            mock.patch.object(release.public, "verify", side_effect=lambda *args: self.actions.append("install")),
        ):
            context.start()
            self.addCleanup(context.stop)

    def git(self, *args):
        return subprocess.check_output(["git", *args], cwd=self.repo, text=True).strip()

    def commit(self, version, title):
        (self.repo / "plugin.yaml").write_text(f'version: {version}\nrequires_hermes: ">=1.0.0"\n')
        self.git("add", ".")
        self.git("commit", "-q", "--allow-empty", "-m", title)
        return self.git("rev-parse", "HEAD")

    def operate(self, command="start", rc=False):
        release.execute(
            SimpleNamespace(
                command=command,
                rc=rc,
                tag="v87.43.16-rc.1" if rc else "v87.43.16",
                wait=False,
                retry_infra=False,
                hermes_python="python",
                testing="",
                limitations="",
                actions="",
                highlights="",
            )
        )

    def test_prepare_is_repeatable_and_publication_is_exactly_once(self):
        self.operate()
        self.operate("prepare")
        self.assertEqual(self.actions, ["draft"])
        self.assertEqual(release.remote.refs()[release.remote.MAIN], self.old)
        self.assertNotIn("refs/tags/v87.43.16", release.remote.refs())
        self.assertIn("* feat(testing): safer releases (#1)", self.made["v87.43.16"]["body"])
        self.operate("publish")
        self.operate("publish")
        self.assertEqual(self.actions, ["draft", "install", "publish"])
        refs = release.remote.refs()
        self.assertEqual(refs["refs/tags/v87.43.16"], self.sha)
        self.assertEqual(refs[release.remote.MAIN], self.sha)
        self.assertFalse(any("release-candidates/" in key for key in refs))

    def test_new_dev_commit_does_not_move_a_frozen_candidate(self):
        self.operate()
        other = self.commit("87.43.16", "fix(other): later")
        self.git("push", "-q", "origin", "dev")
        self.operate("publish")
        refs = release.remote.refs()
        self.assertEqual(refs[release.remote.DEV], other)
        self.assertEqual(refs[release.remote.MAIN], self.sha)

    def test_rc_never_moves_main(self):
        self.operate(rc=True)
        self.operate("publish", rc=True)
        refs = release.remote.refs()
        self.assertEqual(refs["refs/tags/v87.43.16-rc.1"], self.sha)
        self.assertEqual(refs[release.remote.MAIN], self.old)

    def test_substituted_draft_and_changed_run_attempt_fail_before_promotion(self):
        self.operate()
        item = self.made["v87.43.16"]
        for key, bad in (
            ("target_commitish", self.old),
            ("prerelease", True),
            ("body", "different"),
            ("id", 42),
            ("draft", False),
        ):
            with self.subTest(key=key), mock.patch.dict(item, {key: bad}), self.assertRaises(release.Stop):
                self.operate("publish")
        self.evidence["qualification"]["attempt"] = 2
        with self.assertRaises(release.Stop):
            self.operate("publish")
        self.assertEqual(release.remote.refs()[release.remote.MAIN], self.old)

    def test_resume_after_promotion_verifies_install_again(self):
        self.operate()
        with (
            mock.patch.object(release.public, "verify", side_effect=release.Stop("wrong SHA")),
            self.assertRaises(release.Stop),
        ):
            self.operate("publish")
        self.assertTrue(self.made["v87.43.16"]["draft"])
        self.assertEqual(release.remote.refs()[release.remote.MAIN], self.sha)
        self.operate("publish")
        self.assertEqual(self.actions, ["draft", "install", "publish"])

    def test_a_racing_tag_cannot_leave_a_half_promoted_release(self):
        self.operate()
        refs = release.remote.refs()
        tip = refs[release.remote.CONTROL]
        state = release.remote.journal(tip)
        self.git("push", "-q", "origin", f"{self.old}:refs/tags/v87.43.16")
        with self.assertRaises(release.Stop):
            release.remote.promote(tip, state)
        after = release.remote.refs()
        self.assertEqual(after[release.remote.MAIN], self.old)
        self.assertEqual(after[release.remote.CONTROL], tip)

    def test_two_clones_can_only_claim_once(self):
        self.operate()
        with self.assertRaises(release.Stop):
            release.remote.transition(
                None, {"different": "candidate"}, ("refs/heads/release-candidates/race", "", self.sha)
            )
        self.assertNotIn("refs/heads/release-candidates/race", release.remote.refs())

    def test_missing_or_cancelled_linux_run_gets_a_frozen_dispatch(self):
        state = dict(sha=self.sha, branch="frozen", baseline=self.old)
        active = dict(id=1, html_url="one", run_attempt=1, status="queued", conclusion=None)
        with (
            mock.patch.object(release.gate, "linux_run", return_value=dict(event="push", conclusion="cancelled")),
            mock.patch.object(release.gate, "latest", return_value=active),
            mock.patch.object(release.checks, "run") as run,
        ):
            self.assertEqual(release.checks.pending(state, dispatch=True), [1, 1])
            run.assert_called_once_with(
                "gh", "workflow", "run", "ci.yml", "--ref", "frozen", "-f", f"baseline={self.old}"
            )

    def test_interruption_after_publication_finishes_only_the_journal(self):
        self.operate()
        actual = release.remote.transition

        def interrupted(tip, record, *changes):
            if record["phase"] == "published":
                raise release.Stop("connection lost after publishing")
            return actual(tip, record, *changes)

        with mock.patch.object(release.remote, "transition", side_effect=interrupted), self.assertRaises(release.Stop):
            self.operate("publish")
        self.operate("publish")
        self.assertEqual(self.actions, ["draft", "install", "publish"])

    def test_repeated_prepare_does_not_accept_a_changed_draft(self):
        self.operate()
        self.made["v87.43.16"]["body"] = "edited"
        with self.assertRaises(release.Stop):
            self.operate("prepare")

    def test_start_after_failure_freezes_sha_until_explicit_abandonment(self):
        with (
            mock.patch.object(release.checks, "verified", side_effect=release.Stop("not ready", 2)),
            self.assertRaises(release.Stop),
        ):
            self.operate()
        first = release.remote.journal(release.remote.refs()[release.remote.CONTROL])
        self.assertEqual(first["phase"], "checking")
        self.operate("abandon")
        self.assertNotIn(release.remote.candidate_ref(first), release.remote.refs())
        self.operate()
        second = release.remote.journal(release.remote.refs()[release.remote.CONTROL])
        self.assertNotEqual(first["branch"], second["branch"])

    def test_refresh_can_accept_a_new_attempt_but_never_a_replacement_run(self):
        self.operate()
        self.evidence["qualification"]["attempt"] = 2
        self.operate("refresh")
        self.evidence["qualification"]["id"] = 200
        with self.assertRaises(release.Stop):
            self.operate("refresh")
        self.evidence["qualification"]["id"] = 100
        self.operate("publish")

    def test_recovery_restores_runtime_and_keeps_current_automation_and_version_direction(self):
        with mock.patch.object(release.recovery, "RUNTIME", ("plugin.yaml",)):
            release.recovery.stage(self.repo, self.old, "87.43.17", release.with_version)
        self.assertIn("version: 87.43.17", self.git("show", ":plugin.yaml"))
        self.assertEqual(self.git("diff", "--cached", "--name-only"), "plugin.yaml")
        self.assertEqual(self.git("rev-parse", "v87.43.15"), self.old)

    def test_failed_assertion_does_not_trigger_a_new_workflow(self):
        failed = dict(id=1, event="push", html_url="one", run_attempt=1, status="completed", conclusion="failure")
        state = dict(sha=self.sha, branch="frozen", baseline=self.old)
        with (
            mock.patch.object(release.gate, "linux_run", return_value=failed),
            mock.patch.object(release.gate, "latest", return_value=failed),
            mock.patch.object(release.checks, "run") as run,
            self.assertRaises(release.Stop),
        ):
            try:
                release.checks.pending(state, dispatch=True)
            finally:
                run.assert_not_called()

    def test_only_the_first_runner_setup_failure_is_eligible_for_retry(self):
        item = dict(id=10, conclusion="failure", run_attempt=1)
        step = {"name": "Set up job", "conclusion": "failure"}
        job = {"name": "Installed studio", "conclusion": "failure", "steps": [step]}
        with mock.patch.object(release.gate, "jobs", return_value=[job]):
            self.assertTrue(release.checks.setup_failure(item))
            self.assertFalse(release.checks.setup_failure(dict(item, run_attempt=2)))
            step["name"] = "Setup, build, play and reopen"
            self.assertFalse(release.checks.setup_failure(item))
            job["steps"] = []
            self.assertFalse(release.checks.setup_failure(item))
