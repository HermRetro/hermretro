from datetime import UTC, datetime
import hashlib
import json
import os
import time
import unittest
from unittest import mock

from backend.build import playtest
from backend.build.gateway import build_rpcs, playtest_run, report_tools, stage_tools
from backend.game import freshness
from backend.system import paths
from backend.hermes import host as hermes_host
from backend.library.gateway import hooks
from backend.library.gateway import tools as library_tools
from tests.backend.build.playtest_fakes import FakeEngine, replayed, write_recording
from tests.support import add_images, isolated_home, make_project, make_rom, write_web_manifest

PROFILE = "/profiles/studio"
CHAT = "st-work"
PLAIN = "st-plain"
BRIEF = {
    "title": "Night Shift",
    "summary": "A delivery race through a city at night.",
    "plays": ["Steer between lanes.", "Throw packages at lit doorways."],
    "controls": [{"action": "Steer", "button": "D-pad"}, {"action": "Throw", "button": "A"}],
}
AUTONOMOUS = ("style", "art", "title", "cover", "level", "levels", "build")
COVERAGE = [
    {"requirement": "R1", "checks": ["T1"], "visualReason": "Only the frames show the van changing lanes."},
    {"requirement": "R2", "checks": ["T1"], "visualReason": "Only the frames show the parcel landing in the doorway."},
]
PLAN = (
    "# Test plan\n\n| ID | Requirement | Then | Status |\n|---|---|---|---|\n"
    "| T1 | R1, R2 | the van reaches a doorway | not run |\n"
)
SPRITE = "assets/sprites/image000.png"
UNFINISHED = "The user asked to see it as it is."


class Delivery(unittest.TestCase):
    """A game started with the session build RPC, its brief approved by the user and every later stage worked
    through on its own, up to delivery by chromatic_present_game and chromatic_build_report."""

    def setUp(self):
        self.home = isolated_home(self)
        for patch in (
            mock.patch.object(hermes_host, "profile_identity", lambda: PROFILE),
            mock.patch.object(
                library_tools.player_server, "get_server", **{"return_value.play_url.return_value": "http://x/"}
            ),
        ):
            patch.start()
            self.addCleanup(patch.stop)
        self.registry = hermes_host.registry()
        self.build = build_rpcs.rpc_build(mock.Mock(get_config=lambda key, default=None: False))
        self.root = None

    def call(self, handler, args, chat=CHAT):
        return json.loads(handler(args, conversation_id=chat, session_id=chat))

    def status(self):
        return self.call(stage_tools.work_status_handler, {})

    def stage(self):
        return self.status()["stage"]

    def submit(self, stage, revision=1, **more):
        return self.call(stage_tools.work_submit_handler, {"stage": stage, "revision": revision, **more})

    def start(self, *, legacy=False):
        started = self.build({"action": "start", "stored": CHAT, "plan": False})
        self.assertTrue(started["ok"], started)
        if legacy:
            with self.registry.locked():
                data = self.registry.load()
                data["pending"][CHAT]["workflow"].pop("plannedChecks")
                self.registry.save(data)

    def approve_brief(self, brief=BRIEF):
        shown = self.call(stage_tools.plan_review_handler, {"stage": "brief", "brief": brief})
        self.assertTrue(shown["ok"], shown)
        review = self.build({"action": "plan", "stored": CHAT})["plan"]["review"]
        approved = self.build({"action": "approve", "stored": CHAT, "stage": "brief", "review": review})
        self.assertTrue(approved["ok"], approved)

    def create_game(self):
        self.root = make_project(self.home.base, "Night Shift")
        self.game = self.registry.observe(
            "project_create",
            {"select": True},
            {"projectRoot": str(self.root)},
            False,
            lane_root=None,
            conversation_id=CHAT,
            profile=PROFILE,
        )["id"]

    def rebuild(self, fill=0):
        """A chromatic_rom_build as the broker leaves it: one ROM in build/ and its web copy, both newer than every
        source, and the library's record of it."""
        rom = make_rom(fill=fill)
        web = self.root / "build" / "web"
        (self.root / "build" / "game.gbc").write_bytes(rom)
        (web / "rom" / "game.gbc").write_bytes(rom)
        write_web_manifest(web)
        now = time.time()
        for path in self.root.rglob("*"):
            built = path.is_relative_to(self.root / "build")
            os.utime(path, (now, now) if built else (now - 600, now - 600))
        self.registry.upsert(str(self.root), build=self.recorded())
        return hashlib.sha256(rom).hexdigest()

    def recorded(self):
        rom = self.root / "build" / "game.gbc"
        return {
            "t": rom.stat().st_mtime,
            "ok": True,
            "rom": str(rom),
            "sha256": hashlib.sha256(rom.read_bytes()).hexdigest(),
            "sources": freshness.source_digest(self.root),
            "error": None,
        }

    def prepare(self, *, bind=True, run="passed", plan_text=PLAN):
        """The game's evidence: a sprite, a test plan with T1, a fresh ROM, T1 bound to a recording and replayed."""
        card = self.root / "game.json"
        card.write_text(json.dumps({**json.loads(card.read_text()), "controls": {"D-pad": "Steer", "A": "Throw"}}))
        add_images(self.root, 1)
        plan = self.root / "docs" / "game" / "TEST-PLAN.md"
        plan.parent.mkdir(parents=True, exist_ok=True)
        plan.write_text(plan_text)
        self.sha = self.rebuild()
        if bind:
            write_recording(self.root / "artifacts" / "playtests" / "t1")
            self.bind_t1()
        if run:
            self.replay(run)

    def bind_t1(self):
        _, problems = playtest.bind_many(
            self.root, FakeEngine(), "artifacts/playtests/t1", [{"check": "T1"}], named=False
        )
        self.assertFalse(problems)

    def finish_plan(self, outcome):
        plan = self.root / "docs/game/TEST-PLAN.md"
        plan.write_text(PLAN.replace("R1, R2", "R1") + f"| F1 | R2 | {outcome} | not run |\n")
        self.bind_t1()

    def replay(self, outcome="passed", **options):
        diverged = {"status": "diverged"} if outcome == "failed" else {}
        engine = FakeEngine(emulator_replay=[replayed(outcome, rom=self.sha, **diverged, **options)])
        self.assertIsNone(playtest_run.run(self.root, engine, lambda _result: [])[1])

    def to_verify(self, *, legacy=False, **evidence):
        self.start(legacy=legacy)
        self.approve_brief()
        self.create_game()
        self.prepare(**evidence)
        self.complete_build()

    def complete_build(self):
        for stage in AUTONOMOUS:
            self.assertEqual(self.stage(), stage)
            answer = self.submit(stage, summary=f"The {stage} is done.")
            self.assertTrue(answer["ok"], (stage, answer))
        self.assertEqual(self.stage(), "verify")

    def to_deliver(self, *, legacy=False):
        self.to_verify(legacy=legacy)
        answer = self.submit("verify", summary="T1 covers both requirements.", coverage=COVERAGE)
        self.assertTrue(answer["ok"], answer)
        self.assertEqual(self.stage(), "deliver")

    def present(self, chat=CHAT, **args):
        return self.call(library_tools.present_game_handler, args, chat)

    def report(self, chat=CHAT, **args):
        card = {
            "title": "Night Shift",
            "summary": "The van races through the city at night.",
            "changes": [{"kind": "added", "text": "Delivery van sprite", "asset": SPRITE}],
            "checks": [{"id": "T1", "text": "The van reaches a doorway", "result": "passed"}],
            "difficulty": "One run takes two minutes.",
            **args,
        }
        return self.call(report_tools.build_report_handler, card, chat)

    def assertDelivered(self, answer):
        self.assertTrue(answer["ok"], answer)
        self.assertNotIn("unfinished", answer)
        self.assertNotIn("unfinished", answer.get("report") or {})

    def finish(self):
        """Recovery: verify again when the workflow went back to it, then both receipts on this build."""
        if self.stage() == "verify":
            self.assertTrue(self.submit("verify", summary="Again on this build.", coverage=COVERAGE)["ok"])
        self.assertEqual(self.stage(), "deliver")
        self.assertDelivered(self.present())
        self.assertDelivered(self.report())
        self.assertEqual(self.stage(), "done")


