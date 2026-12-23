"""Only a matching continuation in the same activation can reach a device handler."""

import unittest
from types import SimpleNamespace

from backend.hermes.dispatch import Approvals


def call(label="a", session="chat", identity="one"):
    return SimpleNamespace(
        tool_name="chromatic_flash", session_id=session, tool_call_id=identity, args={"label": label}
    )


class Dispatch(unittest.TestCase):
    def test_changed_arguments_session_or_call_cannot_spend_the_original_request(self):
        for other in (call("b"), call(session="other"), call(identity="two")):
            with self.subTest(other=other):
                approvals = Approvals()
                approvals.proposed(call())
                with approvals.executing(other) as allowed:
                    self.assertFalse(allowed)

    def test_a_finished_denied_or_reloaded_call_cannot_dispatch(self):
        old, new = Approvals(), Approvals()
        old.proposed(call())
        with new.executing(call()) as allowed:
            self.assertFalse(allowed)
        old.finished(call())
        with old.executing(call()) as allowed:
            self.assertFalse(allowed)

    def test_only_one_matching_handler_may_run_while_hermes_forwards(self):
        approvals = Approvals()
        request = call()
        approvals.proposed(request)

        def consume(label="a"):
            return approvals.consume(request.tool_name, {"label": label}, request.session_id)

        self.assertFalse(consume())
        with approvals.executing(request) as allowed:
            self.assertTrue(allowed)
            self.assertFalse(consume("b"))
            self.assertTrue(consume())
            self.assertFalse(consume())
            again = call(identity="two")
            approvals.proposed(again)
            with approvals.executing(again) as concurrent:
                self.assertFalse(concurrent)
        self.assertFalse(consume())
        with approvals.executing(request) as reused:
            self.assertFalse(reused)

    def test_failed_continuation_expires_even_if_handler_never_ran(self):
        approvals = Approvals()
        request = call()
        approvals.proposed(request)
        with self.assertRaises(TimeoutError), approvals.executing(request) as allowed:
            self.assertTrue(allowed)
            raise TimeoutError
        self.assertFalse(approvals.consume(request.tool_name, request.args, request.session_id))
