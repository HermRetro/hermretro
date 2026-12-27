"""Each operation reads the account once and binds it to its own reads and writes: the processes it starts stay few."""

import json
import re
from contextlib import contextmanager
from unittest import mock

from backend.game import release
from backend.publish import publish_github
from backend.publish.gateway import publish_git, share_rpcs
from backend.system import paths
from tests.backend.publish.publish_fakes import ACCOUNT, REPO, PublishBase

NETWORK = ("ls-remote", "fetch", "push")
CREATED = {"databaseId": 77, "nameWithOwner": REPO, "visibility": "PUBLIC", "owner": {"id": "user-4242"}}


class Traffic(PublishBase):
    def setUp(self):
        super().setUp()
        self.enterContext(mock.patch("backend.hermes.host.serves_studio", return_value=True))
        self.fixture["api"]["graphql"] = {
            "status": 200,
            "body": {"data": {"createRepository": {"repository": CREATED}}},
        }
        self.write_fixture()
        real = publish_github.create

        def create(account, repo, **options):
            number = real(account, repo, **options)
            self.github_repo(branch="trunk")
            return number

        self.enterContext(mock.patch.object(publish_github, "create", create))

    def traffic(self, step):
        """What ``step`` returns, the gh calls it made (their last argument) and the networked git commands."""
        before, commands = len(self.gh_calls()), []
        real = publish_git.install_git.run_command

        def run(command, *args):
            commands.extend(name for name in NETWORK if name in command)
            return real(command, *args)

        with mock.patch.object(publish_git.install_git, "run_command", side_effect=run):
            result = step()
        return result, [call["args"][-1] for call in self.gh_calls()[before:]], commands

    @contextmanager
    def unknown_to_git(self, times):
        """GitHub's API has the repository, and git is told so many ``times`` for each command that there is none.
        Yields the seconds waited."""
        real, left, waited = publish_git.install_git.run_command, dict(times), []

        def run(command, *args):
            name = next((name for name in left if name in command), None)
            if name and left[name] and self.remote(REPO).exists():
                left[name] -= 1
                url = f"https://github.com/{REPO}.git/"
                return 128, "", f"remote: Repository not found.\nfatal: repository '{url}' not found"
            return real(command, *args)

        with (
            mock.patch.object(publish_git.install_git, "run_command", run),
            mock.patch.object(publish_git, "time", mock.Mock(sleep=waited.append)),
        ):
            yield waited

    def switch(self):
        self.fixture["api"]["user"]["body"].update(id=99, login="someone-else", node_id="user-99")
        self.write_fixture()

    def test_a_first_upload_creates_and_pushes_with_five_gh_calls(self):
        checked, gh, git = self.traffic(lambda: self.call(action="check", repo=REPO, changes="First."))
        self.assertEqual((gh, git), (["user", "graphql"], ["ls-remote"]))
        result, gh, git = self.traffic(lambda: self.call(action="push", review=checked["review"]))
        self.assertTrue(result["ok"], result)
        self.assertEqual(gh, ["user", "graphql", "graphql", "graphql", f"repos/{REPO}"])
        self.assertEqual(git, ["ls-remote", "ls-remote", "push"])
        self.assertEqual(self.refs(), {"refs/heads/trunk": result["commit"], "refs/tags/v0.0.1": result["commit"]})

    def test_a_first_upload_waits_until_git_knows_the_repository_just_created(self):
        checked = self.call(action="check", repo=REPO, changes="First.")
        with self.unknown_to_git({"ls-remote": 2, "push": 1}) as waited:
            result, _, git = self.traffic(lambda: self.call(action="push", review=checked["review"]))
        self.assertTrue(result["ok"], result)
        self.assertEqual(git, ["ls-remote"] * 4 + ["push"] * 2)
        self.assertEqual(waited, [1, 2, 1])
        self.assertEqual(self.refs(), {"refs/heads/trunk": result["commit"], "refs/tags/v0.0.1": result["commit"]})

    def test_a_repository_git_never_gets_to_know_stops_after_half_a_minute_and_the_next_upload_uses_it(self):
        checked = self.call(action="check", repo=REPO, changes="First.")
        with self.unknown_to_git({"ls-remote": 99}) as waited:
            refused, _, git = self.traffic(lambda: self.call(action="push", review=checked["review"]))
        self.assertIn("Repository not found", refused["error"])
        self.assertEqual((sum(waited), "push" in git), (30, False))
        self.assertIsNone(release.pending(self.root))
        self.assertTrue(self.publish()["ok"])

    def test_a_repository_that_was_already_there_is_not_waited_for(self):
        self.github_repo()
        checked = self.call(action="check", repo=REPO, changes="First.")
        with self.unknown_to_git({"push": 99}) as waited:
            refused = self.call(action="push", review=checked["review"])
        self.assertEqual((refused["code"], waited), ("PUSH_FAILED", []))

    def test_a_refusal_that_names_a_file_like_the_missing_repository_is_not_tried_again(self):
        said = "GitHub blocked a secret in project/Repository not found.txt, line 3."
        push = mock.Mock(side_effect=publish_git.PublishGitError("SECRET", said))
        with mock.patch.object(publish_git, "time"), self.assertRaisesRegex(publish_git.PublishGitError, "secret"):
            publish_git.once_known(push, new=True)
        push.assert_called_once_with()

    def test_a_ready_game_goes_out_after_one_check(self):
        self.github_repo()

        skill = (paths.PLUGIN_ROOT / "skills/hermretro-game-uploading/SKILL.md").read_text()
        example = re.search(r'`chromatic_game_publish ({"action":"check".*?})`', skill)

        def walk():
            checked = self.call(**json.loads(example[1]))
            self.assertIn("ready to upload, or change something?", checked["nextStep"])
            return self.call(action="push", review=checked["review"])

        result, gh, git = self.traffic(walk)
        self.assertTrue(result["ok"], result)
        self.assertEqual((gh, git), (["user", "graphql", f"repos/{REPO}"] * 2, ["ls-remote", "ls-remote", "push"]))

    def test_a_form_read_a_review_and_an_update_read_the_account_once(self):
        self.github_repo()
        self.publish()
        (self.root / "README.md").write_text("# Space Game\n\nNow with comets.\n")
        rpc = share_rpcs.rpc_game_share(mock.Mock())
        form = {"id": self.game_id, "kind": "publish", "account": ACCOUNT["login"], "visibility": "current"}

        def read():
            share_rpcs.rpc_game_share_setup(None)({"action": "status"})
            return rpc({**form, "action": "review", "changes": ""})

        answer, gh, git = self.traffic(read)
        self.assertTrue(answer["ok"], answer)
        self.assertEqual((gh, git), (["user", "user", "graphql"], ["ls-remote"]))
        checked, gh, git = self.traffic(lambda: self.call(action="check", changes="Comets."))
        self.assertEqual((gh, git), (["user", "graphql"], ["ls-remote"]))
        result, gh, git = self.traffic(lambda: self.call(action="push", review=checked["review"]))
        self.assertTrue(result["ok"], result)
        self.assertEqual((gh, git), (["user", "graphql"], ["ls-remote", "fetch", "push"]))

    def test_only_commits_made_on_github_cost_one_more_fetch(self):
        self.github_repo()
        self.publish()
        (self.root / "README.md").write_text("# Space Game\n\nNow with comets.\n")
        self.edit_on_github({"README.md": "# Edited in the browser\n"})
        checked, gh, git = self.traffic(lambda: self.call(action="check", changes="Comets."))
        self.assertEqual((gh, git), (["user", "graphql"], ["ls-remote", "fetch"]))
        result, gh, git = self.traffic(lambda: self.call(action="push", review=checked["review"]))
        self.assertTrue(result["ok"], result)
        self.assertEqual((gh, git), (["user", "graphql"], ["ls-remote", "fetch", "fetch", "push"]))

    def test_a_get_rechecks_nothing_and_a_write_rechecks_the_account_once_before(self):
        account = publish_github.identity()
        self.fixture["api"]["repos/a/b"] = {"status": 200, "body": {"id": 1}}
        self.write_fixture()
        _, gh, _ = self.traffic(lambda: publish_github.request(account, "repos/a/b"))
        self.assertEqual(gh, ["repos/a/b"])
        _, gh, _ = self.traffic(lambda: publish_github.request(account, "repos/a/b", method="PATCH", body={}))
        self.assertEqual(gh, ["user", "repos/a/b"])
        self.switch()
        with self.assertRaisesRegex(publish_github.GitHubError, "changed") as caught:
            publish_github.request(account, "repos/a/b", method="PATCH", body={})
        self.assertFalse(caught.exception.write_possible)
        self.assertEqual([call["args"][-1] for call in self.gh_calls()][-1], "user")

    def test_an_account_switched_after_the_review_creates_and_pushes_nothing(self):
        checked = self.call(action="check", repo=REPO, changes="First.")
        self.switch()
        answer, gh, git = self.traffic(lambda: self.call(action="push", review=checked["review"]))
        self.assertEqual(answer["code"], "OTHER_ACCOUNT")
        self.assertEqual((gh, git), (["user", "graphql"], ["ls-remote"]), "no repository created")
        self.assertFalse(self.remote(REPO).exists())

    def test_an_account_switched_during_the_confirm_stops_it_before_the_push(self):
        self.github_repo()
        published = self.publish()
        (self.root / "README.md").write_text("# Space Game\n\nNow with comets.\n")
        checked = self.call(action="check", changes="Comets.")
        identity = publish_github.identity

        def then_switch(*args):
            account = identity(*args)
            self.switch()
            return account

        with mock.patch.object(publish_github, "identity", then_switch):
            answer, _, git = self.traffic(lambda: self.call(action="push", review=checked["review"]))
        self.assertEqual(answer["code"], "GH_INACTIVE")
        self.assertEqual(git, ["ls-remote"])
        self.assertEqual(self.refs()["refs/heads/main"], published["commit"])

    def test_an_account_switched_after_creation_pushes_nothing(self):
        checked = self.call(action="check", repo=REPO, changes="First.")
        create = publish_github.create

        def then_switch(*args, **options):
            number = create(*args, **options)
            self.switch()
            return number

        with mock.patch.object(publish_github, "create", then_switch):
            answer, _, git = self.traffic(lambda: self.call(action="push", review=checked["review"]))
        self.assertEqual(answer["code"], "GH_INACTIVE")
        self.assertNotIn("push", git)
        self.assertEqual(self.refs(), {})
        self.assertIsNone(release.published(self.root))

    def test_a_partial_answer_is_never_a_repository_to_create(self):
        not_found = {"type": "NOT_FOUND", "path": ["repository"]}
        viewer = {"databaseId": ACCOUNT["id"], "login": ACCOUNT["login"]}
        body = {"data": {"viewer": viewer, "repository": None}, "errors": [not_found, {"type": "FORBIDDEN"}]}
        self.fixture["graphql"] = {REPO: {"status": 200, "body": body}}
        self.write_fixture()
        checked = self.call(action="check", repo=REPO, changes="First.")
        self.assertEqual([item["code"] for item in checked["blocking"]], ["REPO_UNKNOWN"])
        self.assertNotIn("review", checked)