class Fixture(Delivery):
    def test_the_fixture_passes_todays_delivery_gates_without_a_workflow(self):
        self.root = make_project(self.home.base, "Night Shift")
        entry = self.registry.upsert(str(self.root))
        self.registry.bind(entry["id"], PLAIN, PROFILE)
        self.prepare()
        self.assertDelivered(self.present(PLAIN))
        self.assertDelivered(self.report(PLAIN))


class Work(Delivery):
    def test_the_brief_plays_become_numbered_requirements_and_only_the_user_approves_it(self):
        self.start()
        self.assertEqual(self.stage(), "brief")
        self.assertTrue(self.call(stage_tools.plan_review_handler, {"stage": "brief", "brief": BRIEF})["ok"])
        self.assertFalse(self.submit("brief", summary="I approve my own brief.")["ok"])
        self.assertEqual(self.stage(), "brief")
        review = self.build({"action": "plan", "stored": CHAT})["plan"]["review"]
        stale = self.build({"action": "approve", "stored": CHAT, "stage": "brief", "review": review + 1})
        self.assertFalse(stale["ok"])
        self.assertTrue(self.build({"action": "approve", "stored": CHAT, "stage": "brief", "review": review})["ok"])
        self.create_game()
        status = self.status()
        self.assertTrue(status["ok"], status)
        self.assertEqual((status["stage"], status["revision"]), ("style", 1))
        requirements = status["requirements"]
        self.assertEqual(requirements, dict(zip(("R1", "R2"), BRIEF["plays"], strict=True)))

    def test_stages_go_in_order_on_the_current_revision(self):
        self.start()
        self.approve_brief()
        self.create_game()
        self.rebuild()
        for stage, revision in (("art", 1), ("deliver", 1), ("done", 1), ("style", 2), ("style", 0), ("style", "1")):
            refused = self.submit(stage, revision, summary="Skipping ahead.")
            self.assertFalse(refused["ok"], (stage, revision))
            self.assertEqual(self.stage(), "style", (stage, revision))
        self.assertFalse(self.submit("style", summary="")["ok"])
        self.assertFalse(self.call(stage_tools.work_submit_handler, {"stage": "style", "revision": 1})["ok"])
        self.assertTrue(self.submit("style", summary="Neon on wet streets.")["ok"])
        self.assertEqual(self.stage(), "art")

    def test_a_helper_conversation_neither_reads_nor_moves_the_work(self):
        self.start()
        self.approve_brief()
        self.create_game()
        with mock.patch.object(hermes_host, "is_child", lambda _session: True):
            self.assertFalse(self.status()["ok"])
            self.assertFalse(self.submit("style", summary="From a helper.")["ok"])
        self.assertEqual(self.stage(), "style")

    def test_a_chat_without_a_session_has_no_work(self):
        self.assertFalse(self.call(stage_tools.work_status_handler, {}, "st-none")["ok"])
        self.assertFalse(self.call(stage_tools.work_submit_handler, {"stage": "style", "revision": 1}, "st-none")["ok"])


