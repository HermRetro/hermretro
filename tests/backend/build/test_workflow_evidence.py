"""Interactive verification agrees with the authored plan and distinguishes replay checkpoints."""

from backend.build import playtest
from backend.build.gateway import playtest_run
from tests.backend.build.playtest_fakes import FakeEngine, replayed
from tests.backend.build.test_workflow_delivery import BRIEF, COVERAGE, PLAN, Delivery

REPEATED = [dict(row, visualReason="Only the recording shows the frog moving along the route.") for row in COVERAGE]
SPLIT = PLAN.replace("R1, R2", "R1") + "| T2 | R2 | the parcel lands in the doorway | not run |\n"


class Evidence(Delivery):
    def verify(self, coverage=COVERAGE):
        return self.submit("verify", summary="Checked the route.", coverage=coverage)

    def reject(self, coverage=COVERAGE):
        answer = self.verify(coverage)
        self.assertEqual(answer.get("code"), "COVERAGE", answer)
        self.assertEqual(self.stage(), "verify")

    def test_new_workflow_requires_a_table_with_requirements_and_expected_outcomes(self):
        self.to_verify(run=None)
        self.assertIs(self.registry.get(self.game)["workflow"]["plannedChecks"], True)
        plan = self.root / "docs/game/TEST-PLAN.md"
        for text in (
            "T1: the van reaches a doorway",
            PLAN.replace("Requirement", "Notes"),
            PLAN.replace("Then", "Given"),
            PLAN.replace("the van reaches a doorway", "  "),
            PLAN.replace("R1, R2", ""),
            PLAN.replace("R1, R2", "R1"),
            PLAN.replace("R1, R2", "R1, R2, R3"),
            PLAN.replace("R1, R2", "R1, R1, R2"),
            PLAN.replace("R1, R2", "R1 R2"),
            PLAN.replace("Status", "Requirement"),
            PLAN.replace("Status", "When and then"),
            PLAN + "| t1 | R1, R2 | the van returns | not run |\n",
        ):
            with self.subTest(text=text):
                plan.write_text(text)
                self.bind_t1()
                self.replay()
                self.reject()

    def test_superseded_targets_and_blank_optional_status_do_not_leave_pending_work(self):
        self.to_verify(plan_text=PLAN.replace(" not run |", "|") + "| T2 | R1 | prior outcome | superseded |\n")
        self.assertEqual(self.status()["pendingReplay"], [])
        self.assertTrue(self.verify()["ok"])

    def test_normalized_duplicates_and_recovery_hint(self):
        self.to_verify(run=None)
        self.assertEqual(self.status()["pendingReplay"], ["R1", "R2"])
        self.replay()
        self.assertEqual(self.status()["pendingReplay"], [])
        self.reject([dict(COVERAGE[0], checks=["T1", "t1"]), COVERAGE[1]])

    def test_old_session_keeps_line_checks_and_shared_visual_reasons(self):
        self.to_verify(legacy=True, plan_text="T1: the van reaches a doorway")
        self.assertTrue(self.verify(REPEATED)["ok"])
        self.assertDelivered(self.present())
        self.assertDelivered(self.report())
        self.assertEqual(self.stage(), "done")

    def test_frog_post_one_movement_replay_needs_distinct_observations(self):
        self.start()
        self.approve_brief(
            {
                **BRIEF,
                "title": "Frog Post",
                "summary": "Deliver letters across the pond.",
                "plays": ["Hop between pads.", "Collect letters.", "Reach the mailbox.", "Recover after a fall."],
                "controls": [{"action": "Hop", "button": "D-pad"}],
            }
        )
        self.create_game()
        self.prepare(
            plan_text=PLAN.replace("R1, R2", "R1, R2, R3, R4").replace("the van reaches a doorway", "the frog hops")
        )
        self.complete_build()
        self.reject([dict(REPEATED[0], requirement=f"R{i}") for i in range(1, 5)])

    def test_repeated_visual_reason_requires_distinct_observations(self):
        self.to_verify()
        self.reject(REPEATED)
        self.assertTrue(self.verify()["ok"])

    def two_checks(self, first=3, second=3, plan_text=SPLIT):
        self.to_verify(plan_text=plan_text, run=None)
        items = [{"check": "T1", "toActionIndex": first}, {"check": "T2", "toActionIndex": second}]
        _, problems = playtest.bind_many(self.root, FakeEngine(), "artifacts/playtests/t1", items, named=False)
        self.assertFalse(problems)
        engine = FakeEngine(
            emulator_replay=[replayed(rom=self.sha, actions=6 if index is None else index) for index in (first, second)]
        )
        self.assertIsNone(playtest_run.run(self.root, engine, lambda _result: [])[1])

    def test_two_ids_at_one_checkpoint_still_need_distinct_observations(self):
        self.two_checks()
        self.reject([REPEATED[0], dict(REPEATED[1], checks=["T2"])])
        self.assertTrue(self.verify([COVERAGE[0], dict(COVERAGE[1], checks=["T2"])])["ok"])

    def test_implicit_and_explicit_last_action_are_one_observation(self):
        self.two_checks(first=None, second=6)
        self.reject([REPEATED[0], dict(REPEATED[1], checks=["T2"])])

    def test_distinct_action_indices_allow_the_same_observation(self):
        self.two_checks(second=5)
        self.assertTrue(self.verify([REPEATED[0], dict(REPEATED[1], checks=["T2"])])["ok"])

    def test_same_checkpoint_set_in_a_different_order_still_needs_distinct_observations(self):
        self.two_checks(second=5, plan_text=PLAN + "| T2 | R1, R2 | the van stops | not run |\n")
        self.reject([dict(REPEATED[0], checks=["T1", "T2"]), dict(REPEATED[1], checks=["T2", "T1"])])
        self.assertTrue(self.verify([dict(row, checks=["T1", "T2"]) for row in COVERAGE])["ok"])

    def test_an_extra_passing_check_cannot_go_undeclared(self):
        self.two_checks(plan_text=PLAN + "| T2 | | the van stops | not run |\n")
        self.reject()

    def test_coverage_cannot_suppress_or_add_planned_links(self):
        self.two_checks(plan_text=SPLIT.replace("| T2 | R2", "| T2 | R1, R2"))
        self.reject([COVERAGE[0], dict(COVERAGE[1], checks=["T2"])])
        both = dict(COVERAGE[0], checks=["T1", "T2"])
        self.reject([both, dict(COVERAGE[1], checks=["T1", "T2"])])
        self.assertTrue(self.verify([both, dict(COVERAGE[1], checks=["T2"])])["ok"])

    def test_unmapped_finish_and_superseded_checks_need_no_requirement(self):
        self.to_verify(
            plan_text=PLAN.replace("Then", "When and then")
            + "| T2 | | | superseded |\n| F1 | | finish the route | not run |\n"
        )
        self.reject([COVERAGE[0], dict(COVERAGE[1], checks=["T1", "F1"])])
        self.assertTrue(self.verify()["ok"])

    def test_header_change_alone_invalidates_the_receipt(self):
        original = (
            "| ID | Requirement | Given | Then |\n|---|---|---|---|\n"
            "| T1 | R1, R2 | the van is parked | the van reaches a doorway |\n"
        )
        self.to_verify(plan_text=original)
        self.assertTrue(self.verify()["ok"])
        self.assertDelivered(self.present())
        plan = self.root / "docs/game/TEST-PLAN.md"
        plan.write_text(original.replace("Given | Then", "Then | Given"))
        self.assertFalse(self.report()["ok"])
        status = self.status()
        self.assertEqual(status["stage"], "verify")
        self.assertEqual(status["receipts"], [])
        self.assertEqual(status["pendingReplay"], ["R1", "R2"])
