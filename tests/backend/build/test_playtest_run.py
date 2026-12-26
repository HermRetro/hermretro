import json
import shutil
from pathlib import Path
from unittest import mock

from backend.hermes import chat_state, host as hermes_host, playtesting, results, scope
from backend.library import Access
from backend.system import engines
from tests.support import FakeBrokerClient
from backend.build import pipeline, playtest, playtest_run, recordings
from backend.build.gateway import playtest_tools, report_tools
from tests.backend.build.playtest_fakes import (
    MiB,
    ROM,
    ROM_SHA,
    SESSION,
    FakeEngine,
    PlaytestCase,
    answer,
    finished,
    replayed,
    write_recording,
)
from tests.backend.build.recording_fakes import archived

DENIED = {"ok": False, "dispatched": False, "denied": {"code": "LEASE_REQUIRED", "message": "Not from a subagent."}}


class Runs(PlaytestCase):
    def test_every_bound_check_replays_on_the_games_rom(self):
        source = self.recording()
        self.bind("T1", toActionIndex=6)
        self.bind("T2")
        diverged = replayed("failed", status="diverged", problems=["Frame 140 (action 2) differs."])
        engine = FakeEngine(emulator_replay=[replayed(), diverged])
        result = self.play(engine)
        first, second = engine.calls[0][1], engine.calls[1][1]
        self.assertEqual(
            first,
            {
                "romPath": str(self.root / "build" / "game.gbc"),
                "recordingPath": str(source),
                "sessionId": SESSION,
                "branchId": "branch-0001",
                "onDivergence": "stop",
                "expect": {"frames": "match"},
                "recording": False,
                "toActionIndex": 6,
            },
        )
        self.assertNotIn("toActionIndex", second)
        counts = {"passed": 1, "sampled": 0, "failed": 1, "error": 0, "stale": 0, "unbound": 1}
        self.assertEqual(result["counts"], counts)
        self.assertEqual((result["unbound"], result["rom"]["sha256"]), (["F1"], ROM_SHA))
        passed, failed = result["checks"]
        self.assertEqual((passed["id"], passed["result"], passed["problems"]), ("T1", "passed", []))
        self.assertEqual(passed["evidence"], {"end": self.saved[0]})
        self.assertEqual((failed["result"], failed["problems"]), ("failed", ["Frame 140 (action 2) differs."]))
        self.assertEqual(failed["divergence"], {"frame": 140, "actionIndex": 2, "lastMatchedFrame": 139})
        self.assertEqual(failed["evidence"], {"expected": self.saved[1], "actual": self.saved[2]})
        self.assertIsNone(result["finishRun"])
        self.assertEqual(self.kept(), {"T1": "passed", "T2": "failed"})
        stored = playtest.read(self.root)["results"]["T2"]
        self.assertEqual((stored["romSha256"], stored["problems"]), (ROM_SHA, ["Frame 140 (action 2) differs."]))

    def test_a_scene_and_variables_are_judged_where_the_replay_ended(self):
        self.recording()
        self.bind(expect={"scene": "Cellar", "variables": {"Oil": 2}})
        observed = {"scene": "Cellar", "variables": {"Oil": 3}}
        engine = FakeEngine(emulator_replay=[replayed("failed", problems=["Oil is 3, not 2."], observed=observed)])
        entry = self.play(engine)["checks"][0]
        arguments = engine.calls[0][1]
        self.assertEqual(arguments["onDivergence"], "continue")
        self.assertEqual(arguments["expect"], {"scene": "Cellar", "variables": {"Oil": 2}, "frames": "ignore"})
        self.assertEqual((entry["result"], entry["observed"]), ("failed", observed))
        unread = replayed("needs-review", unreadable="Rebuild it in this session.", mode="rom")
        entry = self.play(FakeEngine(emulator_replay=[unread]))["checks"][0]
        self.assertEqual((entry["result"], entry["problems"]), ("error", ["Rebuild it in this session."]))

    def test_frames_matched_only_where_the_recording_kept_them_are_sampled(self):
        self.recording()
        self.bind()
        entry = self.play(FakeEngine(emulator_replay=[replayed(coverage="retained-frames")]))["checks"][0]
        self.assertEqual(entry["result"], "sampled")
        stored = playtest.read(self.root)["results"]["T1"]
        self.assertEqual(stored["coverage"], "retained-frames")
        self.assertIn("only the frames the recording kept", stored["notes"][0])

    def test_a_replay_the_engine_refused_is_an_error_kept_as_evidence(self):
        self.recording()
        self.bind()
        refused = answer({"error": "recordingPath holds the attempt x, not y"}, error=True)
        unknown = {"ok": False, "dispatched": True, "error": "worker gone"}
        for response, problem in (
            (refused, "emulator_replay: recordingPath holds the attempt x, not y"),
            (unknown, "emulator_replay: worker gone"),
            ({"ok": False, "dispatched": None, "error": "lost reply"}, "emulator_replay: lost reply"),
        ):
            entry = self.play(FakeEngine(emulator_replay=[response]))["checks"][0]
            self.assertEqual((entry["result"], entry["problems"]), ("error", [problem]))
            self.assertEqual(playtest.read(self.root)["results"]["T1"]["problems"], [problem])
        entry = self.play(FakeEngine(emulator_replay=[replayed(session="f" * 32)]))["checks"][0]
        self.assertEqual(entry["result"], "error")

    def test_a_call_the_broker_refused_keeps_nothing(self):
        self.recording()
        self.bind()
        self.bind("T2")
        self.play(FakeEngine(emulator_replay=[replayed(), replayed()]))
        before = playtest.read(self.root)
        for response in (DENIED, {"ok": False, "dispatched": False, "error": "no broker"}):
            result, why = playtest_run.run(self.root, FakeEngine(emulator_replay=[replayed(), response]), self.save)
            self.assertIsNone(result)
            self.assertIn("refused, so nothing was kept", why)
        self.assertEqual(playtest.read(self.root), before)

    def test_a_run_across_a_rebuild_keeps_nothing(self):
        self.recording()
        self.bind()
        self.bind("T2")

        def rebuilt(_arguments):
            (self.root / "build" / "game.gbc").write_bytes(ROM + b"rebuilt")
            return replayed()

        for responses in ([replayed(), replayed(rom="0" * 64)], [replayed(), rebuilt]):
            result, why = playtest_run.run(self.root, FakeEngine(emulator_replay=responses), self.save)
            self.assertIsNone(result)
            self.assertIn("ROM changed while its checks were replayed", why)
            self.assertEqual(playtest.read(self.root)["results"], {})

    def test_the_session_a_run_ended_is_named(self):
        self.recording()
        self.bind()
        live = {"romSha256": ROM_SHA, "frame": 90, "recording": {"recordingPath": "/live", "status": "recording"}}
        result = self.play(FakeEngine(emulator_replay=[replayed(ended=live)]))
        self.assertEqual(result["endedSession"], live)
        self.assertIn("ended the attempt /live that was still recording", result["nextStep"])

    def test_a_run_of_some_checks_keeps_the_others_results(self):
        self.recording()
        self.bind("T1")
        self.bind("T2")
        self.play(FakeEngine(emulator_replay=[replayed(), replayed()]))
        self.play(FakeEngine(emulator_replay=[replayed("failed")]), only=["t2"])
        self.assertEqual(self.kept(), {"T1": "passed", "T2": "failed"})
        self.assertIn("which no open check's binding has", playtest_run.run(self.root, None, self.save, ["F1"])[1])
        (self.root / "build" / "game.gbc").unlink()
        self.assertIn("has no ROM in build/", playtest_run.run(self.root, FakeEngine(), self.save)[1])

    def test_a_check_whose_recording_is_gone_is_not_replayed_and_keeps_its_result(self):
        present = self.recording()
        gone = self.recording("session-2")
        self.bind("T1")
        self.bind("T2", recording="artifacts/playtests/session-2")
        self.play(FakeEngine(emulator_replay=[replayed(), replayed()]))
        shutil.rmtree(gone)
        missing = answer({"error": "recordingPath must name an existing recording directory"}, error=True)
        engine = FakeEngine(emulator_replay=[replayed("failed"), missing])
        result = self.play(engine)
        self.assertEqual([arguments["recordingPath"] for _tool, arguments in engine.calls], [str(present)])
        self.assertEqual(([entry["id"] for entry in result["checks"]], result["unrecorded"]), (["T1"], ["T2"]))
        self.assertIn("no longer in the game (their results stand): T2. Play each again", result["nextStep"])
        self.assertIn("then run chromatic_playtest {} again and give that run's results", result["nextStep"])
        self.assertNotIn("Give these results", result["nextStep"])
        self.assertEqual(self.kept(), {"T1": "failed", "T2": "passed"})
        shutil.rmtree(present)
        engine = FakeEngine()
        self.assertEqual(self.play(engine, only=["T1"])["unrecorded"], ["T1"])
        self.assertEqual((engine.calls, self.kept()), ([], {"T1": "failed", "T2": "passed"}))


