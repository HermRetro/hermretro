import json
import importlib.util
import io
import os
import shutil
import subprocess
import tempfile
import unittest
from contextlib import redirect_stdout, nullcontext
from pathlib import Path
from unittest import mock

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
        changed = versions.with_version(manifest, "1.2.4")
        self.assertEqual(changed, manifest.replace("1.2.3", "1.2.4"))
        self.assertRegex(release.manifest_version((ROOT / "plugin.yaml").read_text()), r"^\d+\.\d+\.\d+$")


def git(repo, *args):
    return subprocess.check_output(["git", *args], cwd=repo, text=True).strip()


def commit_version(repo, version, title):
    (repo / "plugin.yaml").write_text(f'version: {version}\nrequires_hermes: ">=1.0.0"\n')
    git(repo, "add", ".")
    git(repo, "commit", "-q", "--allow-empty", "-m", title)
    return git(repo, "rev-parse", "HEAD")


class Rehearsal(unittest.TestCase):
    """Real local Git transactions, with only the GitHub API and Desktop replaced."""

    @classmethod
    def setUpClass(cls):
        with mock.patch.dict(os.environ, {"GIT_CONFIG_GLOBAL": os.devnull, "GIT_CONFIG_NOSYSTEM": "1"}):
            cls.make_template()

    @classmethod
    def make_template(cls):
        cls.template = root = Path(cls.enterClassContext(tempfile.TemporaryDirectory()))
        repo = root / "repo"
        repo.mkdir()
        git(repo, "init", "-q", "-b", "main")
        git(repo, "config", "user.name", "Rehearsal")
        git(repo, "config", "user.email", "test@example.invalid")
        git(repo, "init", "-q", "--bare", "-b", "main", str(root / "origin"))
        git(repo, "remote", "add", "origin", str(root / "origin"))
        workflow = repo / ".github/workflows/ci.yml"
        workflow.parent.mkdir(parents=True)
        workflow.write_text(f"env:\n  HERMES_REF: {'a' * 40}\n")
        (repo / "skills").mkdir()
        (repo / "skills/plugin.yaml").write_text('requires_hermes: ">=1.0.0"\n')
        (repo / "backend").mkdir()
        (repo / "backend/library.py").write_text("# original library")
        (repo / "__init__.py").write_text("# previous runtime")
        cls.old = commit_version(repo, "87.43.15", "initial")
        git(repo, "tag", "v87.43.15")
        git(repo, "switch", "-q", "-c", "dev")
        (repo / "__init__.py").write_text("# new runtime")
        workflow.write_text(workflow.read_text() + "# new automation\n")
        cls.sha = commit_version(repo, "87.43.16", "feat(testing): safer releases (#1)")
        git(repo, "push", "-q", "origin", "main", "dev", "--tags")

    def setUp(self):
        root = Path(self.enterContext(tempfile.TemporaryDirectory()))
        self.repo = root / "repo"
        self.enterContext(mock.patch.dict(os.environ, {"GIT_CONFIG_GLOBAL": os.devnull, "GIT_CONFIG_NOSYSTEM": "1"}))
        self.enterContext(mock.patch.object(release.remote, "ROOT", self.repo))
        self.enterContext(redirect_stdout(io.StringIO()))
        shutil.copytree(self.template, root, dirs_exist_ok=True)
        self.git("remote", "set-url", "origin", str(root / "origin"))
        self.made = {"v87.43.15": dict(tag_name="v87.43.15", draft=False, prerelease=False, published_at="then")}
        self.evidence = {"qualification": dict(id=100, attempt=1, jobs={"Release ready": [1, 1]})}
        self.actions = []
        self.recovery_prs = []
        self.version_prs = []
        self.opened_versions = []

        def fake_run(*cmd, **kwargs):
            if cmd[:3] == ("git", "ls-remote", "--exit-code"):
                return "b" * 40 + "\trefs/heads/main"
            if cmd[0] == "git":
                return release.remote.run(*cmd, **kwargs)
            if cmd[:3] == ("gh", "pr", "list"):
                return json.dumps(self.version_prs)
            if cmd[:3] == ("gh", "pr", "create"):
                self.opened_versions.append((cmd[cmd.index("--head") + 1], cmd[cmd.index("--base") + 1]))
                return "replacement-pr"
            if cmd[:3] == ("gh", "repo", "view"):
                return json.dumps(dict(nameWithOwner=release.gate.REPOSITORY, defaultBranchRef={"name": "main"}))
            if cmd[:2] == ("gh", "api"):
                if cmd[-1] == "repos/NousResearch/hermes-agent/releases/tags/v1.0.0":
                    return json.dumps(dict(draft=False, prerelease=False, published_at="then"))
                if cmd[-1] == "repos/NousResearch/hermes-agent/commits/v1.0.0":
                    return json.dumps(dict(sha="a" * 40, commit={"tree": {"sha": "b" * 40}}))
                if cmd[-1] == "repos/NousResearch/hermes-agent/git/trees/" + "b" * 40:
                    return json.dumps(dict(sha="b" * 40, tree=[dict(path="hermes_sdk", type="tree")]))
                if "/pulls?" in cmd[-1]:
                    self.assertIn("base=dev", cmd[-1])
                    self.assertIn("head={owner}:fix/recover-", cmd[-1])
                    return json.dumps([self.recovery_prs])
                if "--input" in cmd:
                    payload = json.loads(kwargs["data"])
                    if "PATCH" in cmd:
                        self.actions.append("publish")
                        item = next(r for r in self.made.values() if str(r.get("id")) == cmd[4].split("/")[-1])
                        item.update(draft=False, published_at="now")
                    else:
                        self.actions.append("draft")
                        item = dict(payload, id=len(self.made), published_at=None, html_url="draft")
                        self.made[item["tag_name"]] = item
                    return json.dumps(item)
                if ".tag_name" in cmd:
                    return release.stable(self.made)
                return json.dumps([list(self.made.values())])
            raise AssertionError(cmd)

        for context in (
            mock.patch.object(release, "run", fake_run),
            mock.patch.object(versions, "run", fake_run),
            mock.patch.object(release.recovery, "run", fake_run),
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
        return git(self.repo, *args)

    def commit(self, version, title):
        return commit_version(self.repo, version, title)

    def test_pushes_are_private_to_each_copy(self):
        self.git("push", "-q", "origin", "HEAD:refs/heads/only-here")
        self.assertEqual(self.git("ls-remote", "origin", "refs/heads/only-here").split()[0], self.sha)
        self.assertEqual(git(self.template / "repo", "ls-remote", "origin", "refs/heads/only-here"), "")

    def operate(self, command="start", rc=False, *, tag=None, options=()):
        argv = [command, *options]
        if command in ("publish", "abandon", "refresh"):
            argv.append(tag or ("v87.43.16-rc.1" if rc else "v87.43.16"))
        elif rc:
            argv.append("--rc")
        release.execute(release.arguments.parse("Rehearsal", argv))

    def journal(self):
        return release.remote.journal(release.remote.refs()[release.remote.CONTROL])

    def test_a_development_sdk_or_a_mismatched_manifest_cannot_ship(self):
        real = release.run

        def override(*args):
            if "/commits/" in args[-1]:
                return json.dumps(dict(sha=commit_sha, commit={"tree": {"sha": "b" * 40}}))
            if "/git/trees/" in args[-1]:
                return json.dumps(tree)
            return real(*args)

        with mock.patch.object(release, "run", override):
            commit_sha = "a" * 40
            tree = dict(sha="b" * 40, tree=[])
            with self.assertRaisesRegex(release.Stop, "does not ship"):
                release.sdk_baseline(self.sha)
            commit_sha = "c" * 40
            tree.update(tree=[dict(path="hermes_sdk", type="tree")])
            with self.assertRaisesRegex(release.Stop, "pin CI"):
                release.sdk_baseline(self.sha)
        (self.repo / "skills/plugin.yaml").write_text('requires_hermes: ">=1.0.1"\n')
        changed = self.commit("87.43.16", "different studio minimum")
        with self.assertRaisesRegex(release.Stop, "both manifests"):
            release.sdk_baseline(changed)

    def test_closed_version_pr_with_deleted_branch_can_be_retried(self):
        self.version_prs = [dict(state="CLOSED", url="old-pr")]
        branch = "chore/release-87.43.17"
        self.git("push", "-q", "origin", f"HEAD:refs/heads/backup/{branch}")
        with self.assertRaisesRegex(release.Stop, "replacement-pr") as stopped:
            versions.version_pull_request("87.43.17")
        self.assertEqual(stopped.exception.code, release.WAITING)
        self.assertEqual(self.opened_versions, [(branch, "dev")])
        self.assertEqual(self.git("rev-parse", f"origin/{branch}^"), self.sha)
        self.assertEqual(self.git("diff", "--name-only", self.sha, f"origin/{branch}"), "plugin.yaml")
        original = self.git("show", f"{self.sha}:plugin.yaml")
        self.assertEqual(self.git("show", f"origin/{branch}:plugin.yaml"), original.replace("87.43.16", "87.43.17"))

    def test_closed_version_pr_with_existing_branch_still_needs_a_decision(self):
        self.version_prs = [dict(state="CLOSED", url="old-pr")]
        branch = "refs/heads/chore/release-87.43.17"
        self.git("push", "-q", "origin", f"HEAD:{branch}")
        with self.assertRaisesRegex(release.Stop, "old-pr was closed without merging"):
            versions.version_pull_request("87.43.17")
        self.assertEqual(self.git("ls-remote", "origin", branch).split()[0], self.sha)
        self.assertEqual(self.opened_versions, [])

    def test_open_version_pr_takes_priority_over_closed_history(self):
        self.version_prs = [dict(state="CLOSED", url="old-pr"), dict(state="OPEN", url="live-pr")]
        with self.assertRaisesRegex(release.Stop, "live-pr") as stopped:
            versions.version_pull_request("87.43.17")
        self.assertEqual(stopped.exception.code, release.WAITING)
        self.assertEqual(self.opened_versions, [])
        self.assertFalse(self.git("ls-remote", "origin", "refs/heads/chore/release-87.43.17"))

    def test_a_dev_merge_before_the_first_claim_does_not_replace_the_version_commit(self):
        self.commit("87.43.16", "feat(other): newer work")
        self.git("push", "-q", "origin", "dev")
        self.operate()
        self.assertEqual(self.journal()["sha"], self.sha)
        self.assertNotIn("newer work", self.made["v87.43.16"]["body"])

    def test_a_rejected_unpromoted_draft_can_be_replaced_with_a_fix(self):
        self.operate()
        with self.assertRaisesRegex(release.Stop, "discard"):
            self.operate("abandon")
        del self.made["v87.43.16"]
        self.operate("abandon")
        fixed = self.commit("87.43.16", "fix(game): repair setup")
        self.git("push", "-q", "origin", "dev")
        with self.assertRaisesRegex(release.Stop, "corrected commit"):
            self.operate()
        with self.assertRaisesRegex(release.Stop, "full commit"):
            self.operate(options=["--sha", self.old])
        self.operate(options=["--sha", fixed])
        self.assertEqual(self.journal()["sha"], fixed)

    def test_failed_public_install_can_be_superseded_without_publishing_the_broken_tag(self):
        self.operate()
        with (
            mock.patch.object(release.public, "verify", side_effect=release.Stop("failed")),
            self.assertRaises(release.Stop),
        ):
            self.operate("publish")
        self.operate("abandon")
        self.assertEqual(release.remote.refs()[release.remote.MAIN], self.sha)
        fix = self.commit("87.43.17", "fix(game): repair install")
        self.git("push", "-q", "origin", "dev")
        self.operate()
        state = self.journal()
        self.assertEqual((state["baseline"], state["main"], state["sha"]), (self.old, self.sha, fix))
        self.operate("publish", tag="v87.43.17")
        self.assertEqual(release.remote.refs()[release.remote.MAIN], fix)
        self.assertEqual(release.remote.refs()["refs/tags/v87.43.16"], self.sha)
        self.assertTrue(self.made["v87.43.16"]["draft"])
        self.assertEqual(release.stable(self.made), "v87.43.17")

    def merge_restore(self, version, *, concurrent_fix=False):
        branch = f"fix/recover-{version}"
        self.git("switch", "-q", "-c", branch)
        with mock.patch.object(release.recovery, "RUNTIME", ("plugin.yaml", "__init__.py", "backend")):
            release.recovery.stage(self.repo, self.old, version)
        self.commit(version, "fix(release): restore an earlier runtime")
        self.git("switch", "-q", "dev")
        if concurrent_fix:
            (self.repo / "backend/library.py").write_text("# intervening repair")
            self.commit("87.43.17", "fix(library): repair saved games")
        self.git("merge", "--squash", branch)
        merge = self.commit(version, "fix(release): restore an earlier runtime (#7)")
        body = f"## Summary\n\nRestore the runtime from v87.43.15 ({self.old}) as {version}. Keep the current tests and release tools."
        self.recovery_prs.append(dict(number=7, state="closed", merged_at="now", merge_commit_sha=merge, body=body))
        self.git("push", "-q", "origin", "dev")
        return merge

    def test_recovery_requires_reconciliation_of_a_fix_that_survives_the_squash(self):
        self.operate()
        self.operate("publish")
        self.commit("87.43.17", "chore(release): version 87.43.17")
        restored = self.merge_restore("87.43.17", concurrent_fix=True)
        self.assertEqual(self.git("show", f"{restored}:backend/library.py"), "# intervening repair")
        self.assertEqual(self.git("show", f"{restored}:__init__.py"), "# previous runtime")
        before = release.remote.refs()
        with self.assertRaisesRegex(release.Stop, "backend/library.py"):
            self.operate()
        self.assertEqual(release.remote.refs(), before)
        self.assertNotIn("v87.43.17", self.made)
        (self.repo / "backend/library.py").write_text("# original library")
        corrected = self.commit("87.43.17", "fix(release): reconcile recovery")
        self.git("push", "-q", "origin", "dev")
        self.operate(options=["--sha", corrected])
        self.assertEqual(self.journal()["restore"]["source"], self.old)
        self.assertEqual(self.journal()["restore"]["reconciled"], corrected)
        self.assertEqual(self.journal()["sha"], corrected)
        self.assertNotIn("repair saved games", self.made["v87.43.17"]["body"])

    def test_recovery_rejects_a_changed_source_or_manifest(self):
        self.operate()
        self.operate("publish")
        self.merge_restore("87.43.17")
        item = self.recovery_prs[0]
        for body in ("", item["body"].replace(self.old, self.sha)):
            with mock.patch.dict(item, body=body), self.assertRaisesRegex(release.Stop, "recovery source"):
                self.operate()
        with (self.repo / "plugin.yaml").open("a") as stream:
            stream.write("extra: change\n")
        self.git("commit", "-qam", "fix(release): unexpected manifest change")
        changed = self.git("rev-parse", "HEAD")
        self.git("push", "-q", "origin", "dev")
        with mock.patch.dict(item, merge_commit_sha=changed), self.assertRaisesRegex(release.Stop, "plugin.yaml"):
            self.operate()

    def test_recovery_freezes_the_restore_even_if_the_patch_number_was_already_merged(self):
        self.operate()
        self.operate("publish")
        bump = self.commit("87.43.17", "chore(release): version 87.43.17")
        restored = self.merge_restore("87.43.17")
        self.commit("87.43.17", "feat(game): later work")
        self.git("push", "-q", "origin", "dev")
        with self.assertRaisesRegex(release.Stop, "predates the recovery"):
            self.operate(options=["--sha", bump])
        self.operate()
        state = self.journal()
        self.assertEqual(state["sha"], restored)
        self.assertEqual(self.git("show", f"{state['sha']}:__init__.py"), "# previous runtime")
        self.assertNotIn("later work", self.made["v87.43.17"]["body"])

    def test_recovery_notes_start_at_the_restore_while_upgrades_start_at_the_published_release(self):
        self.operate()
        with (
            mock.patch.object(release.public, "verify", side_effect=release.Stop("failed")),
            self.assertRaises(release.Stop),
        ):
            self.operate("publish")
        self.operate("abandon")
        self.commit("87.43.16", "fix(game): superseded repair")
        restored = self.merge_restore("87.43.17")
        correction = self.commit("87.43.17", "fix(game): keep this repair")
        self.git("push", "-q", "origin", "dev")
        self.operate(options=["--sha", correction, "--highlights", "Studio recovery"])
        state = self.journal()
        self.assertEqual(state["baseline"], self.old)
        self.assertEqual(state["restore"]["sha"], restored)
        body = self.made["v87.43.17"]["body"]
        self.assertIn("Studio recovery", body)
        self.assertIn("* fix(runtime): restore", body)
        self.assertIn("(#7)", body)
        self.assertIn("* fix(game): keep this repair", body)
        self.assertNotIn("safer releases", body)
        self.assertNotIn("superseded repair", body)
        self.assertIn("upgrade from v87.43.15", body)

    def test_unmerged_recovery_blocks_release_and_a_closed_unmerged_pr_does_not_count(self):
        self.recovery_prs.append(dict(number=7, state="open", merged_at=None, merge_commit_sha=self.sha))
        with self.assertRaisesRegex(release.Stop, "recovery PR"):
            self.operate()
        self.recovery_prs[0]["state"] = "closed"
        self.operate()
        self.assertIsNone(self.journal()["restore"])

    def test_pending_checks_cannot_silently_lose_custom_notes(self):
        options = ["--testing", "tested the demo", "--actions", "reopen the studio"]
        with (
            mock.patch.object(release.checks, "verified", side_effect=release.Stop("pending", 2)),
            self.assertRaises(release.Stop),
        ):
            self.operate(options=options)
        self.assertNotIn("tested the demo", json.dumps(self.journal()))
        with self.assertRaisesRegex(release.Stop, "resupply"):
            self.operate("prepare")
        self.operate("prepare", options=options)
        self.assertIn("tested the demo", self.made["v87.43.16"]["body"])

    def test_lost_draft_response_recovers_the_exact_custom_text(self):
        actual = release.run

        def dropped(*cmd, **kwargs):
            response = actual(*cmd, **kwargs)
            if cmd[0] == "gh" and "--input" in cmd:
                raise release.Stop("lost response")
            return response

        with (
            mock.patch.object(release, "run", side_effect=dropped),
            self.assertRaisesRegex(release.Stop, "lost response"),
        ):
            self.operate(options=["--actions", "reopen the studio"])
        self.assertEqual(self.journal()["phase"], "drafting")
        item = self.made["v87.43.16"]
        with mock.patch.dict(item, body="wrong"), self.assertRaises(release.Stop):
            self.operate("prepare")
        self.operate("prepare")
        self.assertEqual(self.actions, ["draft"])
        self.assertIn("reopen the studio", item["body"])
        self.assertEqual(self.journal()["phase"], "ready")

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
        with mock.patch.object(release.recovery, "RUNTIME", ("plugin.yaml", "__init__.py")):
            release.recovery.stage(self.repo, self.old, "87.43.17")
        self.assertIn("version: 87.43.17", self.git("show", ":plugin.yaml"))
        self.assertEqual(self.git("show", ":__init__.py"), "# previous runtime")
        self.assertIn("# new automation", self.git("show", ":.github/workflows/ci.yml"))
        self.assertEqual(self.git("diff", "--cached", "--name-only").splitlines(), ["__init__.py", "plugin.yaml"])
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
        job = {"name": "Installed studio / ubuntu-latest", "conclusion": "failure", "steps": [step]}
        with mock.patch.object(release.gate, "jobs", return_value=[job]):
            self.assertTrue(release.checks.setup_failure(item))
            self.assertFalse(release.checks.setup_failure(dict(item, run_attempt=2)))
            summary = dict(
                name="Release ready",
                conclusion="failure",
                steps=[dict(name="Verify individual jobs", conclusion="failure")],
            )
            with mock.patch.object(release.gate, "jobs", return_value=[job, summary]):
                self.assertFalse(release.checks.setup_failure(item))
                summary["steps"][0]["name"] = "Report failed dependencies"
                self.assertTrue(release.checks.setup_failure(item))
                summary["conclusion"] = "cancelled"
                self.assertFalse(release.checks.setup_failure(item))
            step["name"] = "Setup, build, play and reopen"
            self.assertFalse(release.checks.setup_failure(item))
            job["steps"] = []
            self.assertFalse(release.checks.setup_failure(item))


class Qualification(unittest.TestCase):
    """Keep the controller and job verification real. Replace GitHub and waiting at their boundaries."""

    def setUp(self):
        self.state = dict(sha="a" * 40, branch="frozen", baseline="b" * 40, apple="fresh")
        self.push = self.workflow("ci", 1, "push", "dev")
        self.candidate = self.workflow("release", 2, "push", "frozen")
        self.dispatch = None
        self.extra_jobs = []
        for context in (
            mock.patch.object(release.gate, "api", side_effect=self.api),
            mock.patch.object(release.checks, "run"),
            mock.patch.object(release.checks, "wait_for"),
            redirect_stdout(io.StringIO()),
        ):
            context.__enter__()
            self.addCleanup(context.__exit__, None, None, None)

    def workflow(self, name, number, event, branch):
        return dict(
            id=number,
            head_sha=self.state["sha"],
            path=f".github/workflows/{name}.yml",
            event=event,
            head_branch=branch,
            head_repository={"full_name": release.gate.REPOSITORY},
            status="completed",
            run_attempt=1,
            conclusion="success",
            html_url=f"run-{number}",
        )

    def api(self, path):
        if path.startswith("workflows/"):
            run = (
                self.candidate if "release.yml" in path else self.dispatch if "workflow_dispatch" in path else self.push
            )
            return {"workflow_runs": [run] if run else []}
        self.assertTrue(path.startswith("runs/"))
        if path.startswith("runs/2/"):
            names = release.gate.required_release("fresh")
            if not self.extra_jobs:
                names.add("Release ready")
            extra = self.extra_jobs
        else:
            names = release.gate.required_linux(self.state["baseline"])
            extra = []
        jobs = [
            dict(id=i, name=name, conclusion="success", head_sha=self.state["sha"], run_attempt=1)
            for i, name in enumerate(sorted(names))
        ] + extra
        return {"jobs": jobs, "total_count": len(jobs)}

    def test_green_checks_are_reused_and_pending_checks_are_not_duplicated(self):
        self.assertEqual(release.checks.verified(self.state, False)["linux"]["id"], 1)
        self.candidate.update(status="queued", conclusion=None)
        with self.assertRaises(release.Stop) as stopped:
            release.checks.verified(self.state, False)
        self.assertEqual(stopped.exception.code, release.WAITING)
        release.checks.run.assert_not_called()
        release.checks.wait_for.assert_not_called()

    def test_qualification_failure_blocks_green_linux(self):
        self.candidate["conclusion"] = "failure"
        self.extra_jobs = [dict(name="Installed studio / ubuntu-latest", conclusion="failure", steps=[])]
        with self.assertRaisesRegex(release.Stop, "qualification failed"):
            release.checks.verified(self.state, True, retry=True)
        release.checks.run.assert_not_called()

    def test_cancelled_linux_is_replaced_before_retrying_only_the_summary(self):
        self.push["conclusion"] = "cancelled"
        self.candidate["conclusion"] = "failure"
        self.extra_jobs = [dict(id=99, name="Release ready", conclusion="failure")]

        def dispatch(*cmd):
            self.dispatch = self.workflow("ci", 3, "workflow_dispatch", "frozen")
            self.dispatch.update(status="queued", conclusion=None)

        release.checks.run.side_effect = dispatch
        release.checks.wait_for.side_effect = lambda run_id: self.dispatch.update(
            status="completed", conclusion="success"
        )
        with self.assertRaisesRegex(release.Stop, "gh run rerun 2 --job 99"):
            release.checks.verified(self.state, True)
        release.checks.run.assert_called_once_with(
            "gh", "workflow", "run", "ci.yml", "--ref", "frozen", "-f", f"baseline={self.state['baseline']}"
        )
        release.checks.wait_for.assert_called_once_with(3)
        self.extra_jobs = []
        self.candidate.update(conclusion="success", run_attempt=2)
        self.assertEqual(release.checks.verified(self.state, True)["linux"]["id"], 3)

    def test_recovery_also_requires_the_published_upgrade_baseline(self):
        self.state["main"] = "c" * 40
        with self.assertRaisesRegex(release.Stop, "waiting for Linux CI"):
            release.checks.verified(self.state, False)
        release.checks.run.assert_called_once_with(
            "gh", "workflow", "run", "ci.yml", "--ref", "frozen", "-f", f"baseline={self.state['baseline']}"
        )

    def test_retry_applies_to_a_first_setup_failure_during_wait(self):
        self.candidate.update(status="queued", conclusion=None)

        def complete(run_id):
            if self.extra_jobs:
                self.extra_jobs = []
                self.candidate.update(run_attempt=2, conclusion="success")
            else:
                self.candidate.update(status="completed", conclusion="failure")
                self.extra_jobs = [
                    dict(
                        name="Installed studio / ubuntu-latest",
                        conclusion="failure",
                        steps=[dict(name="Set up job", conclusion="failure")],
                    )
                ]

        release.checks.wait_for.side_effect = complete
        evidence = release.checks.verified(self.state, True, retry=True)
        self.assertEqual(evidence["qualification"]["attempt"], 2)
        release.checks.run.assert_called_once_with("gh", "run", "rerun", "2", "--failed")
        self.assertEqual(release.checks.wait_for.call_args_list, [mock.call(2), mock.call(2)])


class PartialPush(unittest.TestCase):
    def setUp(self):
        self.state = dict(sha="a" * 40, branch="frozen", baseline="b" * 40, apple="fresh")

    def push(self, workflow):
        return dict(
            id=1,
            head_sha=self.state["sha"],
            path=f".github/workflows/{workflow}.yml",
            event="push",
            head_branch="dev",
            head_repository={"full_name": release.gate.REPOSITORY},
            status="completed",
            conclusion="success",
            run_attempt=2,
        )

    def jobs(self, *names):
        return [
            dict(id=i, run_id=1, name=name, conclusion="success", head_sha=self.state["sha"], run_attempt=1)
            for i, name in enumerate(names, 1)
        ]

    def test_apple_partial_and_intentional_skip_require_fresh_qualification(self):
        jobs = self.jobs(release.gate.MAC_PARTIAL, "What the Mac change needs")
        with (
            mock.patch.object(release.gate, "latest", return_value=self.push("macos")),
            mock.patch.object(release.gate, "jobs", return_value=jobs) as fetch,
        ):
            self.assertEqual(release.checks.apple_source(self.state["sha"]), "fresh")
            for invalid in (
                jobs[:1],
                jobs[1:],
                jobs + jobs,
                jobs + self.jobs(release.gate.APPLE),
                *[
                    [dict(jobs[0], **bad), jobs[1]]
                    for bad in ({"run_id": 2}, {"run_attempt": 3}, {"head_sha": "wrong"}, {"conclusion": "skipped"})
                ],
            ):
                fetch.return_value = invalid
                with self.assertRaises(ValueError):
                    release.checks.apple_source(self.state["sha"])

    def test_dispatch_even_before_candidate_is_visible_and_never_promote_partial_evidence(self):
        push = self.push("ci")
        jobs = self.jobs(release.gate.LINUX_PARTIAL, "All checks pass")
        with (
            mock.patch.object(release.gate, "jobs", return_value=jobs),
            mock.patch.object(release.gate, "linux_run", return_value=push),
            mock.patch.object(release.gate, "latest", return_value=None),
            mock.patch.object(release.checks, "run") as dispatch,
        ):
            with self.assertRaisesRegex(release.Stop, "waiting for Linux CI"):
                release.checks.pending(self.state, dispatch=True)
            dispatch.assert_called_once_with(
                "gh", "workflow", "run", "ci.yml", "--ref", "frozen", "-f", f"baseline={self.state['baseline']}"
            )
            with self.assertRaisesRegex(ValueError, "partial coverage"):
                release.gate.previous_checks(self.state["sha"], "frozen", self.state["baseline"], "fresh")
            jobs.pop()
            with self.assertRaisesRegex(ValueError, "missing required jobs"):
                release.checks.pending(self.state, dispatch=True)
            self.assertEqual(dispatch.call_count, 1)
