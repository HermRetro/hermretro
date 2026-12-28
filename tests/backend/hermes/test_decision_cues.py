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
    def test_live_suggestions_follow_the_work_without_an_interview_or_named_genre(self):
        plan = {**PLAN, "approved": [], "live": True, "openTopics": []}
        for name, path, term in [
            ("chromatic_tilemap_create", "", "layouts"),
            ("chromatic_dialogue_update", "", "in-game lines"),
            ("write_file", "art/cover.png", "cover"),
            ("write_file", "src/scoring.c", "inputs"),
            ("chromatic_music_compose", "", "ROM excerpts"),
        ]:
            messages = tool("first", name, path=path) + tool("again", name, path=path)
            sent = stage_context.decision_cues(messages, plan)
            self.assertIn(term, sent[1]["content"])
            self.assertEqual(sent[2:], messages[2:])
            self.assertIs(stage_context.decision_cues(messages, {**plan, "finish": True}), messages)
        watching = tool("sky", "chromatic_emulator_observe", '{"frame":120,"genuineEmulatorFrames":true}')
        self.assertIn("unfinished", stage_context.decision_cues(watching, plan)[1]["content"])

    def test_layout_then_handling_as_real_examples_become_available(self):
        results = [
            *tool("draft", "vision_analyze", "Two tracks drawn"),
            *tool("early", "write_file", path="src/physics.c"),
            *tool("build", "chromatic_rom_build"),
            *tool("boot", "chromatic_emulator_run", '{"frame":120}'),
            *tool("still", "chromatic_emulator_observe", '{"frame":120,"genuineEmulatorFrames":true}'),
            *tool("failed", "chromatic_emulator_step", '{"success":false,"advancedFrames":12}'),
            *tool("stopped", "chromatic_emulator_step", '{"advancedFrames":0}'),
        ]
        first = stage_context.decision_cues(results, PLAN)
        self.assertIn("Course design", first[1]["content"])
        self.assertNotIn("Flight feel", first[1]["content"])
        self.assertIn("when playable", first[3]["content"])
        self.assertNotIn("ask now", first[3]["content"])
        self.assertEqual(results[6:], first[6:])
        step = tool(
            "game",
            "tool_call",
            '{"structuredContent":{"advancedFrames":36,"genuineEmulatorFrames":true}}',
            calls=[{"name": "chromatic_emulator_step", "arguments": {"inputs": "a:4 -:32"}}],
        )
        results += step
        later = tool("again", "chromatic_emulator_step", '{"advancedFrames":20}')
        with patch.object(stage_context, "_success", wraps=stage_context._success) as read:
            sent = stage_context.decision_cues(results + later, PLAN)
        self.assertEqual(sent[:-4], first)
        self.assertEqual(sent[-2:], later)
        self.assertNotIn(later[1], [call.args[0] for call in read.call_args_list])
        hint = json.loads(sent[-3]["content"])["guided"]
        for term in ("Flight feel", "unfinished", "chromatic_plan_ask", "play:", "tune:"):
            self.assertIn(term, hint)
        self.assertLess(len(hint), 150)
        self.assertNotIn("guided", step[-1]["content"])

    def test_draft_and_layout_signals_share_one_prompt_even_with_earlier_look_picks(self):
        draft = tool("picture", "vision_analyze", "Two maps")
        layout = tool("map", "chromatic_tilemap_create")
        plan = {**PLAN, "decisions": [{"kind": "question", "subject": "look"}]}
        for messages in (draft + layout, layout + draft):
            sent = stage_context.decision_cues(messages + tool("color", "chromatic_palette_create"), plan)
            hints = [item for item in sent[1::2] if "guided" in item["content"] or "[HermRetro]" in item["content"]]
            self.assertEqual(len(hints), 1)
            self.assertIn("Course design", hints[0]["content"])

    def test_observing_passive_games_and_testing_edits_respect_delegation_and_settled_choices(self):
        still = tool("still", "chromatic_emulator_observe", '{"frame":44,"genuineEmulatorFrames":true}')
        step = tool("step", "chromatic_emulator_step", '{"advancedFrames":11}')
        plan = {**PLAN, "openTopics": [], "cards": {"brief": {"controls": []}}}
        interactive = {**plan, "cards": {"brief": {"controls": [{"button": "A", "action": "Jump"}]}}}
        self.assertIs(stage_context.decision_cues(still, interactive), still)
        for engine in engines.ENGINES:
            with self.subTest(engine=engine):
                access = Access(engine, mode=modes.GUIDED, stages=plan)
                with patch.object(catalog, "_policy", return_value=access):
                    sent = catalog.request({"messages": still + step}, session_id="s")["request"]["messages"]
                self.assertIn("unfinished", sent[1]["content"])
                self.assertIn("major open choice", sent[1]["content"])
                self.assertEqual(sent[-1], step[-1])
        edit = {**plan, "editing": True, "required": []}
        self.assertIs(stage_context.decision_cues(step, edit), step)
        self.assertIs(stage_context.decision_cues(still, {**plan, "delegated": ["level"]}), still)
        edit["openTopics"] = ["Glide feel"]
        sent = stage_context.decision_cues(step, edit)
        self.assertIn("Glide feel", sent[-1]["content"])
        self.assertNotIn("unfinished", sent[-1]["content"])
        self.assertIs(stage_context.decision_cues(step, {**edit, "delegatedTopics": ["glide feel"]}), step)
        # An explicit reservation in an edit may reopen a choice made in the original game.
        reopened = {**edit, "resolvedTopics": ["glide feel"]}
        self.assertEqual(stage_context.decision_cues(step, reopened), sent)
        self.assertIs(stage_context.decision_cues(step, {**reopened, "editing": False}), step)

    def test_screenshot_markers_and_matched_replays_preserve_the_first_valid_play_signal(self):
        markers = "\n[screenshot]" * 3
        failed = tool("failed", "chromatic_emulator_step", '{"ok":false,"advancedFrames":5}' + markers)
        moved = tool("step", "chromatic_emulator_step", '{"structuredContent":{"advancedFrames":5}}' + markers)
        replay = '{"replay":{"status":"matched","replayedActions":4}}'
        missed = tool("missed", "chromatic_emulator_replay", replay.replace("matched", "diverged"))
        matched = tool("tested", "chromatic_emulator_replay", replay)
        for last in (moved, matched):
            sent = stage_context.decision_cues(failed + missed + last, PLAN)
            self.assertEqual(sent[:4], failed + missed)
            self.assertIn("Flight feel", sent[-1]["content"])
        self.assertIn(markers, stage_context.decision_cues(moved, PLAN)[-1]["content"])

    def test_work_drives_the_next_choice_in_different_games_and_orders(self):
        # The same request middleware sees engine tools, native edits and helper output.
        cases = (
            ("racing", "Course design", "chromatic_tilemap_create", {}, {}, "layouts"),
            ("visual novel", "Story tone", "chromatic_dialogue_preview", {}, {}, "lines"),
            ("puzzle", "Board", "write_file", {"path": "art/makeBoard.py"}, {"modified": True}, "layouts"),
            ("platformer", "Movement", "patch", {}, {"files_modified": ["src/movement.c"]}, "inputs"),
            ("rhythm", "Soundtrack", "chromatic_music_compose", {}, {}, "excerpts"),
            (
                "strategy",
                "Upgrades",
                "chromatic_project_script",
                {},
                {"changed": ["art/sprites.png", "src/upgrades.c"]},
                "rewards",
            ),
            ("adventure", "Cast", "chromatic_actor_create", {}, {}, "character"),
            ("passive", "Palette", "chromatic_palette_create", {}, {}, "palettes"),
            (
                "pinball",
                "Title screen",
                "tool_call",
                {"calls": [{"name": "chromatic_asset_import", "arguments": {"sourcePath": "art/title.png"}}]},
                {},
                "title",
            ),
        )
        for genre, topic, tool_name, args, result, content in cases:
            for engine in engines.ENGINES:
                with self.subTest(game=genre, engine=engine):
                    messages = tool("first", tool_name, json.dumps({"ok": True, **result}), **args)
                    access = Access(engine, mode=modes.GUIDED, stages={**PLAN, "openTopics": [topic]})
                    with patch.object(catalog, "_policy", return_value=access):
                        sent = catalog.request({"messages": messages}, session_id="s")["request"]["messages"]
                    hint = json.loads(sent[-1]["content"])["guided"]
                    self.assertIn(topic, hint)
                    self.assertIn(content, hint)
                    self.assertIn("chromatic_plan_review" if genre == "rhythm" else "chromatic_plan_ask", hint)
                    self.assertLess(len(hint), 150)
                    self.assertNotIn("guided", messages[-1]["content"])
        sequence = (cases[0], cases[1], cases[3])
        for order in (sequence, reversed(sequence)):
            history = []
            topics = []
            for genre, topic, name, args, result, _ in order:
                topics.append(topic)
                history += tool(genre, name, json.dumps(result), **args)
            sent = stage_context.decision_cues(history, {**PLAN, "openTopics": topics})
            for item, expected in zip(sent[1::2], topics, strict=True):
                self.assertIn(expected, json.loads(item["content"])["guided"])

    def test_unrelated_or_failed_operations_never_create_decisions_and_one_cue_per_area(self):
        history = [
            *tool("project", "write_file", path="/game/levels/hero/asset_cache.c", text="story map"),
            *tool("read", "read_file", path="art/levels.png"),
            *tool("failed", "chromatic_tilemap_edit", '{"structuredContent":{"ok":false}}'),
            *tool("draft", "chromatic_project_script", '{"structuredContent":{"changed":["src/levels.c"]}}'),
            *tool("more", "chromatic_scene_create"),
            *tool("same", "chromatic_tilemap_edit"),
            *tool("title", "write_file", path="art/title.png"),
            *tool("new", "chromatic_dialogue_preview"),
            *tool("later", "chromatic_music_compose"),
            *tool("planned", "chromatic_plan_progress", tasks=[{"name": "Flight feel", "state": "now"}]),
        ]
        sent = stage_context.decision_cues(history, PLAN)
        cues = {r["tool_call_id"]: v for r in sent[1::2] if (v := json.loads(r["content"]).get("guided"))}
        self.assertEqual(list(cues), ["draft", "title", "new", "planned"])
        self.assertIn("Course design", cues["draft"])
        self.assertIn("Flight feel", cues["planned"])
        self.assertIn("major", cues["title"].lower())
        self.assertEqual(stage_context.decision_cues(history, PLAN), sent)
        self.assertEqual(PLAN["openTopics"], ["Flight feel", "Course design"])

    def test_tasks_can_suggest_early_or_explicitly_ask_but_never_double_prompt(self):
        tasks = [{"name": "Course design", "state": "next"}, {"name": "Draw new rivals", "state": "now"}]
        history = tool("active", "chromatic_plan_progress", tasks=tasks)
        sent = stage_context.decision_cues(history, PLAN)
        self.assertIn("character", json.loads(sent[-1]["content"])["guided"])
        history = tool("deferred", "chromatic_plan_progress", '{"nextStep":"Ask Rivals"}', tasks=tasks)
        history += tool("rival", "chromatic_actor_create")
        self.assertIs(stage_context.decision_cues(history, PLAN), history)
        history = tool("queued", "chromatic_plan_progress", tasks=tasks[:1])
        self.assertIs(stage_context.decision_cues(history, PLAN), history)

    def test_a_course_theme_leaves_course_layouts_open(self):
        scene = tool("canyon", "chromatic_scene_create")
        for topic in ("Course themes", "Track colors", "Race name", "look"):
            plan = {**PLAN, "openTopics": [], "decisions": [{"kind": "question", "subject": topic}]}
            reply = stage_context.decision_cues(scene, plan)
            self.assertIn("layouts", json.loads(reply[-1]["content"])["guided"])
        plan = {**PLAN, "openTopics": [], "resolvedTopics": ["Course layouts"]}
        self.assertIs(stage_context.decision_cues(scene, plan), scene)

    def test_delegated_and_settled_topics_stay_quiet_but_a_new_area_in_a_later_edit_can_prompt(self):
        plan = {
            **PLAN,
            "openTopics": [],
            "delegated": ["sound"],
            "delegatedTopics": ["Cast"],
            "resolvedTopics": ["Room layouts"],
            "decisions": [{"kind": "question", "subject": "Dialogue"}],
        }
        history = [
            *tool("sound", "chromatic_music_compose"),
            *tool("cast", "chromatic_actor_create"),
            *tool("room", "chromatic_scene_create"),
            *tool("talk", "chromatic_dialogue_update"),
            *tool("minor", "patch", path="src/physics.c"),
        ]
        quiet = history[:-2]
        self.assertIs(stage_context.decision_cues(quiet, plan), quiet)
        sent = stage_context.decision_cues(history, {**plan, "editing": True})
        self.assertEqual([x["tool_call_id"] for x in sent[1::2] if "guided" in x["content"]], ["room"])
        self.assertIn("layouts", json.loads(sent[5]["content"])["guided"])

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