class Verify(Delivery):
    def refused(self, coverage, why):
        answer = self.submit("verify", summary="Checked.", **({} if coverage is None else {"coverage": coverage}))
        self.assertFalse(answer["ok"], why)
        self.assertEqual(self.stage(), "verify", why)

    def test_visual_only_coverage_needs_a_reason_and_status_recovers_the_details(self):
        self.to_verify()
        for reason in (None, "", "  ", 3, "x" * 201):
            self.refused([COVERAGE[0], dict(COVERAGE[1], visualReason=reason)], reason)
        result = self.submit("verify", summary="Checked the route.", coverage=COVERAGE)
        self.assertEqual(result["stage"], "deliver")
        self.assertEqual(result["completed"], "verify")
        self.assertNotIn("brief", result)
        self.assertNotIn("coverage", result)
        status = self.status()
        self.assertEqual(status["coverage"], {"R1": ["T1"], "R2": ["T1"]})
        self.assertEqual(status["evidence"], {"T1": "visual"})
        self.assertEqual(status["completed"]["verify"]["visualReasons"]["R1"], COVERAGE[0]["visualReason"])
        results = self.root / "docs/game/TEST-RESULTS.md"
        self.assertIn("passed (visual) — R1, R2", results.read_text())

    def test_unreadable_state_cannot_be_deferred_or_downgraded_to_visual(self):
        self.to_verify()
        _, problems = playtest.bind_many(
            self.root,
            FakeEngine(),
            "artifacts/playtests/t1",
            [{"check": "T1", "expect": {"scene": "Door"}}],
            named=False,
        )
        self.assertFalse(problems)
        self.replay("needs-review", unreadable="No scene metadata.")
        self.assertEqual(self.submit("verify", summary="Ignore scene.", coverage=COVERAGE)["code"], "PLAYTEST_FIRST")
        self.replay(observed={"scene": "Door"})
        mapped = [{"requirement": row["requirement"], "checks": ["T1"]} for row in COVERAGE]
        self.assertTrue(self.submit("verify", summary="Checked door.", coverage=mapped[::-1])["ok"])
        self.assertEqual(self.status()["evidence"], {"T1": "state"})
        results = (self.root / "docs/game/TEST-RESULTS.md").read_text()
        self.assertIn("passed (state)", results)
        self.assertIn("shared state", results.lower())
        self.assertDelivered(self.present())
        self.assertDelivered(self.report())
        self.assertEqual(self.stage(), "done")

    def test_coverage_names_every_requirement_with_a_planned_check(self):
        self.to_verify()
        for coverage, why in (
            (None, "no coverage"),
            ([], "empty coverage"),
            (COVERAGE[:1], "R2 is not covered"),
            (
                [
                    *COVERAGE,
                    {"requirement": "R3", "checks": ["T1"], "visualReason": "The star sprite appears in the frames."},
                ],
                "R3 is not a requirement",
            ),
            ([COVERAGE[0], {"requirement": "R2", "checks": []}], "R2 has no check"),
            ([COVERAGE[0], {"requirement": "R2", "checks": ["T9"]}], "T9 is not in the test plan"),
            ("R1:T1, R2:T1", "coverage is not a list"),
        ):
            self.refused(coverage, why)
        self.assertTrue(self.submit("verify", summary="T1 covers both.", coverage=COVERAGE)["ok"])
        self.assertEqual(self.stage(), "deliver")

    def test_an_unbound_check_is_no_evidence(self):
        self.to_verify(bind=False, run=None)
        self.refused(COVERAGE, "T1 is bound to no recording")

    def test_a_bound_check_that_never_ran_is_no_evidence(self):
        self.to_verify(run=None)
        self.refused(COVERAGE, "T1 has no result")

    def test_a_failed_check_is_no_evidence(self):
        self.to_verify(run="failed")
        self.refused(COVERAGE, "T1 failed")

    def test_a_pass_on_an_earlier_rom_is_stale(self):
        self.to_verify()
        self.sha = self.rebuild(fill=7)
        self.refused(COVERAGE, "T1 passed on another ROM")
        self.replay()
        self.assertTrue(self.submit("verify", summary="T1 again on this ROM.", coverage=COVERAGE)["ok"])

    def test_a_source_changed_after_the_build_is_no_evidence(self):
        self.to_verify()
        (self.root / "project" / "scene.gbsres").write_text('{"changed": true}')
        self.refused(COVERAGE, "the ROM is not the sources as they stand")

    def test_a_delivery_made_before_verify_is_no_receipt(self):
        self.to_verify()
        self.present()
        self.report()
        self.assertTrue(self.submit("verify", summary="T1 covers both.", coverage=COVERAGE)["ok"])
        self.assertEqual(self.stage(), "deliver")


