"""Repair reports pair Hermes tool results with the engine's real, retained input journals."""

import hashlib
import json
import uuid
from pathlib import Path

from tests.engine_fixture import expose_worker_scripts

expose_worker_scripts()
from scripts.emulator_worker.protocol import recording_limits
from scripts.emulator_worker.recording import Recording, recording_archive_inventory
from tests.support import isolated_home, make_c_game, record_build
from tests.tools.dev.bench.test_bench import SESSION, Fixture, bench, call


def resolve(path, *, existing):
    return Path(path).resolve(strict=existing)


class EvidenceTest(Fixture):
    def setUp(self):
        super().setUp()
        self.folder = isolated_home(self).base / "trial"
        self.game = make_c_game(self.folder, "game")
        self.rom = self.game / "build/game.gbc"
        self.reuse_ids = False
        self.reuse_status = False
        self.session(ended=1100, reason="cli_close")
        self.record = {"kind": "gbdk", "games": {"repair-gbdk": {"session": SESSION, "exit": 0}}}
        bench.write_record(self.folder, self.record)
        self.receipt("project_select", projectPath=str(self.game / "gbdk.json"))

    def receipt(self, name, request=None, **data):
        tool = "chromatic_" + name
        identifier = "call_0" if name == "emulator_recording" and self.reuse_ids else str(uuid.uuid4())
        if request:
            if self.reuse_status and request.get("action") == "status":
                identifier = "status"
            wrapped = call("tool_call", {"calls": [{"name": tool, "arguments": request}]})
            wrapped["id"] = identifier
            self.message("assistant", tool_calls=json.dumps([wrapped]))
        self.tool(tool, {"structuredContent": data}, tool_call_id=identifier, tool_call_uid=str(uuid.uuid4()))

    def build(self, data):
        self.rom.write_bytes(data)
        record_build(self.game)
        self.sha = hashlib.sha256(data).hexdigest()
        self.receipt("rom_build", success=True, rom={"sha256": self.sha}, outputPath=str(self.rom))

    def play(
        self, outcome="passed", buttons="right", frames=4, action="stop", error=False, archived=False, release=None
    ):
        path = self.game / "artifacts/playtests" / str(uuid.uuid4())
        run = Recording(
            path,
            limits=recording_limits({}),
            rom={"cgb": True, "sha256": self.sha},
            runtime={},
            initial_frames=1,
            resolve_path=resolve,
        )
        run.advanced(1, initial=True, pixels="a" * 16)
        run.boot_complete()
        self.receipt("emulator_run", romSha256=self.sha, romPath=str(self.rom), recording=run.snapshot())
        if buttons:
            run.action({"type": "set_buttons", "buttons": [buttons]})
            run.append("controller", activeButtons=[buttons], appliesBeforeFrame=2)
        for frame in range(2, frames + 2):
            if frame == release:
                run.flush_steps()
                run.action({"type": "set_buttons", "buttons": []})
                run.append("controller", activeButtons=[], appliesBeforeFrame=frame)
            run.advanced(frame, initial=False, pixels="b" * 16)
        if error:
            run.failure_event("recording limit")
        run.finish("stopped" if outcome == "passed" else "failed", outcome=outcome)
        self.receipt("emulator_recording", {"action": action, "outcome": outcome}, **run.snapshot())
        self.receipt("emulator_recording", {"action": "status"}, **run.snapshot())
        if archived:
            path = self.archive(run)
        return path

    def archive(self, run):
        folder = self.game / "artifacts/recording-archives" / str(uuid.uuid4())
        folder.mkdir(parents=True)
        path = run.root.rename(folder / "recording")
        run.root.mkdir(mode=0o700)
        for marker in (".gitignore", ".npmignore"):
            (run.root / marker).write_text("*\n")
        mapping = dict(
            schemaVersion=1,
            originalPath=str(run.root),
            archivePath=str(path),
            sessionId=run.session_id,
            manifestSha256=hashlib.sha256((path / "recording.json").read_bytes()).hexdigest(),
            inventory=recording_archive_inventory(path, resolve),
        )
        for file in (folder / "mapping.json", run.root / ".recording-archive.json"):
            file.write_text(json.dumps(mapping))
            file.chmod(0o600)
        for action in ("archive", "retrieve"):
            self.receipt("emulator_recording", {"action": action}, status="archived", **mapping)
        return path

    def report(self):
        return bench.reports(self.home, self.folder)["repair-gbdk"]

    def test_longer_final_route_repeats_archived_failure_once_and_preserves_plan_results(self):
        self.build(b"original")
        self.play("failed", archived=True)
        self.build(b"fixed")
        self.play(frames=8, archived=True)
        report = self.report()
        self.assertEqual(report.kind, "gbdk")
        self.assertEqual(report.repair.recordings, "1 passed, 1 failed, 0 unknown")
        self.assertEqual(report.repair.final, "passed (9 frames)")
        self.assertEqual(report.repair.repeated, "1/1 failed runs (longest 5 frames)")
        text = bench.table({"repair-gbdk": report})
        self.assertIn("repeated inputs", text)
        self.assertNotIn("no playtest", text)
        self.tool("chromatic_playtest", {"rom": {"sha256": self.sha}, "checks": [{"id": "F1", "result": "failed"}]})
        self.assertIn("F1 did not pass", bench.table({"repair-gbdk": self.report()}))
        generic = bench.reports(self.home, ids=[SESSION])[SESSION[:14]]
        self.assertIsNone(generic.repair)
        self.assertIsNone(generic.kind)

    def test_recorded_replay_supersedes_a_manual_pass_but_does_not_count_as_manual(self):
        self.build(b"game")
        self.play()
        replay = {"sessionId": "new", "recordingPath": str(self.game / "artifacts/replay")}
        self.receipt("emulator_replay", romSha256=self.sha, recording=replay)
        self.receipt(
            "emulator_recording", {"action": "stop", "outcome": "failed"}, **replay, status="failed", outcome="failed"
        )
        report = self.report().repair
        self.assertEqual(report.final, "unknown")
        self.assertEqual(report.recordings, "1 passed, 0 failed, 0 unknown")

    def test_separate_retests_count_once_each_even_when_the_final_traversal_differs(self):
        self.build(b"original")
        self.play("failed", buttons="left")
        self.play("failed", buttons="right")
        self.play("failed", buttons="up")
        self.build(b"intermediate")
        self.play(buttons="up")
        self.build(b"fixed")
        self.play(buttons="left")
        self.play(buttons="right")
        self.play(buttons="right")
        self.play(buttons="a", frames=10)
        result = self.report().repair
        self.assertEqual(result.repeated, "2/3 failed runs (longest 5 frames)")
        self.assertEqual(result.final, "passed (11 frames)")
        self.play("failed", buttons="up")
        result = self.report().repair
        self.assertEqual(result.final, "failed (5 frames)")
        self.assertEqual(result.repeated, "2/3 failed runs (longest 5 frames)")

    def test_reused_call_id_pairs_each_stop_and_status_with_its_own_result(self):
        self.reuse_ids = True
        self.build(b"original")
        self.play("failed")
        self.build(b"fixed")
        self.play()
        result = self.report().repair
        self.assertEqual(result.recordings, "1 passed, 1 failed, 0 unknown")
        self.assertEqual(result.repeated, "1/1 failed runs (longest 5 frames)")

    def test_legacy_call_ids_cannot_turn_a_later_failure_into_an_earlier_pass(self):
        self.build(b"game")
        self.reuse_ids = True
        self.play()
        self.play("failed")
        self.db.execute("UPDATE messages SET tool_call_id = 'launch' WHERE tool_name = 'chromatic_emulator_run'")
        self.db.commit()
        self.assertEqual(self.report().repair.final, "failed (5 frames)")
        for statement in ("UPDATE messages SET tool_call_uid = NULL", "ALTER TABLE messages DROP COLUMN tool_call_uid"):
            with self.subTest(statement=statement):
                self.db.execute(statement)
                self.db.commit()
                report = self.report()
                self.assertEqual(report.repair.final, "unknown")
                self.assertEqual(report.repair.repeated, "unknown")
                self.assertEqual(report.tool_calls, 4)  # select, build, one launch and one recording result
                self.assertEqual(bench.reports(self.home, ids=[SESSION])[SESSION[:14]].tool_calls, 4)

    def test_legacy_database_with_distinct_calls_can_still_show_the_final_verdict(self):
        self.build(b"game")
        self.play()
        self.play("failed")
        self.db.execute("ALTER TABLE messages DROP COLUMN tool_call_uid")
        self.db.commit()
        self.assertEqual(self.report().repair.final, "failed (5 frames)")

    def test_legacy_status_collisions_leave_distinct_stops_intact(self):
        self.reuse_status = True
        self.build(b"game")
        self.play()
        self.play("failed")
        self.db.execute("ALTER TABLE messages DROP COLUMN tool_call_uid")
        self.db.commit()
        report = self.report()
        self.assertEqual(report.tool_calls, 7)
        self.assertEqual(report.repair.recordings, "1 passed, 1 failed, 0 unknown")
        self.assertEqual(report.repair.final, "failed (5 frames)")

    def test_reused_ids_with_distinct_modern_and_legacy_receipts_are_still_verifiable(self):
        self.build(b"game")
        self.reuse_ids = True
        self.play()
        self.db.execute(
            "UPDATE messages SET tool_call_uid = NULL WHERE id = "
            "(SELECT MIN(id) FROM messages WHERE tool_call_id = 'call_0')"
        )
        self.play("failed")
        report = self.report()
        self.assertEqual(report.repair.recordings, "1 passed, 1 failed, 0 unknown")
        self.assertEqual(report.repair.final, "failed (5 frames)")

    def test_legacy_launch_collision_only_blocks_an_earlier_verdict(self):
        self.build(b"game")
        self.play()
        self.play("failed")
        self.play()
        self.db.execute(
            "UPDATE messages SET tool_call_uid = NULL, tool_call_id = 'launch' WHERE id IN "
            "(SELECT id FROM messages WHERE tool_name = 'chromatic_emulator_run' ORDER BY id DESC LIMIT 2)"
        )
        self.db.commit()
        self.assertEqual(self.report().repair.final, "unknown")
        self.play("failed")
        self.assertEqual(self.report().repair.final, "failed (5 frames)")

    def test_only_an_unanswered_request_in_the_same_session_makes_the_pair_ambiguous(self):
        self.session("child", started=1010.0, ended=1050.0, parent=SESSION, config={"_delegate_from": SESSION})
        self.reuse_ids = True
        self.build(b"game")
        request = call("chromatic_emulator_recording", {"action": "status"})
        request["id"] = "call_0"
        self.message("assistant", session="child", tool_calls=json.dumps([request]))
        self.play()
        self.assertEqual(self.report().repair.final, "passed (5 frames)")
        self.message("assistant", tool_calls=json.dumps([request]))
        self.play()
        self.assertEqual(self.report().repair.final, "unknown")

    def test_restored_archive_uses_the_original_path_and_rechecks_its_journal(self):
        self.build(b"game")
        path = self.play(archived=True)
        mapping = json.loads((path.parent / "mapping.json").read_text())
        original = Path(mapping["originalPath"])
        original.rename(path.parent / "original-reference")
        path.rename(original)
        self.receipt(
            "emulator_recording", {"action": "restore"}, **mapping, status="restored", recordingPath=str(original)
        )
        self.assertEqual(self.report().repair.final, "passed (5 frames)")
        (original / "events.jsonl").write_text("broken")
        self.assertEqual(self.report().repair.final, "unknown")

    def test_shorter_route_or_different_button_is_not_a_repeat(self):
        self.build(b"original")
        self.play("failed", frames=8)
        self.play("failed", buttons="left")
        self.build(b"fixed")
        self.play()
        self.assertEqual(self.report().repair.repeated, "0/2 failed runs")

    def test_only_the_matching_release_frame_counts(self):
        self.build(b"original")
        self.play("failed", release=3)
        self.play("failed", release=4)
        self.build(b"fixed")
        self.play(release=3)
        self.assertEqual(self.report().repair.repeated, "1/2 failed runs (longest 5 frames)")

    def test_missing_latest_recording_does_not_fall_back_to_previous_pass(self):
        self.build(b"game")
        self.play()
        folder = self.play()
        folder.rename(folder.with_name("moved"))
        self.assertEqual(self.report().repair.final, "unknown")

    def test_boot_only_status_worker_failure_and_damaged_journal_are_unknown(self):
        self.build(b"original")
        self.play("failed", error=True)
        self.play("failed", action="status")
        self.play(buttons="")
        self.play(frames=0)
        file = self.play() / "events.jsonl"
        file.write_bytes(file.read_bytes().replace(b"right", b"left"))
        report = self.report().repair
        self.assertEqual(report.recordings, "0 passed, 0 failed, 5 unknown")
        self.assertEqual(report.final, "unknown")
        self.assertEqual(report.repeated, "unknown")

    def test_does_not_reuse_a_previous_pass_after_another_attempt_or_build(self):
        self.build(b"game")
        self.play()
        self.play("failed")
        self.assertEqual(self.report().repair.final, "failed (5 frames)")
        self.play()
        self.assertEqual(self.report().repair.repeated, "unknown")  # same ROM
        self.build(b"game")
        self.assertEqual(self.report().repair.final, "unknown")
        self.play()
        self.receipt("rom_build", success=False)
        self.assertEqual(self.report().repair.final, "unknown")

    def test_edited_source_or_failed_chat_keeps_only_the_observed_history(self):
        self.build(b"game")
        self.play()
        self.assertEqual(self.report().repair.final, "passed (5 frames)")
        (self.game / "src/main.c").write_text("void main(void) { while(1) {} }")
        self.assertEqual(self.report().repair.final, "unknown")
        record_build(self.game)
        self.record["games"]["repair-gbdk"]["exit"] = 1
        bench.write_record(self.folder, self.record)
        self.assertEqual(self.report().repair.final, "unknown")

    def test_only_matching_project_selection_and_build_hash_count(self):
        self.build(b"game")
        self.sha = "0" * 64
        self.play()
        self.assertEqual(self.report().repair.recordings, "unknown")
        self.receipt("project_select", projectPath=str(self.folder / "elsewhere/gbdk.json"))
        self.assertIsNone(self.report().kind)
