import json
import unittest
from unittest.mock import patch

from backend.build import modes
from backend.hermes import catalog, file_feedback, scope, stage_context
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
    *turn("draw", "write_file", path="/game/art/draw.py", content=LONG + "x" * 1000),
    *turn("card", "tool_call", calls=[{"name": "chromatic_plan_review", "arguments": {"stage": "style"}}]),
    *turn("ahead", "read_file", path="/game/src/main.c"),
]
APPROVED = {"role": "user", "content": "Approved: style (Dusk)."}

SESSION = "/game/artifacts/playtests/session-1"
SPAN = {"recordingPath": SESSION, "branchId": "branch-0001", "fromActionIndex": 4, "toActionIndex": 9}
PLAYED = {
    "result": "Completed (frame: 60).",
    "structuredContent": {
        "romSha256": "a" * 64,
        "frame": 60,
        "activeButtons": ["right"],
        "samples": [{"frame": 60, "path": f"{SESSION}/frames/b.png"}],
        "recordingSpan": SPAN,
        "genuineEmulatorFrames": True,
    },
    "images": [{"file": "MEDIA:/frames/sheet.png"}],
    "hermretroContext": {"recording": SESSION},
}
DETAILS = {
    "runtime": {"name": "PyBoy"},
    "clock": {"mode": "paused"},
    "recording": {"recordingPath": SESSION},
    "execution": {"status": "completed", "recordingSpan": SPAN},
    "contactSheet": {"tiles": [{"sha256": "b" * 64, "x": 20}]},
}


def played():
    """The reply ModRetro's emulator_step gives, which PLAYED is the useful part of."""
    reply = json.loads(json.dumps(PLAYED))
    reply["structuredContent"] |= DETAILS
    reply["structuredContent"]["samples"][0] |= {
        "width": 160,
        "height": 144,
        "sha256": "b" * 64,
        "rgbaSha256": "c" * 64,
    }
    reply["structuredContent"]["recordingSpan"]["prefixPin"] = {"eventDigest": "d" * 64}
    return {"type": "text", "text": json.dumps(reply)}


PICTURE = {"type": "image_url", "image_url": {"url": "data:image/png;base64,AAAA"}}
ARCHIVED = [
    {"type": "text", "text": "[screenshot removed to save context]"},
    {"type": "text", "text": "full result: ~/.hermes/cache/pruned/step.json"},
]


