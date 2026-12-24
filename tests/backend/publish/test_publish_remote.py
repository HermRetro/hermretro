"""An update after the repository changed on GitHub. GitHub is a fake gh and local bare repositories (publish_fakes.py)."""

import time
from unittest import mock

from backend.game import layout, release
from backend.publish.gateway import hooks, publish_game, publish_git, publish_tools
from tests.backend.publish.publish_fakes import CHAT, REPO, STRFTIME, PublishBase, listed
from tests.backend.publish.test_publish import codes
from tests.support import git


class Changed(PublishBase):
    def setUp(self):
        super().setUp()
        self.github_repo()
        self.first = self.publish()["commit"]
        (self.root / "project" / "scene.gbsres").write_text('{"name": "Second"}')
        self.rebuild()

    def show(self, commit, name):
        return git(self.remote(REPO), "show", f"{commit}:{name}")

    def tree(self, commit):
        return git(self.remote(REPO), "ls-tree", "-r", "--name-only", commit).splitlines()

    def test_files_edited_on_github_are_listed_replaced_and_kept_in_history(self):
        theirs = self.edit_on_github({"README.md": "# Edited in the browser\n", "notes.txt": "Only on GitHub\n"})
        checked = self.call(action="check", changes="A second scene.")
        self.assertTrue(checked["ok"], checked)
        self.assertEqual(checked["repo"]["replaced"], ["README.md"])
        self.assertEqual(listed(checked["removed"]), ["notes.txt"])
        self.assertNotIn("README.md", listed(checked["changed"]))
        prompt = hooks.approve_publish(
            hooks.PUBLISH_TOOL, {"action": "push", "review": checked["review"]}, conversation_id=CHAT, session_id=CHAT
        )
        self.assertIn("Files changed on GitHub to replace: 1.", prompt["message"])
        self.assertIn("Removed files: 1.", prompt["message"])
        answer = self.call(action="push", review=checked["review"])
        self.assertTrue(answer["ok"], answer)
        self.assertEqual(git(self.remote(REPO), "rev-parse", answer["commit"] + "^"), theirs)
        self.assertIn("tiny ship", self.show(answer["commit"], "README.md"))
        self.assertNotIn("notes.txt", self.tree(answer["commit"]))
        self.assertEqual(self.show(theirs, "notes.txt"), "Only on GitHub")
        self.assertIn("tiny ship", (self.root / "README.md").read_text(), "nothing is pulled into the game")
        (self.root / "README.md").write_text("# Space Game\n\nThird.\n")
        self.assertNotIn("replaced", self.call(action="check", changes="Third.")["repo"])

    def test_a_file_deleted_on_github_is_put_back_or_stays_away(self):
        sprite = self.root / "assets" / "sprites" / "old.png"
        sprite.parent.mkdir(parents=True, exist_ok=True)
        sprite.write_bytes(b"\x89PNG old")
        self.rebuild()
        self.publish("With art.")
        sprite.unlink()
        self.rebuild()
        self.edit_on_github({"README.md": None, "assets/sprites/old.png": None})
        checked = self.call(action="check", changes="Without art.")
        self.assertEqual(checked["repo"]["replaced"], ["README.md"])
        self.assertNotIn("removed", checked)
        answer = self.call(action="push", review=checked["review"])
        self.assertIn("README.md", self.tree(answer["commit"]))
        self.assertNotIn("assets/sprites/old.png", self.tree(answer["commit"]))

    def test_a_record_without_files_is_compared_with_the_recorded_commit(self):
        record = release.published(self.root)
        record.pop("files")
        layout.write_state(self.root, layout.PUBLISH_FILE, record)
        self.edit_on_github({"cover.png": "Edited"})
        checked = self.call(action="check", changes="A second scene.")
        self.assertIn("project/scene.gbsres", listed(checked["changed"]))
        self.assertNotIn("cover.png", listed(checked["changed"]))
        self.assertEqual(checked["repo"]["replaced"], ["cover.png"])

    def test_only_edits_on_github_leave_nothing_to_upload(self):
        self.publish("A second scene.")
        self.edit_on_github({"README.md": "Edited"})
        self.assertEqual(codes(self.call(action="check", changes="Again.")), ["NO_CHANGES"])

    def test_a_version_uploaded_from_another_machine_needs_another_bump(self):
        self.edit_on_github({"README.md": "Another machine"}, tag="v0.0.2")
        checked = self.call(action="check", changes="A second scene.")
        self.assertEqual(codes(checked), ["TAG_EXISTS"])
        self.assertEqual(checked["nextStep"], publish_tools.NEXT_STEPS["TAG_EXISTS"])
        self.assertIn("minor", checked["nextStep"])
        answer = self.reviewed_push(changes="A second scene.", bump="minor")
        self.assertTrue(answer["ok"], answer)
        self.assertEqual(answer["version"], "0.1.0")

    def test_a_commit_between_the_review_and_the_confirm_needs_a_new_review(self):
        for text in ("First edit", "Second edit"):
            checked = self.call(action="check", changes="A second scene.")
            theirs = self.edit_on_github({"README.md": text})
            self.assertEqual(self.call(action="push", review=checked["review"])["code"], "REVIEW_CHANGED")
            self.assertEqual(self.refs()["refs/heads/main"], theirs)

    def test_a_commit_between_the_confirm_and_the_push_is_never_overwritten(self):
        self.edit_on_github({"README.md": "Reviewed"})
        real, theirs = publish_git.push, []

        def late(*args, **kwargs):
            theirs.append(self.edit_on_github({"README.md": "Not reviewed"}))
            return real(*args, **kwargs)

        with mock.patch.object(publish_git, "push", side_effect=late):
            refused = self.reviewed_push(changes="A second scene.")
        self.assertEqual(refused["code"], "REMOTE_MOVED")
        self.assertIn("Run check again", refused["nextStep"])
        self.assertEqual(self.refs()["refs/heads/main"], theirs[0])
        self.assertIsNone(release.pending(self.root))
        self.assertTrue(self.reviewed_push(changes="A second scene.")["ok"])

    def test_rewritten_history_is_refused_and_a_git_failure_is_not_taken_for_it(self):
        self.push_from_elsewhere()
        checked = self.call(action="check", changes="A second scene.")
        self.assertEqual(codes(checked), ["REMOTE_MOVED"])
        self.assertIn("Unlink repository", checked["nextStep"])
        failure = publish_git.PublishGitError("GIT", "fetch failed")
        with mock.patch.object(publish_git, "changed_since", side_effect=failure):
            checked = self.call(action="check", changes="A second scene.")
        self.assertEqual(codes(checked), ["GIT"])
        self.assertNotIn("unlink", checked)