class FinishRun(PlaytestCase):
    def setUp(self):
        super().setUp()
        self.recording(outcome="passed", bytesUsed=3 * MiB)
        self.bind("F1")
        self.runs = self.root / playtest_run.RUNS

    def test_the_finishable_checks_replay_is_recorded_and_finished_in_the_same_call(self):
        self.bind("T1")
        engine = FakeEngine(emulator_replay=[replayed(), finished()])
        result = self.play(engine)
        self.assertEqual([call[1]["recording"] is False for call in engine.calls], [True, False])  # F1 last
        arguments = engine.calls[1][1]
        output = Path(arguments["recording"]["outputPath"])
        self.assertEqual((output.parent, arguments["recording"]["maxBytes"]), (self.runs, 16 * MiB))
        self.assertTrue(arguments["finishRecording"])
        self.assertEqual(result["finishRun"], str(output))
        self.assertEqual(result["checks"][1]["evidence"]["recordingPath"], str(output))
        self.assertEqual(playtest.read(self.root)["results"]["F1"]["recordingPath"], str(output))
        self.assertIn(f"{output} as finishRun", result["nextStep"])

    def test_a_failed_run_is_evidence_and_a_bad_recording_is_an_error(self):
        result = self.play(FakeEngine(emulator_replay=[finished("failed", status="diverged")]))
        self.assertEqual(result["checks"][0]["result"], "failed")
        self.assertTrue(result["finishRun"])
        for response, problem in (
            (finished(written="needs-review"), "ended with outcome needs-review, not passed"),
            (finished(replayed_actions=5), "played 5 of the run's 6 actions"),
            (replayed(recording={"recordingPath": "x", "finishError": "disk full"}), "could not be stopped: disk full"),
            (replayed(), "the replay made no recording"),
        ):
            result = self.play(FakeEngine(emulator_replay=[response]))
            entry = result["checks"][0]
            self.assertEqual(entry["result"], "error", problem)
            self.assertIn(problem, entry["problems"][-1])
            self.assertIsNone(result["finishRun"])

    def test_replays_are_checked_for_removal_only_when_the_next_one_would_exceed_a_limit(self):
        state = playtest.read(self.root)
        runs = [
            write_recording(self.runs / f"f1-2026010{day}-000000-000000", limits={"maxBytes": 320 * MiB})
            for day in range(1, 4)
        ]
        with mock.patch.object(recordings, "removable", wraps=recordings.removable) as removable:
            playtest_run._make_room(self.root, 64 * MiB, state)  # exactly four runs and 1 GiB
            removable.assert_not_called()
        self.assertEqual(sorted(self.runs.iterdir()), runs)

        playtest_run._make_room(self.root, 64 * MiB + 1, state)  # one byte over
        self.assertEqual(sorted(self.runs.iterdir()), runs[1:])
        for day in (4, 5):
            runs.append(write_recording(self.runs / f"f1-2026010{day}-000000-000000"))
        playtest_run._make_room(self.root, 64 * MiB, state)  # only the count is over
        self.assertEqual(sorted(self.runs.iterdir()), runs[2:])

    def test_room_is_made_by_count_and_bytes_and_never_from_what_is_named(self):
        old = "2026-01-01T00:00:00+00:00"
        for index in range(2):  # two big replays made before: 1 GiB reserved between them
            write_recording(self.runs / f"f1-2026010{index}-000000-000000", limits={"maxBytes": 512 * MiB})
        bound = write_recording(self.runs / "f1-20250101-000000-000000", outcome="passed", createdAt=old)
        write_recording(self.runs / "mine", createdAt=old)  # not one this module named
        write_recording(self.runs / "f1-20250102-000000-000000", status="recording", createdAt=old)
        self.bind("T1", str(bound))
        self.play(FakeEngine(emulator_replay=[replayed(), finished()]))
        left = sorted(entry.name for entry in self.runs.iterdir())
        self.assertNotIn("f1-20260100-000000-000000", left)
        self.assertNotIn("f1-20260101-000000-000000", left)
        for kept in ("f1-20250101-000000-000000", "f1-20250102-000000-000000", "mine"):
            self.assertIn(kept, left)

    def test_room_is_never_made_from_what_the_prune_keeps(self):
        old = "2026-01-01T00:00:00+00:00"
        for index in range(2):  # two big replays made since, so the old ones are the first to go
            write_recording(self.runs / f"f1-2026010{index}-000000-000000", limits={"maxBytes": 512 * MiB})
        restored = write_recording(self.runs / "f1-20250101-000000-000000", createdAt=old)
        archived(self.root, restored)
        clipped = write_recording(self.runs / "f1-20250102-000000-000000", createdAt=old)
        (clipped / "clip.gif").write_bytes(b"GIF89a")
        self.play(FakeEngine(emulator_replay=[finished()]))
        left = sorted(entry.name for entry in self.runs.iterdir())
        self.assertIn("f1-20250101-000000-000000", left)
        self.assertIn("f1-20250102-000000-000000", left)
        self.assertNotIn("f1-20260100-000000-000000", left)

    def test_room_waits_for_a_reference_it_cannot_resolve_and_follows_a_moved_games(self):
        big = {f"f1-2026010{index}-000000-000000" for index in range(2)}  # 1 GiB reserved: the next run needs room
        for name in big:
            write_recording(self.runs / name, limits={"maxBytes": 512 * MiB})
        unresolved = archived(self.root, self.base / "elsewhere")
        self.play(FakeEngine(emulator_replay=[finished()]))
        self.assertLessEqual(big, {entry.name for entry in self.runs.iterdir()})
        shutil.rmtree(unresolved)
        restored = write_recording(self.runs / "f1-20250101-000000-000000", createdAt="2026-01-01T00:00:00+00:00")
        archived(self.root, self.base / "before-the-move" / restored.relative_to(self.root))
        self.play(FakeEngine(emulator_replay=[finished()]))
        left = {entry.name for entry in self.runs.iterdir()}
        self.assertIn(restored.name, left)
        self.assertNotIn("f1-20260100-000000-000000", left)


