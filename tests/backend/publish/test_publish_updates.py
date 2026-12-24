"""Updating an existing release through GitHub CLI and local bare repositories."""

from unittest import mock

from backend.game import game_card, release
from backend.publish.gateway import publish_git
from tests.backend.publish.publish_fakes import REPO, PublishBase
from tests.backend.publish.test_publish import codes
from tests.support import git

# What GitHub says when it blocks a push for secrets, as public issues quote it; git puts "remote: " before each line.
BLOCKED = """\
error: GH013: Repository rule violations found for refs/heads/main.

- GITHUB PUSH PROTECTION
  —————————————————————————————————————————
    Resolve the following violations before pushing again

    - Push cannot contain secrets


     (?) Learn how to resolve a blocked push
     https://docs.github.com/code-security/secret-scanning/working-with-secret-scanning-and-push-protection/working-with-push-protection-from-the-command-line#resolving-a-blocked-push


      —— GitHub Personal Access Token ——————————————————————
       locations:
         - commit: 8a4de8b10cacf7503ec260b8915f784444cd7cac
           path: project/my notes.txt:12

       (?) To push, remove secret from commit(s) or follow this URL to allow the secret.
       https://github.com/pixel-maker/Space-Game/security/secret-scanning/unblock-secret/2example


      —— OpenAI API Key ————————————————————————————————————
       locations:
         - commit: 8a4de8b10cacf7503ec260b8915f784444cd7cac
           path: README.md:4
         - commit: 8a4de8b10cacf7503ec260b8915f784444cd7cac
           path: README.md:4

       (?) To push, remove secret from commit(s) or follow this URL to allow the secret.
       https://github.com/pixel-maker/Space-Game/security/secret-scanning/unblock-secret/3example

"""


