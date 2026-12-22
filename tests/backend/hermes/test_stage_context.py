import json
import unittest
from unittest.mock import patch

from backend.build import modes
from backend.hermes import catalog, scope, stage_context
from backend.library import Access
from backend.system import engines

LONG = "x" * 5000
STAGES = {"approved": ["brief", "style"], "delegated": [], "closed": False}


def call(identifier, tool, **arguments):
    return {"id": identifier, "type": "function", "function": {"name": tool, "arguments": json.dumps(arguments)}}


def turn(identifier, tool, **arguments):
    return [
        {
            "role": "assistant",
            "content": f"Doing {identifier}",
            "reasoning_details": [{"text": LONG}],
            "tool_calls": [call(identifier, tool, **arguments)],
        },
        {"role": "tool", "tool_call_id": identifier, "content": LONG},
    ]


HISTORY = [
    {"role": "system", "content": LONG},
    {"role": "user", "content": LONG},
    *turn("guide", "skill_view", name="hermretro:pixel-art"),
    *turn("draw", "write_file", path="/game/art/draw.py", content=LONG),
    *turn("card", "tool_call", calls=[{"name": "chromatic_plan_review", "arguments": {"stage": "style"}}]),
    *turn("ahead", "read_file", path="/game/src/main.c"),
]
APPROVED = {"role": "user", "content": "Approved: style (Dusk)."}


class StageContext(unittest.TestCase):
    def test_an_approval_clears_the_work_before_its_card_and_keeps_everything_since(self):
        history = [*HISTORY, APPROVED, *turn("next", "read_file", path="/game/src/main.c")]
        before = json.dumps(history)
        short = stage_context.trim(history, STAGES)
        self.assertEqual(json.dumps(history), before)
        self.assertEqual(short[:2], history[:2])
        self.assertEqual(short[3], history[3])
        self.assertEqual(short[4]["content"], "Doing draw")
        self.assertNotIn("reasoning_details", short[4])
        arguments = json.loads(short[4]["tool_calls"][0]["function"]["arguments"])
        self.assertEqual(arguments["path"], "/game/art/draw.py")
        self.assertLess(len(arguments["content"]), 200)
        self.assertEqual(short[5]["tool_call_id"], "draw")
        self.assertLess(len(short[5]["content"]), 100)
        self.assertEqual(short[6:], history[6:])

    def test_nothing_changes_until_the_user_answers_or_when_only_the_brief_is_settled(self):
        self.assertEqual(stage_context.trim(HISTORY, STAGES), HISTORY)
        waiting = [*HISTORY, APPROVED]
        self.assertEqual(stage_context.trim(waiting, {**STAGES, "approved": ["brief"]}), waiting)

    def test_later_messages_never_change_what_was_already_sent(self):
        sent = [*HISTORY, APPROVED]
        first = stage_context.trim(sent, STAGES)
        later = stage_context.trim([*sent, *turn("more", "read_file"), {"role": "user", "content": "Go on"}], STAGES)
        self.assertEqual(later[: len(first)], first)

    def test_responses_items_keep_their_reasoning(self):
        history = [
            {"type": "reasoning", "encrypted_content": LONG},
            {"type": "function_call", "call_id": "a", "name": "write_file", "arguments": json.dumps({"content": LONG})},
            {"type": "function_call_output", "call_id": "a", "output": LONG},
            {
                "type": "function_call",
                "call_id": "b",
                "name": "chromatic_plan_review",
                "arguments": json.dumps({"stage": "style"}),
            },
            {"type": "function_call_output", "call_id": "b", "output": "{}"},
            APPROVED,
        ]
        short = stage_context.trim(history, STAGES)
        self.assertEqual(short[0], history[0])
        self.assertLess(len(json.dumps(short[1:3])), 500)
        self.assertEqual(short[3:], history[3:])

    def test_native_blocks_drop_old_thinking_and_images(self):
        def use(identifier, name, **arguments):
            return [
                {"type": "thinking", "thinking": LONG, "signature": "s"},
                {"type": "tool_use", "id": identifier, "name": name, "input": arguments},
            ]

        def result(identifier, content):
            return {"role": "user", "content": [{"type": "tool_result", "tool_use_id": identifier, "content": content}]}

        history = [
            {"role": "user", "content": [{"type": "text", "text": "Make a game"}]},
            {"role": "assistant", "content": use("a", "vision_analyze", question=LONG)},
            result("a", [{"type": "image", "source": LONG}]),
            {"role": "assistant", "content": use("b", "chromatic_plan_review", stage="style")},
            result("b", "{}"),
        ]
        self.assertEqual(stage_context.trim(history, STAGES), history)
        history.append({"role": "user", "content": [{"type": "text", "text": "Approved: style (Dusk)."}]})
        short = stage_context.trim(history, STAGES)
        self.assertEqual([part["type"] for part in short[1]["content"]], ["tool_use"])
        self.assertLess(len(json.dumps(short[1:3])), 500)
        self.assertEqual(short[3:], history[3:])

    def test_only_a_guided_chat_is_trimmed(self):
        request = {"messages": [*HISTORY, APPROVED]}

        def sent(mode, stages):
            with patch.object(scope, "current", return_value=Access(engines.MODRETRO, mode=mode, stages=stages)):
                return catalog.request(request, session_id="s")["request"]["messages"]

        self.assertEqual(sent(modes.BUILD, None), request["messages"])
        self.assertEqual(sent(modes.UNATTENDED, None), request["messages"])
        self.assertNotEqual(sent(modes.GUIDED, STAGES), request["messages"])


if __name__ == "__main__":
    unittest.main()
