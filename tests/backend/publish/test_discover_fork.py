"""Run the real account checks around a simulated fork request. No CLI or network."""

import threading
import unittest
from concurrent.futures import ThreadPoolExecutor
from unittest import mock

from backend.publish import publish_github
from backend.publish.gateway import discover, discover_fork
from tests.backend.publish.publish_fakes import ACCOUNT
from tests.support import isolated_home


class DiscoverFork(unittest.TestCase):
    def setUp(self):
        isolated_home(self)
        self.enterContext(mock.patch.object(discover_fork, "_PENDING", {}))
        self.enterContext(mock.patch.object(publish_github, "find_gh", return_value="fake-gh"))
        self.enterContext(mock.patch.object(publish_github, "_api", side_effect=self.api))
        self.user_reads = self.posts = 0
        self.fail_read = {}
        self.visible = False
        self.answer = 202
        self.account = publish_github.identity()

    def api(self, gh, path, managed, *, method="GET", **options):
        if path == "user":
            self.user_reads += 1
            return self.fail_read.get(self.user_reads, 200), {}, ACCOUNT
        if path == "repos/pixel-maker/discover":
            if not self.visible:
                return 404, {}, {}
            return (
                200,
                {},
                {
                    "full_name": "pixel-maker/discover",
                    "owner": ACCOUNT,
                    "private": False,
                    "fork": True,
                    "permissions": {"push": True},
                    "parent": {"full_name": discover.UPSTREAM},
                },
            )
        self.assertEqual((method, path), ("POST", "repos/HermRetro/discover/forks"))
        self.posts += 1
        if self.answer is None:
            raise publish_github.GitHubError("GITHUB_UNAVAILABLE", "Lost reply")
        return self.answer, {}, {}

    def attempt(self):
        try:
            return discover_fork.ensure(self.account, discover.UPSTREAM)["full_name"]
        except publish_github.GitHubError as error:
            return error.code

    def test_account_check_before_dispatch_fails_then_retry_can_create(self):
        # identity, GET pre/post, POST pre/post
        self.fail_read[4] = 503
        self.assertEqual(self.attempt(), "GITHUB_UNAVAILABLE")
        self.assertEqual(self.posts, 0)
        self.assertEqual(self.attempt(), "FORK_PENDING")
        self.assertEqual(self.posts, 1)

    def test_account_error_after_accepted_post_never_reissues_it(self):
        self.fail_read[5] = 403
        self.assertEqual(self.attempt(), "GITHUB_UNAVAILABLE")
        self.assertEqual(self.posts, 1)
        self.assertEqual(self.attempt(), "FORK_PENDING")
        self.assertEqual(self.posts, 1)
        self.visible = True
        self.assertEqual(self.attempt(), "pixel-maker/discover")
        self.assertEqual(self.posts, 1)

    def test_definite_post_refusal_allows_a_later_retry(self):
        self.answer = 403
        self.assertEqual(self.attempt(), "GITHUB_UNAVAILABLE")
        self.answer = 202
        self.assertEqual(self.attempt(), "FORK_PENDING")
        self.assertEqual(self.posts, 2)

    def test_lost_response_only_rechecks_the_fork(self):
        self.answer = None
        self.assertEqual(self.attempt(), "GITHUB_UNAVAILABLE")
        self.assertEqual(self.attempt(), "FORK_PENDING")
        self.assertEqual(self.posts, 1)

    def test_two_games_cannot_act_on_the_same_stale_miss(self):
        lookup, resume, contended = threading.Event(), threading.Event(), threading.Event()
        reads = []
        state = discover_fork._Fork()
        lock = state.lock

        class ObservedLock:
            def __enter__(self):
                if not lock.acquire(blocking=False):
                    contended.set()
                    lock.acquire()

            def __exit__(self, *exc):
                lock.release()

        state.lock = ObservedLock()
        discover_fork._PENDING[self.account.id, discover.UPSTREAM] = state

        def api(*args, **kwargs):
            reply = self.api(*args, **kwargs)
            if args[1] == "repos/pixel-maker/discover":
                reads.append((threading.get_ident(), reply[0]))
                if not lookup.is_set():
                    lookup.set()
                    self.assertTrue(resume.wait(10))
            if kwargs.get("method") == "POST":
                self.visible = True
            return reply

        with mock.patch.object(publish_github, "_api", side_effect=api), ThreadPoolExecutor(2) as pool:
            one = pool.submit(self.attempt)
            try:
                self.assertTrue(lookup.wait(5))
                two = pool.submit(self.attempt)
                self.assertTrue(contended.wait(5), "The second game must wait before reading the fork")
                self.assertEqual(len(reads), 1)
            finally:
                resume.set()
            self.assertEqual(one.result(), "pixel-maker/discover")
            self.assertEqual(two.result(), "pixel-maker/discover")
        self.assertEqual(self.posts, 1)
        self.assertEqual([status for _, status in reads], [404, 200, 200])
        self.assertEqual(reads[0][0], reads[1][0])
        self.assertNotEqual(reads[0][0], reads[2][0])