class Report(PlaytestCase):
    def report(self, **results):
        """A report with these check results. F1 is never played here, so the report says why the turn ends with the
        game unfinished: the pipeline gate (test_pipeline.py) would hold it otherwise."""
        checks = [{"id": key, "text": f"Check {key}", "result": value} for key, value in results.items()]
        for check in checks:
            if isinstance(check["result"], tuple):
                check["result"], check["evidence"] = check["result"]
        args = {"title": "Lantern", "summary": "A lamp in the dark.", "checks": checks, "difficulty": "Easy."}
        args["unfinished"] = "F1 is not played yet."
        return json.loads(report_tools.build_report_handler(args, session_id="s1"))

    def test_a_build_report_is_held_to_the_results_on_this_rom(self):
        self.recording()
        self.bind("T1")
        self.bind("T2")
        warned = self.report(T1="passed", T2="not run", F1="not run")
        self.assertTrue(warned["ok"], warned)
        self.assertIn(
            "T1 is bound to a recording, but chromatic_playtest has not replayed", " ".join(warned["warnings"])
        )
        self.play(FakeEngine(emulator_replay=[replayed(), replayed("failed")]))
        refused = self.report(T1="not run", T2="passed", F1="not run")
        self.assertEqual(refused["code"], "INVALID_REPORT")
        self.assertIn("T1 not run, but chromatic_playtest replayed it on this ROM and it passed", refused["error"])
        self.assertIn("T2 passed, but chromatic_playtest replayed it on this ROM and it failed", refused["error"])
        accepted = self.report(T1="passed", T2="failed", F1="not run")
        self.assertTrue(accepted["ok"], accepted)
        checks = {check["id"]: check for check in accepted["report"]["checks"]}
        self.assertEqual((checks["T1"]["playtest"]["result"], checks["T2"]["playtest"]["result"]), ("passed", "failed"))
        self.assertNotIn("playtest", checks["F1"])
        self.bind("T2", toActionIndex=2)  # bound again, on purpose: the failure was for the binding before
        self.assertTrue(self.report(T1="passed", T2="passed", F1="not run")["ok"])

    def test_a_check_the_run_could_not_judge_is_verified_with_evidence(self):
        self.recording()
        self.bind()
        self.play(FakeEngine(emulator_replay=[answer({"error": "source debug missing"}, error=True)]), only=["T1"])
        refused = self.report(T1="passed", T2="not run", F1="not run")
        self.assertIn("could not judge it on this ROM (emulator_replay: source debug missing)", refused["error"])
        self.recording("by-hand")
        accepted = self.report(T1=("passed", "artifacts/playtests/by-hand/recording.json"), T2="not run", F1="not run")
        self.assertTrue(accepted["ok"], accepted)
        verified = accepted["report"]["checks"][0]["playtest"]
        self.assertEqual(
            verified, {"result": "error", "ranAt": verified["ranAt"], "verifiedBy": "artifacts/playtests/by-hand"}
        )
        self.recording("older", rom=b"older rom")
        refused = self.report(T1=("passed", "artifacts/playtests/older"), T2="not run", F1="not run")
        self.assertIn("played another ROM", refused["error"])

    def test_a_check_matched_on_sampled_frames_passes_with_a_warning(self):
        self.recording()
        self.bind()
        self.play(FakeEngine(emulator_replay=[replayed(coverage="retained-frames")]))
        accepted = self.report(T1="passed", T2="not run", F1="not run")
        self.assertTrue(accepted["ok"], accepted)
        self.assertIn("T1 matched only on the frames its recording kept", " ".join(accepted["warnings"]))


