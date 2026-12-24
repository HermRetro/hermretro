"""Management never changes another repository or a card edited since the form opened."""

from unittest import mock

from backend.game import game_card, release
from backend.publish import publish_github
from backend.publish.gateway import publish_git, share_rpcs
from tests.backend.publish.publish_fakes import ACCOUNT, REPO, PublishBase
from tests.support import git


class Management(PublishBase):
    def setUp(self):
        super().setUp()
        self.enterContext(mock.patch("backend.hermes.host.serves_studio", return_value=True))
        self.enterContext(
            mock.patch.object(share_rpcs.flags, "read", return_value=share_rpcs.flags.Selection(("discover",)))
        )
        self.rpc = share_rpcs.rpc_game_share(mock.Mock())
        self.params = {"id": self.game_id, "kind": "publish", "repo": REPO, "account": ACCOUNT["login"]}

    def review(self, **kwargs):
        return self.rpc({**self.params, "action": "review", "changes": "Release", **kwargs})

    def confirm(self, report):
        def start(_request, _intent, run, admit):
            admit()
            return run(mock.Mock())

        with mock.patch.object(share_rpcs, "started", start):
            return self.rpc({**self.params, "action": "confirm", "requestId": "upload123", "review": report["review"]})

    def test_private_creation_and_update(self):
        def create(account, repo, *, private, description):
            self.assertTrue(private)
            self.github_repo(repo, private=private)
            return 77

        report = self.review(visibility="private")
        self.assertEqual(report["repo"]["visibility"], "private")
        with mock.patch.object(publish_github, "create", create):
            result = self.confirm(report)
        self.assertTrue(result["ok"], result)
        (self.root / "README.md").write_text("# Space Game\nNew scene.")
        update = self.review(visibility="current")
        self.assertEqual(update["repo"]["visibility"], "private")
        self.assertEqual(
            self.review(visibility="private", discover={}, publishedCommit=result["commit"])["code"], "REPO_PRIVATE"
        )
        self.github_repo(private=False)
        self.assertEqual(self.confirm(update)["code"], "REVIEW_CHANGED")
        self.assertEqual(release.published(self.root)["commit"], result["commit"])

    def test_listing_requires_the_reviewed_upload(self):
        self.github_repo()
        self.assertFalse(self.review(visibility="public", discover={})["ok"])
        self.assertEqual(self.review(visibility="public", discover={}, publishedCommit="old")["code"], "REVIEW_CHANGED")

    def test_private_upload_never_falls_back_to_public(self):
        self.github_repo()
        self.assertNotIn("review", self.review(visibility="private"))
        self.github_repo(private=True)
        self.assertNotIn("review", self.review())
        result = self.confirm(self.review(visibility="private"))
        self.assertTrue(result["ok"], result)

    def test_visibility_bound_to_current_account_and_repository(self):
        self.github_repo()
        self.publish()
        record = release.published(self.root)
        params = {
            **self.params,
            "action": "changeVisibility",
            "visibility": "private",
            "repoId": 77,
            "accountId": ACCOUNT["id"],
            "commit": record["commit"],
        }
        with mock.patch.object(publish_github, "request", return_value={"id": 77, "visibility": "private"}) as patch:
            for changed in ({"accountId": -1}, {"repoId": 78}, {"commit": "stale"}, {"visibility": "public"}):
                self.assertFalse(self.rpc({**params, **changed})["ok"])
            patch.assert_not_called()
            with mock.patch.object(publish_git, "remote_refs") as refs:
                self.assertTrue(self.rpc(params)["ok"])
            refs.assert_not_called()
            patch.assert_called_once_with(mock.ANY, "repositories/77", method="PATCH", body={"visibility": "private"})

    def test_visibility_follows_a_renamed_repository(self):
        self.github_repo()
        self.publish()
        renamed = "pixel-maker/Renamed"
        self.remote(REPO).rename(self.remote(renamed))
        params = {
            **self.params,
            "action": "changeVisibility",
            "repoId": 77,
            "accountId": ACCOUNT["id"],
            "commit": release.published(self.root)["commit"],
        }
        for target in ("private", "public"):
            self.github_repo(full_name=renamed, private=target == "public")
            self.assertEqual(self.review(visibility="current")["repo"]["fullName"], renamed)
            answer = {"id": 77, "visibility": target}
            with mock.patch.object(publish_github, "request", return_value=answer) as patch:
                stale = self.rpc({**params, "visibility": target})
                self.assertEqual(stale["code"], "REVIEW_CHANGED", "only under the name the user was shown")
                changed = self.rpc({**params, "visibility": target, "repo": renamed})
                self.assertEqual(changed, {"ok": True, "visibility": target})
            patch.assert_called_once_with(mock.ANY, "repositories/77", method="PATCH", body={"visibility": target})

    def test_making_public_rechecks_default_branch_and_remote_commit(self):
        self.github_repo(private=True)
        self.confirm(self.review(visibility="private"))
        params = {
            **self.params,
            "action": "changeVisibility",
            "visibility": "public",
            "repoId": 77,
            "accountId": ACCOUNT["id"],
            "commit": release.published(self.root)["commit"],
        }
        with mock.patch.object(publish_github, "request", return_value={"id": 77, "visibility": "public"}) as patch:
            self.github_repo(private=True, branch="other")
            self.assertEqual(self.rpc(params)["code"], "BRANCH_CHANGED")
            git(self.remote(REPO), "branch", "other", "main")
            self.github_repo(private=True, branch="other")
            self.assertEqual(self.rpc(params)["code"], "BRANCH_CHANGED", "at the same commit")
            self.github_repo(private=True)
            self.assertTrue(self.rpc(params)["ok"])
            self.push_from_elsewhere()
            self.assertEqual(self.rpc(params)["code"], "REMOTE_MOVED")
            patch.assert_called_once_with(mock.ANY, "repositories/77", method="PATCH", body={"visibility": "public"})

    def test_a_renamed_branch_at_the_recorded_commit_can_be_made_public(self):
        self.github_repo(private=True)
        self.confirm(self.review(visibility="private"))
        git(self.remote(REPO), "branch", "-m", "main", "trunk")
        self.github_repo(private=True, branch="trunk")
        params = {
            **self.params,
            "action": "changeVisibility",
            "visibility": "public",
            "repoId": 77,
            "accountId": ACCOUNT["id"],
            "commit": release.published(self.root)["commit"],
        }
        with mock.patch.object(publish_github, "request", return_value={"id": 77, "visibility": "public"}) as patch:
            self.assertTrue(self.rpc(params)["ok"])
            self.edit_on_github({"README.md": "Not reviewed"}, branch="trunk")
            self.assertEqual(self.rpc(params)["code"], "REMOTE_MOVED")
            patch.assert_called_once()

    def test_card_save_is_local_and_checks_for_concurrent_edits(self):
        self.github_repo()
        self.publish()
        report = self.review()
        params = {
            **self.params,
            "action": "saveCard",
            "cardRevision": report["cardRevision"],
            "commit": report["published"]["commit"],
            "fields": {"title": "Moon", "genres": ["Racing"]},
        }
        self.assertFalse(self.rpc({**params, "fields": {"id": "different"}})["ok"])
        self.assertTrue(self.rpc(params)["ok"])
        self.assertEqual(self.rpc(params)["code"], "REVIEW_CHANGED")
        self.assertEqual(game_card.load(self.root)["title"], "Moon")
        self.assertTrue(release.unpublished_changes(self.root))