class StageContext(unittest.TestCase):
    def test_live_picks_trim_large_settled_recipes_only_after_a_reply(self):
        rows = "/".join(["0212" * 6] * 20)
        calls = turn(
            "map",
            "chromatic_plan_ask",
            topics=["Flight"],
            bases=["tiles:8 art/map.png"],
            choices=[["Reef|Chase|" + rows, "Coast|Glide|" + rows[::-1]]],
        )
        calls[1]["content"] = '{"ok":true}'
        plan = {**STAGES, "live": True, "approved": [], "decisions": [{"subject": "Flight"}]}
        history = [*calls, {"role": "user", "content": "My picks\\n1. Coast"}]
        self.assertEqual(stage_context.trim(calls, plan), calls)
        self.assertEqual(stage_context.trim(history, {**plan, "subjects": ["Flight"]}), history)
        self.assertEqual(stage_context.trim(history, {**plan, "decisions": []}), history)
        sent = stage_context.trim(history, plan)
        self.assertIn("Coast|Glide|[24×20 tiles archived]", sent[0]["tool_calls"][0]["function"]["arguments"])
        self.assertEqual(sent[1:], history[1:])

    def test_approved_brief_can_retire_the_opening_grids_as_soon_as_the_art_is_saved(self):
        pixels = "/".join([".012" * 6] * 22)
        calls = turn(
            "design",
            "chromatic_plan_ask",
            questions=["Rival?"],
            bases=["colors:123,456,abc"],
            choices=[["Owl|Turns|" + pixels, "Jay|Sprints|" + pixels[::-1]]],
        )
        calls[1]["content"] = '{"ok":true}'
        brief = turn("brief", "chromatic_plan_review", stage="brief", brief={"topics": ["Track"]})
        brief[1]["content"] = '{"ok":true}'
        history = [*calls, {"role": "user", "content": "Owl"}, *brief, {"role": "user", "content": "Approved: brief."}]
        handoff = {**STAGES, "approved": ["brief"], "decisions": [{"asset": "art/guided/owl.png"}]}
        self.assertEqual(stage_context.trim(history, STAGES), history)
        self.assertEqual(stage_context.trim(history, {**handoff, "approved": []}), history)
        self.assertEqual(stage_context.trim(history[:-1], handoff), history[:-1])
        short = stage_context.trim(history, handoff)
        self.assertIn("Owl|Turns|[24×22 pixels archived]", short[0]["tool_calls"][0]["function"]["arguments"])
        self.assertEqual(short[1:], history[1:])
        self.assertIn(pixels, history[0]["tool_calls"][0]["function"]["arguments"])

    def test_settled_scenes_drop_shared_and_changed_pixels_but_keep_distinct_designs(self):
        commands = "b 16 4 8 8 1;" * 20
        calls = turn(
            "screen",
            "chromatic_plan_ask",
            questions=["Cover?"],
            topics=["cover"],
            bases=["scene:113,ffe\n" + commands],
            choices=[["Star|Alone|" + commands, "Suns|Together|" + commands + "o 25 50 10 1"]],
        )
        calls[1]["content"] = '{"ok":true}'
        brief = turn("brief", "chromatic_plan_review", stage="brief", brief={"topics": []})
        brief[1]["content"] = '{"ok":true}'
        retry = turn("fixed", "chromatic_plan_ask", repair=["abc", "1.2=" + commands * 2])
        retry[1]["content"] = '{"ok":true}'
        history = [
            *calls,
            *retry,
            {"role": "user", "content": "Star"},
            *brief,
            {"role": "user", "content": "Approved: brief."},
        ]
        handoff = {**STAGES, "approved": ["brief"], "decisions": [{"asset": "art/guided/star.png"}]}
        short = stage_context.trim(history, handoff)
        fields = json.loads(short[0]["tool_calls"][0]["function"]["arguments"])
        self.assertEqual(fields["bases"], ["scene:113,ffe"])
        self.assertEqual(fields["choices"], [["Star|Alone", "Suns|Together"]])
        self.assertNotIn(commands, json.dumps(short[2]))
        self.assertIn(commands, history[0]["tool_calls"][0]["function"]["arguments"])

    def test_only_an_already_settled_review_can_compact_saved_pixel_grids(self):
        pixels = "/".join([".012" * 32] * 90)
        story = "An island off the coast. " * 5
        args = {
            "questions": ["Look?", "Flight?", "Tone?"],
            "bases": ["ink:" + pixels, "colors:123,456,abc", "lines"],
            "choices": [
                ["Sun|Bright|123,456,def", "Moon|Muted|012,345,abc"],
                ["Glide|Stay low|" + pixels, "Dive|Win speed|" + pixels[::-1]],
                ["Calm|Slow start|" + story, "Adventure|Danger|Keep running!"],
            ],
        }
        ask = {"name": "chromatic_plan_ask", "arguments": args}
        for wrapped in (False, True):
            with self.subTest(wrapped=wrapped):
                query = turn("design", "tool_call", calls=[ask]) if wrapped else turn("design", ask["name"], **args)
                query[1]["content"] = '{"ok":true,"asked":3}'
                history = [*query, {"role": "user", "content": "My picks"}, *HISTORY[6:8], APPROVED]
                original = json.dumps(history)
                self.assertEqual(stage_context.trim(history[:-1], STAGES), history[:-1])
                shorter = stage_context.trim(history, STAGES)
                self.assertEqual(json.dumps(history), original)
                fields = json.loads(shorter[0]["tool_calls"][0]["function"]["arguments"])
                if wrapped:
                    fields = fields["calls"][0]["arguments"]
                self.assertEqual(fields["questions"], args["questions"])
                self.assertEqual(fields["bases"], ["ink:[128×90 pixels archived]", *args["bases"][1:]])
                self.assertEqual(fields["choices"][0], args["choices"][0])
                self.assertEqual(fields["choices"][1][1], "Dive|Win speed|[128×90 pixels archived]")
                self.assertEqual(fields["choices"][2], args["choices"][2])
                self.assertEqual(shorter[1:], history[1:])

    def test_a_settled_map_keeps_its_sheet_and_option_labels_without_resending_large_tile_rows(self):
        rows = "/".join(["0123" * 10] * 24)
        query = turn(
            "maps",
            "chromatic_plan_ask",
            questions=["First map?"],
            bases=["tiles:8 art/marsh.png"],
            choices=[["Banks|Follow the shore|" + rows, "Isles|More jumps|" + rows[::-1]]],
        )
        query[1]["content"] = '{"ok":true,"asked":1}'
        history = [*query, {"role": "user", "content": "My picks"}, *HISTORY[6:8], APPROVED]
        # A large, still cached review costs more to resend than the rows save.
        self.assertEqual(stage_context.trim(history, STAGES), history)
        history[-2] = {**history[-2], "content": '{"ok":true,"stage":"style"}'}
        self.assertEqual(stage_context.trim(history[:-1], STAGES), history[:-1])
        shorter = stage_context.trim(history, STAGES)
        fields = json.loads(shorter[0]["tool_calls"][0]["function"]["arguments"])
        self.assertEqual(fields["bases"], ["tiles:8 art/marsh.png"])
        self.assertEqual(fields["choices"][0][1], "Isles|More jumps|[40×24 tiles archived]")
        self.assertIn(rows, history[0]["tool_calls"][0]["function"]["arguments"])

    def test_requesting_advice_on_a_second_style_keeps_its_work_and_the_previous_cache(self):
        settled = [*HISTORY, APPROVED]
        work = [
            *turn("revision", "write_file", content=LONG),
            *turn("another", "chromatic_plan_review", stage="style"),
            {"role": "user", "content": "Which one do you recommend?"},
        ]
        stages = {**STAGES, "shown": "style", "held": True}
        self.assertEqual(stage_context.trim(settled + work, stages), stage_context.trim(settled, STAGES) + work)
        self.assertEqual(stage_context.trim(work, stages), work)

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

    def test_a_stage_that_frees_little_waits_for_one_that_makes_resending_worth_it(self):
        read = [message for index in range(4) for message in turn(f"read{index}", "skill_view", name="hermretro:x")]
        read = [{key: value for key, value in message.items() if key != "reasoning_details"} for message in read]
        style = [*read, *HISTORY[4:8], APPROVED]
        self.assertEqual(stage_context.trim(style, STAGES), style)
        pictures = [{"type": "image_url", "image_url": {"url": "data:image/png;base64," + LONG * 100}}]
        looked = [*turn("look", "vision_analyze")[:1], {"role": "tool", "tool_call_id": "look", "content": pictures}]
        self.assertEqual(stage_context.trim([*read, *looked, *HISTORY[6:8], APPROVED], STAGES)[9:10], looked[1:])
        both = {**STAGES, "approved": ["brief", "style", "art"]}
        work = [message for index in range(4) for message in turn(f"work{index}", "write_file", content=LONG)]
        card = turn("art", "chromatic_plan_review", stage="art")
        art = stage_context.trim([*style, *work, *card, {"role": "user", "content": "Approved: art."}], both)
        self.assertEqual(art[:2], style[:2])
        self.assertLess(len(json.dumps(art[8:10])), 1500)
        self.assertEqual(art[-3:-1], card)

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

    def test_text_a_request_drops_anyway_is_no_reason_to_send_it_again(self):
        path = "/game/src/main.c"
        result = {
            "success": True,
            "files_modified": [path],
            "diff": f"--- a{path}\n+++ b{path}\n@@ -1,2 +1,1 @@\n" + f"-{LONG}\n" * 4,
        }
        history = [
            {"role": "user", "content": LONG},
            {"role": "assistant", "content": "", "tool_calls": [call("edit", "patch", path=path)]},
            {"role": "tool", "tool_call_id": "edit", "content": json.dumps(result)},
            *HISTORY[6:8],
            APPROVED,
        ]
        self.assertNotEqual(stage_context.trim(history, STAGES), history)
        self.assertEqual(stage_context.trim(history, STAGES, file_feedback.compact), history)
        self.assertNotEqual(
            stage_context.trim([*HISTORY, APPROVED], STAGES, file_feedback.compact), [*HISTORY, APPROVED]
        )

    def test_a_providers_copies_of_a_message_are_no_reason_to_send_it_again(self):
        copied = {**HISTORY[2], "reasoning_details": [{"messages": [LONG] * 6}]}
        history = [*HISTORY[:2], copied, HISTORY[3], *HISTORY[6:], APPROVED]
        self.assertEqual(stage_context.trim(history, STAGES), history)

    def test_an_archived_playtest_keeps_what_a_later_step_can_use(self):
        for item, content in (
            ({"role": "tool", "tool_call_id": "a"}, "content"),
            ({"type": "function_call_output", "call_id": "a"}, "output"),
            ({"type": "tool_result", "tool_use_id": "a"}, "content"),
        ):
            sent = {**item, content: [played(), *ARCHIVED]}
            message = {"role": "user", "content": [sent]} if item.get("type") == "tool_result" else sent
            before = json.dumps(message)
            [short] = stage_context.shorten_playtests([message])
            self.assertEqual(json.dumps(message), before)
            short = short["content"][0] if item.get("type") == "tool_result" else short
            self.assertEqual({key: short[key] for key in item}, item)
            self.assertEqual(json.loads(short[content][0]["text"]), PLAYED)
            self.assertEqual(short[content][1:], ARCHIVED)

    def test_a_reply_stays_as_the_engine_wrote_it_until_hermes_archives_it(self):
        other = {"type": "text", "text": json.dumps({"structuredContent": {"width": 160, "sha256": "e" * 64}})}
        for content in (
            [played(), PICTURE],
            [played()],
            [played(), ARCHIVED[0]],
            played()["text"],
            [other, *ARCHIVED],
            [{"type": "text", "text": "Image loaded."}, *ARCHIVED],
            [],
            None,
        ):
            message = {"role": "tool", "tool_call_id": "a", "content": content}
            self.assertEqual(stage_context.shorten_playtests([message]), [message])

    def test_only_a_guided_chat_is_shortened(self):
        archived = {"role": "tool", "tool_call_id": "ahead", "content": [played(), *ARCHIVED]}
        request = {"messages": [*HISTORY[:-1], archived, APPROVED]}

        def sent(mode, stages):
            with patch.object(scope, "current", return_value=Access(engines.MODRETRO, mode=mode, stages=stages)):
                return catalog.request(request, session_id="s")["request"]["messages"]

        self.assertEqual(sent(modes.BUILD, None), request["messages"])
        self.assertEqual(sent(modes.UNATTENDED, None), request["messages"])
        guided = sent(modes.GUIDED, STAGES)
        self.assertLess(len(guided[5]["content"]), 100)
        self.assertEqual(json.loads(guided[9]["content"][0]["text"]), PLAYED)


if __name__ == "__main__":
    unittest.main()
