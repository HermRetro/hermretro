"""Sparse Guided reminders travel on existing results in the parent request only."""

import json
import unittest
from unittest.mock import patch

from backend.build import modes
from backend.hermes import catalog, stage_context
from backend.library import Access
from backend.system import engines
from tests.backend.hermes.test_stage_context import STAGES, turn

PLAN = {**STAGES, "guided": True, "openTopics": ["Flight feel", "Course design"], "required": ["playtest"]}


def tool(identifier, name, content='{"ok":true}', **args):
    start, result = turn(identifier, name, **args)
    result["content"] = content
    return [start, result]


class DecisionCues(unittest.TestCase):
    def test_first_success_per_turn_only_keeps_the_prefix_and_original_data(self):
        history = [
            *tool("prior", "chromatic_rom_build"),
            {"role": "user", "content": "Approved: brief."},
            *tool("read", "read_file"),
            *tool("empty", "chromatic_project_script", '{"ok":true,"changed":[]}'),
            *tool("source", "chromatic_project_script", '{"ok":true,"changed":["src/main.c"]}'),
            *tool("bad", "chromatic_asset_import", '{"error":"Bad dimensions"}'),
            *tool("draw", "tool_call", calls=[{"name": "read_file"}, {"name": "chromatic_asset_import"}]),
        ]
        original = json.dumps(history)
        first = stage_context.decision_cues(history, PLAN)
        self.assertEqual(json.dumps(history), original)
        self.assertEqual(history[:-1], first[:-1])
        self.assertIn("drafts", json.loads(first[-1]["content"])["guided"])
        later = [
            *history,
            *tool("another", "vision_analyze", "Blue ponds"),
            *tool("failed", "chromatic_rom_build", '{"structuredContent":{"success":false}}'),
            *tool("built", "chromatic_rom_build", '{"success":true,"iterationNotice":"Verify"}'),
            *tool("again", "chromatic_rom_build"),
        ]
        sent = stage_context.decision_cues(later, PLAN)
        self.assertEqual(sent[: len(history)], first)
        self.assertEqual(len(sent), len(later))
        self.assertEqual(
            [i for i, item in enumerate(sent) if "guided" in item.get("content", "")], [len(first) - 1, len(sent) - 3]
        )
        built = json.loads(sent[-3]["content"])
        self.assertIn("unfinished", built["guided"])
        self.assertIn("play", built["guided"])
        self.assertEqual(built["iterationNotice"], "Verify")
        after = [*later, {"role": "user", "content": "Change the wind."}]
        self.assertIs(stage_context.decision_cues(after, PLAN), after)

    def test_native_blocks_preserve_images_and_skip_errors(self):
        images = {"type": "image", "source": {"data": "pixels"}}

        def pair(ident, failed):
            return [
                {
                    "role": "assistant",
                    "content": [{"type": "tool_use", "id": ident, "name": "vision_analyze", "input": {}}],
                },
                {
                    "role": "user",
                    "content": [
                        {
                            "type": "tool_result",
                            "tool_use_id": ident,
                            "is_error": failed,
                            "content": [images, {"type": "text", "text": "Painted a reed."}],
                        }
                    ],
                },
            ]

        history = [*pair("bad", True), *pair("art", False)]
        sent = stage_context.decision_cues(history, PLAN)
        self.assertEqual(sent[:-1], history[:-1])
        result = sent[-1]["content"][0]["content"]
        self.assertEqual(result[0], images)
        self.assertIn("Painted a reed.\n[HermRetro]", result[1]["text"])
        self.assertEqual(history[-1]["content"][0]["content"][1]["text"], "Painted a reed.")

    def test_responses_only_suggest_the_outstanding_decision(self):
        history = [
            {"type": "function_call", "call_id": "play", "name": "chromatic_web_build", "arguments": "{}"},
            {"type": "function_call_output", "call_id": "play", "output": '{"success":true}'},
        ]
        sample = stage_context.decision_cues(history, {**PLAN, "openTopics": []})
        self.assertIn("unfinished", sample[-1]["output"])
        self.assertNotIn("open choices", sample[-1]["output"])
        decision = stage_context.decision_cues(history, {**PLAN, "delegated": ["level"]})
        self.assertIn("open choices", decision[-1]["output"])
        self.assertNotIn("unfinished", decision[-1]["output"])
        for changes in (
            {"held": True},
            {"closed": True},
            {"finish": True},
            {"approved": []},
            {"openTopics": [], "delegated": ["level"]},
            {"openTopics": [], "required": []},
        ):
            self.assertIs(stage_context.decision_cues(history, {**PLAN, **changes}), history)

    def test_all_engines_scope_reminders_to_the_parent_guided_request(self):
        history = tool("art", "chromatic_asset_import")
        for engine in engines.ENGINES:
            for mode, child in ((modes.GUIDED, False), (modes.BUILD, False), (modes.GUIDED, True)):
                with self.subTest(engine=engine, mode=mode, child=child):
                    access = Access(engine, mode=mode, stages=PLAN, child=child)
                    with patch.object(catalog, "_policy", return_value=access):
                        sent = catalog.request({"messages": history}, session_id="s")["request"]
                    self.assertEqual("guided" in sent["messages"][-1]["content"], mode == modes.GUIDED and not child)
        self.assertNotIn("guided", history[-1]["content"])
