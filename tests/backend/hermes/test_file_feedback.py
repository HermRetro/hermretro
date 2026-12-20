"""The model can recover every read from its current context, including after compaction."""

import json
import unittest
from unittest.mock import patch

from backend.hermes import catalog, file_feedback
from backend.system import engines


def pair(name, value, identifier="one", path="a.c"):
    return [
        {
            "role": "assistant",
            "tool_calls": [{"id": identifier, "function": {"name": name, "arguments": json.dumps({"path": path})}}],
        },
        {"role": "tool", "tool_call_id": identifier, "content": value},
    ]


class FileFeedback(unittest.TestCase):
    def test_only_identical_reads_with_the_original_still_in_context(self):
        raw = json.dumps({"content": "x" * 1500})
        changed = json.dumps({"content": "y" * 1500})
        first = pair("read_file", raw)
        second = pair("read_file", raw, "two")
        rest = pair("read_file", raw, "three", "b.c") + pair("read_file", changed, "four")
        messages = first + second + rest
        result = file_feedback.compact(messages)
        self.assertEqual(result[:2], first)
        self.assertIn("unchanged", result[3]["content"])
        self.assertEqual(result[4:], rest)
        self.assertEqual(file_feedback.compact(second), second)
        self.assertEqual(messages[3]["content"], raw)

    def test_patch_locations_keep_lint_and_session_keeps_original(self):
        diff = "--- a/a.c\n+++ b/a.c\n@@ -1 +3 @@\n+" + "x" * 600
        data = {
            "success": True,
            "diff": diff,
            "files_modified": ["a.c"],
            "resolved_path": "a.c",
            "lint": {"status": "ok"},
        }
        raw = json.dumps(data)
        messages = pair("patch", raw)
        with patch.object(catalog, "_policy", return_value=(engines.HERMRETRO, True)):
            model = catalog.request({"messages": messages})["request"]["messages"]
        summary = json.loads(model[1]["content"])
        self.assertEqual(summary["changes"], {"hunks": 1, "startLines": [3]})
        self.assertEqual(summary["lint"], data["lint"])
        self.assertLess(len(model[1]["content"]), len(raw) // 3)
        self.assertEqual(messages[1]["content"], raw)
        for change in ({"success": False}, {"files_modified": ["a", "b"]}, {"error": "failed"}, {"warning": "inspect"}):
            original = pair("patch", json.dumps({**data, **change}))
            self.assertEqual(file_feedback.compact(original), original)
        with patch.object(catalog, "_policy", return_value=(engines.SCRATCH, False)):
            self.assertEqual(catalog.request({"messages": messages})["request"]["messages"], messages)

    def test_responses_and_content_blocks_keep_unrelated_results(self):
        raw = json.dumps({"content": "z" * 900})
        options = {"path": "a.c"}
        calls = [
            {"type": "function_call", "name": "read_file", "call_id": "a", "arguments": options},
            {"type": "function_call_output", "call_id": "a", "output": raw},
        ]
        blocks = [
            {"role": "assistant", "content": [{"type": "tool_use", "name": "read_file", "id": "b", "input": options}]},
            {"role": "user", "content": [{"type": "tool_result", "tool_use_id": "b", "content": raw}]},
        ]
        self.assertIn("unchanged", file_feedback.compact(calls + blocks)[-1]["content"][0]["content"])
        self.assertIn("unchanged", file_feedback.compact(blocks + calls)[-1]["output"])
        self.assertEqual(file_feedback.compact(calls + pair("another", raw)), calls + pair("another", raw))
