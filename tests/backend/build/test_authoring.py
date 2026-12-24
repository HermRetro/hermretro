"""An older playable cartridge is a comparison aid, never evidence about a later build."""

from unittest.mock import patch

from backend.build import authoring, finish_run, plan_checks, playtest_run
from tests.backend.build.playtest_fakes import ROM, ROM_SHA, FakeEngine, PlaytestCase, replayed


class SafetyCopy(PlaytestCase):
    def setUp(self):
        super().setUp()
        self.plan("T1 | the gate stays shut | not run", "T2 | the lamp lights | not run")
        self.recording()
        for check in ("T1", "T2"):
            self.assertFalse(self.bind(check)[1])
        self.rom = self.root / "build/game.gbc"
        self.copy = self.root / authoring.COPY

    def run_checks(self, *answers, only=None):
        ran = self.play(FakeEngine(emulator_replay=list(answers)), only)
        return playtest_run.feedback(self.root, ran)

    def test_case_only_change_to_a_bound_check_keeps_the_verified_copy(self):
        self.plan("T1 | the gate stays shut | not run", "t2 | the lamp lights | not run")
        passed = self.run_checks(replayed(), replayed())
        self.assertEqual(authoring.preserve(self.root, passed), {"recoveryRom": "build/recovery/last-verified.gbc"})

    def test_partial_failed_and_unretained_replays_never_replace_the_copy(self):
        passed = self.run_checks(replayed(), replayed())
        result = authoring.preserve(self.root, passed)
        self.assertEqual(result, {"recoveryRom": "build/recovery/last-verified.gbc"})
        self.assertEqual(self.copy.read_bytes(), ROM)
        self.assertIn(ROM_SHA[:12], authoring.progress(self.root, None))
        partial = self.run_checks(replayed(), only=["T1"])
        self.assertEqual(partial["review"], {})
        self.assertFalse(authoring.preserve(self.root, partial))
        dropped = dict(passed, checks=[{**c, "notes": ["Not kept: binding changed"]} for c in passed["checks"]])
        self.assertFalse(authoring.preserve(self.root, dropped))
        self.assertFalse(authoring.preserve(self.root, {**passed, "unrecorded": ["T1"]}))
        failed = self.run_checks(replayed("failed"), replayed(coverage="sampled"))
        self.assertFalse(authoring.preserve(self.root, failed))
        self.assertFalse(authoring.preserve(self.root, passed))
        note = authoring.progress(self.root, {"ok": False})
        for expected in ("failed T1", "the gate stays shut", "sampled T2", "Last build failed", "recovery/"):
            self.assertIn(expected, note)
        self.rom.rename(self.root / "previous")
        self.assertIsNone(finish_run.current_rom(self.root)[0])
        self.assertEqual(self.copy.read_bytes(), ROM)

    def test_rom_change_and_changed_plan_do_not_claim_success(self):
        passed = self.run_checks(replayed(), replayed())
        self.rom.write_bytes(b"new build")
        self.assertIn("recoveryWarning", authoring.preserve(self.root, passed))
        self.rom.write_bytes(ROM)
        self.plan("T1 | revised | not run", "T2 | the lamp lights | not run")
        self.assertFalse(authoring.preserve(self.root, passed))
        self.assertIn("stale T1", authoring.progress(self.root, None))
        self.assertFalse(self.copy.exists())

    def test_reserve_recommends_replay_for_bound_checks_and_disappears_after_success(self):
        def hint():
            return authoring.progress(self.root, None, remaining=25, budget_only=True)

        self.assertIn("Replay bound checks", hint())
        self.assertNotIn("Record with", hint())
        self.run_checks(replayed("failed"), replayed())
        self.assertIn("Inspect failing", hint())
        self.run_checks(replayed(), replayed())
        self.assertEqual(hint(), "")

    def test_links_and_failed_publication_cannot_overwrite_another_file(self):
        passed = self.run_checks(replayed(), replayed())
        self.copy.parent.symlink_to(self.base, target_is_directory=True)
        with self.assertRaises(OSError):
            authoring.preserve(self.root, passed)
        self.assertFalse((self.base / self.copy.name).exists())
        self.copy.parent.rename(self.root / "linked")
        self.copy.parent.mkdir()
        self.copy.write_bytes(b"old")
        with patch("backend.build.checkpoints.os.replace", side_effect=OSError("disk")):
            with self.assertRaises(OSError):
                authoring.preserve(self.root, passed)
        self.assertEqual(self.copy.read_bytes(), b"old")
        self.assertEqual(list(self.copy.parent.iterdir()), [self.copy])

    def test_bounded_recovery_never_reads_a_linked_plan(self):
        self.plan(*(f"T{i} | action {i} {'z' * 200} | not run" for i in range(1, 41)))
        note = authoring.progress(self.root, None)
        self.assertIn("unbound T3,T4,T5 +35", note)
        self.assertLess(len(note), 350)
        plan = plan_checks.plan_path(self.root)
        external = plan.rename(self.base / "outside.md")
        plan.symlink_to(external)
        self.assertEqual(authoring.progress(self.root, None), "")

    def test_binding_is_provisional_and_compares_only_exact_build_inputs(self):
        from tests.support import recorded_build
        from backend.build import checkpoints

        (self.root / "gbdk.json").write_text("{}")
        (self.root / "src").mkdir()
        source = self.root / "src/game.c"
        source.write_text("int hp;\nint radius=8;\nint room;\n")
        last = recorded_build(self.root)
        result = authoring.bound(self.root, last)
        self.assertEqual(result["boundRom"], str(checkpoints.BOUND))
        self.assertFalse(self.copy.exists())
        self.assertEqual(self.kept(), {})
        self.assertIn("Unverified", authoring.progress(self.root, None))
        source.write_text("int hp;\nint radius=12;\nint room;\n")
        report = authoring.status(self.root, {})["safetyCopies"][0]
        self.assertFalse(report["verifiedAtCapture"])
        self.assertEqual(
            report["compare"],
            {"file": "src/game.c", "line": 2, "current": "int radius=12;\n", "previous": "int radius=8;\n"},
        )
        self.assertIn("radius=12", source.read_text())
        passed = self.run_checks(replayed(), replayed())
        authoring.preserve(self.root, passed, last)
        self.assertFalse(self.copy.with_suffix(".json").exists())
        self.assertEqual(self.copy.read_bytes(), ROM)
        self.assertFalse(authoring.bound(self.root, last))

    def test_incomplete_mixed_or_failed_bindings_do_not_replace_a_candidate(self):
        from backend.build import checkpoints

        candidate = self.root / checkpoints.BOUND
        candidate.parent.mkdir(parents=True)
        candidate.write_bytes(b"previous")
        self.run_checks(replayed("failed"), replayed())
        self.assertFalse(authoring.bound(self.root, None))
        self.recording("other", rom=b"different")
        self.assertFalse(self.bind("T1", recording="artifacts/playtests/other")[1])
        self.assertFalse(authoring.bound(self.root, None))
        self.plan("T1 | changed | not run", "T2 | the lamp lights | not run")
        self.assertFalse(authoring.bound(self.root, None))
        self.assertEqual(candidate.read_bytes(), b"previous")

    def test_recapturing_identical_rom_without_matching_sources_discards_the_old_comparison(self):
        from backend.build import checkpoints
        from tests.support import recorded_build

        (self.root / "gbdk.json").write_text("{}")
        (self.root / "src").mkdir()
        source = self.root / "src/game.c"
        source.write_text("int hp=3;")
        last = recorded_build(self.root)
        checkpoints.save(self.root, checkpoints.VERIFIED, ROM, last)
        source.write_text("int hp=3; /* changed */")
        self.assertIn("compare", checkpoints.compare(self.root)[0])
        checkpoints.save(self.root, checkpoints.VERIFIED, ROM, last)
        self.assertEqual(self.copy.read_bytes(), ROM)
        self.assertNotIn("compare", checkpoints.compare(self.root)[0])

    def test_comparisons_ignore_linked_sources_and_mismatched_snapshot(self):
        from backend.build import checkpoints
        from tests.support import recorded_build

        (self.root / "gbdk.json").write_text("{}")
        (self.root / "src").mkdir()
        source = self.root / "src/game.c"
        source.write_text("int hp=3;")
        authoring.preserve(self.root, self.run_checks(replayed(), replayed()), recorded_build(self.root))
        self.assertTrue(self.copy.with_suffix(".json").exists())
        other = source.rename(self.base / "other")
        other.write_text("private")
        source.symlink_to(other)
        self.assertNotIn("compare", checkpoints.compare(self.root)[0])
        source.rename(self.base / "link")
        source.write_text("int hp=4;")
        self.assertIn("compare", checkpoints.compare(self.root)[0])
        self.copy.write_bytes(b"different")
        self.assertNotIn("compare", checkpoints.compare(self.root)[0])

    def test_prefix_uses_last_passing_check_even_after_a_visual_difference(self):
        self.assertFalse(self.bind("T1", toActionIndex=4)[1])
        self.assertFalse(self.bind("T2", toActionIndex=6)[1])
        report = self.run_checks(replayed(actions=4), replayed("failed", status="diverged"))
        hint = authoring.repair(self.root, report)["repair"]
        self.assertEqual(hint["firstFrameDifference"]["frame"], 140)
        self.assertEqual(hint["lastPassingCheck"], "T1")
        self.assertEqual(hint["checks"], ["T2"])
        self.assertEqual(hint["chromatic_emulator_replay"]["toActionIndex"], 4)
        self.assertEqual(self.kept(), {"T1": "passed", "T2": "failed"})
        self.assertEqual(
            authoring.status(self.root, {"rom": ROM_SHA, "review": report["review"]})["repair"]["lastPassingCheck"],
            "T1",
        )
        self.rom.write_bytes(b"next")
        self.assertFalse(authoring.repair(self.root, report))

    def test_repair_never_borrows_a_prefix_from_another_session_or_a_dropped_result(self):
        self.recording("other", session="7" * 32)
        self.assertFalse(self.bind("T1", recording="artifacts/playtests/other", toActionIndex=4)[1])
        report = self.run_checks(replayed(actions=4), replayed("failed", status="diverged"))
        hint = authoring.repair(self.root, report)["repair"]
        self.assertNotIn("lastPassingCheck", hint)
        self.assertEqual(hint["chromatic_emulator_replay"]["toActionIndex"], 1)
        report["checks"][1]["notes"] = ["Not kept: new revision"]
        self.assertFalse(authoring.repair(self.root, report))

    def test_late_budget_names_failed_checks_then_warns_about_regressions(self):
        self.run_checks(replayed(), replayed("failed"))
        tip = authoring.progress(self.root, None, remaining=8, budget_only=True)
        self.assertIn("repair prefix", tip)
        self.assertIn("Open: T2", tip)
        self.run_checks(replayed(), replayed())
        self.assertIn("Late edits", authoring.progress(self.root, None, remaining=8, budget_only=True))
        self.assertFalse(authoring.progress(self.root, None, remaining=3, budget_only=True))

    def test_long_failed_recording_budget_is_shared_across_its_checks(self):
        self.assertFalse(self.bind("T1", toActionIndex=700)[1])
        self.assertFalse(self.bind("T2", toActionIndex=800)[1])
        self.run_checks(replayed("failed", actions=700), replayed("failed", actions=800))
        tip = authoring.progress(self.root, None, remaining=20, budget_only=True)
        self.assertIn("~18 iterations", tip)
        self.assertIn("long recordings", tip)
        self.assertIn("Prioritize verification", authoring.progress(self.root, None, remaining=15, budget_only=True))