class Updates(PublishBase):
    def setUp(self):
        super().setUp()
        self.github_repo()
        (self.root / "assets" / "sprites").mkdir(parents=True, exist_ok=True)
        (self.root / "assets" / "sprites" / "old.png").write_bytes(b"\x89PNG old")
        self.rebuild()
        self.first = self.publish()["commit"]

    def change(self) -> None:
        (self.root / "assets" / "sprites" / "old.png").unlink()
        (self.root / "project" / "scene.gbsres").write_text('{"name": "Second"}')
        self.rebuild()

    def test_an_update_is_a_direct_child_of_the_recorded_commit_and_deleted_files_are_gone(self):
        self.change()
        answer = self.publish("A second scene.")
        self.assertEqual(answer["version"], "0.0.2")
        bare = self.remote(REPO)
        self.assertEqual(
            git(bare, "rev-list", "--parents", "-n", "1", answer["commit"]), f"{answer['commit']} {self.first}"
        )
        tree = git(bare, "ls-tree", "-r", "--name-only", answer["commit"]).splitlines()
        self.assertNotIn("assets/sprites/old.png", tree)
        self.assertEqual(self.refs()["refs/tags/v0.0.1"], self.first)
        self.assertEqual(self.refs()["refs/tags/v0.0.2"], answer["commit"])
        changelog = (self.root / "CHANGELOG.md").read_text()
        self.assertLess(changelog.index("## 0.0.2 ("), changelog.index("## 0.0.1 ("))
        self.assertEqual(game_card.load(self.root)["gameVersion"], "0.0.2")

    def test_a_failed_push_leaves_the_game_as_it_was_and_a_retry_takes_its_version_from_the_record(self):
        self.change()
        before, refs = self.folder_bytes(), self.refs()
        with mock.patch.object(publish_git, "push", side_effect=publish_git.PublishGitError("PUSH_FAILED", "no")):
            refused = self.reviewed_push(repo=REPO, changes="Bigger words.", bump="minor")
        self.assertEqual(refused["code"], "PUSH_FAILED")
        self.assertEqual(self.folder_bytes(), before)
        self.assertEqual(self.refs(), refs)
        answer = self.publish("The right words.")
        self.assertEqual(answer["version"], "0.0.2", "from the last publish, not the failed try")
        changelog = (self.root / "CHANGELOG.md").read_text()
        self.assertEqual(changelog.count("\n## "), 2)
        self.assertNotIn("0.1.0", changelog)
        self.assertNotIn("Bigger words.", changelog)

    def test_a_push_github_blocks_for_secrets_names_each_file_and_changes_nothing(self):
        self.change()
        before, refs = self.folder_bytes(), self.refs()
        hook = self.remote(REPO) / "hooks" / "pre-receive"
        hook.parent.mkdir(exist_ok=True)
        hook.write_text(f"#!/bin/sh\ncat >&2 <<'SAID'\n{BLOCKED}SAID\nexit 1\n")
        hook.chmod(0o755)
        refused = self.reviewed_push(repo=REPO, changes="A second scene.")
        self.assertEqual(refused["code"], "SECRET", refused)
        self.assertEqual(
            [(item["code"], item["path"], item["line"]) for item in refused["problems"]],
            [("SECRET", "project/my notes.txt", 12), ("SECRET", "README.md", 4)],
        )
        self.assertEqual(
            refused["error"],
            "GitHub blocked a secret in project/my notes.txt, line 12. GitHub blocked a secret in README.md, line 4.",
        )
        self.assertIn("fix every finding in problems", refused["nextStep"])
        self.assertEqual((self.folder_bytes(), self.refs()), (before, refs))
        hook.unlink()
        self.assertEqual(self.publish("Without the secret.")["version"], "0.0.2")

    def test_a_push_that_reached_github_but_was_not_recorded_is_finished_by_the_next_call(self):
        self.change()
        with (
            mock.patch.object(release, "record_publish", side_effect=OSError("disk full")),
            self.assertLogs("backend.hermes.host", "ERROR"),
        ):
            failed = self.reviewed_push(repo=REPO, changes="A second scene.")
        self.assertEqual(failed["code"], "ADAPTER_ERROR")
        self.assertEqual(release.published(self.root)["version"], "0.0.1")
        self.assertIsNotNone(release.pending(self.root))
        self.assertEqual(self.call(action="check")["settled"]["result"], "finished")
        self.assertEqual(release.published(self.root)["version"], "0.0.2")
        self.assertIsNone(release.pending(self.root))
        self.assertIn("NO_CHANGES", codes(self.call(action="check")))
        self.assertEqual(release.published(self.root)["commit"], self.refs()["refs/heads/main"])

    def test_a_push_git_called_failed_after_it_reached_github_counts(self):
        self.change()
        real = publish_git.push

        def lost(*args, **kwargs):
            real(*args, **kwargs)
            raise publish_git.PublishGitError("TIMEOUT", "git took too long")

        with mock.patch.object(publish_git, "push", side_effect=lost):
            answer = self.publish("A second scene.")
        self.assertEqual(release.published(self.root)["commit"], answer["commit"])

    def test_someone_elses_push_is_never_overwritten(self):
        self.change()
        checked = self.call(action="check", repo=REPO, changes="A second scene.")
        theirs = self.push_from_elsewhere()
        self.assertIn("REMOTE_MOVED", codes(self.call(action="check")))
        refused = self.call(action="push", review=checked["review"])
        self.assertEqual(refused["code"], "REMOTE_MOVED")
        self.assertIn("Never push by hand", refused["nextStep"])
        self.assertEqual(self.refs()["refs/heads/main"], theirs)

    def test_a_branch_deleted_after_the_read_is_not_made_again(self):
        self.change()
        real = publish_git.push

        def deleted_first(*args, **kwargs):
            git(self.remote(REPO), "update-ref", "-d", "refs/heads/main")
            return real(*args, **kwargs)

        before = self.folder_bytes()
        with mock.patch.object(publish_git, "push", side_effect=deleted_first):
            refused = self.reviewed_push(repo=REPO, changes="A second scene.")
        self.assertEqual(refused["code"], "REMOTE_MOVED")
        self.assertEqual(self.refs(), {"refs/tags/v0.0.1": self.first})
        self.assertEqual(self.folder_bytes(), before)
        self.assertIsNone(release.pending(self.root))

    def test_an_update_goes_only_to_the_recorded_repo(self):
        self.change()
        refused = self.call(action="check", repo="pixel-maker/Elsewhere", changes="A second scene.")["blocking"][0]
        self.assertEqual(refused["code"], "OTHER_REPO")
