import tempfile
import threading
import unittest
from dataclasses import replace
from pathlib import Path
from unittest import mock

from backend.publish.gateway import publish_git

from backend.install import install_github, install_locks
from backend.publish.gateway import publish_game
from backend.publish import github_repository, publish_github
from tests.backend.publish.publish_fakes import ACCOUNT, REPO, TOKEN, PublishBase
from tests.support import isolated_home


class Identity(PublishBase):
    def test_only_public_account_details_are_returned(self):
        account = publish_github.identity()
        self.assertEqual((account.id, account.login, account.name), (4242, "pixel-maker", "Pixel Maker"))
        self.assertEqual(account.email, "4242+pixel-maker@users.noreply.github.com")
        self.assertFalse(hasattr(account, "token"))
        self.assertEqual(account.public(), {"installed": True, "signedIn": True, **ACCOUNT})

    def test_named_login_searches_after_a_failed_default_and_preserves_failure(self):
        account = publish_github.identity()
        failed = publish_github.GitHubError("GITHUB_UNAVAILABLE", "unavailable", status=403)
        missing = publish_github.GitHubError("GH_SIGNED_OUT", "signed out")
        with mock.patch.object(publish_github.github_setup, "config", return_value=self.home.base):
            with mock.patch.object(publish_github, "_viewer", side_effect=[failed, account]):
                self.assertEqual(publish_github.identity(account.login), account)
            for first in (missing, failed):
                with mock.patch.object(publish_github, "_viewer", side_effect=[first, missing]):
                    with self.assertRaises(publish_github.GitHubError) as caught:
                        publish_github.identity("inactive")
                    self.assertEqual(caught.exception.code, first.code)

    def test_output_bound_stops_a_running_download(self):
        import sys

        child = "import os, signal; os.write(1, b'x' * 1024); signal.pause()"
        with mock.patch.object(publish_github, "TIMEOUT", 3), self.assertRaises(publish_github.GitHubError) as caught:
            publish_github._run(sys.executable, ["-c", child], False, limit=32)
        self.assertEqual(caught.exception.code, "TOO_BIG")

    def test_private_folder_link_only_retries_a_missing_commit(self):
        source = install_github.Source("https://github.com/a/b.git", tree="feature/demo/Space")
        first = "repos/a/b/commits/feature%2Fdemo%2FSpace?per_page=1"
        shorter = "repos/a/b/commits/feature%2Fdemo?per_page=1"
        self.fixture["api"][shorter] = {"status": 200, "body": {"sha": "b" * 40}}
        with install_github.account("pixel-maker"):
            self.fixture["api"][first] = {"status": 422, "body": {"message": "Validation Failed"}}
            self.write_fixture()
            with self.assertRaises(install_github.SourceError):
                install_github.settle(source)
            self.fixture["api"][first]["body"]["message"] = "No commit found for SHA: feature/demo/Space"
            self.write_fixture()
            chosen = install_github.settle(source)
            self.assertEqual((chosen.ref, chosen.subdir), ("feature/demo", "Space"))
        with self.assertRaises(publish_github.GitHubError) as caught:
            publish_github.preview(publish_github.identity(), shorter, 32)
        self.assertEqual(caught.exception.code, "TOO_BIG")

    def test_private_ref_lookup_preserves_http_errors(self):
        account = publish_github.identity()
        for status, code in ((404, "GITHUB_ACCESS"), (503, "GITHUB_UNAVAILABLE")):
            self.fixture["api"]["repos/some/repo"] = {"status": status}
            self.write_fixture()
            with self.assertRaises(publish_github.GitHubError) as caught:
                publish_github.preview(account, "repos/some/repo", 4096)
            self.assertEqual((caught.exception.status, caught.exception.code), (status, code))

    def test_account_check_failure_is_a_publish_refusal(self):
        error = publish_github.GitHubError("GITHUB_UNAVAILABLE", "unavailable", status=403, retry_after=45)
        with mock.patch.object(publish_github, "_viewer", side_effect=error):
            answer = self.call(action="check")
        self.assertEqual(answer["blocking"][0]["code"], error.code)
        self.assertEqual(answer["blocking"][0]["retryAfter"], 45)

    def test_older_cli_configuration_remains_separate(self):
        account = publish_github.identity()
        other = publish_github.Identity(99, "other", "Other", "user-99", True)
        with (
            mock.patch.object(publish_github.github_setup, "config", return_value=self.home.base),
            mock.patch.object(publish_github, "_viewer", side_effect=lambda gh, managed: other if managed else account),
        ):
            self.assertEqual(publish_github.accounts(), [account.login, other.login])
            self.assertEqual(publish_github.identity("other"), other)
            env = publish_github.environment_for(
                other.managed, {"GH_TOKEN": TOKEN, "GH_DEBUG": "api", "CLICOLOR_FORCE": "1"}
            )
            self.assertEqual(env["GH_CONFIG_DIR"], str(self.home.base))
            self.assertNotIn("GH_TOKEN", env)
            self.assertFalse({"GH_DEBUG", "CLICOLOR_FORCE"} & env.keys())

    def test_no_login_files_or_raw_token_commands_in_publishing(self):
        root = Path(__file__).resolve().parents[3]
        for folder in ("backend/publish", "backend/install", "backend/publish/gateway"):
            for file in (root / folder).glob("*.py"):
                self.assertNotRegex(
                    file.read_text(),
                    r"""hosts[.]yml|oauth_token|["']auth["'],\s*["']token["']|extraheader""",
                    str(file),
                )

    def test_inactive_login_and_changed_viewer_are_never_substituted(self):
        with self.assertRaisesRegex(publish_github.GitHubError, "Activate"):
            publish_github.identity("someone-else")
        account = publish_github.identity()
        self.github_repo()
        self.fixture["api"]["user"]["body"]["id"] += 1
        self.write_fixture()
        with self.assertRaisesRegex(publish_github.GitHubError, "changed") as caught:
            github_repository.read(account, REPO)
        self.assertEqual(caught.exception.code, "GH_INACTIVE")
        self.assertEqual([call["args"][-1] for call in self.gh_calls()], ["user", "user", "graphql"])

    def test_private_creation_checks_the_returned_visibility(self):
        account = publish_github.identity()
        created = {"databaseId": 77, "nameWithOwner": REPO, "visibility": "PRIVATE", "owner": {"id": account.node_id}}
        response = {"data": {"createRepository": {"repository": created}}}
        with (
            mock.patch.object(publish_github, "_viewer", return_value=account),
            mock.patch.object(publish_github, "_api", return_value=(200, {}, response)) as api,
        ):
            self.assertEqual(publish_github.create(account, REPO, private=True), 77)
            self.assertEqual(api.call_args.kwargs["body"]["variables"]["input"]["visibility"], "PRIVATE")
            created["visibility"] = "PUBLIC"
            with self.assertRaises(publish_github.GitHubError):
                publish_github.create(account, REPO, private=True)

    def test_creation_binds_owner_in_the_mutation(self):
        account = publish_github.identity()
        created = {"databaseId": 77, "nameWithOwner": REPO, "visibility": "PUBLIC", "owner": {"id": account.node_id}}
        response = {"data": {"createRepository": {"repository": created}}}
        with (
            mock.patch.object(publish_github, "_viewer", return_value=account),
            mock.patch.object(publish_github, "_api", return_value=(200, {}, response)) as api,
        ):
            self.assertEqual(publish_github.create(account, REPO, description="Find your stroke rhythm."), 77)
            self.assertEqual(
                api.call_args.kwargs["body"]["variables"]["input"]["description"], "Find your stroke rhythm."
            )
            self.assertEqual(api.call_args.args[1], "graphql")
            self.assertEqual(api.call_args.kwargs["body"]["variables"]["input"]["ownerId"], "user-4242")
            created["owner"]["id"] = "different"
            with self.assertRaisesRegex(publish_github.GitHubError, "Check whether"):
                publish_github.create(account, REPO)

    def test_a_refused_creation_names_an_account_switch_and_nothing_else(self):
        account = publish_github.identity()
        switched = replace(account, id=account.id + 1)
        offline = publish_github.GitHubError("GITHUB_UNAVAILABLE", "GitHub did not say who is signed in.")
        for viewer, code in ((switched, "GH_INACTIVE"), (account, "CREATE_UNKNOWN"), (offline, "CREATE_UNKNOWN")):
            with (
                self.subTest(code=code),
                mock.patch.object(publish_github, "_viewer", side_effect=[viewer]),
                mock.patch.object(publish_github, "_api", return_value=(200, {}, {"errors": [{"type": "FORBIDDEN"}]})),
                self.assertRaises(publish_github.GitHubError) as caught,
            ):
                publish_github.create(account, REPO)
            self.assertEqual(caught.exception.code, code)

    def test_git_requests_only_the_reviewed_login_with_the_cli_helper(self):
        account = publish_github.identity()
        with mock.patch.object(publish_git.install_git, "run_command", return_value=(0, "", "")) as run:
            publish_git.remote_refs("https://github.com/example/project.git", account)
        args, _, env, *_ = run.call_args.args
        self.assertIn("credential.https://github.com.username=pixel-maker", args)
        self.assertIn(
            "credential.https://github.com.helper=!" + publish_github.find_gh() + " auth git-credential", args
        )
        self.assertIn("http.followRedirects=false", args)
        self.assertFalse(set(env).intersection(publish_github.TOKEN_VARIABLES))

    def test_a_private_preview_reads_the_account_once(self):
        source = install_github.Source("https://github.com/a/b.git", ref="main")
        self.fixture["api"]["repos/a/b/commits/main?per_page=1"] = {"status": 200, "body": {"sha": "b" * 40}}
        self.write_fixture()
        with install_github.account("pixel-maker"):
            for _ in range(3):
                self.assertEqual(install_github.remote_commit(source), "b" * 40)
        self.assertEqual([call["args"][-1] for call in self.gh_calls()].count("user"), 1)

    def test_an_account_gh_cannot_vouch_for_is_refused(self):
        for body, code in (
            ({"id": 0, "login": "x"}, "GITHUB_UNAVAILABLE"),
            ({"id": 1, "login": "-x"}, "GITHUB_UNAVAILABLE"),
        ):
            self.fixture["api"]["user"] = {"status": 200, "body": body}
            self.write_fixture()
            with self.assertRaises(publish_github.GitHubError) as caught:
                publish_github.identity()
            self.assertEqual(caught.exception.code, code)
        self.fixture["api"]["user"] = {"status": 401, "body": {"message": "Bad credentials"}}
        self.write_fixture()
        with self.assertRaises(publish_github.GitHubError) as caught:
            publish_github.identity()
        self.assertEqual((caught.exception.code, caught.exception.status), ("GH_SIGNED_OUT", 401))

    def test_a_repository_is_found_missing_or_unknown_never_guessed(self):
        account = publish_github.identity()
        self.assertEqual(github_repository.read(account, REPO)["state"], "missing")
        self.github_repo(branch="trunk")
        found = github_repository.read(account, REPO)
        self.assertEqual(
            (found["state"], found["defaultBranch"], found["canPush"], found["id"]), ("found", "trunk", True, 77)
        )
        self.github_repo(status=429, headers={"X-RateLimit-Remaining": "0", "X-RateLimit-Reset": "1"}, empty_bare=False)
        self.assertEqual(github_repository.read(account, REPO), {"state": "unknown", "status": 429, "retryAfter": 0})
        self.fixture["api"][f"repos/{REPO}"] = {"broken": "connection reset"}
        self.write_fixture()
        self.assertEqual(github_repository.read(account, REPO)["state"], "unknown")
        body = {"id": 5, "full_name": REPO, "owner": {"login": "pixel-maker", "type": "User"},
                "default_branch": "--upload-pack=x"}  # fmt: skip
        self.fixture["api"][f"repos/{REPO}"] = {"status": 200, "body": body}
        self.write_fixture()
        self.assertIsNone(github_repository.read(account, REPO)["defaultBranch"], "a branch git could misread")