class Branches(PublishBase):
    def setUp(self):
        super().setUp()
        self.github_repo()
        self.first = self.publish()["commit"]
        (self.root / "README.md").write_text("# Space Game\n\nNow with comets.\n")

    def rename(self):
        git(self.remote(REPO), "branch", "-m", "main", "trunk")
        self.github_repo(branch="trunk")

    def test_a_renamed_branch_is_followed(self):
        self.rename()
        answer = self.reviewed_push(changes="Comets.")
        self.assertTrue(answer["ok"], answer)
        self.assertEqual(release.published(self.root)["branch"], "trunk")
        self.assertEqual(self.refs()["refs/heads/trunk"], answer["commit"])
        self.assertNotIn("refs/heads/main", self.refs())

    def test_a_renamed_branch_with_further_commits_lists_them(self):
        self.rename()
        self.edit_on_github({"README.md": "Edited"}, branch="trunk")
        checked = self.call(action="check", changes="Comets.")
        self.assertTrue(checked["ok"], checked)
        self.assertEqual(checked["repo"]["replaced"], ["README.md"])
        self.assertEqual(self.call(action="push", review=checked["review"])["branch"], "trunk")

    def test_another_branch_made_the_default_is_refused_until_it_is_set_back(self):
        git(self.remote(REPO), "branch", "work", "main")
        self.github_repo(branch="work")
        self.assertEqual(codes(self.call(action="check", changes="Comets.")), ["BRANCH_CHANGED"], "at the same commit")
        self.edit_on_github({"README.md": "Other work"}, branch="work")
        checked = self.call(action="check", changes="Comets.")
        self.assertEqual(codes(checked), ["BRANCH_CHANGED"])
        self.assertIn("Set it back to main", checked["blocking"][0]["message"])
        self.assertNotIn("unlink", checked)
        self.assertEqual(checked["nextStep"], publish_tools.NEXT_STEPS["BRANCH_CHANGED"])
        self.github_repo()
        self.assertTrue(self.reviewed_push(changes="Comets.")["ok"])

    def test_a_private_recorded_repository_is_updated_from_the_studio(self):
        self.github_repo(private=True)
        checked = self.call(action="check", changes="Comets.")
        self.assertEqual(codes(checked), ["REPO_PRIVATE"])
        self.assertIn("updated by the user in Share → GitHub", checked["nextStep"])

    def test_an_account_renamed_on_github_keeps_its_repository(self):
        renamed = "pixel-artist/Space-Game"
        self.remote(renamed).parent.mkdir()
        self.remote(REPO).rename(self.remote(renamed))
        self.fixture["api"]["user"]["body"]["login"] = "pixel-artist"
        self.github_repo(full_name=renamed)
        answer = self.reviewed_push(changes="Comets.")
        self.assertTrue(answer.get("ok"), answer)
        self.assertEqual(release.published(self.root)["repo"], renamed)

    def test_a_repository_given_to_another_account_is_updated_by_its_owner(self):
        given = "someone-else/Space-Game"
        self.remote(given).parent.mkdir()
        self.remote(REPO).rename(self.remote(given))
        self.github_repo(full_name=given)
        self.fixture["api"]["user"]["body"].update(id=99, login="someone-else")
        self.write_fixture()
        answer = self.reviewed_push(changes="Comets.")
        self.assertTrue(answer.get("ok"), answer)
        record = release.published(self.root)
        self.assertEqual((record["repo"], record["accountId"], record["repoId"]), (given, 99, 77))


class Midnight(PublishBase):
    def test_a_review_confirmed_after_midnight_uploads_the_reviewed_date(self):
        self.github_repo()
        checked = self.call(action="check", repo=REPO, changes="First.")
        tomorrow = time.strptime("2026-12-11", "%Y-%m-%d")
        with mock.patch.object(publish_game.time, "strftime", lambda pattern, when=tomorrow: STRFTIME(pattern, when)):
            answer = self.call(action="push", review=checked["review"])
        self.assertTrue(answer["ok"], answer)
        self.assertIn("## 0.0.1 (2026-12-10)", (self.root / "CHANGELOG.md").read_text())
