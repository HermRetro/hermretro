"""One GraphQL read says what a repository is and who asked: only GitHub's own not-found is ever missing."""

from backend.publish import github_repository, publish_github
from tests.backend.publish.publish_fakes import ACCOUNT, REPO, PublishBase

VIEWER = {"databaseId": ACCOUNT["id"], "login": ACCOUNT["login"]}
LIMITED = {"x-ratelimit-remaining": "0", "x-ratelimit-reset": "1"}


class RepositoryRead(PublishBase):
    def setUp(self):
        super().setUp()
        self.account = publish_github.identity()

    def read(self, repo=REPO, **options):
        return github_repository.read(self.account, repo, **options)

    def answer(self, body, *, status=200, headers=None, repo=REPO):
        self.fixture.setdefault("graphql", {})[repo] = {"status": status, "body": body, "headers": headers or {}}
        self.write_fixture()

    def test_a_found_repository_keeps_the_shape_callers_read(self):
        self.github_repo()
        self.push_from_elsewhere()
        expected = {
            "state": "found",
            "id": 77,
            "fullName": REPO,
            "url": f"https://github.com/{REPO}",
            "defaultBranch": "main",
            "canPush": True,
            "owner": "pixel-maker",
            "ownerType": "User",
            "private": False,
            "public": True,
        }
        self.assertEqual(self.read(), expected)
        self.github_repo(private=True, push=False)
        self.assertEqual(self.read(), {**expected, "canPush": False, "private": True, "public": False})
        self.assertEqual([call["args"][-1] for call in self.gh_calls()].count("graphql"), 2)

    def test_push_access_and_visibility_follow_graphql(self):
        self.github_repo()
        self.push_from_elsewhere()
        node = {"databaseId": 77, "nameWithOwner": REPO, "isEmpty": False, "defaultBranchRef": {"name": "main"},
                "owner": {"__typename": "User", "login": "pixel-maker"}}  # fmt: skip
        for permission, can in (("ADMIN", True), ("MAINTAIN", True), ("WRITE", True), ("TRIAGE", False)):
            self.answer({"data": {"viewer": VIEWER, "repository": {**node, "viewerPermission": permission}}})
            self.assertEqual(self.read()["canPush"], can, permission)
        self.answer({"data": {"viewer": VIEWER, "repository": {**node, "visibility": "INTERNAL"}}})
        self.assertEqual((self.read()["public"], self.read()["private"]), (False, False))

    def test_missing_and_no_access_are_missing(self):
        self.assertEqual(self.read(), {"state": "missing", "certain": True})
        self.github_repo(status=404)
        self.assertEqual(self.read(), {"state": "missing", "certain": True})
        for scopes in ("gist, public_repo, read:org", "repo:status", ""):
            self.fixture["scopes"] = scopes
            self.write_fixture()
            self.assertEqual(self.read(), {"state": "missing", "certain": False}, scopes)

    def test_partial_errors_rate_limits_and_odd_answers_are_never_missing(self):
        not_found = {"type": "NOT_FOUND", "path": ["repository"]}
        for body in (
            {"data": {"viewer": VIEWER, "repository": None}, "errors": [not_found, {"type": "FORBIDDEN"}]},
            {"data": {"viewer": VIEWER, "repository": None}, "errors": [{"type": "FORBIDDEN", "path": ["repository"]}]},
            {"data": {"viewer": VIEWER, "repository": None}, "errors": [{**not_found, "path": ["repository", "x"]}]},
            {"data": {"viewer": VIEWER, "repository": {"databaseId": 77}}, "errors": [not_found]},
            {"data": {"viewer": VIEWER, "repository": None}},
            {"data": None, "errors": [not_found]},
            {"data": {"viewer": VIEWER, "repository": None}, "errors": "NOT_FOUND"},
            [],
        ):
            self.answer(body)
            self.assertEqual(self.read(), {"state": "unknown", "status": 200}, body)
        self.answer({"data": None, "errors": [{"type": "RATE_LIMITED"}]}, headers=LIMITED)
        self.assertEqual(self.read(), {"state": "unknown", "status": 200, "retryAfter": 0})
        for status in (403, 429, 502):
            self.answer({"message": "slow down"}, status=status, headers={"retry-after": "30"})
            self.assertEqual(self.read(), {"state": "unknown", "status": status, "retryAfter": 30})
        self.fixture["graphql"][REPO] = {"broken": "connection reset"}
        self.write_fixture()
        self.assertEqual(self.read(), {"state": "unknown"})

    def test_another_signed_in_account_stops_the_read(self):
        self.github_repo()
        for viewer in ({"databaseId": 99, "login": ACCOUNT["login"]}, {**VIEWER, "login": "someone-else"}):
            self.answer({"data": {"viewer": viewer, "repository": None}, "errors": [{"type": "NOT_FOUND"}]})
            with self.assertRaises(publish_github.GitHubError) as caught:
                self.read()
            self.assertEqual(
                (caught.exception.code, caught.exception.message),
                ("GH_INACTIVE", "The active GitHub account changed. Review again."),
            )
        self.answer({"message": "Bad credentials"}, status=401)
        with self.assertRaises(publish_github.GitHubError) as caught:
            self.read()
        self.assertEqual(caught.exception.code, "GH_SIGNED_OUT")

    def test_renames_and_moves_are_followed_by_name_then_by_id(self):
        self.github_repo(full_name="pixel-maker/Renamed")
        self.assertEqual(self.read(expected_id=77)["fullName"], "pixel-maker/Renamed")
        moved = self.fixture["api"][f"repos/{REPO}"]
        self.github_repo("pixel-maker/Comet")
        self.fixture["api"]["repositories/77"] = self.fixture["api"]["repos/pixel-maker/Comet"]
        self.github_repo(number=88)
        found = self.read(expected_id=77)
        self.assertEqual((found["id"], found["fullName"]), (77, "pixel-maker/Comet"))
        self.assertEqual(self.read()["id"], 88)
        del self.fixture["api"]["repositories/77"]
        self.write_fixture()
        self.assertEqual(self.read(expected_id=77)["id"], 88, "a 404 by ID keeps the name's answer")
        self.fixture["scopes"] = "gist, public_repo"
        self.write_fixture()
        self.assertEqual(self.read(expected_id=77), {"state": "missing", "certain": False}, "it may be private")
        self.assertEqual(self.read()["id"], 88)
        self.fixture["scopes"] = "gist, repo"
        self.fixture["api"][f"repos/{REPO}"] = {"status": 404}
        self.write_fixture()
        self.assertEqual(self.read(expected_id=77), {"state": "missing", "certain": True})
        self.fixture["api"]["repositories/77"] = {"status": 403, "body": {}}
        self.write_fixture()
        self.assertEqual(self.read(expected_id=77), {"state": "unknown", "status": 403})
        self.fixture["api"]["repositories/77"] = {"status": 401, "body": {}}
        self.write_fixture()
        with self.assertRaises(publish_github.GitHubError) as caught:
            self.read(expected_id=77)
        self.assertEqual(caught.exception.code, "GH_SIGNED_OUT")
        self.fixture["api"]["repositories/77"] = moved
        self.fixture["api"]["repos/pixel-maker/Renamed"] = {"status": 404}
        self.write_fixture()
        self.assertEqual(
            self.read(expected_id=77), {"state": "missing", "certain": True}, "the ID's name is read with GraphQL too"
        )

    def test_an_empty_repository_names_the_branch_its_first_push_makes(self):
        self.github_repo(branch="trunk")
        self.assertEqual(self.read()["defaultBranch"], "trunk")
        self.assertEqual([call["args"][-1] for call in self.gh_calls()][-2:], ["graphql", f"repos/{REPO}"])
        self.push_from_elsewhere(ref="refs/heads/trunk")
        before = len(self.gh_calls())
        self.assertEqual(self.read()["defaultBranch"], "trunk")
        self.assertEqual([call["args"][-1] for call in self.gh_calls()[before:]], ["graphql"])
        self.github_repo(branch="--upload-pack=x")
        for empty in (True, False):
            self.answer({"data": {"viewer": VIEWER, "repository": {**self.node(), "isEmpty": empty}}})
            self.assertIsNone(self.read()["defaultBranch"], "a branch git could misread")

    def test_an_empty_repository_whose_branch_cannot_be_read_says_why(self):
        self.answer({"data": {"viewer": VIEWER, "repository": {**self.node(), "isEmpty": True}}})
        for status in (403, 429):
            self.fixture["api"][f"repos/{REPO}"] = {"status": status, "body": {}, "headers": {"retry-after": "30"}}
            self.write_fixture()
            self.assertEqual(self.read(), {"state": "unknown", "status": status, "retryAfter": 30})
        self.fixture["api"][f"repos/{REPO}"] = {"status": 401, "body": {}}
        self.write_fixture()
        with self.assertRaises(publish_github.GitHubError) as caught:
            self.read()
        self.assertEqual(caught.exception.code, "GH_SIGNED_OUT")

    def node(self):
        return {"databaseId": 77, "nameWithOwner": REPO, "isEmpty": False, "visibility": "PUBLIC",
                "viewerPermission": "WRITE", "owner": {"__typename": "User", "login": "pixel-maker"},
                "defaultBranchRef": None}  # fmt: skip
