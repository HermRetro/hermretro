"""Only the HermRetro author gets optional progress hints, never a new execution limit."""

import json
import unittest
from unittest.mock import patch

from backend.hermes import api, catalog, host, iteration, workflow
from backend.runs import batches
from backend.library.gateway import hooks
from tests.support import isolated_home, make_c_game, recorded_build


class Iterations(unittest.TestCase):
    def setUp(self):
        self.home = isolated_home(self)
        self.root = make_c_game(self.home.base)
        self.games = host.registry()
        self.game = self.games.upsert(str(self.root), engine="hermretro", build=recorded_build(self.root))
        self.games.bind(self.game["id"], "chat", host.profile_identity())
        self.messages = [{"role": "tool", "tool_call_id": "tool", "content": '{"ok":true}'}]

    def notice(self, count, session="chat", **kwargs):
        request = catalog.request({"messages": self.messages}, session_id=session, api_call_count=count, **kwargs)[
            "request"
        ]
        self.assertNotIn("iterationNotice", self.messages[0]["content"])
        return json.loads(request["messages"][-1]["content"]).get("iterationNotice")

    def test_only_four_milestones_and_no_made_up_deadline(self):
        self.assertEqual([n for n in range(1, 102) if iteration.reminder(n, 100)], [50, 75, 90, 97])
        for limit in (None, True, 0, -1, "100"):
            self.assertIsNone(iteration.reminder(50, limit))
        with patch.object(api, "read_profile_config", return_value={}) as config:
            for count in (50, 75, 90, 97):
                self.assertIsNone(self.notice(count, turn_id="unlimited"))
            config.assert_called_once()
        with patch.object(api, "read_profile_config", return_value={"agent": {"max_turns": 100}}):
            self.assertIn("About 10", self.notice(90, turn_id="limited"))
            self.assertIn("About 90", self.notice(90, max_iterations=180))
            self.assertIsNone(self.notice(72, max_turns=100))
        self.assertIn("unfinished", self.notice(97, max_turns=100))

    def test_open_design_milestones_follow_the_brief(self):
        self.assertIn("defining behavior", iteration.reminder(50, 100, open_design=True))
        self.assertIn("exclusions", iteration.reminder(75, 100, open_design=True))
        self.assertIn("restart", iteration.reminder(75, 100))

    def test_reserve_depends_on_open_checks_and_finds_the_finish_beyond_the_preview(self):
        plan = self.root / "docs/game/TEST-PLAN.md"
        plan.parent.mkdir(parents=True, exist_ok=True)
        self.assertIsNone(self.notice(200, max_iterations=300))
        plan.write_text("".join(f"T{i}: verify movement {i}\n" for i in range(10)) + "F1: complete the game\n")
        early = self.notice(200, max_iterations=300)
        self.assertIn("~62 iterations", early)
        self.assertIn("F1", early)
        self.assertIn("Prioritize verification", self.notice(250, max_iterations=300))
        self.assertNotIn("Record with", self.notice(297, max_iterations=300))
        self.assertIsNone(self.notice(201, max_iterations=300))
        self.assertIsNone(self.notice(200, max_iterations=0))

    def test_bound_and_recovered_guidance_distinguish_unbuilt_edits_and_hold(self):
        current = workflow.context("game", self.game, host.profile_identity(), resuming=True)
        self.assertIn("Current build", current)
        (self.root / "src/main.c").write_text("void main(void) { for (;;) {} }")
        self.assertIn("No current build", self.notice(50, max_turns=100))
        self.assertIn("No current build", workflow.context("game", self.game, host.profile_identity()))
        with patch.object(iteration.build.plan_stages, "open_stage", return_value="brief"):
            self.assertIsNone(self.notice(50, max_turns=100))
        host.on_subagent_start(child_session_id="child", parent_session_id="chat")
        self.addCleanup(host.on_subagent_stop, "child")
        self.assertIsNone(self.notice(90, session="child", max_turns=100))

    def test_batch_turns_override_unlimited_profile_and_survive_rotation(self):
        batch = batches.create("0" * 16, {"text": "Game"}, [{"model": "m", "provider": "p"}], "high", 100, trial=True)
        run = next(item for item in batch["runs"] if item["condition"] == "hermretro_no_components")
        folder = run["folder"]
        batches.set_active(batch["id"], "run", folder)
        root = batches.game_path(batch["id"], folder)
        make_c_game(root.parent, root.name)
        with patch.object(api, "read_profile_config", side_effect=AssertionError):
            self.assertIn("About 25", self.notice(75, session="run", turn_id="batch"))
            hooks.follow_rotation(old_session_id="run", session_id="resumed")
            self.assertIn("About 10", self.notice(90, session="resumed", turn_id="batch"))
            self.assertNotIn("component_search", host._with_guidance("restored", "", "resumed"))

    def test_all_transports_keep_errors_images_and_user_messages(self):
        image = {"type": "image", "source": {"data": "x"}}
        block = {"type": "tool_result", "content": [{"type": "text", "text": '{"error":"failed"}'}, image]}
        native = {"role": "user", "content": [block]}
        updated = iteration.attach([native], "hint")[0]["content"][0]["content"]
        self.assertEqual(json.loads(updated[0]["text"]), {"iterationNotice": "hint", "error": "failed"})
        self.assertEqual(updated[1], image)
        self.assertNotIn("hint", str(native))
        output = {"type": "function_call_output", "output": "plain"}
        self.assertIn("hint", iteration.attach([output], "hint")[0]["output"])
        user = {"role": "user", "content": "hello"}
        self.assertEqual(iteration.attach([output, user], "hint"), [output, user])
