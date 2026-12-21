import base64
import json
import unittest
from pathlib import Path
from unittest import mock

from backend.hermes import chat_state, host, playtesting, results
from tests.support import FakeBrokerClient, isolated_home

BUILD_SHA = "1070263e2c99a7e3ad0441e86be79004703673147742678fd3563ffa84181782"
OLDER_SHA = "ae25df96ab60a9107fa8bfd5be4b52bc3a57d3f85870a101a66a20890751b06c"
ROM = "/games/Lantern/build/game.gbc"
RECORDING = "/games/Lantern/artifacts/playtests/session-1"
SESSION = "a" * 32
PNG = base64.b64encode(b"\x89PNG\r\n\x1a\n" + b"fake-image-bytes").decode()


def answered(structured, *, error=False, content=None) -> dict:
    """A broker response for an engine result that reached the engine."""
    result = {"structuredContent": structured, "content": content or []}
    return {"ok": True, "dispatched": True, "result": {**result, "isError": True} if error else result}


def recording(status="recording", branch="branch-0001", path=RECORDING, session=SESSION) -> dict:
    """A recording as the engine's worker reports one (``Recording.snapshot``)."""
    return {"recordingPath": path, "sessionId": session, "status": status, "branchId": branch, "frame": 180}


class ChatState(unittest.TestCase):
    def setUp(self):
        isolated_home(self)
        chat_state.reset()
        self.addCleanup(chat_state.reset)
        self.project = mock.Mock(return_value=None)

    def engine(self, tool, structured=None, args=None, session="s1", conversation="c1", response=None):
        return chat_state.engine_result(
            tool,
            args or {},
            response or answered(structured or {}),
            session_id=session,
            conversation_id=conversation,
            project=self.project,
        )

    def note(self, tool="emulator_observe", structured=None, **options) -> str:
        text = self.engine(tool, structured, **options)
        self.assertIsNotNone(text, "the note is delivered")
        return text

    def played(self):
        self.engine("project_inspect", {"projectRoot": "/games/Lantern"})
        self.engine("rom_build", {"success": True, "rom": {"path": ROM, "sha256": BUILD_SHA}})
        self.engine("emulator_run", {"romPath": ROM, "romSha256": BUILD_SHA, "frame": 180, "recording": recording()})
        self.engine(
            "emulator_step",
            {
                "frame": 5620,
                "recordingSpan": {"sessionId": SESSION, "branchId": "branch-0001"},
            },
        )

    def test_native_inspection_tip_once_per_project_after_success(self):
        build = {"projectRoot": "/one", "builder": "gb-studio-cli", "rom": {"sha256": BUILD_SHA}}

        def notice(**fields):
            response = answered({**build, **fields})
            self.engine("rom_build", response=response)
            return response.get("notice", "")

        self.assertFalse(notice(success=False))
        self.assertFalse(notice(success=True, builder="gbdk"))
        tip = notice(success=True)
        for word in ("hermretro:rom-debugging", "chromatic_rom_inspect", "testStart", "normal boot"):
            self.assertIn(word, tip)
        self.assertNotIn("plan_", tip)
        chat_state.compacted(session_id="s2", old_session_id="s1")
        self.assertFalse(notice(success=True, rom={"sha256": OLDER_SHA}))
        self.assertEqual(notice(success=True, projectRoot="/two"), tip)

    def test_recover_recorded_positions_without_assigning_test_results(self):
        self.played()
        span = {"sessionId": SESSION, "branchId": "branch-0001", "toActionIndex": 10}
        route = {
            "status": "completed",
            "steps": [{"frame": 78, "toActionIndex": 7}, {"frame": 99, "toActionIndex": 10}],
        }
        result = {"frame": 99, "recordingSpan": span, "route": route}
        self.engine("emulator_step", result, {"routePath": "scratch/gate.json"})
        self.engine("emulator_step", {**result, "route": {**route, "status": "stopped"}})
        self.engine("emulator_step", {"frame": 112, "recordingSpan": span, "unmet": [{"scene": "Exit"}]})
        self.engine("emulator_run", {"romSha256": BUILD_SHA, "testOnly": "temporary"})
        self.engine("emulator_step", result)
        chat_state.compacted(session_id="s2", old_session_id="s1")
        self.assertIn("scratch/gate.json", self.note(session="s2"))
        engine = playtesting.Engine({"session_id": "s2"})
        status = json.loads(engine.status({"rom": BUILD_SHA}))
        self.assertEqual(
            status["recordedSteps"],
            [
                {
                    "recording": SESSION,
                    "branchId": "branch-0001",
                    "frameAndAction": [[78, 7], [99, 10]],
                    "routePath": "scratch/gate.json",
                }
            ],
        )
        self.assertNotIn("passed", status)
        self.assertNotIn("recordedSteps", json.loads(engine.status({"rom": OLDER_SHA})))
        self.assertFalse(chat_state.binding_points("other", None, BUILD_SHA))
        self.engine("rom_build", {"success": True, "rom": {"sha256": OLDER_SHA}})
        self.assertFalse(chat_state.binding_points("s2", None, BUILD_SHA))

    def test_manual_play_after_a_route_keeps_the_ending_and_separates_restores(self):
        self.played()
        for branch, frame, index in [("one", 5000, 1590), ("one", 5248, 1660), ("two", 3494, 1661)]:
            span = {
                "sessionId": SESSION,
                "branchId": branch,
                "toActionIndex": index,
                "fromActionIndex": {1590: 1196, 1660: 1590, 1661: 1660}[index],
            }
            self.engine("emulator_step", {"frame": frame, "recordingSpan": span})
        points = chat_state.binding_points("s1", None, BUILD_SHA)
        self.assertEqual([p["frameAndAction"] for p in points], [[[5000, 1590], [5248, 1660]], [[3494, 1661]]])

    def test_successful_wait_positions_are_bounded_and_cleared_on_project_change(self):
        self.played()
        for i in range(20):
            span = {"sessionId": SESSION, "branchId": "branch-0002", "toActionIndex": i + 1}
            self.engine("emulator_step", {"frame": i + 7, "recordingSpan": span, "stopped": {"until": 0}})
        points = chat_state.binding_points("s1", None, BUILD_SHA)
        self.assertEqual(len(points), 16)
        self.assertEqual(points[-1]["frameAndAction"], [[26, 20]])
        self.engine("project_inspect", {"projectRoot": "/other"})
        self.assertFalse(chat_state.binding_points("s1", None, BUILD_SHA))

    def test_nothing_is_said_until_a_compaction(self):
        self.played()
        self.assertIsNone(self.engine("emulator_observe", {"frame": 5620}))

    def test_the_first_engine_result_after_a_compaction_says_where_the_chat_stands_once(self):
        self.played()
        chat_state.compacted(session_id="s1", old_session_id="", kind="summarize")
        text = self.note("emulator_observe", {"frame": 5620})
        for part in (
            "Project: /games/Lantern.",
            f"Last build: {ROM} (sha256 {BUILD_SHA[:12]}…).",
            f"Emulator: frame 5620 of {ROM}",
            f"Recording: {RECORDING} (session {SESSION}, branch-0001, recording).",
            "Reload only needed skills with skill_view and tool schemas with tool_describe",
        ):
            self.assertIn(part, text)
        self.assertNotIn("not the last build", text)
        self.assertIsNone(self.engine("emulator_observe", {"frame": 5620}))

    def test_compaction_recovers_the_current_stage_and_picked_name_without_consuming_a_review(self):
        plan = {
            "approved": ["brief", "style"],
            "cards": {"style": {"options": [{"name": "Dusk"}, {"name": "Dusk", "image": "large"}]}},
            "picked": {"style": 1},
            "held": True,
            "shown": "art",
            "profile": "p",
        }
        entry = {"projectRoot": "/games/Lantern", "stages": plan}
        with (
            mock.patch.object(host, "_chat_binding", return_value=("game", entry)),
            mock.patch.object(host, "profile_identity", return_value="p"),
            mock.patch.object(host, "ensure_broker", lambda **_: FakeBrokerClient(answered({"frame": 1}))),
        ):
            chat_state.compacted(session_id="s1", kind="summarize")
            _, note = host.engine_call("emulator_observe", {}, {"session_id": "s1", "conversation_id": "c1"})
        self.assertIn("Stage: art", note)
        self.assertIn('style="Dusk" (option 2)', note)
        self.assertIn("wait for the user", note)
        self.assertNotIn("chromatic_plan_review", note)
        self.assertNotIn("large", note)
        self.assertTrue(plan["held"])
        self.assertEqual(plan["shown"], "art")

    def test_compaction_keeps_build_it_scope_after_a_preview_even_when_checks_passed(self):
        entry = {
            "projectRoot": "/games/Lantern",
            "initialPlan": False,
            "presented": {"t": 1},
            "firstBuildDelivered": False,
        }
        with (
            mock.patch.object(host, "_chat_binding", return_value=("game", entry)),
            mock.patch.object(host, "ensure_broker", lambda **_: FakeBrokerClient(answered({"frame": 1}))),
        ):
            chat_state.compacted(session_id="s1", kind="summarize")
            _, note = host.engine_call("emulator_observe", {}, {"session_id": "s1", "conversation_id": "c1"})
        self.assertIn("Continue the requested game", note)

    def test_the_note_describes_the_result_that_carries_it(self):
        self.played()
        chat_state.compacted(session_id="s1", kind="summarize")
        text = self.note("emulator_close", {"closed": True})
        self.assertNotIn("Emulator", text)
        self.assertIn(f"Recording: {RECORDING} (session {SESSION}, branch-0001, stopped).", text)
        chat_state.compacted(session_id="s1", kind="summarize")
        self.assertIn("frame 120 of", self.note("emulator_run", {"romPath": ROM, "romSha256": BUILD_SHA, "frame": 120}))

    def test_a_result_that_did_not_reach_the_engine_leaves_the_note_due(self):
        self.played()
        chat_state.compacted(session_id="s1", kind="summarize")
        denied = {"ok": False, "denied": {"code": "LEASE_REQUIRED", "message": "No."}}
        self.assertIsNone(self.engine("emulator_step", response=denied))
        self.assertIn("frame 5620", self.note())

    def test_an_engine_error_still_carries_the_note_and_changes_nothing(self):
        self.played()
        chat_state.compacted(session_id="s1", kind="summarize")
        text = self.note("emulator_close", response=answered({"code": "BUSY"}, error=True))
        self.assertIn("Emulator: frame 5620", text)

    def test_unknown_vision_support_preserves_the_build_and_saved_frame(self):
        response = answered({"success": True}, content=[{"type": "image", "mimeType": "image/png", "data": PNG}])
        vision = mock.Mock()
        vision._should_use_native_vision_fast_path.return_value = "unknown"
        for module in (vision, None):
            with self.subTest(module=module), mock.patch.dict("sys.modules", {"tools.vision_tools": module}):
                payload = json.loads(host._deliver(response, "chromatic_rom_build"))
                self.assertTrue(payload["structuredContent"]["success"])
                saved = Path(payload["images"][0]["file"].removeprefix("MEDIA:"))
                self.assertEqual(saved.read_bytes(), base64.b64decode(PNG))

    def test_the_handler_leads_a_result_with_images_with_the_note(self):
        self.played()
        chat_state.compacted(session_id="s1", kind="summarize")
        step = answered(
            {
                "frame": 6000,
                "recordingSpan": {"sessionId": SESSION, "branchId": "branch-0001"},
            },
            content=[{"type": "image", "mimeType": "image/png", "data": PNG}],
        )
        ctx = mock.Mock()
        ctx.get_config = lambda key, default=None: default
        with (
            mock.patch.object(host, "ensure_broker", lambda **_: FakeBrokerClient(step)),
            mock.patch.object(host, "_attach_images", lambda: True),
            mock.patch.object(host, "chat_project", return_value="/games/Lantern 2") as chat_project,
        ):
            delivered = host.make_tool_handler(ctx, {"name": "emulator_step"})(
                {"buttons": ["right"], "frames": 380}, session_id="s1", conversation_id="c1"
            )
        self.assertTrue(delivered["_multimodal"])
        payload = json.loads(delivered["content"][0]["text"])
        self.assertEqual(next(iter(payload)), results.CONTEXT_KEY, "first, so a shortened result still holds it")
        self.assertIn("Emulator: frame 6000 of", payload[results.CONTEXT_KEY])
        self.assertIn("Project: /games/Lantern 2.", payload[results.CONTEXT_KEY])
        chat_project.assert_called_with("c1", "s1")
        self.assertEqual(delivered["content"][1]["image_url"]["url"], "data:image/png;base64," + PNG)

    def test_the_chat_project_hermretro_knows_now_wins(self):
        self.played()
        self.project.return_value = "/games/Lantern 2"
        chat_state.compacted(session_id="s1", kind="summarize")
        self.assertIn("Project: /games/Lantern 2.", self.note())

    def test_a_rotated_session_keeps_its_chat(self):
        self.played()
        chat_state.compacted(session_id="s2", old_session_id="s1", kind="summarize")
        self.assertIn("frame 5620", self.note(session="s2", conversation=""))

    def test_a_delegated_subagent_never_reads_adds_to_or_marks_its_parents_state(self):
        self.played()
        chat_state.child_started(child_session_id="k1")
        # The child reports its parent's conversation id, as Hermes's delegate tool gives it.
        self.engine("project_inspect", {"projectRoot": "/games/Other"}, session="k1")
        chat_state.compacted(session_id="k1", kind="summarize")
        child = self.note(session="k1")
        self.assertIn("/games/Other", child)
        self.assertNotIn("Lantern", child)
        self.assertIsNone(self.engine("emulator_observe", {"frame": 5620}), "the parent's note was never due")
        chat_state.compacted(session_id="s1", kind="summarize")
        parent = self.note()
        self.assertIn("Project: /games/Lantern.", parent)
        self.assertNotIn("rom-debugging", parent)
        chat_state.child_stopped(child_session_id="k1")
        self.assertNotIn("k1", chat_state._chats)
        self.assertNotIn("k1", chat_state._keys)

    def test_temporary_scene_survives_status_and_compaction_until_a_real_boot(self):
        self.played()
        self.engine("emulator_run", {"testOnly": "Temporary scene", "romSha256": BUILD_SHA})
        chat_state.compacted(session_id="s1")
        note = self.note("emulator_status", {"romPath": "/temporary/test.gbc", "romSha256": BUILD_SHA})
        self.assertIn("temporary scene", note)
        self.assertNotIn("/temporary", note)
        self.engine("emulator_run", {"romPath": ROM, "romSha256": BUILD_SHA})
        chat_state.compacted(session_id="s1")
        self.assertNotIn("temporary scene", self.note())

    def test_a_fresh_unrecorded_boot_clears_the_recording(self):
        self.played()
        self.engine("emulator_run", {"romPath": ROM, "romSha256": BUILD_SHA, "frame": 120}, args={"restart": True})
        chat_state.compacted(session_id="s1", kind="summarize")
        text = self.note()
        self.assertIn(f"Emulator: frame 120 of {ROM}", text)
        self.assertNotIn("Recording", text)

    def test_a_step_keeps_the_path_of_the_attempt_it_continues(self):
        self.played()
        branched = {"frame": 5700, "recordingSpan": {"sessionId": SESSION, "branchId": "branch-0002"}}
        self.engine("emulator_step", branched)
        chat_state.compacted(session_id="s1", kind="summarize")
        self.assertIn(f"Recording: {RECORDING} (session {SESSION}, branch-0002, recording).", self.note())
        # A step of an attempt the chat never saw start names it without a path.
        self.engine("emulator_step", {"frame": 90, "recordingSpan": {"sessionId": "c" * 32, "branchId": "branch-0001"}})
        chat_state.compacted(session_id="s1", kind="summarize")
        self.assertIn(f"Recording: path unknown (session {'c' * 32}, branch-0001, recording).", self.note())

    def test_a_step_that_lost_the_session_leaves_no_emulator_and_its_recording_interrupted(self):
        self.played()
        lost = {
            "frame": 6400,
            "recordingSpan": {"sessionId": SESSION, "branchId": "branch-0001"},
            "session": {"status": "lost", "recording": "interrupted"},
        }
        self.engine("emulator_step", lost)
        chat_state.compacted(session_id="s1", kind="summarize")
        text = self.note()
        self.assertNotIn("Emulator:", text)
        self.assertIn(f"Recording: {RECORDING} (session {SESSION}, branch-0001, interrupted).", text)

    def test_reading_an_older_attempt_leaves_the_live_one(self):
        self.played()
        older = recording("failed", "branch-0003", "/games/Lantern/artifacts/playtests/session-0", "b" * 32)
        self.engine("emulator_recording", older, args={"action": "status", "recordingPath": older["recordingPath"]})
        self.engine("emulator_recording", {**older, "actions": []}, args={"action": "export"})
        chat_state.compacted(session_id="s1", kind="summarize")
        text = self.note()
        self.assertIn(f"Recording: {RECORDING} (session {SESSION}, branch-0001, recording).", text)
        self.assertNotIn("session-0", text)
        # The live attempt's own status is taken (it can fail at a recording limit).
        self.engine("emulator_recording", recording("failed"), args={"action": "status"})
        chat_state.compacted(session_id="s1", kind="summarize")
        self.assertIn("branch-0001, failed).", self.note())

    def test_a_stopped_recording_keeps_what_resumes_it(self):
        self.played()
        self.engine("emulator_recording", recording("cancelled"), args={"action": "stop", "outcome": "cancelled"})
        chat_state.compacted(session_id="s1", kind="summarize")
        self.assertIn(f"Recording: {RECORDING} (session {SESSION}, branch-0001, cancelled).", self.note())

    def test_a_replay_pairs_its_hash_with_the_rom_it_was_given(self):
        self.played()
        replayed = {
            "romSha256": OLDER_SHA,
            "frame": 900,
            "recording": {"recordingPath": RECORDING + "-replay", "sessionId": "c" * 32, "branchId": "branch-0001"},
        }
        self.engine("emulator_replay", replayed, args={"romPath": "build/game.gbc", "recordingPath": RECORDING})
        chat_state.compacted(session_id="s1", kind="summarize")
        text = self.note()
        self.assertIn(f"Emulator: frame 900 of build/game.gbc (sha256 {OLDER_SHA[:12]}…), not the last build.", text)
        self.assertIn(f"Recording: {RECORDING}-replay (session {'c' * 32}, branch-0001, recording).", text)
        # finishRecording stopped it in the same call.
        replayed["recording"] = {**replayed["recording"], "status": "stopped", "outcome": "passed"}
        self.engine("emulator_replay", replayed, args={"romPath": "build/game.gbc", "finishRecording": True})
        chat_state.compacted(session_id="s1", kind="summarize")
        self.assertIn(f"Recording: {RECORDING}-replay (session {'c' * 32}, branch-0001, stopped).", self.note())
        self.engine("emulator_replay", {"romSha256": OLDER_SHA, "frame": 40}, args={"recording": False})
        chat_state.compacted(session_id="s1", kind="summarize")
        text = self.note()
        self.assertIn(f"Emulator: frame 40 of a ROM (sha256 {OLDER_SHA[:12]}…)", text)
        self.assertNotIn(ROM + " (sha256 " + OLDER_SHA[:12], text)
        self.assertNotIn("Recording", text)

    def test_a_checkpoint_restore_is_the_whole_session_and_a_save_changes_nothing(self):
        self.played()
        self.engine(
            "emulator_checkpoint", {"checkpointId": "x", "frame": 1, "branchId": "branch-0009"}, args={"action": "save"}
        )
        chat_state.compacted(session_id="s1", kind="summarize")
        self.assertIn("frame 5620", self.note())
        restored = {"romPath": ROM, "romSha256": BUILD_SHA, "frame": 3000, "recording": recording(branch="branch-0002")}
        self.engine("emulator_checkpoint", restored, args={"action": "restore", "checkpointId": "x"})
        chat_state.compacted(session_id="s1", kind="summarize")
        text = self.note()
        self.assertIn("frame 3000", text)
        self.assertIn("branch-0002, recording).", text)

    def test_an_emulator_on_an_older_build_is_named(self):
        self.played()
        self.engine("rom_build", {"success": True, "rom": {"path": ROM, "sha256": OLDER_SHA}})
        chat_state.compacted(session_id="s1", kind="summarize")
        self.assertIn("not the last build", self.note())

    def test_errors_and_failed_calls_change_nothing(self):
        self.engine(
            "rom_build", response=answered({"success": True, "rom": {"path": ROM, "sha256": BUILD_SHA}}, error=True)
        )
        chat_state.compacted(session_id="s1", kind="summarize")
        text = self.engine("emulator_observe", response=answered("not an object"))
        self.assertTrue(text.startswith("Context restored. Reload only needed skills"))
        self.assertNotIn("Last build:", text, "nothing was taken from an error or a failed call")

    def test_pruning_old_results_is_not_a_compaction_that_needs_the_note(self):
        self.played()
        chat_state.compacted(session_id="s1", kind=chat_state.PRUNE_ONLY)
        self.assertIsNone(self.engine("emulator_observe", {"frame": 5620}))

    def test_chats_are_kept_apart_and_bounded(self):
        self.played()
        self.engine("project_inspect", {"projectRoot": "/games/Other"}, session="t1", conversation="d1")
        chat_state.compacted(session_id="t1", kind="summarize")
        self.assertIsNone(self.engine("emulator_observe"))
        text = self.note(session="t1", conversation="d1")
        self.assertIn("/games/Other", text)
        self.assertNotIn("Lantern", text)
        for number in range(chat_state.MAX_CHATS + 5):
            self.engine("project_inspect", session=f"n{number}", conversation=f"m{number}")
        self.assertLessEqual(len(chat_state._chats), chat_state.MAX_CHATS)
        self.assertLessEqual(len(chat_state._keys), chat_state.MAX_CHATS)

    def test_a_hook_never_raises(self):
        self.project.side_effect = RuntimeError("broker gone")
        self.played()
        chat_state.compacted(session_id="s1", kind="summarize")
        self.assertIn("Project: /games/Lantern.", self.note())
        self.assertIsNone(self.engine("rom_build", response={"ok": True, "result": object()}))
        chat_state.compacted(session_id=None)
        chat_state.child_started()
        chat_state.child_stopped()