class Tool(PlaytestCase):
    def tool(self, session_id="s1", **args):
        return json.loads(playtest_tools.playtest_handler(args, session_id=session_id, conversation_id="c1"))

    def engine(self, engine, context=None, notice=None):
        def engine_call(tool, arguments, kwargs, policy):
            self.assertEqual(policy, {"plan_replay": True})
            response = engine(tool, arguments)
            return ({**response, "notice": notice} if notice else response), context

        return mock.patch.object(hermes_host, "engine_call", engine_call)

    def test_status_and_partial_runs_track_the_whole_plan_without_replaying_twice(self):
        folder = self.recording()
        self.bind("T1")
        self.bind("T2")
        engine = FakeEngine(emulator_replay=[replayed(), replayed()])
        with self.engine(engine), mock.patch.object(playtesting, "saved", self.save):
            short = self.tool(checks=["T1"])
            status = self.tool(action="status")
            self.assertEqual(short["review"], status["review"])
            self.assertEqual(status["review"], {"notRun": ["T2"], "unbound": ["F1"]})
            self.assertEqual(len(engine.calls), 1)
            full = self.tool(checks=["T1"], detail=True)
        self.assertIn("evidence", full["checks"][0])
        self.assertNotIn("evidence", short["checks"][0])
        self.assertEqual(short["checks"][0]["judgedBy"], ["frames"])
        self.assertEqual(self.tool(detail=1)["code"], "INVALID_ARGUMENTS")
        self.assertEqual(self.kept(), {"T1": "passed"})
        (self.root / "build/game.gbc").write_bytes(ROM + b"new")
        changed = self.tool(action="status")["review"]
        self.assertEqual(changed["staleResults"], ["T1"])
        self.assertEqual(changed["notRun"], ["T2"])
        self.plan("T1 | another goal | not run", "T2 | the lamp lights | not run")
        folder.rename(folder.with_name("elsewhere"))
        self.assertEqual(self.tool(action="status")["review"], {"stale": ["T1"], "unrecorded": ["T2"]})

    def test_audio_binding_is_atomic_and_preserves_the_signal_counts(self):
        self.recording()
        for invalid in (
            None,
            {},
            {"frames": True},
            {"frames": 121},
            {"frames": 1, "minFrames": 2},
            {"frames": 2, "channel": "music"},
            {"frames": 1, "extra": 2},
        ):
            result = self.tool(
                action="bind",
                recording=SESSION,
                bindings=[{"check": "T1"}, {"check": "T2", "expect": {"audio": invalid}}],
            )
            self.assertEqual(result["code"], "INVALID_BINDING", invalid)
            self.assertFalse(playtest.read(self.root)["bindings"])
        audio = {"frames": 12, "channel": "noise"}
        bound = self.tool(action="bind", recording=SESSION, check="T1", expect={"audio": audio})
        self.assertEqual(bound["binding"]["expect"], {"audio": audio, "frames": "ignore"})
        seen = {"audio": {"frames": 12, "signalFrames": 6, "activeDuringSignal": {"noise": 5}}}
        engine = FakeEngine(emulator_replay=[replayed(observed=seen)])
        with self.engine(engine), mock.patch.object(playtesting, "saved", self.save):
            result = self.tool()
        self.assertEqual(engine.calls[0][1]["onDivergence"], "continue")
        self.assertEqual(result["checks"][0]["observed"], seen)
        self.assertEqual(result["checks"][0]["judgedBy"], ["audio"])

    def test_the_tool_binds_runs_and_unbinds(self):
        self.recording()
        bound = self.tool(action="bind", check="T1", recording=SESSION)
        self.assertTrue(bound["ok"], bound)
        self.assertEqual(bound["unbound"], ["T2", "F1"])
        self.assertIn("after every rebuild", bound["nextStep"])
        refused = self.tool(action="bind", check="T7", recording=SESSION)
        self.assertEqual(refused["code"], "INVALID_BINDING")
        with self.engine(FakeEngine(emulator_replay=[replayed()]), "where the chat stands", "Engine restarted."):
            with mock.patch.object(playtesting, "saved", self.save):
                ran = self.tool()
        self.assertEqual(next(iter(ran)), "hermretroContext")
        self.assertEqual((ran["checks"][0]["result"], ran["notice"]), ("passed", "Engine restarted."))
        self.assertEqual(self.tool(action="unbind", check="T1")["bound"], [])
        for args, problem in (
            ({"action": "remove"}, "action must be one of"),
            ({"action": "run", "check": "T1"}, "run takes no check"),
            ({"checks": "T1"}, "checks must be a list"),
        ):
            self.assertEqual(self.tool(**args)["code"], "INVALID_ARGUMENTS", args)
            self.assertIn(problem, self.tool(**args)["error"])
        self.assertEqual(self.tool(checks=["T1"])["code"], "NOT_RUN")

    def test_compiled_variable_bindings_need_both_a_v2_chat_and_a_v2_game(self):
        self.recording()
        descriptor = self.root / "gbdk.json"
        variables = {"wind": -1, "hero.x": 310, "actors[2].state": 3, "map[0][1]:u16": 65535}
        item = {"check": "T1", "expect": {"variables": variables}}
        for chat, version in (
            (engines.HERMRETRO_V2, 1),
            (engines.HERMRETRO_V2, True),
            (engines.HERMRETRO_V2, "2"),
            (engines.HERMRETRO_V2, 2.5),
            (engines.HERMRETRO, 2),
        ):
            descriptor.write_text(json.dumps({"hermretro": version}))
            with mock.patch.object(scope, "current", return_value=Access(chat, self.root, mode="guided")):
                self.assertEqual(self.tool(action="bind", recording=SESSION, **item)["code"], "INVALID_BINDING")

        descriptor.write_text('{"hermretro":2.0}')
        with mock.patch.object(scope, "current", return_value=Access(engines.HERMRETRO_V2, self.root, mode="guided")):
            for invalid in (
                {"hero..x": 1},
                {"a[-1]": 1},
                {"a[123456]": 0},
                {"wind:i8": -129},
                {"hero.x": 1, "hero.x:i16": 2},
                {"a[0]": 65536},
            ):
                second = {"check": "T2", "expect": {"variables": invalid}}
                result = self.tool(action="bind", recording=SESSION, bindings=[item, second])
                self.assertEqual(result["code"], "INVALID_BINDING")
            self.assertEqual(playtest.read(self.root)["bindings"], {})
            bound = self.tool(action="bind", recording=SESSION, **item)
            self.assertTrue(bound["ok"], bound)
            self.assertEqual(bound["binding"]["expect"]["variables"], variables)
            descriptor.write_text('{"hermretro":2}')
            result = self.tool(action="bind", recording=SESSION, bindings=[item, {"check": "T2"}])
            self.assertTrue(result["ok"], result)
            self.plan("T1 | check the new location | passed", "T2 | the lamp lights | passed")
            recheck = self.tool(action="status")["recovery"]["options"][0]["recheck"]
            engine = FakeEngine(emulator_replay=[replayed()])
            with self.engine(engine), mock.patch.object(playtesting, "saved", self.save):
                replay = self.tool(**recheck)
            self.assertTrue(replay["ok"], replay)
            self.assertEqual(engine.calls[0][1]["expect"]["variables"], variables)

    def test_the_tool_binds_several_checks_of_one_recording_in_one_call(self):
        self.recording()
        bound = self.tool(
            action="bind", recording=SESSION, branchId="branch-0001", bindings=[{"check": "T1"}, {"check": "T2"}]
        )
        self.assertTrue(bound["ok"], bound)
        self.assertEqual([binding["id"] for binding in bound["bindings"]], ["T1", "T2"])
        self.assertEqual(bound["bound"], ["T1", "T2"])
        both = self.tool(action="bind", recording=SESSION, check="F1", bindings=[{"check": "T1"}])
        self.assertEqual(both["code"], "INVALID_ARGUMENTS")
        self.assertIn("not both", both["error"])

    def test_a_refused_run_keeps_the_note_and_the_notice(self):
        self.recording()
        self.tool(action="bind", check="T1", recording=SESSION)
        with self.engine(FakeEngine(emulator_replay=[DENIED]), "where the chat stands", "Engine restarted."):
            ran = self.tool()
        self.assertEqual(
            (ran["code"], ran["hermretroContext"], ran["notice"]),
            ("NOT_RUN", "where the chat stands", "Engine restarted."),
        )

    def test_a_subagent_changes_nothing(self):
        self.recording()
        self.tool(action="bind", check="T1", recording=SESSION)
        before = playtest.read(self.root)
        with mock.patch.object(hermes_host, "is_child", lambda _session: True):
            for args in (
                {},
                {"action": "bind", "check": "T2", "recording": SESSION},
                {"action": "unbind", "check": "T1"},
            ):
                self.assertEqual(self.tool(**args)["code"], "PARENT_ONLY", args)
        self.assertEqual(playtest.read(self.root), before)

    def test_a_broker_that_cannot_start_points_at_setup(self):
        self.recording()
        self.bind()
        down = mock.Mock(side_effect=hermes_host.BrokerUnavailable("no node"))
        with mock.patch.object(hermes_host, "ensure_broker", down):
            answer = self.tool()
        self.assertEqual(answer["code"], "UNAVAILABLE")
        self.assertIn("hermretro:setup", answer["nextStep"])

    def test_a_broker_of_older_code_that_will_not_make_way_asks_to_try_again_later(self):
        self.recording()
        self.bind()
        before = playtest.read(self.root)
        old = mock.Mock(side_effect=hermes_host.BrokerRestarting("an older hermretro is still running", waits=False))
        with mock.patch.object(hermes_host, "ensure_broker", old):
            answer = self.tool()
        self.assertEqual(answer["code"], "RESTARTING")
        self.assertIn("Do not stop or restart hermretro's background processes", answer["nextStep"])
        self.assertEqual(playtest.read(self.root), before)


