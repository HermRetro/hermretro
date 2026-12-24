"""GitHub sign-in from the Share dialog: a scripted ``gh auth login`` prints, waits and ends as each test says."""

import json
import logging
import os
import signal
import sys
import threading
import time
import unittest
from unittest import mock

from backend.library.gateway import jobs
from backend.publish import publish_github
from backend.publish.gateway import share_rpcs, sign_in
from tests.support import isolated_home

CODE = "AB12-CD34"
OLD = f"! First copy your one-time code: {CODE}\n"
NEW = f"! One-time code ({CODE}) copied to clipboard\n"
OPEN = "Open this URL to continue in your web browser: https://github.com/login/device\n"
STORED = "! Authentication credentials saved in plain text\n"
WAIT = 20
FAKE_GH = """#!{python} -IBS
import json, os, signal, sys, time

folder = os.path.dirname(os.path.abspath(__file__))
plan = json.load(open(os.path.join(folder, "plan.json")))
args = sys.argv[1:]
with open(os.path.join(folder, "calls"), "a") as log:
    log.write(json.dumps({{"pid": os.getpid(), "args": args, "stdin": sys.stdin.read(),
                          "tokens": [name for name in ("GH_TOKEN", "GITHUB_TOKEN") if name in os.environ],
                          "config": os.environ.get("GH_CONFIG_DIR"), "prompt": os.environ.get("GH_PROMPT_DISABLED")}}) + "\\n")
if args[0] == "api":
    print("HTTP/2.0 %d Status\\n\\n%s" % (plan["status"], json.dumps(plan["body"])))
    sys.exit(plan["status"] != 200)
if plan.get("stubborn"):
    signal.signal(signal.SIGTERM, signal.SIG_IGN)
for piece in plan["print"]:
    sys.stderr.write(piece)
    sys.stderr.flush()
    time.sleep(0.02)
while not os.path.exists(os.path.join(folder, "finish")):
    time.sleep(0.02)
sys.stderr.write(plan.get("last", ""))
sys.exit(plan.get("exit", 0))
"""