class Recovery(unittest.TestCase):
    def setUp(self):
        isolated_home(self)
        chat_state.reset()
        self.addCleanup(chat_state.reset)

    def test_recent_ids_and_missed_route_are_scoped_and_replaced(self):
        def take(tool, data):
            return chat_state.engine_result(
                tool, {}, answered(data), session_id="a", conversation_id="c", project=lambda: None
            )

        take(
            "script_inspect",
            {
                "projectRoot": "/first",
                "sceneId": "sky",
                "projectRevision": "guard",
                "resourceRevision": "local",
                "resourcePath": "scene.gbsres",
            },
        )
        take(
            "emulator_step",
            {
                "frame": 221,
                "route": {"status": "stopped"},
                "recordingSpan": {"sessionId": SESSION},
                "debug": {"scene": {"name": "Results"}, "live": {"ui": {"waitingForInput": True, "buttons": ["a"]}}},
            },
        )
        chat_state.compacted(session_id="a")
        note = take("emulator_observe", {"frame": 221})
        for value in ("sky", "guard", "local", "Results", "waitingForInput", SESSION):
            self.assertIn(value, note)
        take("emulator_step", {"frame": 242})
        chat_state.compacted(session_id="a")
        note = take(
            "project_inspect",
            {"projectRoot": "/second", "scenes": [{"id": str(i), "name": f"Level{i}"} for i in range(20)]},
        )
        self.assertIn("Level0", note)
        for value in ("guard", "local", "Results", "Level4"):
            self.assertNotIn(value, note)

    def test_status_preserves_the_failed_check_only_at_the_same_rom_and_frame(self):
        def take(tool, data):
            return chat_state.engine_result(
                tool, {}, answered(data), session_id="s", conversation_id="c", project=lambda: None
            )

        status = {"romSha256": BUILD_SHA, "frame": 221}
        for field in (
            {"unmet": [{"scene": "Run"}]},
            {"route": {"status": "stopped", "steps": [{"problem": "Expected Bonus=100, observed 10"}]}},
        ):
            take("emulator_run", {"romSha256": BUILD_SHA, "frame": 10})
            take("emulator_step", {"frame": 221, **field})
            chat_state.compacted(session_id="s")
            note = take("emulator_status", status)
            self.assertIn("Run" if "unmet" in field else "Expected Bonus=100", note)
            chat_state.compacted(session_id="s")
            self.assertNotIn("Last condition missed", take("emulator_status", {**status, "frame": 222}))

    def test_authoring_notes_pair_guards_with_owners_and_ignore_previews_and_deletions(self):
        def take(tool, **data):
            chat_state.compacted(session_id="s")
            return chat_state.engine_result(
                tool,
                {},
                answered({"projectRoot": "/game", **data}),
                session_id="s",
                conversation_id="c",
                project=lambda: None,
            )

        scene = take("scene_inspect", scene={"id": "sky"}, sceneRevision="local")
        self.assertIn('"sceneId":"sky"', scene)
        self.assertIn('"sceneRevision":"local"', scene)
        for kind in ("actor", "trigger", "variable"):
            note = take(kind + "_create", **{kind: {"id": "new-" + kind}})
            self.assertIn(f'"{kind}Id":"new-{kind}"', note)
            self.assertNotIn("local", note)
        operations = [
            {"type": "actor.create", "resourceId": "gone"},
            {"type": "variable.upsert", "resourceId": "score"},
            {"type": "actor.delete", "resourceId": "gone"},
        ]
        self.assertNotIn("score", take("scene_apply", dryRun=True, operationResults=operations))
        committed = take("scene_apply", operationResults=operations)
        self.assertIn("score", committed)
        self.assertNotIn("gone", committed)
        deleted = take("variable_delete", action="delete", variable={"id": "score"})
        self.assertNotIn("score", deleted)

    def test_batch_results_identify_the_script_owner_and_effective_variable_action(self):
        def recover(tool, **data):
            chat_state.compacted(session_id="s")
            return chat_state.engine_result(
                tool,
                {},
                answered({"projectRoot": "/game", **data}),
                session_id="s",
                conversation_id="c",
                project=lambda: None,
            )

        batch = recover(
            "scene_apply",
            sceneId="start",
            operationResults=[
                {"type": "trigger.create", "resourceId": "door"},
                {"type": "scene.transition", "resourceType": "trigger", "resourceId": "door"},
                {"type": "event.edit", "resourceType": "actor", "resourceId": "guide"},
                {"type": "variable.update", "action": "upsert", "resourceId": "lamp"},
                {"type": "variable.update", "action": "delete", "resourceId": "gone"},
            ],
        )
        self.assertIn('["trigger","door"]', batch)
        self.assertEqual(batch.count('"door"'), 1)
        self.assertIn('["actor","guide"]', batch)
        self.assertIn('["variable","lamp"]', batch)
        self.assertNotIn("gone", batch)

        event = recover(
            "script_edit",
            action="delete",
            sceneId="start",
            triggerId="door",
            scriptKey="script",
            resourcePath="door.gbsres",
            resourceRevision="after",
        )
        self.assertIn('"triggerId":"door"', event)
        self.assertIn('"resourceRevision":"after"', event)
        preview = recover("scene_delete", dryRun=True, sceneId="start")
        self.assertIn("door.gbsres", preview)
        deleted = recover(
            "scene_delete", sceneId="start", operationResults=[{"type": "scene.delete", "resourceId": "start"}]
        )
        self.assertNotIn('"start"', deleted)
        self.assertNotIn("door.gbsres", deleted)