class Deliver(Delivery):
    def test_the_agent_cannot_submit_delivery_or_done(self):
        self.to_deliver()
        for stage in ("deliver", "done"):
            self.assertFalse(self.submit(stage, summary="Delivered.")["ok"], stage)
        self.assertEqual(self.stage(), "deliver")

    def test_present_then_report_is_done(self):
        self.to_deliver()
        self.assertDelivered(self.present())
        self.assertEqual(self.stage(), "deliver")
        self.assertDelivered(self.report())
        self.assertEqual(self.stage(), "done")

    def test_only_the_page_keeps_the_build_progress_view_after_delivery(self):
        self.to_deliver()
        self.assertDelivered(self.report())
        self.assertDelivered(self.present())
        self.assertFalse(self.status()["building"])
        self.assertTrue(self.build({"action": "plan", "stored": CHAT})["plan"]["building"])

    def test_report_then_present_is_done(self):
        self.to_deliver()
        self.assertDelivered(self.report())
        self.assertEqual(self.stage(), "deliver")
        self.assertDelivered(self.present())
        self.assertEqual(self.stage(), "done")

    def test_one_receipt_twice_is_not_both(self):
        self.to_deliver()
        self.assertDelivered(self.present())
        self.assertDelivered(self.present())
        self.assertEqual(self.stage(), "deliver")

    def test_done_is_kept_and_takes_no_more_work(self):
        self.to_deliver()
        self.present()
        self.report()
        self.assertFalse(self.submit("verify", summary="Again.", coverage=COVERAGE)["ok"])
        self.registry = hermes_host.registry()
        self.assertEqual(self.stage(), "done")

    def test_rebinding_and_passing_again_does_not_retain_a_report(self):
        self.to_deliver()
        self.assertDelivered(self.report())
        write_recording(self.root / "artifacts/playtests/another", session="a" * 32)
        _, problems = playtest.bind_many(
            self.root, FakeEngine(), "artifacts/playtests/another", [{"check": "T1"}], named=False
        )
        self.assertFalse(problems)
        self.replay(session="a" * 32)
        self.assertEqual(playtest.read(self.root)["results"]["T1"]["result"], "passed")
        self.assertFalse(self.present()["ok"])
        self.assertEqual(self.stage(), "verify")
        self.assertEqual(self.status()["receipts"], [])
        self.finish()

    def test_reopening_keeps_the_last_verified_check_definitions(self):
        # Exercise the previous-scope guard independently of the new plan mapping check.
        self.to_deliver(legacy=True)
        playtest.unbind(self.root, "T1")
        self.assertEqual(self.stage(), "verify")
        self.revise_and_rebuild()
        _, problems = playtest.bind_many(
            self.root, FakeEngine(), "artifacts/playtests/t1", [{"check": "T1"}], named=False
        )
        self.assertFalse(problems)
        self.replay()
        verify = self.submit(
            "verify",
            revision=2,
            summary="Reuse.",
            coverage=[
                *COVERAGE,
                {"requirement": "R3", "checks": ["T1"], "visualReason": "The star sprite appears in the frames."},
            ],
        )
        self.assertEqual(verify["code"], "COVERAGE")

    def revise_and_rebuild(self, add=True):
        brief = {**BRIEF, "plays": [*BRIEF["plays"], "Collect three stars."]} if add else BRIEF
        self.assertTrue(self.call(stage_tools.plan_review_handler, {"stage": "brief", "brief": brief})["ok"])
        review = self.build({"action": "plan", "stored": CHAT})["plan"]
        self.assertTrue(
            self.build({"action": "approve", "stored": CHAT, "stage": "brief", "review": review["review"]})["ok"]
        )
        self.rebuild()
        for stage in AUTONOMOUS:
            self.assertTrue(self.submit(stage, revision=2, summary="Rebuilt.")["ok"])

    def test_shared_state_and_deferred_recording_can_finish_together(self):
        self.to_verify(run=None)
        self.finish_plan("finish the route")
        with (self.root / "docs/game/TEST-PLAN.md").open("a") as plan:
            plan.write("| T2 | R1, R2 | the van enters the alley | not run |\n")
        _, problems = playtest.bind_many(
            self.root,
            FakeEngine(),
            "artifacts/playtests/t1",
            [{"check": "T2", "expect": {"scene": "Alley"}}],
            named=False,
        )
        self.assertFalse(problems)
        engine = FakeEngine(
            emulator_replay=[
                {"ok": False, "dispatched": True, "error": "worker gone"},
                replayed(rom=self.sha, observed={"scene": "Alley"}),
            ]
        )
        self.assertIsNone(playtest_run.run(self.root, engine, lambda _result: [])[1])
        coverage = [{"requirement": "R1", "checks": ["T1", "T2"]}, {"requirement": "R2", "checks": ["F1", "T2"]}]
        result = self.submit("verify", summary="Verify from the ending.", coverage=coverage)
        self.assertTrue(result["ok"], result)
        folder = write_recording(
            self.root / "artifacts/playtests/end", outcome="passed", rom=(self.root / "build/game.gbc").read_bytes()
        )
        report = self.report(
            checks=[
                {"id": "T1", "text": "Reach a doorway", "result": "passed", "evidence": str(folder)},
                {"id": "T2", "text": "Enter the alley", "result": "passed"},
                {"id": "F1", "text": "Complete the route", "result": "passed"},
            ],
            finishRun=str(folder),
        )
        self.assertDelivered(report)
        self.assertEqual(self.status()["stage"], "deliver")
        self.assertDelivered(self.present())
        self.assertEqual(self.stage(), "done")
        self.assertIn("shared state", (self.root / "docs/game/TEST-RESULTS.md").read_text())

    def test_reused_report_recording_is_refused_before_saving_evidence(self):
        self.to_verify()
        self.finish_plan("finish the route")
        engine = FakeEngine(emulator_replay=[{"ok": False, "dispatched": True, "error": "worker gone"}])
        self.assertIsNone(playtest_run.run(self.root, engine, lambda _result: [])[1])
        coverage = [COVERAGE[0], dict(COVERAGE[0], requirement="R2", checks=["F1"])]
        self.assertTrue(self.submit("verify", summary="Record both.", coverage=coverage)["ok"])
        folder = write_recording(
            self.root / "artifacts/playtests/end", outcome="passed", rom=(self.root / "build/game.gbc").read_bytes()
        )
        before = playtest.read(self.root)
        for key in ("T1", "t1"):
            reply = self.report(
                checks=[
                    {"id": key, "text": "Reach a doorway", "result": "passed", "evidence": str(folder)},
                    {"id": "F1", "text": "Complete the route", "result": "passed"},
                ],
                finishRun=str(folder),
            )
            self.assertEqual(reply.get("code"), "COVERAGE", reply)
            self.assertEqual(playtest.read(self.root), before)
            self.assertEqual(self.status()["receipts"], [])

    def test_revised_finish_and_replay_error_require_new_recordings(self):
        self.to_deliver()
        self.revise_and_rebuild(add=False)
        self.finish_plan("finish the new route")
        engine = FakeEngine(emulator_replay=[{"ok": False, "dispatched": True, "error": "worker gone"}])
        self.assertIsNone(playtest_run.run(self.root, engine, lambda _result: [])[1])
        coverage = [
            COVERAGE[0],
            {"requirement": "R2", "checks": ["F1"], "visualReason": "Only the ending frames show the route."},
        ]
        result = self.submit("verify", revision=2, summary="Record both.", coverage=coverage)
        self.assertTrue(result["ok"], result)
        self.assertLess(
            result["nextStep"].index("chromatic_build_report"), result["nextStep"].index("chromatic_present_game")
        )

        def run(name, created):
            return str(
                write_recording(
                    self.root / "artifacts/playtests" / name,
                    outcome="passed",
                    rom=(self.root / "build/game.gbc").read_bytes(),
                    createdAt=created,
                )
            )

        old = run("old", "2001-04-01T00:00:00+00:00")
        new = run("new", datetime.now(UTC).isoformat())

        def report(t1, finish):
            return self.report(
                checks=[
                    {"id": "T1", "text": "Reach a doorway", "result": "passed", "evidence": t1},
                    {"id": "F1", "text": "Complete the new route", "result": "passed"},
                ],
                finishRun=finish,
            )

        for args in [(new, old), (old, new)]:
            reply = report(*args)
            self.assertEqual(reply.get("code"), "STALE", reply)
            self.assertEqual(self.status()["receipts"], [])
        self.assertDelivered(report(new, new))
        self.assertDelivered(self.present())
        self.assertEqual(self.stage(), "done")

    def test_new_finish_run_cannot_mask_old_replay_error_evidence_for_the_same_check(self):
        self.to_deliver()
        self.revise_and_rebuild(add=False)
        self.finish_plan("finish the new route")
        self.replay()
        rom = (self.root / "build/game.gbc").read_bytes()
        folder = self.root / "artifacts/playtests"
        old = write_recording(folder / "old", outcome="passed", rom=rom, createdAt="2001-04-01T00:00:00+00:00")
        new = write_recording(folder / "new", outcome="passed", rom=rom, createdAt=datetime.now(UTC).isoformat())
        _, problems = playtest.bind_many(self.root, FakeEngine(), str(new), [{"check": "F1"}], named=False)
        self.assertFalse(problems)
        engine = FakeEngine(emulator_replay=[{"ok": False, "dispatched": True, "error": "worker gone"}])
        self.assertIsNone(playtest_run.run(self.root, engine, lambda _result: [], only=["F1"])[1])
        coverage = [
            COVERAGE[0],
            {"requirement": "R2", "checks": ["F1"], "visualReason": "Only the ending frames show the route."},
        ]
        self.assertTrue(self.submit("verify", revision=2, summary="New ending.", coverage=coverage)["ok"])

        def report(evidence):
            return self.report(
                checks=[
                    {"id": "T1", "text": "Reach the door", "result": "passed"},
                    {"id": "F1", "text": "Finish the route", "result": "passed", "evidence": str(evidence)},
                ],
                finishRun=str(new),
            )

        refused = report(old)
        self.assertEqual(refused.get("code"), "STALE", refused)
        self.assertEqual(self.status()["receipts"], [])
        self.assertDelivered(report(new))
        self.assertDelivered(self.present())
        self.assertEqual(self.stage(), "done")

    def test_reverification_cannot_drop_the_new_requirements_check(self):
        # Exercise the previous-scope guard independently of the new plan mapping check.
        self.to_deliver(legacy=True)
        self.revise_and_rebuild()
        plan = self.root / "docs/game/TEST-PLAN.md"
        plan.write_text(plan.read_text() + "| T2 | R3 | collect three stars | not run |\n")
        _, problems = playtest.bind_many(
            self.root, FakeEngine(), "artifacts/playtests/t1", [{"check": "T2"}], named=False
        )
        self.assertFalse(problems)
        engine = FakeEngine(emulator_replay=[replayed(rom=self.sha), replayed(rom=self.sha)])
        self.assertIsNone(playtest_run.run(self.root, engine, lambda _result: [])[1])

        def verify(key):
            return self.submit(
                "verify",
                revision=2,
                summary="Rechecked.",
                coverage=[
                    *COVERAGE,
                    {"requirement": "R3", "checks": [key], "visualReason": "The route is visible only in the frames."},
                ],
            )

        result = verify("T2")
        self.assertTrue(result["ok"], result)
        playtest.unbind(self.root, "T2")
        self.assertEqual(self.stage(), "verify")
        self.assertEqual(verify("T1")["code"], "COVERAGE")

    def test_revised_report_cannot_include_an_old_standalone_run(self):
        self.to_deliver()
        self.revise_and_rebuild(add=False)
        self.replay()
        self.assertTrue(self.submit("verify", revision=2, summary="Replayed.", coverage=COVERAGE)["ok"])
        run = write_recording(
            self.root / "artifacts/playtests/old",
            outcome="passed",
            rom=(self.root / "build/game.gbc").read_bytes(),
            createdAt="2001-04-01T00:00:00+00:00",
        )
        self.assertEqual(self.report(finishRun=str(run))["code"], "STALE")
        self.assertEqual(self.report(finishRun=str(run), unfinished=UNFINISHED)["code"], "STALE")
        self.assertEqual(self.status()["receipts"], [])

    def test_controls_are_required_for_build_and_delivery(self):
        self.start()
        self.approve_brief()
        self.create_game()
        self.prepare()
        for stage in AUTONOMOUS[:-1]:
            self.assertTrue(self.submit(stage, summary=stage)["ok"])
        card = self.root / "game.json"
        original = card.read_text()
        for incomplete in ({}, {"D-pad": "Steer"}, {"D-pad": "Steer", "A": "  "}):
            card.write_text(json.dumps({**json.loads(original), "controls": incomplete}))
            self.assertEqual(self.submit("build", summary="No controls.")["code"], "GAME_INFO_INCOMPLETE")
        card.write_text(original)
        self.assertTrue(self.submit("build", summary="Controls included.")["ok"])
        self.assertTrue(self.submit("verify", summary="Ready.", coverage=COVERAGE)["ok"])
        card.write_text(json.dumps({**json.loads(original), "controls": {}}))
        self.assertFalse(self.report()["ok"])
        self.assertFalse(self.present()["ok"])

    def test_revised_scope_requires_a_rebuild_and_new_evidence_even_on_the_same_rom(self):
        self.to_deliver()
        self.assertDelivered(self.present())
        brief = {**BRIEF, "plays": [*BRIEF["plays"], "Collect three stars."]}
        self.assertTrue(self.call(stage_tools.plan_review_handler, {"stage": "brief", "brief": brief})["ok"])
        notification = (
            "Done.\n\n[INTERNAL NOTIFICATION — generated by the Hermes gateway, not written by a human user.]"
        )
        turn = hooks.game_context(lambda root: "")
        self.assertIn("wait for the user", turn(session_id=CHAT, user_message=notification)["context"])
        review = self.build({"action": "plan", "stored": CHAT})["plan"]
        self.assertEqual(review["shown"], "brief")
        self.assertEqual(review["revision"], 1)
        self.assertTrue(
            self.build({"action": "approve", "stored": CHAT, "stage": "brief", "review": review["review"]})["ok"]
        )
        self.assertEqual(self.status()["receipts"], [])
        self.assertEqual(self.submit("style", revision=2, summary="Old build.")["code"], "BUILD_FIRST")
        self.rebuild()
        for stage in AUTONOMOUS:
            self.assertTrue(self.submit(stage, revision=2, summary="Rebuilt.")["ok"], stage)

        def verify():
            return self.submit(
                "verify",
                revision=2,
                summary="New scope.",
                coverage=[
                    *COVERAGE,
                    {"requirement": "R3", "checks": ["T1"], "visualReason": "The star sprite appears in the frames."},
                ],
            )

        self.assertFalse(verify()["ok"])
        self.replay()
        self.assertEqual(verify()["code"], "COVERAGE")
        plan = self.root / "docs/game/TEST-PLAN.md"
        plan.write_text(
            PLAN.replace("R1, R2", "R1, R2, R3").replace(
                "reaches a doorway", "collects three stars and reaches a doorway"
            )
        )
        self.assertFalse(verify()["ok"])
        bound = playtest.bind_many(self.root, FakeEngine(), "artifacts/playtests/t1", [{"check": "T1"}], named=False)
        self.assertEqual(bound[1], [])
        self.replay()
        self.assertTrue(verify()["ok"])
        self.assertDelivered(self.report())
        self.assertEqual(self.stage(), "deliver")
        self.assertDelivered(self.present())
        self.assertEqual(self.stage(), "done")

    def test_renaming_the_starter_art_cannot_complete_the_art_stage(self):
        self.start()
        self.approve_brief()
        self.create_game()
        image = add_images(self.root, 1)[0]
        original = image.read_bytes()
        image.write_bytes((paths.ENGINE_ROOT / "examples/starter/assets/sprites/workshop_player.png").read_bytes())
        self.rebuild()
        self.assertTrue(self.submit("style", summary="A scene.")["ok"])
        self.assertEqual(self.submit("art", summary="Only starter art.")["code"], "INVALID")
        image.write_bytes(original)
        self.assertTrue(self.submit("art", summary="Original art.")["ok"])

    def report_finish_run(self):
        self.to_verify(run=None)
        self.finish_plan("deliver the last package")
        self.replay()
        coverage = [
            COVERAGE[0],
            {"requirement": "R2", "checks": ["F1"], "visualReason": "Only the ending frames show the route."},
        ]
        for checks in (["F1"], ["T1", "F1"]):
            missing = [coverage[0], {"requirement": "R2", "checks": checks}]
            self.assertEqual(self.submit("verify", summary="No reason.", coverage=missing)["code"], "COVERAGE")
        result = self.submit("verify", summary="Replay and finish run.", coverage=coverage)
        self.assertTrue(result["ok"], result)
        self.assertEqual(self.status()["completed"]["verify"]["visualReasons"]["R2"], coverage[1]["visualReason"])
        self.assertLess(
            result["nextStep"].index("chromatic_build_report"), result["nextStep"].index("chromatic_present_game")
        )
        self.assertFalse(self.present()["ok"])
        self.assertFalse(self.report()["ok"])
        self.assertEqual(self.status()["receipts"], [])
        run = write_recording(
            self.root / "artifacts/playtests/f1", outcome="passed", rom=(self.root / "build/game.gbc").read_bytes()
        )
        checks = [
            {"id": "T1", "text": "Reach a doorway", "result": "passed"},
            {"id": "F1", "text": "Deliver the last package", "result": "passed"},
        ]
        self.assertDelivered(self.report(checks=checks, finishRun=str(run)))
        self.assertEqual(self.status()["receipts"], ["chromatic_build_report"])
        return coverage

    def test_finish_recording_in_the_report_unlocks_presentation(self):
        self.report_finish_run()
        self.assertDelivered(self.present())
        self.assertEqual(self.stage(), "done")

    def test_binding_after_a_deferred_report_reopens_verification(self):
        coverage = self.report_finish_run()
        write_recording(
            self.root / "artifacts/playtests/second",
            session="c" * 32,
            outcome="passed",
            rom=(self.root / "build/game.gbc").read_bytes(),
        )
        _, problems = playtest.bind_many(
            self.root, FakeEngine(), "artifacts/playtests/second", [{"check": "F1"}], named=False
        )
        self.assertFalse(problems)
        self.assertFalse(self.present()["ok"])
        self.assertEqual(self.stage(), "verify")
        self.assertEqual(self.status()["receipts"], [])
        results = (self.root / "docs/game/TEST-RESULTS.md").read_text()
        self.assertIn("F1 — not run", results)
        self.assertNotIn("verified by report", results)
        self.assertEqual(self.submit("verify", summary="Old evidence.", coverage=coverage)["code"], "PLAYTEST_FIRST")

    def test_level_review_requires_an_unfinished_preview_of_this_rom(self):
        self.start()
        self.approve_brief()
        self.create_game()
        self.prepare()
        with self.registry.locked():
            data = self.registry.load()
            plan = data["games"][self.game]["workflow"]
            plan["mode"] = "plan"
            plan["completed"].update({name: {} for name in AUTONOMOUS[:4]})
            self.registry.save(data)

        def review():
            return self.call(
                stage_tools.plan_review_handler, {"stage": "level", "tuning": [{"name": "Speed", "value": "Fast"}]}
            )

        self.assertEqual(review()["code"], "PREVIEW_FIRST")
        self.assertTrue(self.present(unfinished=UNFINISHED)["ok"])
        self.rebuild(fill=1)
        self.assertEqual(review()["code"], "PREVIEW_FIRST")
        self.assertTrue(self.present(unfinished=UNFINISHED)["ok"])
        self.assertTrue(review()["ok"])
        self.assertEqual(self.status()["tuning"], [])
        turn = hooks.game_context(lambda root: "")
        self.assertNotIn("Fast", turn(session_id=CHAT, user_message="Slow it down")["context"])
        self.assertEqual(self.status()["tuning"], [])
        self.assertTrue(review()["ok"])
        number = self.build({"action": "plan", "stored": CHAT})["plan"]["review"]
        self.assertTrue(self.build({"action": "approve", "stage": "level", "review": number, "stored": CHAT})["ok"])
        self.assertEqual(self.status()["tuning"], [{"name": "Speed", "value": "Fast"}])

    def test_next_turn_after_delivery_is_an_edit(self):
        self.to_deliver()
        self.assertDelivered(self.report())
        self.assertDelivered(self.present())
        turn = hooks.game_context(lambda root: "")
        for _ in range(2):
            self.assertIn("For an existing game", turn(session_id=CHAT)["context"])
            self.assertFalse(self.status()["ok"])

    def test_changing_check_on_the_same_rom_invalidates_the_first_receipt(self):
        self.to_deliver()
        self.assertDelivered(self.present())
        plan = self.root / "docs/game/TEST-PLAN.md"
        plan.write_text(plan.read_text().replace("reaches a doorway", "crosses the bridge"))
        self.assertFalse(self.report()["ok"])
        current = self.status()
        self.assertEqual(current["stage"], "verify")
        self.assertEqual(current["receipts"], [])
        self.assertFalse(self.submit("verify", summary="Old proof.", coverage=COVERAGE)["ok"])

    def test_an_unfinished_look_and_report_do_not_finalize(self):
        self.to_deliver()
        (self.root / "project" / "scene.gbsres").write_text('{"changed": true}')
        shown = self.present(unfinished=UNFINISHED)
        self.assertTrue(shown["ok"], shown)
        self.assertIn("unfinished", shown)
        taken = self.report(unfinished=UNFINISHED)
        self.assertTrue(taken["ok"], taken)
        self.assertEqual(taken["report"]["unfinished"], UNFINISHED)
        self.assertNotEqual(self.stage(), "done")
        self.rebuild()
        self.finish()

    def test_a_source_change_between_the_receipts_holds_delivery(self):
        self.to_deliver()
        self.assertDelivered(self.present())
        (self.root / "project" / "scene.gbsres").write_text('{"changed": true}')
        self.assertFalse(self.report()["ok"])
        self.assertNotEqual(self.stage(), "done")
        self.rebuild()
        self.finish()

    def test_a_rom_replaced_between_the_receipts_holds_delivery(self):
        self.to_deliver()
        self.assertDelivered(self.report())
        (self.root / "build" / "game.gbc").write_bytes(make_rom(fill=9))
        self.assertFalse(self.present()["ok"])
        self.assertNotEqual(self.stage(), "done")

    def test_receipts_on_two_roms_are_not_a_pair(self):
        self.to_deliver()
        self.assertDelivered(self.present())
        self.sha = self.rebuild(fill=7)
        self.replay()
        if self.stage() == "verify":
            self.assertTrue(self.submit("verify", summary="T1 on the new ROM.", coverage=COVERAGE)["ok"])
        self.assertDelivered(self.report())
        self.assertEqual(self.stage(), "deliver", "the look was of the earlier ROM")
        self.assertDelivered(self.present())
        self.assertEqual(self.stage(), "done")

    def test_a_refused_delivery_is_no_receipt_and_a_retry_recovers(self):
        self.to_deliver()
        with mock.patch.object(hermes_host, "is_child", lambda _session: True):
            self.assertEqual(self.present()["code"], "PARENT_ONLY")
            self.assertEqual(self.report()["code"], "PARENT_ONLY")
        self.assertFalse(self.present(note=3)["ok"])
        self.assertFalse(self.report(checks=[])["ok"])
        self.assertDelivered(self.report())
        self.assertEqual(self.stage(), "deliver")
        self.assertDelivered(self.present())
        self.assertEqual(self.stage(), "done")

    def test_another_games_delivery_is_no_receipt(self):
        self.to_deliver()
        mine = self.root
        self.root = make_project(self.home.base, "Day Shift")
        entry = self.registry.upsert(str(self.root))
        self.registry.bind(entry["id"], PLAIN, PROFILE)
        self.prepare()
        self.assertDelivered(self.present(PLAIN))
        self.assertDelivered(self.report(PLAIN))
        self.root = mine
        self.assertEqual(self.stage(), "deliver")


if __name__ == "__main__":
    unittest.main()