class SignInTests(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.bin = self.home.base / "bin"
        self.bin.mkdir()
        self.gh = self.bin / "gh"
        self.gh.write_text(FAKE_GH.format(python=sys.executable))
        self.gh.chmod(0o755)
        self.enterContext(mock.patch.object(publish_github, "find_gh", lambda: str(self.gh)))
        self.enterContext(mock.patch("backend.hermes.host.serves_studio", return_value=True))
        self.addCleanup(sign_in._drop)
        self.rpc = share_rpcs.rpc_game_share_setup(None)
        self.plan(print=[NEW, OPEN])

    def plan(self, *, status=401, body=None, **login):
        text = json.dumps({"status": status, "body": body, **login})
        (self.bin / "plan.json").write_text(text)

    def account(self):
        self.plan(status=200, body={"login": "pixel-maker", "id": 4242})

    def logins(self):
        calls = [json.loads(line) for line in (self.bin / "calls").read_text().splitlines()]
        return [call for call in calls if call["args"][0] == "auth"]

    def start(self):
        answer = self.rpc({"action": "signIn"})
        self.assertTrue(answer["ok"], answer)
        return answer["signIn"]

    def status(self, handle):
        return self.rpc({"action": "signInStatus", "signIn": handle})

    def until(self, handle, met):
        deadline = time.monotonic() + WAIT
        while not met(answer := self.status(handle)):
            self.assertLess(time.monotonic(), deadline, answer)
            time.sleep(0.01)
        return answer

    def prompted(self, handle):
        return self.until(handle, lambda answer: "code" in answer)

    def ended(self, handle):
        (self.bin / "finish").touch()
        return self.until(handle, lambda answer: answer["state"] != "waiting")

    def assertGone(self, pid):
        with self.assertRaises(ProcessLookupError):
            os.kill(pid, 0)

    def test_both_wordings_give_the_code_even_in_pieces(self):
        for pieces in ([OLD, OPEN], [NEW, OPEN], [NEW[:20], NEW[20:24], NEW[24:], OPEN]):
            with self.subTest(pieces=pieces):
                self.plan(print=pieces)
                answer = self.prompted(self.start())
                self.assertEqual(
                    answer, {"ok": True, "state": "waiting", "code": CODE, "url": "https://github.com/login/device"}
                )

    def test_gh_runs_its_own_web_login_with_the_users_configuration_and_no_inherited_account(self):
        with mock.patch.dict(os.environ, {"GH_TOKEN": "x", "GITHUB_TOKEN": "x", "GH_CONFIG_DIR": "/users/own"}):
            self.prompted(self.start())
        (login,) = self.logins()
        self.assertEqual(login["args"], ["auth", "login", "--hostname", "github.com", "--web"])
        self.assertEqual(
            (login["stdin"], login["tokens"], login["config"], login["prompt"]), ("", [], "/users/own", "1")
        )

    def test_success_and_failure_drop_the_code(self):
        for code, state in ((0, "done"), (1, "failed")):
            with self.subTest(exit=code):
                self.plan(print=[OLD, OPEN], exit=code)
                handle = self.start()
                self.prompted(handle)
                self.assertEqual(self.ended(handle), {"ok": True, "state": state, "plainText": False})
                self.assertIsNone(sign_in._current._code)
                (self.bin / "finish").unlink()

    def test_plain_text_storage_is_reported(self):
        self.plan(print=[NEW, OPEN], last=STORED)
        self.assertEqual(self.ended(self.start()), {"ok": True, "state": "done", "plainText": True})

    def test_output_longer_than_a_pipe_buffer_is_drained(self):
        self.plan(print=[NEW, OPEN, "x" * 200_000, "\n" + "y\n" * 100_000], last=STORED)
        self.assertEqual(self.ended(self.start()), {"ok": True, "state": "done", "plainText": True})

    def test_an_active_account_starts_nothing_and_ends_a_waiting_sign_in(self):
        waiting = self.start()
        self.prompted(waiting)
        self.account()
        self.assertEqual(self.rpc({"action": "signIn"}), {"ok": True, "signedIn": True})
        (login,) = self.logins()
        self.assertGone(login["pid"])
        self.assertEqual(self.status(waiting)["state"], "gone")

    def test_github_not_answering_starts_nothing(self):
        self.plan(status=503)
        answer = self.rpc({"action": "signIn"})
        self.assertEqual((answer["ok"], answer["code"]), (False, "GITHUB_UNAVAILABLE"))
        self.assertEqual(self.logins(), [])

    def test_a_missing_gh_is_the_usual_error(self):
        with mock.patch.object(publish_github, "find_gh", lambda: None):
            answer = self.rpc({"action": "signIn"})
        self.assertEqual((answer["ok"], answer["code"]), (False, "GH_MISSING"))

    def test_two_clicks_at_once_leave_one_child(self):
        answers = []
        clicks = [threading.Thread(target=lambda: answers.append(self.start())) for _ in range(2)]
        for click in clicks:
            click.start()
        for click in clicks:
            click.join(WAIT)
        states = sorted(self.status(handle)["state"] for handle in answers)
        self.assertEqual(states, ["gone", "waiting"])
        winner = next(handle for handle in answers if self.status(handle)["state"] == "waiting")
        self.prompted(winner)
        alive = sign_in._current._child.pid
        for login in self.logins():
            if login["pid"] != alive:
                self.assertGone(login["pid"])

    def test_a_second_window_takes_over_and_the_first_sees_gone(self):
        first = self.start()
        self.prompted(first)
        second = self.start()
        self.assertNotEqual(first, second)
        self.assertEqual(self.status(first), {"ok": True, "state": "gone"})
        self.assertGone(self.logins()[0]["pid"])
        self.assertTrue(self.rpc({"action": "cancelSignIn", "signIn": first})["ok"])
        self.assertEqual(self.prompted(second)["code"], CODE)

    def test_an_unknown_handle_reads_and_cancels_nothing(self):
        waiting = self.start()
        self.prompted(waiting)
        for handle in (None, "", "0" * 32, 7, ["x"]):
            self.assertEqual(self.status(handle), {"ok": True, "state": "gone"})
            self.rpc({"action": "cancelSignIn", "signIn": handle})
        self.assertEqual(self.status(waiting)["state"], "waiting")

    def test_cancel_ends_and_reaps_the_child(self):
        handle = self.start()
        self.prompted(handle)
        self.assertEqual(self.rpc({"action": "cancelSignIn", "signIn": handle}), {"ok": True})
        self.assertGone(self.logins()[0]["pid"])
        self.assertEqual(self.status(handle), {"ok": True, "state": "gone"})

    def test_a_child_that_ignores_terminate_is_killed(self):
        self.plan(print=[NEW, OPEN], stubborn=True)
        handle = self.start()
        self.prompted(handle)
        child = sign_in._current._child
        with mock.patch.object(sign_in, "TERMINATE_WAIT", 0.2):
            self.rpc({"action": "cancelSignIn", "signIn": handle})
        self.assertEqual(child.returncode, -signal.SIGKILL)
        self.assertGone(child.pid)

    def test_a_sign_in_nobody_finishes_ends_by_itself(self):
        with mock.patch.object(sign_in, "LIFETIME", 0.5):
            handle = self.start()
        answer = self.until(handle, lambda answer: answer["state"] != "waiting")
        self.assertEqual(answer["state"], "failed")

    def test_the_code_reaches_no_log_job_or_event(self):
        records = []
        handler = logging.Handler()
        handler.emit = lambda record: records.append(record.getMessage())
        root, level = logging.getLogger(), logging.getLogger().level
        root.addHandler(handler)
        root.setLevel(logging.DEBUG)
        self.addCleanup(root.setLevel, level)
        self.addCleanup(root.removeHandler, handler)
        known = dict(jobs._jobs)
        with mock.patch("backend.hermes.api.broadcast") as broadcast:
            handle = self.start()
            self.prompted(handle)
            self.ended(handle)
        self.assertNotIn(CODE, "\n".join(records))
        self.assertEqual(jobs._jobs, known)
        broadcast.assert_not_called()


if __name__ == "__main__":
    unittest.main()