class Names(unittest.TestCase):
    def test_repository_names(self):
        for good in ("pixel-maker/Space-Game", "a/b.c_d-e", "A1/x"):
            self.assertTrue(publish_github.valid_repo(good), good)
        for bad in ("pixel-maker", "a/b/c", "-a/b", "a/..", "a/b.git", "a/b c", "a/", None, "a--/b"):
            self.assertFalse(publish_github.valid_repo(bad), bad)

    def test_a_suggestion_is_the_title_spaced_with_dashes_or_the_folder_or_a_fallback(self):
        self.assertEqual(publish_game.suggested_repo("ada", "Space Game: Redux!", Path("x")), "ada/Space-Game-Redux")
        self.assertEqual(publish_game.suggested_repo("ada", "  ✨  ", Path("/games/Moon Base")), "ada/Moon-Base")
        self.assertEqual(publish_game.suggested_repo("ada", "✨", Path("/games/✨")), "ada/chromatic-game")

    def test_public_names_are_one_line_and_never_an_email(self):
        self.assertEqual(publish_github.clean_name("  Pixel   Maker "), "Pixel Maker")
        for bad in ("pm@example.invalid", "", "x" * 101, None, 3, "a\x00b"):
            self.assertIsNone(publish_github.clean_name(bad), bad)

    def test_errors_never_carry_a_token(self):
        text = publish_github.scrub(f"fatal: {TOKEN} and ghp_{'a' * 36} refused")
        self.assertNotIn(TOKEN, text)
        self.assertNotIn("ghp_", text)


class BoundedLock(unittest.TestCase):
    def setUp(self):
        isolated_home(self)  # every id lock holds the factory reset off through the run folder's changes.lock

    def test_a_publish_waits_for_the_games_lock_only_so_long(self):
        with tempfile.TemporaryDirectory() as games:
            held, release = threading.Event(), threading.Event()

            def other():
                with install_locks.id_lock(Path(games), "ab" * 16):
                    held.set()
                    release.wait(10)

            thread = threading.Thread(target=other)
            thread.start()
            held.wait(10)
            try:
                with self.assertRaises(install_locks.SwapError) as caught:
                    with install_locks.id_lock(Path(games), "ab" * 16, wait=0.2):
                        pass
                self.assertEqual(caught.exception.code, "GAME_BUSY")
            finally:
                release.set()
                thread.join()
            with install_locks.id_lock(Path(games), "ab" * 16, wait=0.2):
                pass
