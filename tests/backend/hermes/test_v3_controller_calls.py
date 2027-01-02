"""The bridge may recover one unambiguous step before its ordinary authorization and schema checks."""

import json
import unittest
from dataclasses import replace
from pathlib import Path
from unittest.mock import patch

from backend.hermes import scope, runtime_requests
from backend.library import Access
from backend.system import engines


class ControllerCalls(unittest.TestCase):
    def setUp(self):
        self.access = Access(engines.HERMRETRO, Path("/games/one"))
        self.actions = {"inputs": "a:2 -:57", "includeImages": False, "debug": {"variableNames": ["g_state"]}}
        self.step = {"name": "chromatic_emulator_step", "arguments": self.actions}
        self.text = json.dumps([self.step])

    def normalize(self, args, access=None):
        with patch.object(scope, "current", return_value=access or self.access):
            return runtime_requests.request("tool_call", args, "chat", None)

    def test_one_request_before_authorization_without_mutating_or_redispatching(self):
        for text in (self.text, " " + self.text + " } ", self.text + "}"):
            original = {"calls": text}
            received = self.normalize(original)
            self.assertEqual(received, {"calls": [self.step]})
            self.assertEqual(original, {"calls": text})
            self.assertIs(self.normalize(received), received)
            self.assertFalse(scope.permitted(self.access, "tool_call", original))
            self.assertTrue(scope.permitted(self.access, "tool_call", received))
            self.assertEqual(scope.wrapped(received), (self.step["name"], self.actions))

    def test_unsupported_bindings_and_denied_requests_are_unchanged(self):
        request = {"calls": self.text + "}"}
        for access in (
            Access(),
            Access(engines.HERMRETRO),
            replace(self.access, child=True),
            replace(self.access, engine=engines.ORIGINAL),
            replace(self.access, engine=engines.ORIGINAL),
        ):
            self.assertIs(self.normalize(request, access), request)
        with patch.object(scope, "permitted", return_value=False):
            self.assertIs(self.normalize(request), request)

    def test_never_guess_between_duplicates_extra_data_or_multiple_actions(self):
        for text in (
            self.text + "}}",
            self.text + ",",
            self.text + self.text,
            self.text + " junk",
            self.text[:-1],
            self.text.replace('"name":', '"name": "chromatic_play", "name":'),
            self.text.replace('"inputs":', '"inputs": "a:3", "inputs":'),
            self.text.replace('"variableNames":', '"variableNames": [], "variableNames":'),
            " " * 8192 + self.text,
            "[" * 1500 + "]" * 1500,
            "[]",
            "null",
            "{}",
            json.dumps(self.text),
            json.dumps([self.step, self.step]),
            json.dumps([{**self.step, "path": "here"}]),
        ):
            request = {"calls": text}
            self.assertIs(self.normalize(request), request)
        request = {"calls": self.text, "name": self.step["name"]}
        self.assertIs(self.normalize(request), request)

    def test_never_promote_other_tools_or_changed_argument_shapes(self):
        for name in ("chromatic_play", "chromatic_project_script", "patch", "chromatic_game_info", "tool_call"):
            request = {"calls": json.dumps([{**self.step, "name": name}])}
            self.assertIs(self.normalize(request), request)
        for changes in (
            {"romPath": "other.gb"},
            {"inputs": []},
            {"inputs": "a:1\x00"},
            {"inputs": "\ud800"},
            {"includeImages": 1},
            {"debug": {"variableNames": [1]}},
            {"debug": {"variableNames": ["hp"] * 33}},
            {"debug": {"variableNames": ["constructor"]}},
            {"debug": {"variableNames": [], "scene": True}},
            {"inputs": float("nan")},
            {"inputs": float("inf")},
            {"inputs": "a" * 4097},
        ):
            call = {**self.step, "arguments": {**self.actions, **changes}}
            request = {"calls": json.dumps([call])}
            self.assertIs(self.normalize(request), request)
