"""Freeing a game from a repository it can no longer be uploaded to, only on GitHub's word and the user's confirm."""

import shutil
from unittest import mock

from backend.game import game_card, layout, release
from backend.publish import publish_github
from backend.publish.gateway import publish_git, share_rpcs
from tests.backend.publish.publish_fakes import ACCOUNT, REPO, PublishBase
from tests.backend.publish.test_publish import codes
from tests.support import git

NEW = "pixel-maker/Second-Try"
TIMEOUT = publish_git.PublishGitError("TIMEOUT", "git took too long")


class Unlinking(PublishBase):
    def setUp(self):
        super().setUp()
        self.enterContext(mock.patch("backend.hermes.host.serves_studio", return_value=True))
        self.rpc = share_rpcs.rpc_game_share(mock.Mock())
        self.params = {"id": self.game_id, "kind": "publish", "account": ACCOUNT["login"]}
        self.github_repo()

    def update(self):
        self.publish()
        (self.root / "README.md").write_text("# Space Game\n\nNow with comets.\n")

    def review(self, **fields):
        return self.rpc({**self.params, "action": "review", "visibility": "current", "changes": "Comets.", **fields})

    def unlink(self, offered, **fields):
        return self.rpc({**self.params, "action": "unlink", "accountId": ACCOUNT["id"], **offered, **fields})

    def delete(self):
        self.fixture["api"].pop(f"repos/{REPO}", None)
        self.write_fixture()
        shutil.rmtree(self.remote(REPO))

    def records(self):
        return release.published(self.root), release.pending(self.root)

    def interrupted(self, *, landed=False, **where):
        """A push whose outcome never became known."""
        real, real_push, pushed = publish_git.remote_refs, publish_git.push, []

        def push(*args, **kwargs):
            if landed:
                real_push(*args, **kwargs)
            pushed.append(True)
            raise TIMEOUT

        def refs(*args, **kwargs):
            if pushed:
                raise TIMEOUT
            return real(*args, **kwargs)

        with mock.patch.object(publish_git, "push", push), mock.patch.object(publish_git, "remote_refs", refs):
            self.assertEqual(self.reviewed_push(changes="Comets.", **where)["code"], "PUBLISH_UNCONFIRMED")

    def assert_first_upload(self):
        self.assertEqual(self.records(), (None, None))
        self.github_repo(NEW, number=90)
        checked = self.review(repo=NEW)
        self.assertTrue(checked["ok"], checked["blocking"])
        self.assertIsNone(checked["published"])
        self.assertEqual(checked["version"], game_card.load(self.root)["gameVersion"])
        answer = self.reviewed_push(repo=NEW, changes="A new home.")
        self.assertTrue(answer["ok"], answer)
        self.assertEqual(release.published(self.root)["repoId"], 90)

    def test_a_deleted_repository(self):
        self.update()
        record = release.published(self.root)
        self.delete()
        report = self.review()
        self.assertEqual(codes(report), ["REPO_GONE"])
        self.assertEqual((report["unlink"]["repo"], report["unlink"]["repoId"]), (REPO, 77))
        self.assertIn("Unlink repository", self.call(action="check")["nextStep"])
        self.assertTrue(self.unlink(report["unlink"])["ok"])
        kept = layout.state(self.root, layout.UNLINKED_FILE)
        self.assertEqual((kept["published"], kept["pending"]), (record, None))
        self.assert_first_upload()

    def test_a_repository_made_again_under_the_same_name(self):
        self.update()
        self.delete()
        self.github_repo(number=78)
        report = self.review()
        self.assertEqual(codes(report), ["REPO_GONE"])
        self.assertTrue(self.unlink(report["unlink"])["ok"])
        self.assert_first_upload()

    def test_a_transferred_repository(self):
        self.update()
        self.github_repo(full_name="pixel-studio/Space-Game", owner_type="Organization")
        report = self.review()
        self.assertEqual(codes(report), ["OTHER_ACCOUNT"])
        self.assertIn("now belongs to pixel-studio", report["blocking"][0]["message"])
        self.assertTrue(self.unlink(report["unlink"])["ok"])
        self.assert_first_upload()

    def test_a_repository_transferred_after_a_push_that_landed_unconfirmed(self):
        self.interrupted(repo=REPO, landed=True)
        moved = "pixel-studio/Space-Game"
        shutil.copytree(self.remote(REPO), self.remote(moved))
        self.github_repo(full_name=moved, owner_type="Organization")
        settled = self.review()["settled"]
        self.assertEqual((settled["result"], settled["repo"]), ("finished", REPO))
        (self.root / "README.md").write_text("# Space Game\n\nNow with comets.\n")
        report = self.review()
        self.assertEqual(codes(report), ["OTHER_ACCOUNT"])
        self.assertTrue(self.unlink(report["unlink"])["ok"])
        self.assert_first_upload()

    def test_a_deleted_repository_of_an_account_renamed_since(self):
        for pending in (False, True):
            with self.subTest(pending=pending):
                self.github_repo()
                self.interrupted(repo=REPO) if pending else self.update()
                self.delete()
                self.fixture["api"]["user"]["body"]["login"] = self.params["account"] = "pixel-artist"
                self.write_fixture()
                report = self.review()
                self.assertEqual(codes(report), ["REPO_GONE"])
                self.assertTrue(self.unlink(report["unlink"])["ok"])
                self.assertEqual(self.records(), (None, None))
                self.fixture["api"]["user"]["body"]["login"] = self.params["account"] = ACCOUNT["login"]
                self.write_fixture()

    def test_a_record_from_before_the_account_id_goes_by_the_login(self):
        self.update()
        record = release.published(self.root)
        del record["accountId"]
        layout.write_state(self.root, layout.PUBLISH_FILE, record)
        self.delete()
        self.assertEqual(codes(self.review()), ["REPO_GONE"])

    def test_rewritten_history_or_an_emptied_repository(self):
        self.update()
        self.push_from_elsewhere()
        rewritten = self.review()
        self.assertEqual(codes(rewritten), ["REMOTE_MOVED"])
        for ref in self.refs():
            git(self.remote(REPO), "update-ref", "-d", ref)
        emptied = self.review()
        self.assertEqual(codes(emptied), ["REMOTE_MOVED"])
        self.assertEqual(emptied["unlink"], rewritten["unlink"])
        self.assertTrue(self.unlink(emptied["unlink"])["ok"])
        self.assert_first_upload()

    def test_an_interrupted_first_upload_whose_repository_is_gone(self):
        self.interrupted(repo=REPO)
        self.assertIsNone(release.published(self.root))
        self.delete()
        report = self.review()
        self.assertEqual(codes(report), ["REPO_GONE"])
        self.assertIsNotNone(release.pending(self.root), "only the user's confirm removes it")
        self.assertTrue(self.unlink(report["unlink"])["ok"])
        self.assertEqual(layout.state(self.root, layout.UNLINKED_FILE)["pending"]["repo"], REPO)
        self.assert_first_upload()

    def test_an_interrupted_update_whose_repository_is_gone(self):
        self.update()
        self.interrupted()
        self.delete()
        report = self.review()
        self.assertEqual(codes(report), ["REPO_GONE"])
        self.assertTrue(self.unlink(report["unlink"])["ok"])
        self.assert_first_upload()

    def test_another_account_is_offered_nothing_and_unlinks_nothing(self):
        self.update()
        self.delete()
        offered, before = self.review()["unlink"], self.records()
        self.fixture["api"]["user"]["body"].update(id=99, login="someone-else")
        self.write_fixture()
        report = self.review(account="someone-else")
        self.assertEqual(codes(report), ["OTHER_ACCOUNT"])
        self.assertNotIn("unlink", report)
        self.assertEqual(self.unlink(offered, account="someone-else", accountId=99)["code"], "REVIEW_CHANGED")
        self.assertEqual(self.unlink(offered, account="someone-else")["code"], "REVIEW_CHANGED")
        self.assertEqual(self.unlink(offered)["code"], "GH_INACTIVE")
        self.assertEqual(self.records(), before)

    def test_a_sign_in_that_sees_no_private_repository_offers_nothing_and_unlinks_nothing(self):
        self.update()
        self.delete()
        offered, before = self.review()["unlink"], self.records()
        self.fixture["scopes"] = "public_repo"
        self.write_fixture()
        report = self.review()
        self.assertEqual(codes(report), ["REPO_UNKNOWN"])
        self.assertIn("Sign in again if it is private", report["blocking"][0]["message"])
        self.assertNotIn("unlink", report)
        self.assertEqual(self.unlink(offered)["code"], "REPO_UNKNOWN")
        self.github_repo(number=88)
        self.assertEqual(codes(self.review()), ["REPO_UNKNOWN"], "its name is another repository's now")
        self.assertEqual(self.unlink(offered)["code"], "REPO_UNKNOWN")
        self.assertEqual(self.records(), before)

    def test_a_login_taken_over_by_another_account_creates_nothing(self):
        self.update()
        self.delete()
        self.fixture["api"]["user"]["body"]["id"] = 99
        self.write_fixture()
        report = self.review()
        self.assertEqual(codes(report), ["OTHER_ACCOUNT"])
        self.assertNotIn("review", report)

    def test_an_unclear_answer_offers_nothing_and_unlinks_nothing(self):
        self.update()
        self.delete()
        offered, before = self.review()["unlink"], self.records()
        for answer in ({"status": 403}, {"status": 429, "headers": {"Retry-After": "60"}}, {"broken": "timeout"}):
            self.fixture["api"][f"repos/{REPO}"] = answer
            self.write_fixture()
            report = self.review()
            self.assertEqual(codes(report), ["REPO_UNKNOWN"])
            self.assertNotIn("unlink", report)
            self.assertEqual(self.unlink(offered)["code"], "REPO_UNKNOWN")
        self.assertEqual(self.records(), before)

    def test_history_git_cannot_read_unlinks_nothing(self):
        self.update()
        self.push_from_elsewhere()
        offered, before = self.review()["unlink"], self.records()
        with mock.patch.object(publish_git, "remote_refs", side_effect=TIMEOUT):
            self.assertEqual(self.unlink(offered)["code"], "TIMEOUT")
        self.assertEqual(self.records(), before)

    def test_a_stale_revision_unlinks_nothing(self):
        self.update()
        self.delete()
        offered = self.review()["unlink"]
        layout.write_state(self.root, layout.PUBLISH_FILE, {**release.published(self.root), "version": "0.0.9"})
        before = self.records()
        for stale in (offered, {**self.review()["unlink"], "repoId": 78}):
            self.assertEqual(self.unlink(stale)["code"], "REVIEW_CHANGED")
        self.assertEqual(self.records(), before)

    def test_a_repository_found_again_is_not_unlinked(self):
        self.update()
        found = self.fixture["api"].pop(f"repos/{REPO}")
        self.write_fixture()
        offered, before = self.review()["unlink"], self.records()
        self.fixture["api"][f"repos/{REPO}"] = found
        self.write_fixture()
        self.assertEqual(self.unlink(offered)["code"], "REVIEW_CHANGED")
        self.assertEqual(self.records(), before)
        self.assertTrue(self.reviewed_push(changes="Comets.")["ok"])

    def test_an_unlink_interrupted_between_its_writes_is_finished_by_the_next(self):
        self.update()
        self.interrupted()
        self.delete()
        offered, records = self.review()["unlink"], self.records()
        with mock.patch.object(release, "clear_pending", side_effect=OSError("stopped")), self.assertRaises(OSError):
            release.forget_publish(self.root)
        self.assertEqual(self.review()["unlink"], offered)
        release.clear_pending(self.root)
        report = self.review()
        self.assertEqual(codes(report), ["REPO_GONE"])
        self.assertTrue(self.unlink(report["unlink"])["ok"])
        kept = layout.state(self.root, layout.UNLINKED_FILE)
        self.assertEqual((kept["published"], kept["pending"]), records)
        self.assert_first_upload()

    def test_it_reads_the_account_once_and_writes_nothing_to_github(self):
        self.update()
        self.delete()
        offered, before = self.review()["unlink"], len(self.gh_calls())
        with mock.patch.object(publish_github, "request") as request:
            self.assertTrue(self.unlink(offered)["ok"])
            request.assert_not_called()
        calls = [call["args"][-1] for call in self.gh_calls()[before:]]
        self.assertEqual(calls, ["user", "graphql", "repositories/77"])