class BuildReplay(PlaytestCase):
    def build(self, engine, args):
        handler = hermes_host.make_tool_handler(mock.Mock(), {"name": "rom_build"})

        def dispatch(name, params, kwargs, policy=None):
            return engine(name, params), None

        with (
            mock.patch.object(hermes_host, "engine_call", dispatch),
            mock.patch.object(playtesting, "saved", self.save),
        ):
            return json.loads(handler(args, session_id="s1", conversation_id="c1"))

    def test_rebuild_checks_the_exact_rom_and_retains_failed_evidence(self):
        self.recording()
        self.bind(expect={"variables": {"Lamp": 1}})
        engine = FakeEngine(
            rom_build=[answer({"success": True, "rom": {"sha256": ROM_SHA}})],
            emulator_replay=[replayed("failed", problems=["Lamp stayed off"])],
        )
        result = self.build(engine, {"replayChecks": True})
        self.assertTrue(result["structuredContent"]["success"])
        self.assertEqual(engine.calls[0], ("rom_build", {}))
        check = result["playtest"]["checks"][0]
        self.assertEqual(check["judgedBy"], ["variables"])
        self.assertEqual(check["requirement"], "the gate stays shut")
        self.assertEqual(self.kept(), {"T1": "failed"})
        self.assertIn("buildRef", result)

    def test_tap_misses_survive_passing_embedded_replay_only_on_that_rom(self):
        self.recording()
        self.bind()
        chat_state.reset()
        self.addCleanup(chat_state.reset)
        ids = {"session_id": "s1", "conversation_id": "c1"}
        chat_state.engine_result(
            "emulator_input_test",
            {},
            answer({"romSha256": ROM_SHA, "missedOffsets": [2], "hold": 1}),
            project=lambda: str(self.root),
            **ids,
        )
        engine = FakeEngine(
            rom_build=[answer({"success": True, "rom": {"sha256": ROM_SHA}})],
            emulator_replay=[replayed()],
        )
        replay = self.build(engine, {"replayChecks": True})["playtest"]
        self.assertEqual(self.kept(), {"T1": "passed"})
        self.assertEqual(replay["sessionDiagnostics"]["input"]["missed"], 1)

        def status():
            return json.loads(playtest_tools.playtest_handler({"action": "status"}, **ids))

        self.assertEqual(status()["sessionDiagnostics"], replay["sessionDiagnostics"])
        (self.root / "build/game.gbc").write_bytes(ROM + b"new")
        self.assertNotIn("sessionDiagnostics", status())

    def test_no_implicit_replays_or_replays_of_replaced_roms(self):
        self.recording()
        self.bind()
        for args, sha in [({}, ROM_SHA), ({"replayChecks": True}, "f" * 64)]:
            engine = FakeEngine(rom_build=[answer({"success": True, "rom": {"sha256": sha}})])
            result = self.build(engine, args)
            self.assertEqual(engine.calls, [("rom_build", {})])
            if args:
                self.assertIn("differs", result["playtest"]["error"])
                self.assertEqual(result["playtest"]["code"], "NOT_RUN")
                self.assertIn("nextStep", result["playtest"])
            else:
                self.assertNotIn("playtest", result)
        self.assertEqual(self.kept(), {})

    def test_current_summary_separates_failures_from_unbound_and_stale_checks(self):
        self.recording()
        self.bind()
        self.play(FakeEngine(emulator_replay=[replayed("failed")]))
        summary = pipeline.check_summary(self.root)
        self.assertEqual(summary["review"]["failed"]["ids"], ["T1"])
        self.assertEqual(summary["review"]["unbound"]["ids"], ["T2", "F1"])
        self.plan("T1 | a different requirement | not run")
        self.assertEqual(pipeline.check_summary(self.root)["review"], {"stale": {"count": 1, "ids": ["T1"]}})

    def test_bad_build_arguments_never_dispatch(self):
        for args in ({"replayChecks": 1}, {"replayChecks": True, "projectPath": "/another"}):
            engine = FakeEngine()
            result = self.build(engine, args)
            self.assertEqual(result["code"], "INVALID_ARGUMENTS")
            self.assertFalse(result["dispatched"])
            self.assertIn("projectPath", result["nextStep"])
            self.assertEqual(engine.calls, [])

    def test_compaction_context_reflects_the_replay_and_persisted_verdict(self):
        self.recording()
        self.bind()
        chat_state.reset()
        self.addCleanup(chat_state.reset)
        kwargs = {"session_id": "s", "conversation_id": "s"}
        chat_state.engine_result(
            "emulator_run",
            {},
            answer({"frame": 42, "romSha256": ROM_SHA, "recording": {"sessionId": SESSION, "status": "recording"}}),
            project=lambda: str(self.root),
            **kwargs,
        )
        chat_state.compacted(session_id="s")
        engine = FakeEngine(
            rom_build=[answer({"success": True, "rom": {"sha256": ROM_SHA}})],
            emulator_replay=[replayed()],
        )
        client = FakeBrokerClient(lambda owner, name, args, **options: engine(name, args))
        # Build-time replay is a C workflow. Native Guided runs its plan separately.
        entry = {"projectRoot": str(self.root), "kind": "gbdk", "initialPlan": False}
        with (
            mock.patch.object(hermes_host, "_chat_binding", return_value=("game", entry)),
            mock.patch.object(hermes_host, "ensure_broker", lambda **_: client),
            mock.patch.object(playtesting, "saved", self.save),
        ):
            handler = hermes_host.make_tool_handler(mock.Mock(), {"name": "rom_build"})
            result = json.loads(handler({"replayChecks": True}, **kwargs))
        note = result[results.CONTEXT_KEY]
        self.assertIn("frame 300", note)
        self.assertNotIn("frame 42", note)
        self.assertNotIn(SESSION, note)
        self.assertIn('"passed":1', note)
        self.assertNotIn('"notRun"', note)
